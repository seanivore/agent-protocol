#!/usr/bin/env python3
"""round_times: how long each agent in a Claude Code session ran, for a build's REVIEW_REPORT.md.

Usage:
  python3 -I ~/.agents/tools/round_times.py [WORD ...] [--since YYYY-MM-DD] [--session ID] [--project DIR]

  WORD       keep agents whose description holds any of these words, in any case (say: breadth fold angle)
  --since    leave out agents that started before this date, local time
  --session  one session's id. Without it, every session of the project is read
  --project  the folder the session was started in (default: the current one)

Prints one Markdown row per agent: when it started, its description, its minutes, the minutes of any silence
longer than 20 (a usage limit, a restart, or a long wait), its tool calls, and the scripts it wrote to a scratch folder.
An agent that's still running shows its time so far. It only reads.
"""
import argparse
import datetime as dt
import json
import re
import sys
from pathlib import Path

SILENCE = 20  # minutes
SCRATCH = re.compile(r'scratch|/tmp/|\$')
HEREDOC = re.compile(r"cat\s*>\s*(\S+\.(?:mjs|js|py|sh))\s*<<")

ap = argparse.ArgumentParser(usage=__doc__.split('Usage:\n')[1].split('\n')[0].strip())
ap.add_argument('words', nargs='*')
ap.add_argument('--since', default='')
ap.add_argument('--session', default='*')
ap.add_argument('--project', default='.')
a = ap.parse_args()

home = Path.home() / '.claude/projects' / re.sub(r'[^A-Za-z0-9]', '-', str(Path(a.project).resolve()))
if not home.is_dir():
    sys.exit(f'No sessions at {home}. Name the folder the session was started in with --project.')

rows = []
for path in home.glob(f'{a.session}/subagents/**/*.jsonl'):
    try:
        name = json.loads(path.with_suffix('.meta.json').read_text()).get('description') or path.stem
    except (OSError, ValueError):
        name = path.stem
    if a.words and not any(w.lower() in name.lower() for w in a.words):
        continue
    first = last = None
    silent, tools, scripts = 0, 0, set()
    for line in path.open(errors='ignore'):
        try:
            entry = json.loads(line)
        except ValueError:
            continue
        if entry.get('timestamp'):
            now = dt.datetime.fromisoformat(entry['timestamp'].replace('Z', '+00:00')).astimezone()
            if last and (now - last).total_seconds() > SILENCE * 60:
                silent += (now - last).total_seconds() / 60
            first, last = first or now, now
        content = (entry.get('message') or {}).get('content')
        for part in content if isinstance(content, list) else []:
            if part.get('type') != 'tool_use':
                continue
            tools += 1
            given = part.get('input') or {}
            written = [given.get('file_path', '')] if part.get('name') == 'Write' else HEREDOC.findall(given.get('command') or '')
            where = given.get('command') or ''  # a relative path counts when its command works in a scratch folder
            scripts |= {Path(w).name for w in written if re.search(r'\.(mjs|js|py|sh)$', w)
                        and SCRATCH.search(w if w.startswith('/') else where)}
    if first and first.strftime('%Y-%m-%d') >= a.since:
        rows.append((first, name, (last - first).total_seconds() / 60, silent, tools, len(scripts)))

if not rows:
    sys.exit('No agents match.')
print('| Started | Agent | Minutes | Silent | Tool calls | Own scripts |\n| --- | --- | --- | --- | --- | --- |')
for first, name, minutes, silent, tools, scripts in sorted(rows):
    print(f'| {first:%m-%d %H:%M} | {name} | {minutes:.0f} | {silent:.0f} | {tools} | {scripts} |')
