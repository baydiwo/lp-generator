# Rabith.app — Panduan Referensi Fitur, Gameplay & Konten (AI Brief)

Dokumen ini adalah sumber fakta resmi (**single source of truth**) untuk AI maupun kreator dalam membuat konten pemasaran, naskah video pendek (*faceless* Reels/TikTok/Shorts), *carousel* Instagram/Threads, *landing page*, maupun *copywriting upsell* tentang **Rabith.app**.

---

## 1. Ringkasan Produk

- **Nama:** **Rabith.app** (*rābiṭ* = pengikat simpul hafalan)
- **URL Produksi:** `https://rabith.bintangkuapp.com`
- **Bentuk Produk:** *Progressive Web App* (PWA) — **Offline-First**, bisa dipasang di layar utama HP (Android/iOS) tanpa perlu download di Play Store/App Store.
- **Model Bisnis:** **Sekali bayar** (*one-time purchase*, upsell melalui **Scalev**). Tanpa langganan bulanan, tanpa iklan, tanpa musik latar.
- **Ekosistem:** Produk ke-3 dalam tangga ekosistem Qur'ani keluarga (bersama **@Tasmi.app** dan **kitaba.app**).
- **Janji Utama:** Membantu penghafal Al-Qur'an menaklukkan dua titik kelemahan paling sering terjadi saat murajaah/tasmi':
  1. **Tergelincir di persimpangan ayat mirip (*mutashabihat*)**
  2. **Kaburnya ingatan posisi ayat di halaman mushaf 15 baris (*spatial recall*)**

---

## 2. Target Audiens & Persona

