# Brandkit Resmi — Bintangku.app / Tasmi

Referensi warna resmi dan aturan visual antarmuka untuk **Tasmi**.

- **Canva Brandkit:** https://canva.link/auotvwpz9jw57cy
- **Gaya Visual:** 2D Chibi Cosmic (ramah anak, kontras tinggi, outline tegas `#0D1B4B`)

---

## 1. Primary Palette

| No | Nama | HEX | CMYK | Peran Utama di UI |
|----|------|-----|------|-------------------|
| 01 | **Deep Navy** | `#0D1B4B` | `83, 72, 00, 70` | Teks utama, teks Arab mushaf, outline 2–3pt, shadow tegas, latar langit atas |
| 02 | **Star Yellow** | `#FFD234` | `00, 17, 80, 00` | Tombol CTA utama, ikon bintang, badge fokus, aksen sorotan |
| 03 | **Cosmic Blue** | `#1A2F7A` | `78, 61, 00, 52` | Header surah, capsule HUD, dock bawah, permukaan sekunder |
| 04 | **Milky White** | `#F5F4F0` | `02, 01, 04, 02` | Permukaan utama UI, kanvas mushaf, kartu modal, ubin kata |
| 05 | **Golden Glow** | `#FFB800` | `00, 28, 100, 00` | Lip/shadow tombol CTA kuning, glow hadiah, aksen border highlight |

---

## 2. Supporting Palette

| No | Nama | HEX | CMYK | Peran Pendukung di UI |
|----|------|-----|------|-----------------------|
| 01 | **Sky Blue** | `#5BC8F5` | `63, 07, 00, 04` | Aksen informasi, kilau bintang sekunder, subtitle di atas Cosmic Blue |
| 02 | **Pink** | `#F97BB0` | `00, 51, 09, 02` | Ikon nyawa (hati), flash umpan balik salah ketuk |
| 03 | **Purple** | `#A97FE8` | `29, 46, 00, 09` | Aksen dekoratif kosmik, badge kategori sekunder |
| 04 | **Mint** | `#5DDDB8` | `58, 00, 17, 13` | Medali nomor ayat, bar progres selesai, umpan balik ketukan benar |
| 05 | **Orange** | `#FF8C42` | `00, 45, 74, 00` | Badge *Combo Flame*, aksi peringatan (*Mulai baru surah*) |

---

## 3. CSS Custom Properties (Token Referensi)

```css
:root {
  /* Primary Palette */
  --brand-deep-navy: #0D1B4B;
  --brand-star-yellow: #FFD234;
  --brand-cosmic-blue: #1A2F7A;
  --brand-milky-white: #F5F4F0;
  --brand-golden-glow: #FFB800;

  /* Supporting Palette */
  --brand-sky-blue: #5BC8F5;
  --brand-pink: #F97BB0;
  --brand-purple: #A97FE8;
  --brand-mint: #5DDDB8;
  --brand-orange: #FF8C42;
}
```

---

## 4. Aturan Kontras & Komponen Khusus

1. **Kontras Teks:** Di atas latar **Milky White (`#F5F4F0`)**, teks wajib memakai **Deep Navy (`#0D1B4B`)** atau **Cosmic Blue (`#1A2F7A`)**. Jangan gunakan warna *Supporting Palette* untuk teks kecil di atas `#F5F4F0`.
2. **Outline & Elevasi:** Elemen interaktif (ubin kata, tombol, kartu utama) memakai outline `2px–3px solid #0D1B4B` dan offset shadow padat tanpa blur berlebih.
3. **Highlight Kata Aktif — *Unbroken Liquid Glass + Fluid Morph*:**
   - Kata aktif dibungkus **satu jalur SVG tertutup** (`<path>` + CSS `clip-path: path(...)` untuk *frosted glass*) dengan **border tipis `1px`** (`stroke-width: 1`) mengambang di atas teks mushaf gelap (`#0D1B4B`).
   - Ukuran kapsul (`width`, `height`) dan posisi (`x`, `y`) diukur dinamis dari `getBoundingClientRect()` kata tujuan.
   - Saat berpindah dari kata sebelumnya ke kata berikutnya, sisi depan (*leading edge*) meluncur lebih dulu dengan `easeOutQuart` sementara sisi belakang (*trailing edge*) menyusul halus dengan `easeInOutCubic` membentuk pinggang cair (*surface-tension pinch*) — sehingga bentuk air **100% menyambung dan tidak pernah terputus**, tanpa getaran/overshoot.
   - **Umpan balik salah ketuk:** gunakan highlight lembut Pink (`#F97BB0`) tanpa animasi getar (*no shake*).


---

## 5. Sistem Komponen UI & Skala Layout (`src/components/ui`)

Acuan wajib untuk seluruh halaman baru maupun revamp (`ui-ux-pro-max` + Brandkit Bintangku). Impor dari `src/components/ui`:

### 5.1 Button (`Button`)
| Variant | Latar | Teks | Border & Shadow | Penggunaan |
|---------|-------|------|-----------------|------------|
| `primary` | `#FFD234` | `#0D1B4B` | `2px #0D1B4B`, shadow `0 4px 0 #FFB800` | CTA utama (*Lanjutkan*, *Simpan*, *Bantu*, tab aktif) |
| `secondary` | `#5DDDB8` | `#0D1B4B` | `2px #0D1B4B`, shadow `0 4px 0 #0D1B4B` | Aksi cepat sekunder (*Juz 30*, konfirmasi positif) |
| `default` | `#F5F4F0` | `#0D1B4B` | `2px #0D1B4B`, shadow `0 3px 0 #0D1B4B` | Kartu klik, tombol navigasi, aksi netral |
| `cosmic` | `#1A2F7A` | `#F5F4F0` | `2px #0D1B4B`, shadow `0 4px 0 #0D1B4B` | Banner aksi sekunder di atas latar kosmik (*Install PWA*) |
| `warning` | `#FF8C42` | `#0D1B4B` | `2px #0D1B4B`, shadow `0 3px 0 #0D1B4B` | Aksi sensitif/peringatan (*Keluar akun*, *Mulai baru surah*) |
| `glass` | `rgba(26,47,122,0.65)` | `#F5F4F0` | `1px rgba(245,244,240,0.22)` + blur | Tombol kapsul di Top HUD & tab tidak aktif |

**Ukuran (`size`):**
- `sm`: `min-h-[44px] px-3.5 py-1.5 text-xs`
- `md`: `min-h-[44px] px-4 py-2 text-sm`
- `lg`: `min-h-[56px] px-5 py-3 text-base`

### 5.2 Card (`Card`), Pill (`Pill`), Badge (`Badge`), Input (`Input`), & Alert (`AlertBanner`)
- **`Card`**: `variant` = `paper` (`#F5F4F0` + border & shadow `#0D1B4B`), `highlight` (`#FFD234` + shadow `#FFB800`), `cosmic` (`#1A2F7A/75`), `glass` (`brand-hud-pill`). `padding` = `none` | `sm` (`p-3`) | `md` (`p-4`) | `lg` (`p-5`). Radius standar `rounded-[24px]` (atau `rounded-[22px]` di panel ringkasan).
- **`Pill`**: kapsul status/HUD tinggi `min-h-[44px]`, `px-3.5`, `text-sm font-extrabold tabular-nums` (`glass`, `paper`, `yellow`, `mint`, `orange`, `sky`).
- **`Badge`**: lencana status ringkas `px-3 py-0.5 text-xs font-extrabold rounded-full` (`Combo`, `Fokus Ayat`, dll.).
- **`Input` & `PasswordInput`**: input formulir taktil `min-h-[50px]`, `rounded-[18px]`, `border-2 border-[#0D1B4B]`, `shadow-[0_3px_0_#0D1B4B]`, `text-base` (`16px` mencegah auto-zoom iOS), fokus `ring-3 ring-[#FFD234]`.
- **`AlertBanner`**: umpan balik status/error berkontras tinggi (`tone` = `error` | `warning` | `info` | `success`) di atas border `#0D1B4B`.
- **`TopHud`, `BackButton`, `LangSwitchButton`, `FlagBadge`**: header kapsul kosmik & ikon vektor standar tanpa emoji.

### 5.3 Tipografi (`BrandText`) & Skala Spasi
- **Hierarki `BrandText`**:
  - `title`: `text-xl font-extrabold leading-tight` (`20px`)
  - `subtitle`: `text-base font-extrabold leading-snug` (`16px`)
  - `body`: `text-sm font-bold leading-normal` (`14px`)
  - `caption`: `text-xs font-bold leading-snug` (`12px` — batas minimum teks UI; hindari `< 12px`)
- **Tone warna**: `navy` (`#0D1B4B`), `cosmic` (`#1A2F7A`), `light` (`#F5F4F0`), `yellow` (`#FFD234`), `sky` (`#5BC8F5`).
- **Layout & Spasi**:
  - Gunakan `<CosmicPage>` + `<PageScroll>` (`max-w-[560px]`, `px-4 pb-8`, `overscroll-contain`).
  - **Gap standar**: `gap-2` (`8px` — minimum antar touch target), `gap-2.5` (`10px` — grid kartu), `gap-3` (`12px`), `mb-4` / `mt-6` antar bagian.

### 5.4 Aturan Wajib `ui-ux-pro-max` & Tailwind v4
1. **Touch Target**: Semua elemen klik wajib `min-h-[44px]` (`min-w-[44px]` untuk tombol ikon), `touch-manipulation`, dan `cursor-pointer`.
2. **Aksesibilitas**: Fokus keyboard wajib terlihat (`focus-visible:ring-2 focus-visible:ring-[#FFD234]`), `aria-label` untuk tombol ikon, `role="tablist"`/`role="tab"` untuk tab.
3. **Ikon Vektor**: Jangan pakai emoji sebagai ikon UI tombol (gunakan `<AssetIcon />` atau SVG inline seperti `<SoundSvg />`).
4. **Tailwind v4 CSS Layer**: Semua reset elemen dasar (`html`, `body`, `button`, `h1`, `h2`) di `src/styles/index.css` wajib berada di dalam `@layer base { ... }` agar tidak menimpa utility class `bg-*` dan `border-*`.
