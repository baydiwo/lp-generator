# Product Requirements Document (PRD) & Skema Data: Rabith.app

**Versi Dokumen:** 1.0  
**Produk:** Rabith.app (Progressive Web App — *Offline-First*)  
**Model Bisnis:** Produk Digital Sekali Bayar (D2C Indonesia & Global)  
**Posisi Ekosistem:** Produk ke-3 dalam Tangga Ekosistem Qur'ani Keluarga (bersama **@Tasmi.app** dan **kitaba.app**)  
**Identitas Visual:** `@rabith_app`

---

## BAGIAN 1: PRODUCT REQUIREMENTS DOCUMENT (PRD)

### 1. Ringkasan Eksekutif & Visi Produk

**Rabith.app** (*rābiṭ* = pengikat simpul hafalan) adalah aplikasi PWA latihan ketajaman hafalan Al-Qur'an 30 Juz yang dirancang khusus untuk menaklukkan dua titik kelemahan paling umum penghafal: **tergelincir di persimpangan ayat mirip (*mutashabihat*)** dan **kaburnya ingatan posisi halaman mushaf (*spatial recall*)**.

Berbeda dari aplikasi kuis Al-Qur'an konvensional yang bergantung pada bank soal manual atau koreksi suara AI berbiaya server tinggi, Rabith.app menyilangkan tiga lapisan data **Quranic Universal Library (QUL)**—klaster *mutashabihat*, tata letak 604 halaman Mushaf Madinah 15 baris (`KFGQPC V4 Layout`), dan *timestamp* audio per kata (`Audio Segments`)—secara deterministik di sisi klien (*client-side*). Hasilnya adalah lebih dari **8.000+ unit latihan unik** yang berjalan 100% *offline*, bebas iklan, bebas musik, dan nol biaya API AI bulanan.

#### Identitas Brand & Pengalaman (`@rabith_app`)
* **Rasa Utama (*Feel*):** Tertantang—seperti sedang melatih ketajaman ingatan secara presisi.
* **Dunia Visual:** Peta navigasi jalur, diagram simpul percabangan ayat, penanda halaman mushaf 15 baris, dan kartu latihan bergrid rapi dengan kontras tajam.
* **Gaya Bicara (*Voice*):** Pelatih ingatan yang terstruktur, teliti, lugas, dan menjaga konsentrasi pengguna tanpa menggurui.
* **Palet Warna:**
  * **Primary:** `#0F2537` (*Biru Navigasi Gelap* — struktur utama, latar fokus)
  * **Secondary:** `#0F766E` (*Hijau Jalur Tepat* — jalur benar, status hafalan kuat)
  * **Accent:** `#D97706` (*Kuning Persimpangan* — titik keputusan *mutashabihat*, peringatan)
  * **Background:** `#F8FAFC` (*Putih Kertas Peta* — bidang baca bersih)
* **Tipografi:** `Space Grotesk` (Heading), `Plus Jakarta Sans` (Body), `JetBrains Mono` (Koordinat halaman/surah/timer), serta `KFGQPC Uthmanic Script HAFS` (Teks Arab Mushaf).

---

### 2. Masalah yang Diselesaikan & Proposisi Nilai

| Masalah Penghafal di Lapangan | Keterbatasan Solusi Saat Ini | Solusi Rabith.app |
| :--- | :--- | :--- |
| **Tergelincir di ayat kembar (*mutashabihat*):** Memulai ayat di Surah A, namun tanpa sadar melenceng ke ujung ayat di Surah B. | Buku/aplikasi *mutashabihat* hanya berupa daftar perbandingan teks pasif; tidak melatih refleks saat membaca atau mendengar bacaan. | **Mode "Awas Nyasar!":** Audio murottal otomatis terjeda persis di ujung frasa kembar dan memaksa pengguna memilih percabangan jalur yang tepat disertai diagnosis spesifik. |
| **Lupa posisi ayat di halaman mushaf:** Hafal bunyi ayat, tetapi bingung posisinya di halaman kanan/kiri atau baris atas/bawah saat tasmi'. | Aplikasi mushaf digital hanya untuk membaca; belum ada alat latih memori spasial 604 halaman. | **Mode "Radar Halaman":** Siluet bukaan mushaf 15 baris tanpa teks yang melatih ketepatan menebak halaman kanan/kiri hingga zona baris dari cuplikan audio 3–4 detik. |
| **Bosan dan tidak tahu bagian mana yang rawan lupa:** Murajaah dilakukan rata dari awal, sementara titik rawan terus berulang. | Tidak ada pemetaan otomatis ayat mana yang paling sering tertukar dan penjadwalan ulangnya. | **Dek Peta Simpul (*Spaced Repetition*)** dan **Peta Rawan Nyasar (*Heatmap*)** yang otomatis merekam kesalahan dan menjadwalkan latihan ulang di hari ke-1, ke-3, ke-7, dan ke-21. |
| **Distraksi iklan, musik, dan biaya langganan:** Orang tua dan penghafal enggan memakai aplikasi gratis penuh iklan atau langganan bulanan. | Mayoritas aplikasi modern memakai *subscription* atau iklan *banner/pop-up*. | **Sekali bayar**, *zero-ads*, *zero-music* (hanya murottal + *foley* mekanis halus), *offline-first* (jalan di *Airplane Mode*), dan 1 akun untuk hingga 4 profil keluarga. |

