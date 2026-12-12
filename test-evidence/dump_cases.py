import json
from pathlib import Path

root = Path(__file__).resolve().parent.parent
cases = json.load(open(root / 'test-evidence/cases.json', encoding='utf-8'))
lines = []
for c in cases:
    if c['status'] != 'NOT RUN':
        continue
    lines.append(f"### {c['tc']} | {c['title']}")
    lines.append(f"COND: {c['cond']}")
    lines.append(f"STEPS: {c['steps']}")
    lines.append(f"DATA: {c['data']}")
    lines.append(f"EXP: {c['exp']}")
    lines.append("")
(root / 'test-evidence/notrun-detail.txt').write_text('\n'.join(lines), encoding='utf-8')
print(len(lines))
