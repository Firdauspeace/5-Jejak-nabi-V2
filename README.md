# Jejak Nabi 2

Lima lagi pengembaraan al-Quran untuk kanak-kanak: Nabi Ibrahim, Lut, Ismail, Ishaq dan Yaakob a.s. (nabi ke-6 hingga ke-10).

**Main:** https://firdauspeace.github.io/5-Jejak-nabi-V2/

Boleh dimainkan di fon, tablet dan laptop, dan boleh dipasang di skrin utama:

- **Android (Chrome):** ketik *Pasang di skrin utama* di menu, atau menu Chrome → *Tambah ke skrin utama*.
- **iPhone / iPad (Safari):** ketik *Kongsi* → *Tambah ke Skrin Utama*.
- **Laptop (Chrome / Edge):** klik *Pasang di skrin utama*, atau ikon pasang di bar alamat.
- **Mac (Safari):** menu *Fail* → *Tambah ke Dock*.
- Selepas dibuka sekali dengan internet, semua 5 game boleh dimain tanpa internet.

## Fail

| Fail | Isi |
| --- | --- |
| `index.html` | Menu utama, dengan kiraan permata setiap nabi |
| `ibrahim.html`, `lut.html`, `ismail.html`, `ishaq.html`, `yaakob.html` | Game |
| `pwa.js` | Daftar service worker + butang "‹ Menu" dalam game |
| `sw.js` | Simpanan offline |
| `manifest.webmanifest`, `icons/` | Maklumat apl untuk dipasang |

## Kemas kini game

1. Salin fail game baharu ke folder ini dengan nama yang sama (contoh `ibrahim.html`).
2. Tambah 6 baris ini selepas baris `<meta name="theme-color" ...>` dalam fail itu:

   ```html
   <link rel="manifest" href="manifest.webmanifest">
   <link rel="apple-touch-icon" href="icons/icon-180.png">
   <meta name="mobile-web-app-capable" content="yes">
   <meta name="apple-mobile-web-app-capable" content="yes">
   <meta name="apple-mobile-web-app-status-bar-style" content="default">
   <script src="pwa.js" defer></script>
   ```

3. Naikkan `VERSION` dalam `sw.js` (contoh `jn2-v1` → `jn2-v2`), kemudian commit dan push. Kalau tidak, fon akan terus guna versi lama.

Nama cache bermula dengan `jn2-` supaya tidak bercampur dengan app Jejak Nabi pertama, kerana kedua-duanya di domain `firdauspeace.github.io` yang sama.

© 2026 Firdauspeace · Hak cipta terpelihara
