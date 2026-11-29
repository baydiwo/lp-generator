# OFFER.md — BintangMatika (Hormozi Offer Architecture v2.0)

## 1. Business Snapshot
- **What the business does:** Menyediakan aplikasi web (PWA) latihan matematika SD dari keluarga `bintangku.app` bernama **BintangMatika** yang membuat anak berlatih mandiri ~10 menit sehari lewat mini game, dengan penjelasan spesifik di setiap jawaban salah.
- **What is being sold:** Akses seumur hidup **1 kelas pilihan** (Kelas 3 SD atau Kelas 4 SD) di BintangMatika, lengkap dengan peta "Perjalanan Bintang", 8 mini game (+ game menyusul di aplikasi yang sama), grafik progres per bab untuk Ayah Bunda, serta **hak diskon 50% untuk pembelian kelas berikutnya (Rp72.000/kelas)**.
- **Current stage:** Siap jual via Scalev (`https://bintangku.scalev.id/bintangmatika`) dengan aset visual & video preview Shorts aktif; testimoni asli orang tua masih dalam tahap pengumpulan.
- **Main channel:** Paid ads / trafik dingin (Meta Ads) menuju Scalev Custom HTML Landing Page.

---

## 2. Target Market
- **Market:** Pendidikan anak / pendampingan belajar matematika SD di Indonesia.
- **Segment:** Orang tua (sapaan: **Ayah Bunda**) yang memiliki anak di **Kelas 3 atau Kelas 4 SD** (Kurikulum Merdeka) dan sibuk bekerja sehingga sulit menemani latihan soal setiap malam.
- **Why this segment:** Kelas 3–4 adalah fase transisi krusial (perkalian/pembagian bersisa, satuan ukur, pecahan, desimal, luas/volume). Rasa sakitnya hadir **setiap minggu** saat PR dan ulangan, sementara orang tua sudah terbiasa membayar untuk alat bantu belajar anak.

---

## 3. Ideal Customer Avatar
- **One-sentence avatar:** Ayah atau Bunda bekerja dengan anak kelas 3–4 SD yang ingin anaknya rutin latihan matematika 10 menit sehari secara mandiri tanpa drama, tanpa dikejar timer, dan tanpa harus jadi guru dadakan tiap malam.
- **Current situation:** Pulang kerja capek, malam masih harus mengecek PR anak. Anak sering bosan atau tegang saat disuruh latihan soal di buku/LKS.
- **Pain points:**
  1. Anak sering salah, tetapi latihan biasa hanya memberi tanda silang tanpa menjelaskan *kenapa* salah.
  2. Latihan berwaktu (timer) membuat anak tegang dan mudah menyerah.
  3. LKS/lembar soal terasa monoton — anak cepat bosan lalu mencari alasan berhenti.
  4. Ayah Bunda tidak tahu persis bab mana yang masih lemah untuk dibantu duluan.
- **Failed attempts:** Membeli buku/LKS soal (menumpuk tidak dikerjakan), aplikasi drill berwaktu (anak stres), atau mengajari sendiri tiap malam (berakhir capek dan emosi).
- **Desired outcome:** Anak membuka misi harian 10 menit sendiri, mengerti letak kesalahannya tanpa harus terus ditunggui, dan Ayah Bunda langsung tahu bab mana yang perlu ditemani lewat grafik per bab.

---

## 4. Dream Outcome
- **Primary outcome:** Rutinitas latihan matematika mandiri 10 menit sehari lewat mini game untuk 1 tingkat kelas penuh, dengan penjelasan kesalahan yang tepat sasaran.
- **Emotional outcome:** Malam hari di rumah terasa jauh lebih ringan — tidak ada lagi drama "jadi guru dadakan" atau perang soal PR.
- **Status shift:** Dari orang tua yang menebak-nebak kelemahan anak menjadi orang tua yang tenang karena punya peta progres yang jelas per bab.
- **Outcome statement:** Anak latihan matematika kelas 3 atau 4 SD sendiri, 10 menit sehari lewat mini game — setiap jawaban salah langsung dijelaskan, dan Ayah Bunda bisa melihat bab mana yang perlu ditemani.

---