---

### 3. Target Pengguna & Persona

#### Segmen Primer (Potensi Pemakaian Harian / DAU Tinggi)
* **Penghafal Aktif 3–30 Juz (Santri, Mahasiswa Tahfidz, Dewasa 18–45 Tahun):**
  * **Kebutuhan:** Menjaga hafalan agar tidak "nyasar" saat menyetor hafalan atau murajaah mandiri dalam sesi singkat 5–10 menit sebelum/sesudah tilawah.
  * **Mode Favorit:** Mode Cepat (timer 5 detik), Awas Nyasar!, Radar Halaman, Jembatan Balik Halaman, dan Tantangan Harian.

#### Segmen Sekunder (Potensi Cross-Sell Ekosistem & Pemakaian 2–4x/Minggu)
* **Orang Tua Muslim (Usia 26–42 Tahun) & Anak SDIT / Program Tahfidz (Usia 7–14 Tahun):**
  * **Kebutuhan:** Melanjutkan proses belajar setelah anak lancar murajaah dasar di **@Tasmi.app** atau menulis di **kitaba.app**, terutama persiapan ujian tasmi' Juz 30–Juz 29.
  * **Mode Favorit:** Filter Cakupan Hafalan (khusus Juz 30/surah yang sudah dihafal), Mode Santai (tanpa timer), Multi-Profil Keluarga, dan Dasbor Orang Tua ber-PIN.

---

### 4. Cakupan Konten & Kepatuhan Lisensi QUL

| Kategori Konten | Basis Data QUL | Volume Konten (30 Juz) | Struktur Progresi |
| :--- | :--- | :--- | :--- |
| **1. "Awas Nyasar!"** (*Audio Switch-Track*) | Klaster *Mutashabihat* (algoritma *n-gram* ≥3 kata dari teks KFGQPC) + `Audio Segments` | **1.000 – 2.000+ skenario persimpangan** | Per 30 Juz, per 114 Surah, dan Klaster Rawan (*Kisah Nabi Musa*, *Bani Israil*, *Surga/Neraka*) |
| **2. "Radar Halaman"** (*Mushaf Spatial Recall*) | `KFGQPC V4 Layout` (604 hal × 15 baris) + `Audio Segments` | **6.236 titik koordinat ayat** di **604 halaman** (302 bukaan) | Bertahap: Kanan/Kiri → + Zona Baris → Nomor Halaman persis |
| **3. "Jembatan Pembeda"** (*Anchor-Word Diff*) | Perbandingan *diff* kata antar-ayat dalam satu grup *mutashabihat* | **500 – 1.500+ kartu komparasi** | Otomatis terhubung ke Dek Peta Simpul (*Spaced Repetition*) |
| **4. "Jembatan Balik Halaman"** *(Bonus)* | Deteksi transisi baris ke-15 ke baris ke-1 halaman berikutnya di `V4 Layout` | **603 transisi pergantian halaman** | Dikelompokkan per Juz (20 transisi per Juz) |
| **5. Tantangan Harian** (*Daily Seed*) | Generator deterministik berbasis tanggal lokal (tanpa server) | **365 tantangan/tahun** (tak terbatas) | 5 soal campuran seragam per hari untuk seluruh pemain |

