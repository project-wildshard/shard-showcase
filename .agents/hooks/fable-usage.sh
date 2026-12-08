#!/usr/bin/env bash
# Session start: one line with the clean rooms' Fable spend so far, in % of a
# weekly allowance (A22), every machine added up (A43). Reads this machine's
# transcripts and the others' stats/<machine>.csv via fable-usage.py; prints
# nothing on a machine with no clean rooms, and never fails a session start.
cd "$(dirname "$0")/../.." || exit 0
python3 -I docs/plans-jake/CLEANROOM-SAGA/support/fable-usage.py --brief 2>/dev/null || true