## 5. Obstacles
1. Anak cepat bosan melihat deretan soal biasa.
2. Anak salah berulang kali karena tidak tahu letak kekeliruannya.
3. Anak tegang kalau ada hitungan mundur/timer.
4. Anak minder kalau ada leaderboard/ranking dibanding anak lain.
5. Orang tua tidak sempat duduk menemani setiap sesi.
6. Orang tua tidak tahu bab mana yang sebenarnya paling lemah.
7. Takut kuota/internet jadi kendala saat dipakai anak di rumah atau perjalanan.
8. Khawatir ada tagihan langganan bulanan yang membengkak.
9. Ragu harga Rp144.000 untuk 1 kelas terasa berat jika nanti anak naik ke kelas berikutnya (harus bayar penuh lagi?).
10. Khawatir tidak cocok dengan karakter belajar anak setelah dibayar.
11. Takut bingung harus mulai dari bab mana saat pertama kali buka aplikasi.
12. Anak hanya punya 1 akun tapi kadang pinjam HP Ayah atau HP Bunda.

---

## 6. Solution Map
- Anak bosan soal monoton → **8 mini game interaktif + Peta "Perjalanan Bintang" + hadiah Teka-teki Gambar 3×3 & Kata Rahasia** → PWA Mobile App.
- Anak salah tanpa tahu sebabnya → **Penjelasan spesifik sesuai jenis kesalahannya** (mis. salah konversi satuan vs salah hitung) → Feedback adaptif otomatis di layar.
- Anak tegang dikejar waktu → **Timer mati dari awal (Mode Santai)**; Mode Kilat hanya opsional untuk level yang sudah dikuasai → Pengaturan default aplikasi.
- Anak minder karena ranking → **Rekor pribadi, tanpa ranking antar anak** → Sistem progres personal.
- Orang tua tidak sempat menemani → **Misi harian ringkas ~10 menit** yang dirancang bisa dikerjakan anak sendiri → Alur misi harian.
- Orang tua bingung bab lemah → **Grafik akurasi & waktu per stasiun di Area Ortu** → Dashboard orang tua di aplikasi.
- Kendala internet → **PWA bisa dipasang di HP & berjalan offline setelah login pertama** → Offline-ready PWA.
- Takut biaya bulanan → **Sekali bayar Rp144.000 untuk 1 kelas (setara Rp12.000/bulan selama 1 tahun ajaran), akses seumur hidup** → Model lisensi beli putus.
- Takut bayar penuh lagi saat anak naik kelas → **Otomatis Diskon 50% (Rp72.000) untuk pembelian kelas berikutnya** → Built-in Loyalty Upgrade Benefit.
- Takut tidak cocok dengan anak → **Garansi Refund 7 Hari tanpa syarat ribet** → Klaim email ke `brainboxdigital88@gmail.com`.
- Bingung titik mulai anak → **Tes awal 5 soal** → Diagnostic onboarding otomatis.
- Pinjam HP Ayah/Bunda → **1 email boleh login di lebih dari 1 perangkat** (dengan penjelasan jujur bahwa progres tersimpan per perangkat) → Multi-device login.

---

## 7. Core Offer
- **Offer name:** BintangMatika — Paket 1 Kelas Penuh (Pilih Kelas 3 atau Kelas 4 SD)
- **What’s included:**
  - Peta "Perjalanan Bintang" lengkap seluruh stasiun bab untuk 1 kelas pilihan (5 stasiun Kelas 3 atau 6 stasiun Kelas 4, disusun mengikuti Kurikulum Merdeka)
  - 8 mini game aktif (Kotak Misteri, Pasangan Setara, Pawai Barisan, Bagi Rata Bekal, Kalimat Bolong, Timbangan Pasar, Detektif Sudut, Tabel Kelas) + game menyusul (termasuk Hujan Angka & Tarik Tambang) di aplikasi yang sama
  - Penjelasan di setiap jawaban salah sesuai jenis kesalahannya
  - Kartu Cara Cepat (benda → gambar → angka) & Trik Bonus
  - Tes awal 5 soal & tes akhir tiap bab Menara Bintang (lulus 80%)
  - Misi harian ~10 menit dengan Mode Santai (timer mati dari awal)
  - Grafik akurasi & waktu per stasiun untuk Ayah Bunda
  - Hadiah keping gambar (Teka-teki 3×3), Kata Rahasia, dan rekor pribadi tanpa ranking
  - Akses seumur hidup, tanpa langganan, offline-ready setelah login pertama
  - **Hak Diskon 50% untuk pembelian kelas berikutnya (Rp72.000/kelas)**
