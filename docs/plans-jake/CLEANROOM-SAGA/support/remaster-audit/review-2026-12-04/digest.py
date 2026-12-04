#!/usr/bin/env python3
"""Condense a Claude Code or Codex session .jsonl into a readable text digest.

Keeps user prompts, assistant prose, tool calls (short), tool errors, and
tool results that mention the bible. Drops images and long tool output.
usage: digest.py <in.jsonl> <out.txt> [claude|codex]
"""
import json, sys, re

src, out, kind = sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else 'claude')
BIB = re.compile(r'BIBLE|bible|§\s?\d|REMASTER|LOOK\.md|critic', re.I)


def clip(s, n):
    s = s if isinstance(s, str) else json.dumps(s)
    return s if len(s) <= n else s[:n] + f' …[+{len(s) - n}]'


def tool_brief(name, inp):
    if not isinstance(inp, dict):
        return clip(inp, 300)
    if name == 'Bash':
        return clip(inp.get('command', ''), 400)
    if name in ('Read', 'Write', 'Edit', 'NotebookEdit'):
        p = inp.get('file_path', '')
        if name == 'Edit':
            return f"{p}\n  - {clip(inp.get('old_string',''),250)}\n  + {clip(inp.get('new_string',''),500)}"
        if name == 'Write':
            return f"{p}\n{clip(inp.get('content',''),1200)}"
        rng = f" off={inp.get('offset')} lim={inp.get('limit')}" if inp.get('offset') else ''
        return p + rng
    if name in ('Agent', 'Task'):
        return f"[{inp.get('description','')}] {clip(inp.get('prompt',''), 3000)}"
    if name == 'Skill':
        return json.dumps(inp)
    return clip(json.dumps(inp), 400)


def result_text(c):
    if isinstance(c, list):
        return '\n'.join(x.get('text', '') for x in c if isinstance(x, dict) and x.get('type') == 'text')
    return c if isinstance(c, str) else ''


w = open(out, 'w')
pending = {}
for line in open(src, errors='replace'):
    try:
        j = json.loads(line)
    except Exception:
        continue
    ts = (j.get('timestamp') or '')[:16]
    if kind == 'claude':
        t = j.get('type')
        m = j.get('message')
        if not isinstance(m, dict):
            continue
        c = m.get('content')
        if t == 'user':
            if isinstance(c, str):
                if j.get('isMeta'):
                    continue
                w.write(f"\n##### USER {ts}\n{clip(c, 6000)}\n")
            elif isinstance(c, list):
                for b in c:
                    if b.get('type') == 'text':
                        w.write(f"\n##### USER {ts}\n{clip(b['text'], 6000)}\n")
                    elif b.get('type') == 'tool_result':
                        txt = result_text(b.get('content'))
                        name = pending.pop(b.get('tool_use_id'), '')
                        if b.get('is_error'):
                            w.write(f"  !! ERR {clip(txt, 500)}\n")
                        elif name in ('Agent', 'Task'):
                            w.write(f"  <= agent result: {clip(txt, 4000)}\n")
                        elif BIB.search(txt) and name != 'Read':
                            w.write(f"  <= {clip(txt, 600)}\n")
        elif t == 'assistant' and isinstance(c, list):
            for b in c:
                if b.get('type') == 'text' and b['text'].strip():
                    w.write(f"\n--- ASSISTANT {ts}\n{b['text']}\n")
                elif b.get('type') == 'tool_use':
                    pending[b.get('id')] = b.get('name')
                    w.write(f"  > {b.get('name')}: {tool_brief(b.get('name'), b.get('input'))}\n")
    else:
        if j.get('type') != 'response_item':
            continue
        p = j.get('payload', {})
        pt = p.get('type')
        if pt == 'message':
            role = p.get('role')
            if role == 'developer':
                continue
            txt = '\n'.join(x.get('text', '') for x in p.get('content', []) if isinstance(x, dict))
            if role == 'user' and (txt.startswith('<environment') or txt.startswith('# AGENTS')):
                continue
            w.write(f"\n##### {role.upper()} {ts}\n{clip(txt, 6000 if role == 'user' else 20000)}\n")
        elif pt in ('function_call', 'custom_tool_call'):
            args = p.get('arguments') or p.get('input') or ''
            try:
                a = json.loads(args)
                args = a.get('cmd') or a.get('command') or args
                if isinstance(args, list):
                    args = ' '.join(args)
            except Exception:
                pass
            w.write(f"  > {p.get('name')}: {clip(str(args), 500)}\n")
        elif pt in ('function_call_output', 'custom_tool_call_output'):
            o = p.get('output', '')
            o = o if isinstance(o, str) else json.dumps(o)
            if re.search(r'error|failed|Exit code: [1-9]', o[:400], re.I):
                w.write(f"  !! {clip(o, 400)}\n")
w.close()