### Segmen Primer — Penghafal Aktif (18–45 tahun)
- **Siapa:** Santri, mahasiswa tahfidz, hafidz/hafidzah, dan dewasa yang aktif murajaah 3–30 Juz.
- **Pain point:** Sering "nyasar" dari Surah A ke Surah B pada frasa mirip, atau bingung posisi ayat di halaman kanan/kiri dan baris atas/bawah saat menyetor hafalan.
- **Fitur favorit:** *Awas Nyasar!* (Mode Cepat 5 detik), *Radar Halaman* (Mode Tasmi' *Audio-Only*), *Jembatan Balik Halaman*, *Daily Seed*.

### Segmen Sekunder — Orang Tua Muslim & Anak Tahfidz (7–14 tahun)
- **Siapa:** Orang tua (26–42 tahun) yang mendampingi anak SDIT/program tahfidz, terutama persiapan tasmi' Juz 30 & Juz 29.
- **Pain point:** Butuh alat latihan mandiri tanpa iklan, tanpa musik, ramah fokus anak, dan bisa memantau titik rawan anak.
- **Fitur favorit:** *Filter Cakupan Hafalan* (Juz 30 / Al-Baqarah / manual per surah), *Mode Santai* (tanpa timer), *Multi-Profil Keluarga* (hingga 4 profil), *Dasbor Orang Tua ber-PIN*.

---

## 3. Identitas Brand & Visual (`@rabith_app`)

- **Rasa Utama (*Feel*):** Tertantang, fokus, tenang, dan presisi — seperti melatih ketajaman ingatan di peta navigasi.
- **Gaya Bicara (*Voice*):** Pelatih ingatan yang terstruktur, lugas, sopan, dan tidak menggurui.
- **Visual Direction:** Peta jalur percabangan, simpul persimpangan, bingkai mushaf *diamond-rosette* geometris, garis tepi tajam (`1px`), kontras tinggi.
- **Palet Warna:**
  - Biru Navigasi Gelap (`#0F2537`) — struktur utama, judul, tombol aksi
  - Hijau Jalur Tepat (`#0F766E`) — jawaban benar, status *Aman*, progres selesai
  - Kuning Persimpangan (`#D97706`) — titik keputusan *mutashabihat*, status *Rawan*, timer
  - Merah Jalur Meleset (`#DC2626`) — diagnosis "Nyasar", status *Kritis*
  - Putih Kertas Peta (`#F8FAFC`) — latar baca bersih
- **Tipografi:** `Space Grotesk` (judul), `Plus Jakarta Sans` (UI/body), `JetBrains Mono` (koordinat ayat/halaman/timer), `KFGQPC Uthmanic Script HAFS` (teks Al-Qur'an), `QCF Surah Name V2` (kaligrafi nama surah).
- **Audio & Efek:** **Zero-Music & Zero-Ads**. Hanya murottal (Maher al-Muaiqly Murattal, Opus 32 kbps) dan *foley* mekanis halus (suara saklar, ketukan kayu lembut, balik kertas) yang bisa di-*mute* terpisah.

---

## 4. Daftar Lengkap Mode Gameplay & Cara Main

### 1. **Awas Nyasar!** (`/play/awas-nyasar`) — *Mode Utama*
- **Tujuan:** Melatih refleks di titik persimpangan ayat kembar (*mutashabihat*).
- **Alur Main:**
  1. Menampilkan frasa pembuka ayat Target (teks asli Hafs Uthmani **100% sinkron** dengan audio).
  2. Pengguna menekan **`Putar Sampai Simpul`** — audio murottal berjalan via Web Audio API (*fade-in/out* halus) dan otomatis **berhenti (*freeze*)** disertai *foley click* tepat di ujung frasa kembar sebelum jawaban.
  3. Muncul 2–4 kartu jalur kelanjutan ayat (`Jalur A/B/C/D`).
  4. **Mode Santai** (tanpa timer) atau **Mode Cepat** (countdown **5 detik** dengan bar kuning `#D97706`).
  5. Saat menjawab: jalur benar menyala hijau `#0F766E`, jalur salah menampilkan **`DiagnosisCard`** spesifik (*"Nyasar ke jalur lain: 2:190 → 2:244"*) beserta catatan kata pembeda & tombol **`Putar Ayat Penuh`**.
  6. Hasil otomatis dicatat ke **Dek Peta Simpul (SRS)** dan **Heatmap 114 Surah**.
- **Fakta Data:** **445** klaster persimpangan *mutashabihat* multi-cabang.

### 2. **Radar Halaman (15 Baris)** (`/play/radar-halaman`) — *Memori Spasial*
- **Tujuan:** Melatih ingatan posisi ayat di bukaan Mushaf Madinah 15 baris.
- **Alur Main:**
  1. Menampilkan **bukaan mushaf 2 halaman fisik** dengan urutan yang benar: **`[ Kiri (Genap) | Kanan (Ganjil) ]`**.
  2. Setiap halaman berisi **3 zona ketuk** (`Atas 1–5`, `Tengah 6–10`, `Bawah 11–15`) — total 6 zona sekali ketuk.
  3. Tersedia cuplikan audio **4 detik** (`Putar Cuplikan (4s)`).
  4. Tersedia toggle **`Audio-Only` (*Mode Tasmi'*)** untuk menyembunyikan nama surah & nomor ayat sampai user menjawab.
  5. Saat *reveal*: garis baris persis (**`start_line`–`end_line`**) menyala hijau, muncul *diagnosis* jarak meleset + konteks ayat tetangga di halaman yang sama, serta tombol **`Lihat Halaman Asli`**.
  6. **`Lihat Halaman Asli`** merender **100% tata letak 15 baris Mushaf al-Madinah (1441H print)** lengkap dengan:
     - Bingkai geometris *diamond-rosette* & 4 bintang sudut
     - Kaligrafi asli nama surah (`QCF Surah Name V2`) & Basmalah
     - Sorotan kata demi kata pada ayat target
     - Medalion nomor halaman (angka Arab) di tengah bawah
  7. Mendukung **streak counter** (`2x`, `3x`, ...) dan ringkasan koordinat akhir sesi.
- **Fakta Data:** **604 halaman × 15 baris** (`6.236` ayat).

### 3. **Jembatan Pembeda** (`/play/jembatan-pembeda`) — *Komparasi Ayat Kembar*
- **Tujuan:** Membandingkan 2–4 ayat kembar secara sejajar dan menandai kata pembeda (*anchor word*).
- **Alur Main:** Frasa identik ditampilkan di atas, kelanjutan masing-masing ayat tertutup sampai pengguna menekan **`Buka Kata Pembeda`**, lalu pengguna menandai **`Masih Rawan`** (masuk jadwal ulang besok) atau **`Sudah Kuat`**.

### 4. **Jembatan Balik Halaman** (`/play/balik-halaman`) — *Transisi Antar-Halaman*
- **Tujuan:** Menjaga kelancaran sambungan ketika membalik halaman mushaf (baris ke-15 → baris ke-1 halaman berikutnya).
- **Alur Main:**
  1. Menampilkan **teks Arab ayat terakhir (baris ke-15)** di halaman saat ini.
  2. Pengguna memilih **1 dari 4 teks Arab pembuka halaman berikutnya**.
  3. *Smart distractors* memprioritaskan pembuka halaman dari **surah yang sama** dan **halaman tetangga (±15)** agar tidak bisa ditebak dari nama surah saja.
- **Fakta Data:** **603 transisi pergantian halaman**.

### 5. **Tantangan Harian (*Daily Seed*)** (`/daily`) — *Kebiasaan Harian*
- **Tujuan:** Sesi singkat 3 menit untuk membangun kebiasaan murajaah harian dan *word-of-mouth*.
- **Alur Main:**
  - **5 soal seragam per hari** (generator deterministik berbasis tanggal lokal `YYYY-MM-DD`, tanpa server).
  - Terintegrasi dengan audio *freeze* dan otomatis mencatat hasil ke **Dek Peta Simpul (SRS)** serta **Heatmap**.
  - Menghasilkan **kartu skor grid hijau/merah tanpa spoiler** siap disalin & dibagikan ke WA / IG Story.

---

## 5. Fitur Pendukung, Retensi & Keluarga

| Fitur | URL Slug | Manfaat Utama |
| :--- | :--- | :--- |
| **Beranda Terstruktur** | `/` | Dikelompokkan menjadi 3 bagian: *Mulai Hari Ini*, *Mode Latihan Lainnya*, dan *Profil & Pengaturan* |
| **Setup Awal (Onboarding)** | `/onboarding` | Pilih preset *Dewasa/Santri* vs *Anak/Pemula*, *Mode Santai/Cepat*, & cakupan awal |
| **Dek Peta Simpul (SRS)** | `/dek-simpul` | Antrean ulang otomatis lokal (**hari ke-1 → 3 → 7 → 21**) dengan filter `Rawan`, `Perlu Cek`, `Aman` |
| **Peta Rawan Nyasar (Heatmap)** | `/heatmap` | Grid **114 surah** berkode warna kesehatan hafalan; ketuk surah → langsung latih titik rawan surah tersebut |
| **Multi-Profil Keluarga** | `/profiles` | 1 lisensi mendukung hingga **4 profil terpisah** (cakupan, gaya main, SRS, heatmap masing-masing) + konfirmasi hapus 2-ketuk + tombol *Ganti Email* |
| **Dasbor Orang Tua ber-PIN** | `/orang-tua` | Dilindungi PIN 4 digit (SHA-256 lokal), batas durasi sesi harian (bebas/5/10/15 mnt), & tabel **5 ayat paling sering tertukar** |
| **Filter Cakupan Hafalan** | `/settings/cakupan` | Preset *Juz 30*, *Al-Baqarah*, *MVP*, *30 Juz*, pilih manual per Juz/Surah, kotak pencarian cepat, & *sticky save bar* |
| **Manajer Audio Offline & SFX** | `/settings/audio` | Unduh/hapus cache per surah atau batch (*Unduh Semua* / *Hapus Semua* 2-ketuk), tombol *Tes* 5s, *playback rate* (`0.85x–1.25x`), & toggle *mute* SFX |
| **Tentang & Atribusi Lisensi** | `/tentang` | Atribusi **CC BY 4.0** (QUL), kredit font KFGQPC, dan transparansi privasi lokal |
| **Notifikasi Update PWA** | *(Global)* | Toast **`Pembaruan tersedia → Muat Ulang`** saat ada versi baru |
| **Aktivasi Email Pembeli** | *(Gate)* | Terhubung ke **Scalev Webhook + Cloudflare D1** — masuk cukup dengan **email pembelian** (tanpa password, tanpa OTP), lalu **100% offline** |

---

## 6. Fakta Teknis (Untuk Akurasi Konten)

- **Stack:** Vite 8, React 19, TypeScript (Strict), Tailwind CSS v4, Dexie.js 4 (IndexedDB), `vite-plugin-pwa` (Workbox).
- **Audio & Storage:** Cloudflare R2 (`audio-rabith.bintangkuapp.com`) — **114 surah format Opus 32 kbps (`~379 MB` total 30 Juz)**. *Dual-engine playback*: Web Audio API `AudioBufferSourceNode` untuk surah pendek (`< 5 MB`) dan streaming `<audio>` ObjectURL untuk surah panjang (mis. Al-Baqarah `27 MB`).
- **Backend Lisensi:** **Cloudflare Workers + Cloudflare D1** *(bukan Supabase)* — menerima webhook resmi Scalev (`X-Scalev-Hmac-Sha256`, deduplikasi `unique_id`, dukungan *out-of-order* `order.created` + `payment.received`, rate-limit per IP).
- **Privasi:** Data progres, profil, PIN orang tua, dan tantangan harian disimpan **100% lokal di perangkat pengguna**.

---

## 7. Panduan Do & Don't untuk AI Pembuat Konten

### WAJIB Dilakukan
- Tekankan solusi nyata: **"berhenti tepat di ujung frasa kembar"**, **"tampilan 15 baris asli Mushaf al-Madinah"**, **"100% offline-first"**, **"sekali bayar, nol iklan, nol musik"**.
- Gunakan contoh yang jujur & bisa diverifikasi (mis. *Al-Buruj 85:8*, *Al-Fajr 89:23*, *Asy-Syams 91:8*, *Al-Baqarah 2:261*).
- Jelaskan alur aktivasi yang mudah: **beli di Scalev → masukkan email → langsung aktif → pakai offline**.

### DILARANG Diklaim (Tidak Ada di Aplikasi)
- ❌ Jangan klaim ada **AI koreksi suara / setoran hafalan pakai mic** (fitur itu bukan bagian dari Rabith.app).
- ❌ Jangan klaim **berjalan di Supabase** (backend memakai **Cloudflare Workers + D1 + R2**).
- ❌ Jangan klaim **aplikasi langganan bulanan** atau **ada di Play Store/App Store** (ini **PWA sekali bayar**).
- ❌ Jangan gunakan narasi menghakimi atau menakut-nakuti pengguna.

---

## 8. Bank Hook & Angle Konten Siap Pakai

### Video Pendek / Faceless (15–30 detik)
1. **Hook *Awas Nyasar!*:** *"Sering mulai di Al-Buruj, tahu-tahu nyasar ke At-Tawbah? Ini cara ngelatih refleksnya dalam 5 detik."*
2. **Hook *Radar Halaman*:** *"Cuma dengar 4 detik — kamu tahu ayat ini ada di halaman kanan atau kiri? Baris atas, tengah, atau bawah?"*
3. **Hook *Balik Halaman*:** *"Hafalan paling sering putus pas balik halaman (baris 15 → baris 1). Begini cara ngebiasain otak nyambung otomatis."*
4. **Hook *Orang Tua*:** *"Tanpa iklan. Tanpa musik. Bisa jalan pas HP mode pesawat. 1 akun cukup untuk 4 profil anak di rumah."*

### Carousel / Thread Edukasi
- *"Kenapa hafal bunyi ayat saja belum cukup kalau sering tertukar di mutashabihat?"*
- *"3 titik kelemahan penghafal 30 Juz: persimpangan ayat kembar, posisi baris 15, dan transisi balik halaman."*
- *"Cara murajaah 5 menit sehari pakai Tantangan Harian (Daily Seed) + Spaced Repetition 1-3-7-21 hari."*