- **Format:** Aplikasi web (PWA) yang bisa dipasang langsung di HP.
- **Delivery:** Instan — informasi akses langsung dikirim ke email setelah pembayaran terkonfirmasi.
- **Time to first win:** Hari yang sama (tes awal 5 soal + misi harian pertama ~10 menit).

---

## 8. Bonus Stack
Sesuai prinsip transparansi produk BintangMatika, tidak ada bonus gimmick yang mengada-ada. Sebagai gantinya, terdapat **Keuntungan Pembeli (Otomatis Termasuk)** yang langsung menghapus keberatan jangka panjang:
- **Benefit name:** Diskon 50% Pembelian Kelas Berikutnya (`Rp72.000/kelas`, hemat `Rp72.000` dari harga normal `Rp144.000`)
- **Purpose:** Menghilangkan kekhawatiran orang tua bahwa model *"1 pembelian = 1 kelas"* akan terasa mahal saat anak naik kelas (misalnya dari Kelas 3 ke Kelas 4, atau ke Kelas 5/6 saat rilis nanti).
- **Value:** Hemat 50% secara permanen untuk setiap kelas berikutnya yang dibeli.

---

## 9. Value Stack
| Komponen | Fungsi Utama | Nilai Nyata |
|---|---|---|
| Peta Perjalanan Bintang (1 Kelas Penuh: Kelas 3 atau 4 SD) | Jalur belajar terstruktur sesuai bab Kurikulum Merdeka | Termasuk |
| 8 Mini Game + Update Game Menyusul | Menjaga anak tidak bosan latihan soal | Termasuk |
| Penjelasan Jawaban Salah Adaptif | Anak paham *kenapa* salah, bukan sekadar tanda silang | Termasuk |
| Kartu Cara Cepat & Trik Bonus | Mengenalkan konsep dari benda → gambar → angka | Termasuk |
| Tes Awal 5 Soal & Menara Bintang (Lulus 80%) | Menentukan titik mulai & mengukur penguasaan bab | Termasuk |
| Grafik Akurasi & Waktu untuk Ayah Bunda | Langsung terlihat bab mana yang perlu ditemani | Termasuk |
| Hadiah Keping Gambar & Kata Rahasia (Tanpa Ranking) | Motivasi intrinsik tanpa stres kompetisi | Termasuk |
| **Hak Diskon 50% Kelas Berikutnya** | **Cukup Rp72.000 saat naik kelas / tambah kelas lain** | **Hemat Rp72.000/kelas** |

- **Actual price:** **Rp144.000 untuk 1 kelas** (sekali bayar, akses seumur hidup, tanpa langganan).
- **Price rationale (Hormozi Anchor tanpa harga coret palsu):**
  - `Rp144.000 ÷ 12 bulan` = **setara Rp12.000/bulan** selama satu tahun ajaran penuh — jauh lebih tenang daripada tagihan langganan bulanan.
  - Begitu memiliki 1 kelas, kelas berikutnya hanya **Rp72.000 (diskon 50%)** — sehingga jika dipakai 2 tahun ajaran berturut-turut (Kelas 3 + Kelas 4), totalnya hanya Rp216.000 untuk 2 kelas penuh (`Rp9.000/bulan`).

---

## 10. Guarantee
- **Option 1 (Unconditional — Dipilih & Aktif):** **Garansi Refund 7 Hari.** Bayar sekali, pakai dulu bersama anak. Jika dalam 7 hari Ayah Bunda merasa tidak cocok, kirim klaim ke `brainboxdigital88@gmail.com` dan uang dikembalikan (akses dinonaktifkan saat refund diproses). Tanpa syarat tersembunyi.
- **Option 2 (Conditional):** Refund jika anak menyelesaikan 5 misi harian namun tetap merasa tidak cocok. *(Tidak dipilih karena menambah friksi untuk trafik dingin.)*
- **Option 3 (Support-based):** Pendampingan setting awal gratis sampai berhasil terpasang di HP. *(Bisa jadi nilai tambah layanan operasional, tetapi tidak menggantikan refund 7 hari.)*
- **Recommended guarantee:** **Option 1 — Garansi Refund 7 Hari tanpa syarat tambahan**, paling optimal untuk produk digital low-ticket trafik dingin.