#### Kepatuhan Lisensi Komersial Data QUL
* **Wajib Pakai (Lisensi Hijau):** Teks & font `KFGQPC Mushaf al-Madinah` (dilarang memodifikasi *glyph* font), `KFGQPC V4 Layout` & `Quran Metadata` (**CC BY 4.0** dengan atribusi ke halaman lisensi QUL), serta audio Qari resmi **KFGQPC Madinah** (Maher al-Muaiqly, Ali al-Huthaify, Muhammad Ayyub, Khalid al-Muhanna, Ibrahim al-Akhdar).
* **Strategi Bersih Mutashabihat:** Peta frasa kembar dibangkitkan secara algoritmik (*n-gram* ≥3 kata + kemiripan morfologi ringan) langsung dari teks KFGQPC berlisensi bersih saat *build-time*.
* **Dilarang Masuk Build Komersial:** Dataset berstatus *All Rights Reserved*, *personal use*, atau *non-commercial* (misal `Indonesian WBW` resource 96, `Al-Husary Murattal` resource 199, dan terjemahan `Tanzil` resource 232).

---

### 5. Peta Fitur & Rilis Bertahap (Phased Roadmap)

#### FASE 1 — MVP Validasi Pasar (Minggu 1–2)
**Cakupan:** Juz 30 + Surah Al-Baqarah.  
**Tujuan:** *Vertical slice* playable untuk uji 3 video *faceless* organik dan validasi *Early Bird / Pre-Order*.

| ID | Fitur Fase 1 (MVP) | Spesifikasi Fungsional & Kriteria Penerimaan |
| :--- | :--- | :--- |
| **F1.1** | **Engine "Awas Nyasar!"** | Audio murottal berjalan dengan *word-level highlight*, otomatis *freeze* tepat di `timestamp_to` ujung frasa kembar (*foley* bunyi *click*), memunculkan 2–4 cabang jalur kelanjutan ayat. Jawaban salah memunculkan **Kartu Diagnosis** spesifik (*"Nyasar dari Al-Baqarah:190 ke Al-Baqarah:244"*); jawaban benar menyalakan jalur `#0F766E` dan melanjutkan audio. |
| **F1.2** | **Filter Cakupan Hafalan** | Pengguna mencentang Juz/Surah yang *sudah* dihafal. Soal hanya keluar dari cakupan terpilih. Tersedia preset *"Juz 30 Saja"*, *"Al-Baqarah"*, dan *"Pilih Surah Manual"*. |
| **F1.3** | **Mode Santai vs. Mode Cepat** | **Mode Santai:** Tanpa timer (ramah anak/pemula). **Mode Cepat:** Timer **5 detik** di persimpangan dengan *progress bar* `#D97706`. |
| **F1.4** | **Manajer Unduhan Audio *Offline* per Juz** | Unduh & simpan audio Opus 32 kbps per Juz ke *Cache API* (dari Cloudflare R2) dengan indikator ukuran transparan & tombol hapus *cache*. Lolos uji *Airplane Mode* 100%. |
| **F1.5** | **Desain Audio *Zero-Music* & *Zero-Ads*** | Tanpa musik dan iklan. Hanya murottal + *foley* mekanis halus (suara *switch* rel, ketukan, kertas) dengan kontrol *mute SFX* terpisah. |

#### FASE 2 — v1.0 Full Release 30 Juz (Minggu 3–6)
**Cakupan:** 30 Juz Lengkap (6.236 ayat, 604 halaman).  
**Tujuan:** Membuka nilai jual penuh harga sekali bayar, retensi *spaced repetition*, dan fitur keluarga.

