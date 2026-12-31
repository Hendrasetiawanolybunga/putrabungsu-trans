# Putra Bungsu Trans

Website landing page mobile-first untuk layanan travel reguler **Pekalongan ⇄ Jakarta** (Door-to-Door), carter/drop-off, dan kirim paket.

## Fitur Utama

- **Desain Mobile-First**: Dioptimalkan untuk layar `360px`–`430px` tanpa horizontal overflow, dengan tema Navy Blue & aksen Amber/Gold.
- **Katalog Armada & Filter**: 5 armada unik (*New Avanza*, *Calya*, *Luxio*, *Avanza Veloz*, dan *Toyota Hiace*) dengan filter kategori (`Semua`, `Reguler`, `Hiace`) serta modal detail armada.
- **Form Booking Terintegrasi WhatsApp**: Tombol `Pilih Armada` otomatis menyinkronkan pilihan ke form booking, dan pengiriman form langsung mengarahkan ke WhatsApp (`https://wa.me/6285293598919?text=...`).
- **Informasi Layanan**: Keunggulan 2×2, 3 langkah pemesanan, FAQ accordion, footer dengan tautan Instagram (`@putrabungsu_trans`), serta floating bottom CTA di mobile.
- **Zero-Config**: Dibangun dengan HTML5, Tailwind CSS (CDN), dan Vanilla JavaScript murni — siap deploy langsung ke Vercel atau hosting statis lainnya.

## Struktur Proyek

```text
putrabungsu-trans/
├── index.html          # Halaman utama & markup komponen
├── styles.css          # Styling kustom & animasi
├── app.js              # Data armada, filter, modal, FAQ, & integrasi WhatsApp
├── assets/
│   └── images/         # Folder aset gambar armada (opsional)
├── .gitignore
└── README.md
```

## Cara Menjalankan Secara Lokal

Buka langsung `index.html` di browser, atau jalankan server statis lokal:

```bash
npx serve .
```
