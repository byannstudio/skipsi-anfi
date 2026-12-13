# 🩵 Fearless Study Hub

Web pribadi untuk menulis esai beasiswa (English) dan melacak skripsi komputasi. Fan-made, tidak berafiliasi dengan LE SSERAFIM atau Spotify.

## Fitur
- **English**: draf, penghitung kata, versi tersimpan, deadline beasiswa dengan hitung mundur, prompt review untuk Claude.
- **Skripsi**: link Overleaf, progres per bab, link Colab, catatan "sampai mana", snapshot `.tex`.
- **Musik**: player Spotify LE SSERAFIM dan focus timer.
- **AI**: tanya Claude langsung dengan API key milikmu sendiri.
- **Telegram**: kirim draf, snapshot, dan jawaban AI ke chat-mu lewat bot pribadi.
- **PWA**: bisa dipasang ke layar utama HP.

## Struktur
```
index.html  style.css  app.js  sw.js  manifest.webmanifest  icon.svg
tools/progress_report.py
```

## Deploy (GitHub Pages)
1. Buat repo publik, upload semua file dan folder ini.
2. Settings → Pages → Deploy from a branch → `main` / root → Save.
3. Buka `https://USERNAME.github.io/NAMA-REPO/`.

## Python
```
python tools/progress_report.py studyhub-backup.json
```
Membuat `REPORT.md` (progres, Colab, catatan, deadline). Simpan hasilnya di repo **privat**.

## Keamanan
- Data, API key, dan token Telegram hanya di browser (localStorage). Key dan token tidak ikut Ekspor JSON.
- Jangan commit file backup, `.tex`, atau draf ke repo publik (sudah ada di `.gitignore`).
- Pasang batas pengeluaran untuk API key. Kalau token Telegram bocor, `/revoke` di BotFather.