| ID | Fitur Fase 2 (v1.0 Full) | Spesifikasi Fungsional & Kriteria Penerimaan |
| :--- | :--- | :--- |
| **F2.1** | **Engine "Radar Halaman"** | Siluet bukaan Mushaf 15 baris tanpa teks; cuplikan audio 3–4 detik; pemain mengetuk Kanan/Kiri → Zona Baris (Atas/Tengah/Bawah) → Nomor Halaman. Menampilkan ayat asli di koordinat sebenarnya + skor *Spatial Accuracy*. |
| **F2.2** | **Engine "Jembatan Pembeda"** | Menampilkan 2–3 ayat kembar sejajar, kata identik diredupkan, pemain mengetuk 1–2 kata pembeda (*anchor word*), lalu tersimpan ke Dek Peta Simpul. |
| **F2.3** | **Dek Peta Simpul (*SRS*)** | Setiap kesalahan otomatis masuk antrean pengulangan deterministik lokal: **Hari ke-1 → Hari ke-3 → Hari ke-7 → Hari ke-21** dengan status *Rawan* (`#D97706`) → *Perlu Cek* → *Aman* (`#0F766E`). |
| **F2.4** | **Peta Rawan Nyasar (*Heatmap*)** | Grid 30 Juz / 114 Surah berkode warna (Hijau/Kuning/Merah/Abu-abu). Ketuk surah merah/kuning langsung membuka sesi *"Latih Titik Rawan Surah Ini"*. |
| **F2.5** | **Multi-Profil Keluarga (Hingga 4 Profil)** | 1 lisensi mendukung hingga 4 profil terpisah dengan filter cakupan, gaya main, SRS, dan *heatmap* masing-masing di IndexedDB. |
| **F2.6** | **Dasbor Orang Tua / Guru ber-PIN** | Dilindungi PIN 4 digit; menampilkan progres mingguan, 5 ayat paling sering tertukar, pengatur cakupan hafalan anak, dan batas durasi sesi (~10 menit). |

#### FASE 3 — v1.1 Expansion & Growth Loop (Pasca-Rilis v1.0)
**Tujuan:** Mendorong *daily habit*, *word-of-mouth*, dan kedalaman latihan untuk *Hafidz/Santri*.

| ID | Fitur Fase 3 (v1.1) | Spesifikasi Fungsional & Kriteria Penerimaan |
| :--- | :--- | :--- |
| **F3.1** | **Mode "Jembatan Balik Halaman"** | Melatih 603 transisi baris ke-15 ke baris ke-1 halaman berikutnya (20 transisi per Juz). |
| **F3.2** | **Tantangan Harian (*Daily Seed*) & Kartu Skor** | 5 soal campuran seragam per hari berbasis tanggal lokal (tanpa server), selesai ~3 menit, menghasilkan kartu skor grid tanpa *spoiler* siap bagikan ke WA/IG Story. |
| **F3.3** | **Peralihan Qari & Kecepatan Bacaan** | Pilihan Qari berlisensi KFGQPC Madinah + pengatur tempo (`0.85x`, `1.0x`, `1.15x`, `1.25x`) dengan *pitch preservation*. |

---

### 6. Arsitektur Teknis, Bisnis & Metrik Ringkas

* **Tech Stack:** Vite + React (TypeScript) / Next.js App Router, Tailwind CSS, `vite-plugin-pwa` (Workbox), **Dexie.js (IndexedDB)**, **Cache API**, Web Audio API (`requestAnimationFrame` sync), **Cloudflare R2** (Audio Opus 32 kbps, $0 *egress*), dan **Cloudflare D1** (Validasi Lisensi Magic Link).
* **Pricing:** Cross-Sell (`Tasmi`/`Kitaba`) **Rp 79.000** | Early Bird **Rp 89.000–Rp 99.000** | Normal Full 30 Juz **Rp 129.000–Rp 149.000** | Bundle 3 Aplikasi **Rp 249.000** | Global **$14–$19**.
* **KPI Utama:** *VV >75%* organik ≥20–25%, 30–50 pembeli Early Bird (Gate validasi), *Session Completion Rate* ≥75%, *Refund Rate* <3%, *Offline Failure Rate* 0%.

---

## BAGIAN 2: SKEMA DATA JSON (STATIC BUNDLES — READ-ONLY)

Seluruh file JSON di bawah ini dibangkitkan saat *build-time* dari data QUL berlisensi bersih, dikompresi dengan Brotli/Gzip (< 1,5 MB total untuk teks + tata letak + indeks), dan dimuat ke perangkat agar 100% *offline*.

### 1. `mutashabihat_junctions.json` (Basis Soal "Awas Nyasar!" & "Jembatan Pembeda")
Setiap objek merepresentasikan satu **titik persimpangan (simpul)** tempat 2 atau lebih ayat berbagi frasa identik sebelum bercabang.

