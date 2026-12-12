import json
from pathlib import Path

root = Path(__file__).resolve().parent
cases = json.loads((root / 'cases.json').read_text(encoding='utf-8'))
groups = {
    'g01': ['01', '02', '22', '27'],
    'g02': ['03', '04', '15', '16'],
    'g03': ['05', '06'],
    'g04': ['07', '18'],
    'g05': ['08', '10', '11'],
    'g06': ['09', '12', '13', '14', '17'],
    'g07': ['20', '21', '23', '24'],
    'g08': ['26', '28', '29', '30'],
}
out = root / 'session2'
for g, mods in groups.items():
    lines = []
    for c in cases:
        if c['status'] != 'NOT RUN':
            continue
        if c['tc'].split('-')[1] in mods:
            lines.append(f"## {c['tc']} | {c['title']}")
            lines.append(f"COND: {c['cond']}")
            lines.append(f"STEPS: {c['steps']}")
            lines.append(f"DATA: {c['data']}")
            lines.append(f"EXP: {c['exp']}")
            lines.append('')
    (out / f'{g}-cases.md').write_text('\n'.join(lines), encoding='utf-8')
    print(g, len(lines)//6)
