# Changelog

Seluruh perubahan penting pada **Rabith.app** dicatat di dokumen ini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/) dan mengacu pada [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- **Aktivasi Email Pembeli & Scalev Webhook (`workers/api/`):**
  - Endpoint `POST /api/webhooks/scalev` dengan verifikasi `X-Scalev-Hmac-Sha256` (Base64 + hex fallback, *timing-safe*), validasi `business.test_event`, deduplikasi `unique_id`, dukungan event *out-of-order* (`order.created` + `payment.received`), dan pencabutan akses otomatis saat refund.
  - Endpoint `POST /api/license/verify` (aktivasi email saja — tanpa password, OTP, atau *magic link*), dukungan *fallback* Scalev Business API, serta batas perangkat (`license_devices`).
  - Komponen frontend `LicenseGate` yang menyimpan status aktivasi di IndexedDB agar tetap 100% *offline* setelah aktivasi pertama (rute `/tentang` tetap terbuka).
- **Notifikasi Update PWA (`ReloadPrompt`):**
  - Mengubah strategi `vite-plugin-pwa` ke `registerType: 'prompt'` dengan `cleanupOutdatedCaches: true`.
  - Toast **`Pembaruan tersedia → Muat Ulang`** dengan pengecekan berkala (30 menit) dan saat tab kembali aktif (`visibilitychange`).
- **Audit UX, A11y & Mobile:**
  - Global `:focus-visible` ring tajam dan dukungan safe-area iOS (`pb-safe-main`, `bottom-safe-toast`).
  - Pencarian cepat surah (nama Latin/nomor/Arab) dan *sticky bottom save bar* di `/settings/cakupan`.
  - Konfirmasi hapus 2-ketuk inline (*"Yakin?"*) pada `/profiles` (hapus profil & ganti email lisensi) dan `/settings/audio` (*Hapus Semua*).
  - Empty state informatif saat filter tab `/dek-simpul` kosong.
  - `<label>` aksesibel & submit tombol Enter pada form PIN `/orang-tua` serta tombol *Kunci Dasbor*.
- **Dokumentasi Konten AI:** Menambahkan `docs/rabith_content_reference.md` berisi ringkasan seluruh fitur, mode gameplay, fakta teknis, panduan Do/Don't, dan *hook* konten.

### Changed
- **Reorganisasi Beranda (`/`):** Dikelompokkan menjadi 3 bagian jelas (*Mulai Hari Ini*, *Mode Latihan Lainnya*, dan *Profil & Pengaturan*) dengan kartu metrik yang langsung menuju `/dek-simpul` dan `/heatmap`.
- **Upgrade `Balik Halaman` (`/play/balik-halaman`):** Menampilkan teks Arab asli akhir halaman (baris 15) dan 4 pilihan teks Arab pembuka halaman berikutnya dengan *smart distractors* (prioritas surah sama & halaman ±15) serta pencatatan durasi sesi nyata.
- **Sinkronisasi `Daily Seed` (`/daily`):** Setiap jawaban kini otomatis tercatat ke **Dek Peta Simpul (SRS)** dan **Heatmap 114 Surah** dengan durasi sesi sebenarnya.

### Security
- Menambahkan tabel `rate_limits` di Cloudflare D1 dan pembatasan **15 percobaan / 10 menit per IP** (`429` + `Retry-After`) pada `POST /api/license/verify`.
- Memvalidasi JSON request (`400` bila rusak) dan `deviceFingerprint` string minimal 8 karakter.
- Memverifikasi kecocokan email persis (`normalizeEmail`) pada fallback lookup Scalev Business API.
- Memperketat header CORS agar `Access-Control-Allow-Origin` hanya dikirim untuk origin terdaftar.
- Memperbaiki *memory/listener leak* pada `ReloadPrompt` dengan cleanup `clearInterval` & `removeEventListener`.

## [1.1.0] - 2026-12-23

### Added
- **Rilis Produksi Perdana** di `https://rabith.bintangkuapp.com` (Cloudflare Workers Static Assets + SPA fallback).
- **Infrastruktur Cloudflare:**
  - Bucket R2 `rabith-storage` (`audio-rabith.bintangkuapp.com`) berisi 114 surah format **Opus 32 kbps** (`~379 MB`) dengan kebijakan CORS aktif.
  - Database Cloudflare D1 `rabith-db` dan Worker API `rabith-api`.
- **Mode Gameplay Lengkap (Fase 1–3):**
  - *Awas Nyasar!* (`/play/awas-nyasar`) dengan audio *switch-track freeze*, Mode Santai vs Mode Cepat (5s), dan `DiagnosisCard`.
  - *Radar Halaman* (`/play/radar-halaman`) dengan bukaan fisik 2 halaman (`Kiri | Kanan`), sorotan baris persis, toggle `Audio-Only` (*Mode Tasmi'*), *streak counter*, konteks tetangga, dan tampilan **15 baris asli Mushaf al-Madinah** (`MushafPageFrame`) berbingkai *diamond-rosette* + font kaligrafi `surah-name-v2.woff2`.
  - *Jembatan Pembeda* (`/play/jembatan-pembeda`) untuk membandingkan ayat kembar & menandai kata pembeda.
  - *Jembatan Balik Halaman* (`/play/balik-halaman`) untuk melatih 603 transisi pergantian halaman.
  - *Tantangan Harian / Daily Seed* (`/daily`) deterministik berbasis tanggal lokal + kartu skor grid siap salin.
- **Fitur Retensi, Keluarga & Pengaturan:**
  - *Dek Peta Simpul SRS* (`/dek-simpul`, interval 1/3/7/21 hari).
  - *Peta Rawan Nyasar* (`/heatmap`, 114 surah).
  - *Multi-Profil Keluarga* (`/profiles`, hingga 4 profil lokal).
  - *Dasbor Orang Tua ber-PIN* (`/orang-tua`, SHA-256 lokal, batas durasi sesi, 5 ayat tersering tertukar).
  - *Filter Cakupan Hafalan* (`/settings/cakupan`), *Manajer Audio Offline per Surah & Batch* (`/settings/audio`), *Onboarding* (`/onboarding`), dan *Tentang & Atribusi Lisensi* (`/tentang`).
- **Asset Pipeline & Branding:**
  - Script `scripts/build-qul-data.py` untuk menghasilkan JSON statis QUL (`quran_metadata.json`, `quran_verses.json`, `mutashabihat_junctions.json`, `mushaf_layout_v4.json`, `mushaf_lines_juz_1..30.json`, `audio_segments_juz_1..30.json`).
  - Script `scripts/convert-audio-opus.sh` (MP3 → Opus 32 kbps) dan konfigurasi CORS `docs/r2-cors.json`.
  - Logo resmi `Rabith.app` (`docs/logo.svg` → `public/favicon.svg` & `src/assets/logo.svg`).

### Fixed
- Memperbaiki teks prompt `mutashabihat_junctions.json` (contoh: `Al-Buruj 85:8`) dengan menyimpan `prompt_uthmani` milik ayat target sendiri agar sinkron kata-demi-kata dengan audio.
- Memperbaiki `EncodingError: Unable to decode audio data` pada surah panjang (`002.opus` `27 MB`) dengan *dual-engine playback* (`AudioBufferSourceNode` untuk `< 5 MB`, streaming `<audio>` ObjectURL untuk `≥ 5 MB`).
- Menambahkan `navigateFallbackDenylist` (`/^\/audio\//`, `/^\/data\//`) di Workbox agar Service Worker tidak mencegat file audio/JSON.
- Menghapus *scrollbar* horizontal pada baris mushaf 15 baris di layar mobile sempit.
- Menambahkan *tail trim* (`80 ms`) dan *fade-out* (`60 ms`) di `audioSync.ts` agar konsonan awal kata jawaban tidak bocor di persimpangan rapat.
- Membersihkan file sisa template Vite yang tidak terpakai (`frame.jpg`, `hero.png`, `react.svg`, `vite.svg`).