```json
{
  "version": "1.0.0",
  "junctions": [
    {
      "id": "jnc_0001",
      "cluster_tag": "perintah_umum",
      "shared_phrase_uthmani": "وَقَاتِلُوا فِي سَبِيلِ اللَّهِ",
      "shared_word_count": 4,
      "difficulty": 2,
      "branches": [
        {
          "verse_key": "2:190",
          "surah_id": 2,
          "ayah_number": 190,
          "juz_number": 2,
          "page_number": 29,
          "freeze_after_word_index": 4,
          "continuation_uthmani": "الَّذِينَ يُقَاتِلُونَكُمْ وَلَا تَعْتَدُوا",
          "anchor_word_indices": [5, 6],
          "diff_note": "Lanjutan di 2:190 langsung menyebut 'الَّذِينَ يُقَاتِلُونَكُمْ'."
        },
        {
          "verse_key": "2:244",
          "surah_id": 2,
          "ayah_number": 244,
          "juz_number": 2,
          "page_number": 39,
          "freeze_after_word_index": 4,
          "continuation_uthmani": "وَاعْلَمُوا أَنَّ اللَّهَ سَمِيعٌ عَلِيمٌ",
          "anchor_word_indices": [5],
          "diff_note": "Lanjutan di 2:244 langsung ditutup dengan 'وَاعْلَمُوا أَنَّ اللَّهَ'."
        }
      ]
    }
  ]
}
```

### 2. `mushaf_layout_v4.json` (Basis Soal "Radar Halaman" & "Jembatan Balik Halaman")
Diambil dari `KFGQPC V4 Layout` (604 halaman × 15 baris). Disimpan ramping per halaman agar mudah merender siluet 15 baris tanpa memuat teks penuh.

```json
{
  "version": "1.0.0",
  "mushaf": "KFGQPC_V4_15_LINES",
  "pages": {
    "29": {
      "page_number": 29,
      "side": "right",
      "juz_number": 2,
      "verses": [
        {
          "verse_key": "2:187",
          "surah_id": 2,
          "start_line": 1,
          "end_line": 6,
          "zone": "top"
        },
        {
          "verse_key": "2:190",
          "surah_id": 2,
          "start_line": 13,
          "end_line": 15,
          "zone": "bottom"
        }
      ],
      "page_turn_transition": {
        "last_verse_key": "2:190",
        "next_page_number": 30,
        "next_first_verse_key": "2:191"
      }
    }
  }
}
```

### 3. `audio_segments_juz_{N}.json` (Sinkronisasi Kata & Titik *Freeze* Presisi)
Dipisah per Juz (`audio_segments_juz_30.json`, dst.) dan diunduh bersamaan dengan file audio Opus per Juz agar ukuran *bundle* awal tetap ringan.

```json
{
  "qari_id": "kfgqpc_huthaify",
  "juz_number": 2,
  "audio_base_path": "/r2/audio/kfgqpc_huthaify/juz_02/",
  "verses": {
    "2:190": {
      "audio_file": "002190.opus",
      "duration_ms": 11420,
      "segments": [
        [1, 0, 1240],
        [2, 1240, 1680],
        [3, 1680, 2410],
        [4, 2410, 3150],
        [5, 3150, 4120]
      ]
    }
  }
}
```
> **Format `segments`:** `[word_index, timestamp_from_ms, timestamp_to_ms]`.  
> Saat menjalankan **Awas Nyasar!**, mesin audio memantau `audio.currentTime * 1000` via `requestAnimationFrame` dan langsung memanggil `audio.pause()` tepat ketika mencapai `timestamp_to_ms` dari `freeze_after_word_index`.

---

## BAGIAN 3: SKEMA INDEXEDDB (DEXIE.JS — CLIENT-SIDE STATE)

Seluruh data pengguna, multi-profil keluarga, riwayat *spaced repetition*, *heatmap*, dan status unduhan audio *offline* disimpan secara lokal di **IndexedDB** menggunakan **Dexie.js**.

### 1. Definisi Tabel & Indeks Dexie.js (`db.ts`)