---

## 11. Positioning
- **Who it’s for:** Ayah Bunda anak kelas 3 atau 4 SD yang ingin anak latihan matematika mandiri 10 menit sehari dengan penjelasan di tiap kesalahan dan transparansi progres per bab.
- **Who it’s not for:** Orang tua yang mencari bimbel tatap muka/live tutor, jaminan instan kenaikan angka rapor, atau materi kelas 1, 2, 5, dan 6 saat ini (masih coming soon).
- **Unique angle:** Bukan drill soal berwaktu yang bikin anak tegang — melainkan petualangan mini game tanpa timer (Mode Santai) dengan **penjelasan spesifik sesuai jenis kesalahannya**, beli putus per kelas (Rp144.000) plus **diskon 50% (Rp72.000)** untuk kelas berikutnya.
- **Positioning statement:** Untuk Ayah Bunda anak kelas 3–4 SD yang tidak sempat jadi guru dadakan tiap malam, BintangMatika adalah aplikasi latihan matematika mandiri 10 menit sehari yang menjelaskan setiap jawaban salah — sekali bayar Rp144.000 untuk 1 kelas (tanpa langganan) dan hemat 50% untuk kelas berikutnya.

---

## 12. Messaging
- **Hooks:**
  1. *Anak latihan matematika sendiri, 10 menit sehari lewat mini game.*
  2. *Anak sudah latihan, tapi Ayah Bunda tidak tahu apa yang sebenarnya sulit?*
  3. *Bukan cuma tanda silang merah — setiap jawaban salah langsung dijelaskan di mana letak tertukarnya.*
  4. *Sekali bayar Rp144.000 untuk 1 kelas (setara Rp12.000/bulan setahun), tanpa tagihan bulanan — dan naik kelas cukup setengah harga (diskon 50%).*
- **Outcome-driven bullets:**
  - Setiap jawaban salah ada penjelasannya sesuai jenis kesalahannya.
  - Timer mati dari awal, jadi anak tidak dikejar waktu.
  - Bisa dipasang di HP dan jalan offline setelah login pertama.
- **Objection-handling bullets:**
  - *Cuma 1 kelas, nanti naik kelas bayar penuh lagi?* Tidak — pembeli otomatis dapat **diskon 50% (Rp72.000)** untuk pembelian kelas berikutnya.
  - *Sepadan dengan Rp144.000?* Setara Rp12.000/bulan selama setahun ajaran, akses seumur hidup, tanpa langganan.
  - *Bagaimana kalau tidak cocok?* Dilindungi **Garansi Refund 7 Hari** via email ke `brainboxdigital88@gmail.com`.
- **CTA:** `Ambil 1 Kelas, Rp144.000`
- **Microcopy:** `Rp144.000 untuk 1 kelas · Diskon 50% kelas berikutnya · Tanpa langganan · Refund 7 hari.`

---

## 13. Launch Notes
- **Best channel:** Meta Ads (Reels/Shorts vertikal memakai video preview aplikasi `2w1OM-p11hY`) ke Scalev Landing Page.
- **Sales angle:** Tekankan kombinasi **ringannya malam hari orang tua + penjelasan jawaban salah + beli putus Rp144.000/kelas (setara Rp12rb/bulan) + diskon 50% kelas berikutnya**.
- **Objections to handle:** Kejelasan mekanisme klaim diskon 50% kelas berikutnya (misalnya lewat kode voucher/email pembelian pertama di Scalev — pastikan alurnya mulus saat checkout kelas kedua!).
- **Next actions:**
  1. Konfirmasi metode pembayaran Scalev (`[METODE BAYAR SCALEV]`) dan link panduan install PWA (`[LINK PANDUAN INSTALL]`).
  2. Siapkan mekanisme klaim/voucher diskon 50% (Rp72.000) di Scalev untuk pembeli lama yang membeli kelas berikutnya.
  3. Kumpulkan 3 testimoni asli orang tua untuk mengisi slot `[TESTIMONI 1..3]` serta screenshot asli grafik Area Ortu & layar penjelasan jawaban salah.
