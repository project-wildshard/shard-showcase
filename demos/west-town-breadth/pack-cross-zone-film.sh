#!/usr/bin/env bash
set -euo pipefail
cd "${1:?Native frame directory required}"
python - <<'PY'
import json
from pathlib import Path
m=json.load(open('receipt.json'))
assert len(m['path'])==m['distinctNativeFrames']==72 and m['inEngineCameraOnly'] and not m['consoleErrors']
assert len(list(Path('.').glob('frame-*.jpg')))==72
PY
ffmpeg -nostdin -y -v error -framerate 4 -i 'frame-%03d.jpg' -vf "fps=24,drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf:text='WEST GATE TO SHARDBREAK / 229 M / IN-ENGINE CAMERA':x=13:y=h-31:fontcolor=white:fontsize=14:box=1:boxcolor=black@.55:boxborderw=6,format=yuv420p"  -c:v libx264 -threads 2 -preset fast -crf 18 -movflags +faststart Wildshard-West-Gate-to-Shardbreak.mp4
ffmpeg -nostdin -v error -xerror -i Wildshard-West-Gate-to-Shardbreak.mp4 -f null -
ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames,duration,width,height,codec_name -of json Wildshard-West-Gate-to-Shardbreak.mp4 > reel-probe.json
python - <<'PY'
import json
m=json.load(open('reel-probe.json'))['streams'][0]
assert m['codec_name']=='h264' and int(m['nb_read_frames'])==432 and abs(float(m['duration'])-18)<.05
print(m)
PY