```typescript
import Dexie, { type Table } from 'dexie';

export interface Profile {
  id?: number;
  name: string;
  preset: 'adult_santri' | 'child_student';
  playMode: 'relaxed' | 'fast';           // Santai (tanpa timer) vs Cepat (5 detik)
  selectedJuz: number[];                  // Contoh: [30] atau [1, 2, 30]
  selectedSurahs: number[];               // Filter granular per surah (1..114)
  dailySessionLimitMin: number;           // Default: 10 menit untuk anak, 0 (bebas) dewasa
  createdAt: number;
}

export interface SimpulSRS {
  id: string;                             // Composite key: `${profileId}_${junctionId}_${verseKey}`
  profileId: number;
  junctionId: string;                     // Referensi ke mutashabihat_junctions.json
  verseKey: string;                       // Contoh: "2:190"
  surahId: number;
  juzNumber: number;
  status: 'rawan' | 'perlu_cek' | 'aman'; // #D97706 (rawan) -> #0F766E (aman)
  intervalDays: number;                   // 1 -> 3 -> 7 -> 21
  nextReviewAt: number;                   // Unix timestamp (ms)
  mistakeCount: number;
  streakCount: number;
  lastConfusedWith?: string;              // Contoh: "2:244" (untuk Kartu Diagnosis & Dasbor)
  updatedAt: number;
}

export interface SurahHeatmap {
  id: string;                             // Composite key: `${profileId}_${surahId}`
  profileId: number;
  surahId: number;
  juzNumbers: number[];
  totalAttempts: number;
  correctAttempts: number;
  rawanCount: number;                     // Jumlah simpul berstatus 'rawan' di surah ini
  healthStatus: 'untested' | 'strong' | 'warning' | 'critical';
  lastPracticedAt: number;
}

export interface SessionLog {
  id?: number;
  profileId: number;
  mode: 'awas_nyasar' | 'radar_halaman' | 'jembatan_pembeda' | 'balik_halaman' | 'daily_seed';
  totalQuestions: number;
  correctCount: number;
  avgResponseMs: number;
  durationSec: number;
  completedAt: number;
}

export interface DownloadedJuz {
  id: string;                             // Composite key: `${qariId}_juz_${juzNumber}`
  qariId: string;
  juzNumber: number;
  sizeBytes: number;
  verseCount: number;
  downloadedAt: number;
  status: 'downloading' | 'ready' | 'error';
}

export interface DailyChallengeRecord {
  id: string;                             // Composite key: `${profileId}_${YYYY-MM-DD}`
  profileId: number;
  dateKey: string;                        // Format lokal: "2026-12-23"
  results: ('correct' | 'wrong')[];       // Panjang 5 untuk grid kartu skor shareable
  score: number;                          // 0..5
  completedAt: number;
}

export interface AppSettings {
  key: string;                            // Singleton key: "global"
  licenseEmail?: string;
  licenseVerifiedAt?: number;
  activeProfileId?: number;
  parentPinHash?: string;                 // SHA-256 hash PIN 4 digit Dasbor Orang Tua
  activeQariId: string;                   // Default: "kfgqpc_huthaify"
  playbackRate: 0.85 | 1.0 | 1.15 | 1.25;
  sfxEnabled: boolean;                    // Foley mekanis (zero-music)
}

export class RabithDatabase extends Dexie {
  profiles!: Table<Profile, number>;
  simpulSRS!: Table<SimpulSRS, string>;
  surahHeatmap!: Table<SurahHeatmap, string>;
  sessionLogs!: Table<SessionLog, number>;
  downloadedJuz!: Table<DownloadedJuz, string>;
  dailyChallenges!: Table<DailyChallengeRecord, string>;
  appSettings!: Table<AppSettings, string>;

  constructor() {
    super('RabithAppDB');

    this.version(1).stores({
      profiles: '++id, preset, createdAt',
      simpulSRS: 'id, profileId, [profileId+status], [profileId+nextReviewAt], [profileId+surahId], juzNumber',
      surahHeatmap: 'id, profileId, [profileId+healthStatus], surahId',
      sessionLogs: '++id, profileId, mode, completedAt',
      downloadedJuz: 'id, qariId, juzNumber, status',
      dailyChallenges: 'id, profileId, dateKey',
      appSettings: 'key'
    });
  }
}

export const db = new RabithDatabase();
```

### 2. Contoh Query Cepat (< 10 ms *Offline*)

```typescript
// 1. Ambil daftar simpul yang jatuh tempo hari ini untuk Dek Peta Simpul
export async function getDueSimpul(profileId: number) {
  const now = Date.now();
  return db.simpulSRS
    .where('[profileId+nextReviewAt]')
    .between([profileId, 0], [profileId, now])
    .toArray();
}

// 2. Ambil 5 ayat paling sering tertukar untuk Dasbor Orang Tua ber-PIN
export async function getTop5RawanAyat(profileId: number) {
  const all = await db.simpulSRS
    .where('profileId')
    .equals(profileId)
    .toArray();

  return all
    .sort((a, b) => b.mistakeCount - a.mistakeCount)
    .slice(0, 5);
}
```