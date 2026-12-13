"""Baca studyhub-backup.json (hasil Ekspor di web) lalu buat REPORT.md.

Pakai:  python tools/progress_report.py studyhub-backup.json
"""
import json, sys
from datetime import datetime

CHAPTERS = ["Bab 1 Pendahuluan", "Bab 2 Tinjauan Pustaka", "Bab 3 Metodologi",
            "Bab 4 Hasil & Pembahasan", "Bab 5 Penutup", "Seminar proposal", "Sidang akhir"]
STATUS = ["Belum", "Proses", "Selesai"]

path = sys.argv[1] if len(sys.argv) > 1 else "studyhub-backup.json"
with open(path, encoding="utf-8") as f:
    d = json.load(f)

sk = d.get("sk", {})
ch = sk.get("ch", {})
score = sum(int(ch.get(str(i), 0)) for i in range(len(CHAPTERS)))
pct = round(score / (len(CHAPTERS) * 2) * 100)

lines = [f"# Laporan Skripsi ({datetime.now():%d %b %Y})", "",
         f"**Topik:** {sk.get('title') or '-'}",
         f"**Overleaf:** {sk.get('ol') or '-'}",
         f"**Progres:** {pct}%", "", "## Per bab"]
for i, name in enumerate(CHAPTERS):
    lines.append(f"- {name}: {STATUS[int(ch.get(str(i), 0))]}")

lines += ["", "## Notebook Colab"]
lines += [f"- [{c['name']}]({c['url']})" for c in sk.get("colabs", [])] or ["- (kosong)"]

lines += ["", "## 5 catatan terakhir"]
lines += [f"- {l['t']}: {l['text']}" for l in sk.get("logs", [])[:5]] or ["- (kosong)"]

dls = d.get("eng", {}).get("deadlines", [])
lines += ["", "## Deadline beasiswa"]
today = datetime.now().date()
for x in dls:
    k = (datetime.strptime(x["d"], "%Y-%m-%d").date() - today).days
    lines.append(f"- {x['n']} ({x['d']}): " + (f"{k} hari lagi" if k >= 0 else f"lewat {-k} hari"))
if not dls:
    lines.append("- (kosong)")

eng = d.get("eng", {}).get("versions", [])
lines += ["", f"## Draft English tersimpan: {len(eng)} versi"]
for v in eng[:5]:
    lines.append(f"- {v['type']} ({v['t']}): {len(v['text'].split())} kata")

with open("REPORT.md", "w", encoding="utf-8") as f:
    f.write("\n".join(lines) + "\n")
print("\n".join(lines))
print("\nTersimpan ke REPORT.md")
