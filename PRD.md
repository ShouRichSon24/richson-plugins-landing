# PRD — Landing Page RichSon Plugins

**Referensi desain/struktur:** phoenixplugins.com
**Referensi warna:** screenshot palet 4-warna (563×335px) — lihat §5.4, dikonfirmasi final di v1.2
**Referensi layout tambahan (v1.3):** screenshot navbar/marquee/rounded-section — lihat §5.6, §5.7
**Perubahan dari v1.2:** Lihat §13 Changelog

---

## 1. Ringkasan Produk

RichSon Plugins adalah toko online yang menjual **plugin, addon, model, dan build** untuk server Minecraft (Paper/Spigot). Landing page ini adalah halaman utama (homepage) yang berfungsi sebagai etalase untuk menampilkan produk unggulan, membangun kepercayaan calon pembeli, dan mengarahkan pengunjung menuju halaman produk/checkout.

## 2. Tujuan

- Memperkenalkan brand RichSon Plugins ke pemilik server Minecraft.
- Menampilkan produk unggulan (plugin utama) dan produk pendamping (addon, model, build).
- Membangun kredibilitas lewat social proof (jumlah server pengguna, testimoni).
- Mendorong konversi: klik "Browse All", "Add to Cart", atau "Beli Lisensi" (lihat §7.4 untuk perbedaan flow keduanya).
- Menyediakan navigasi cepat ke Docs, Support/Help, dan Discord komunitas.

## 3. Target Audience

- Admin/owner server Minecraft (survival, minigames, network besar).
- Developer/plugin reseller yang mencari addon pelengkap.
- Pengguna yang butuh dukungan teknis & dokumentasi sebelum membeli.

## 4. Analisis Referensi (phoenixplugins.com)

Struktur halaman phoenixplugins.com yang dijadikan acuan:

1. **Header/Navbar** — logo, dropdown "Products", link Addons/Docs/About Us/Help/Blog, tombol Discord, Login/Account.
2. **Hero Section** — headline besar, sub-headline, CTA "Browse All", ilustrasi karakter Minecraft.
3. **Trusted By Bar** — carousel logo server + jumlah rata-rata pemain, dengan teks "Trusted by 2.5k+ servers".
4. **Featured Products / Our Specialization** — 3 plugin utama ditampilkan sebagai card besar (gambar, nama, deskripsi singkat, harga).
5. **Addons Section** — grid addon/expansion untuk tiap plugin utama, dengan gambar, nama, deskripsi 1 kalimat, harga, tombol "Add to Cart".
6. **Models Section** — grid model pack (opsional, dengan badge "Sale" untuk diskon).
7. **Builds Section** — grid build/spawn/arena siap pakai.
8. **Footer** — logo, copyright, link legal (Terms, Privacy, Support, About), ikon sosial media (Discord, Twitter, Instagram).
9. Elemen pendukung: mini-cart, modal lisensi/download build, badge diskon.

> **Catatan status di PRD ini:** Models & Builds section (poin 6-7) statusnya **Could-have** untuk rilis pertama (lihat F6, §7.6, §7.7). Section detailnya tetap disiapkan di bawah supaya siap dikerjakan begitu keputusan bisnis di §12 dijawab.

## 5. Asset & Branding

### 5.1 Logo
- **logo.png** — ikon mark: bentuk blok pixel-art bertumpuk (dua kotak saling mengunci membentuk motif "R"), gaya persegi/geometris ala Minecraft. Warna putih solid (dipakai di atas background gelap/berwarna).
- **logo_navbar.png** — versi lockup untuk navbar: ikon mark + wordmark "RICHSON PLUGIN'S" memakai font pixel/blocky, dua baris ("RICHSON" / "PLUGIN'S"), warna putih solid.
- Kedua logo transparan (PNG alpha) — didesain untuk ditempel di atas background gelap, bukan putih.
- **Varian logo gelap** (baru, lihat §5.5): dibutuhkan 1 varian `logo_dark.png` untuk ditempatkan di pita warna terang pada Footer, jika logo putih solid tidak lolos cek kontras.

### 5.2 Hero Illustration
- **hero_section.png** — render karakter skin Minecraft (adventurer bertema coklat: rambut coklat, jaket kulit coklat dengan aksen oranye/emerald, syal merah, celana hitam), pose menunjuk ke depan. Dipakai sebagai ilustrasi utama di Hero Section, diletakkan di sisi kanan hero (mengikuti pola referensi phoenixplugins.com).

### 5.3 Footer Icon/Video
- **vid_footer.mp4** — video looping berdurasi ±9 detik, rasio 1:1 (1080x1080), berupa animasi "digital rain"/karakter berjatuhan bergaya matrix dengan vignette melingkar (hitam-putih, transparan di tengah). Digunakan sebagai ikon/elemen visual dekoratif di footer — autoplay, loop, muted, tanpa kontrol.
- **Posisi & ukuran (menjawab Open Question lama):** video ditempatkan sebagai elemen dekoratif berukuran sedang (bukan full background footer), diposisikan di belakang/berdekatan dengan brand mark pada satu sisi footer (mis. kanan atau tengah), agar tidak mengganggu keterbacaan link & copyright. Ukuran maksimum disarankan ~320–400px di desktop, menyusut proporsional di mobile atau disembunyikan jika ruang terlalu sempit (lihat F11 & §9).

### 5.4 Palet Warna
Palet warna utama brand — ditampilkan sebagai **blok warna diagonal solid** (bukan gradient/blend halus), mengikuti referensi gambar yang diberikan:

| Warna | Hex | Estimasi kontras dgn teks hitam (#0a0a0a) |
|---|---|---|
| Kuning pucat | `#ffeb99` | Tinggi — aman |
| Oranye muda | `#ffc27a` | Tinggi — aman |
| Oranye-coklat | `#ec9a6d` | Sedang — perlu dicek |
| Merah muda/koral | `#d9626b` | Sedang-rendah — perlu dicek |
| Merah keunguan | `#c24b6e` | Rendah — kemungkinan **tidak lolos** WCAG AA |
| Ungu tua | `#a73169` | Rendah — kemungkinan **tidak lolos** WCAG AA |

- **Keputusan final v1.2 (mengunci Open Question sebelumnya):** palet yang dipakai untuk pola diagonal ini adalah **tepat 4 warna** — Kuning pucat `#ffeb99`, Oranye muda `#ffc27a`, Oranye-coklat `#ec9a6d`, Koral `#d9626b` — sesuai referensi screenshot yang diberikan (warna sudah diverifikasi sample-piksel, hex match 1:1 dengan sumber). Merah keunguan `#c24b6e` dan Ungu tua `#a73169` **tidak** dipakai di pola diagonal Hero/Footer v1 ini; keduanya tetap tersedia sebagai warna aksen solid di elemen lain (badge, border hover — lihat §5.4.1 bagian ekstensi untuk cadangan bila suatu saat dibutuhkan).
- **Penerapan — HANYA di dua tempat ini:**
  1. **Background Hero Section** (§7.2) — full-bleed, pola 4 pita diagonal solid.
  2. **Background Footer** (§7.8) — full-bleed, pola 4 pita diagonal solid yang sama (konsisten top & bottom halaman).
  - Beberapa pita warna solid bersudut miring (diagonal stripes, tepi tajam/hard-edge), persis seperti referensi gambar, **bukan gradient/transisi halus antar warna** — tidak ada `linear-gradient`/`radial-gradient` di kedua background ini, murni blok warna solid dipisah garis lurus tegas (lihat implementasi `clip-path`/SVG di §5.4.1).
- **Di luar Hero & Footer, pola diagonal ini TIDAK dipakai.** Navbar, cards produk/addon, body, dan section lain tetap memakai dark base netral sebagai background; warna-warna di atas hanya dipakai sebagai aksen solid tunggal (bukan pita/diagonal) — mis. fill tombol CTA, badge, border hover.
- Karena background Hero & Footer jadi terang/berwarna (bukan gelap), teks & elemen di area tersebut perlu penyesuaian kontras (lihat §5.5).
- **Aturan kontras wajib (baru):** setiap teks yang jatuh di atas pita `#c24b6e` atau `#a73169` **wajib** diverifikasi dengan contrast checker (target WCAG AA, rasio ≥4.5:1 untuk body text, ≥3:1 untuk teks besar/headline). Jika teks gelap standar tidak lolos di kedua pita ini, opsi: (a) tambahkan text-shadow/outline tipis, (b) beri overlay scrim tipis di belakang blok teks, atau (c) hindari headline/CTA jatuh tepat di pita tergelap dengan mengatur posisi elemen.

#### 5.4.1 Spesifikasi Teknis Pola (berdasarkan pengukuran pixel referensi)

Referensi visual yang diberikan (screenshot 563×335px) diukur langsung per-baris untuk menentukan posisi boundary warna secara presisi. Hasilnya: **pola ini bukan zigzag/polyline dengan titik tekuk**, melainkan **3 garis diagonal lurus** yang arah kemiringannya berselang-seling — garis tengah miring ke arah berlawanan dari garis kiri & kanan. Efek visual "pita tengah menyempit seperti huruf V" murni terjadi karena dua garis lurus yang saling mendekat, bukan karena garis itu sendiri patah/bertekuk. Ini penting karena artinya implementasi CSS **tidak butuh polyline/vertex**, cukup garis lurus biasa — jauh lebih simpel.

**Data hasil pengukuran (4 pita warna, 3 garis pembatas):**

| Garis pembatas | Posisi X di atas (y=0%) | Posisi X di bawah (y=100%) | Arah miring |
|---|---|---|---|
| Garis 1 (koral → oranye-coklat) | 17% | 29% | ke kanan saat turun |
| Garis 2 (oranye-coklat → oranye muda) | 56% | 43% | ke **kiri** saat turun (berlawanan) |
| Garis 3 (oranye muda → kuning pucat) | 68% | 82% | ke kanan saat turun |

Pergeseran horizontal tiap garis konsisten di kisaran **12–14% dari lebar container** sepanjang tinggi penuh — ini rasio kemiringan yang dipakai referensi dan disarankan jadi standar agar semua pita punya "kecuraman" diagonal yang serupa (bukan campuran pita curam & pita landai).

**Implementasi CSS (`clip-path`) — 4 pita, exact match dengan referensi:**

```css
.diagonal-bg {
  position: relative;
  overflow: hidden;
}

.band-1 { /* koral #d9626b */
  clip-path: polygon(0% 0%, 17% 0%, 29% 100%, 0% 100%);
  background: #d9626b;
}
.band-2 { /* oranye-coklat #ec9a6d */
  clip-path: polygon(17% 0%, 56% 0%, 43% 100%, 29% 100%);
  background: #ec9a6d;
}
.band-3 { /* oranye muda #ffc27a */
  clip-path: polygon(56% 0%, 68% 0%, 82% 100%, 43% 100%);
  background: #ffc27a;
}
.band-4 { /* kuning pucat #ffeb99 */
  clip-path: polygon(68% 0%, 100% 0%, 100% 100%, 82% 100%);
  background: #ffeb99;
}
```

Tiap `.band-N` adalah `<div>` absolute-positioned (`position: absolute; inset: 0;`) bertumpuk di dalam `.diagonal-bg`, urutan DOM tidak masalah karena tidak saling overlap (edge-to-edge, tanpa celah/gap karena titik-titik polygon persis sama antar pita bersebelahan).

**Alternatif SVG** (lebih ringan untuk background statis, tanpa perlu 4 elemen DOM terpisah):

```html
<svg viewBox="0 0 100 100" preserveAspectRatio="none" class="diagonal-bg-svg">
  <polygon points="0,0 17,0 29,100 0,100" fill="#d9626b" />
  <polygon points="17,0 56,0 43,100 29,100" fill="#ec9a6d" />
  <polygon points="56,0 68,0 82,100 43,100" fill="#ffc27a" />
  <polygon points="68,0 100,0 100,100 82,100" fill="#ffeb99" />
</svg>
```
`preserveAspectRatio="none"` wajib supaya SVG stretch mengikuti dimensi section (hero/footer punya rasio lebar-tinggi yang beda-beda tergantung breakpoint), bukan mempertahankan rasio asli 1:1 dari viewBox.

**Ekstensi ke 6 warna — status: di luar scope v1, bukan untuk implementasi sekarang.**
Keputusan §5.4 sudah mengunci pola Hero/Footer di **4 pita** sesuai referensi screenshot. Catatan berikut disimpan hanya sebagai referensi masa depan jika suatu saat ada kebutuhan desain baru yang memakai seluruh 6 warna brand (belum termasuk `#c24b6e` merah keunguan dan `#a73169` ungu tua di pola diagonal): terapkan logika yang sama — pergeseran ~12–14% per garis, arah miring berselang-seling per garis (garis ganjil ke kanan, garis genap ke kiri, atau sebaliknya) — lalu tambahkan 2 pita baru mengikuti urutan hex di §5.4 (kuning pucat → oranye muda → oranye-coklat → koral → merah keunguan → ungu tua). Rekomendasi bila nanti dipakai: tempatkan 2 warna tergelap di salah satu ujung (kiri atau kanan) daripada di tengah, supaya area teks headline/CTA bisa diposisikan menghindari pita tergelap tersebut. **Untuk development v1 saat ini, bagian ini bisa diabaikan.**

**Catatan responsif:** karena semua koordinat pakai satuan persen (bukan px absolut), pola ini otomatis scale mengikuti lebar & tinggi container di semua breakpoint tanpa perlu media query tambahan. Yang perlu dicek manual di mobile: pada viewport sempit & section pendek (mis. hero mobile yang tingginya diperkecil), rasio kemiringan 12–14% bisa terasa "terlalu landai" secara visual dibanding desktop — jika perlu, siapkan 1 varian koordinat khusus mobile dengan pergeseran % sedikit lebih besar (mis. 18–20%) agar kesan diagonal tetap terasa jelas di aspect ratio yang lebih persegi.

### 5.5 Implikasi ke Desain Section
- **Header/Navbar**: pakai `logo_navbar.png`, background navbar dark base netral, teks menu putih, hover state pakai salah satu warna di atas sebagai aksen solid (mis. `#ffc27a`).
- **Hero**: background memakai pola blok warna diagonal (§5.4) — karena warnanya terang, headline & sub-headline pakai teks gelap/nyaris hitam agar kontras terjaga, **dengan pengecualian di pita `#c24b6e`/`#a73169` yang wajib dicek terpisah** (lihat §5.4); karakter `hero_section.png` diletakkan di sisi kanan hero. CTA button bisa pakai fill warna gelap (dark base) dengan teks putih agar tetap menonjol di atas background berwarna.
- **Cards produk/addon**: background dark-elevated (bukan bagian dari pola diagonal), border tipis/glow pakai salah satu warna aksen saat hover.
- **Footer**: background memakai pola blok warna diagonal yang sama seperti Hero (konsisten top & bottom halaman). `vid_footer.mp4` ditempatkan sebagai elemen dekoratif berukuran sedang di satu sisi footer, di belakang/berdekatan dengan brand mark (lihat §5.3). Karena `logo.png` berwarna putih solid, kontrasnya wajib dicek di atas pita warna terang (`#ffeb99`/`#ffc27a`); bila kurang kontras, gunakan `logo_dark.png` (§5.1) khusus untuk area ini, atau tempatkan logo di pita warna paling gelap (`#a73169`/`#c24b6e`).

### 5.6 Bubble Border (Rounded Section Edges) *(baru — referensi: screenshot navbar/hero rounded, v1.3)*
- Pola visual baru: setiap section dengan **background terang/berwarna** (yaitu Hero §7.2 dan Footer §7.8 — lihat daftar section terang di §5.4) tampil sebagai "bubble" — sudut lebar melengkung besar di sisi yang bersentuhan dengan area gelap di sekitarnya, bukan sudut siku/tajam.
- **Radius**: gunakan radius besar (skala referensi ≈40–48px di desktop pada container lebar penuh) di sudut-sudut yang bertemu dengan background gelap — untuk Hero: sudut kiri-atas & kanan-atas (sudut bawah mengikuti section berikutnya). Untuk Footer: sudut kiri-atas & kanan-atas (bertemu dengan body/dark section di atasnya). Skala radius menyusut proporsional di tablet/mobile (mis. ≈24–28px) agar tidak terlihat berlebihan di layar sempit.
- Efek ini murni `border-radius` pada container section (bukan clip-path terpisah dari pola diagonal §5.4) — pola 4 warna diagonal tetap render di dalam container yang sudah dibulatkan sudutnya, sehingga bubble border + diagonal stripe tampil bertumpuk (container rounded, isinya tetap pita diagonal solid).
- Section gelap (navbar, body, cards) **tidak** memakai bubble border — sudut tetap normal/tidak dibulatkan, kecuali Navbar (lihat §5.7 & §7.1 untuk kasus khusus navbar sticky).

### 5.7 Marquee / Pesan Berjalan *(baru — referensi: screenshot navbar/hero rounded, v1.3)*
- Elemen teks berjalan horizontal (auto-scroll, looping, pause on hover) dipakai di **2 titik**:
  1. **Marquee atas** — strip tipis di paling atas halaman, **di atas Navbar**, isi teks berjalan (mis. pengumuman promo/rilis produk terbaru). **Wajib TIDAK sticky** — elemen ini scroll bersama halaman dan hilang dari viewport begitu user scroll ke bawah melewati posisi awalnya (beda perilaku dari Navbar yang sticky, lihat §7.1).
  2. **Marquee transisi Hero↔Footer** — dua strip terpisah: satu di **paling bawah Hero Section** (§7.2), satu lagi di **paling atas Footer** (§7.8). Masing-masing juga tidak sticky, mengikuti scroll normal di posisi section-nya masing-masing.
- Style: background strip memakai warna gelap (dark base, kontras dengan section terang di sekitarnya) atau salah satu warna aksen solid dari §5.4 — teks kapital kecil/medium, dipisah bullet/ikon antar frasa berulang.
- Konten teks contoh: "★ TRUSTED BY 2.5K+ SERVERS ★ NEW PLUGIN RELEASE ★ JOIN OUR DISCORD ★" (looping).
- Aksesibilitas: marquee ditandai `aria-hidden` jika murni dekoratif/promosi berulang, atau sediakan cara pause via keyboard bila mengandung info penting yang tidak ada di tempat lain (hindari duplikasi info kritikal hanya di marquee).



```
/ (Landing Page)
 ├── marquee-top (non-sticky, di atas navbar)
 ├── navbar (sticky, rounded bottom corners)
 ├── #hero (rounded top corners / bubble border)
 │    └── marquee-hero-bottom (non-sticky)
 ├── #trusted-by
 ├── #featured-products
 ├── #addons
 ├── #models      (opsional — aktif jika keputusan §12 mengonfirmasi)
 ├── #builds      (opsional — aktif jika keputusan §12 mengonfirmasi)
 └── footer (rounded top corners / bubble border)
      └── marquee-footer-top (non-sticky)
```

Halaman lain (di luar scope PRD ini, tapi perlu link dari navbar): `/products`, `/addons`, `/docs`, `/about`, `/help`, `/blog`, `/cart`, portal login.

---

## 7. Detail Section

### 7.1 Header / Navbar
- Logo: `logo_navbar.png` (kiri), klik → homepage.
- Background navbar: dark base, **sticky on scroll**.
- **Bentuk sudut (baru, v1.3):** navbar **tidak memakai sudut siku/tajam** — sudut bawah navbar dibulatkan (bubble style, radius sedang, mis. ≈16–20px di sudut kiri-bawah & kanan-bawah), konsisten dengan estetika bubble border di §5.6, meskipun navbar sendiri berbackground gelap (bukan bagian dari pola diagonal §5.4). Saat sticky/scroll, bentuk rounded ini tetap dipertahankan (tidak berubah jadi siku saat menempel di atas).
- Catatan posisi: **Marquee atas (§5.7) berada di atas Navbar dan TIDAK ikut sticky** — begitu user scroll, marquee atas akan hilang duluan dari viewport, sedangkan Navbar tetap menempel di posisi paling atas.
- Menu: **Products** (dropdown: All Products, Addons per kategori), **Docs**, **About Us**, **Help**, **Blog** — teks putih, hover pakai warna gradient (`#ffc27a`).
- Tombol **Discord** (ikon + link komunitas).
- Ikon **Account/Login** → portal member (riwayat pembelian, download, lisensi).
- Ikon **Cart** dengan badge jumlah item, badge pakai warna aksen (`#d9626b`).

### 7.2 Hero Section
- Background: pola blok warna diagonal solid 4-warna (§5.4), persis sesuai referensi screenshot — bukan dark base, **bukan gradient/blend** (tepi antar pita tegas/hard-edge, bukan transisi halus).
- **Bubble border (baru, v1.3):** sudut kiri-atas & kanan-atas container Hero dibulatkan besar (lihat §5.6) — memberi efek "kartu melengkung" yang duduk di bawah Navbar gelap, sesuai referensi screenshot terbaru.
- **Marquee bawah (baru, v1.3):** strip pesan berjalan diletakkan di paling bawah Hero Section (lihat §5.7), tidak sticky.
- Headline: contoh *"Bawa Server Minecraft-mu ke Level Berikutnya"* — teks gelap/nyaris hitam agar kontras di atas background berwarna (lihat aturan kontras §5.4 untuk pita gelap).
- Sub-headline: 1–2 kalimat value proposition (plugin premium, siap pakai, mudah dikustomisasi) — teks gelap juga.
- CTA utama: **"Lihat Semua Produk"** → `/products`, fill warna dark base solid dengan teks putih agar menonjol di atas background berwarna.
- CTA sekunder (opsional, outline/ghost): **"Gabung Discord"**.
- Ilustrasi: `hero_section.png` (karakter adventurer) diletakkan di sisi kanan hero.

### 7.3 Trusted By Bar
- Teks: *"Dipercaya oleh X+ server Minecraft"*.
- Carousel logo server pelanggan + rata-rata jumlah pemain (mis. "470 avg players").
- Auto-scroll horizontal, pause on hover.

### 7.4 Featured Products (Our Specialization)
- 3 card besar untuk plugin utama RichSon (mis. plugin Tier & Honor System sebagai flagship, plus 2 plugin lain jika sudah ada).
- Tiap card: gambar showcase, nama plugin, deskripsi 2–3 kalimat, harga, link ke halaman produk.
- Background card dark-elevated, border/glow gradient saat hover.
- **CTA & flow pembelian (klarifikasi baru):**
  - Plugin utama (Featured Products) menggunakan tombol **"Beli Lisensi"** → langsung menuju flow direct-purchase (skip cart, langsung ke checkout single-item), karena tiap plugin utama butuh input lisensi per-domain/server (lihat §7.7).
  - Addon (§7.5) menggunakan tombol **"Add to Cart"** → masuk ke mini-cart, bisa checkout multi-item sekaligus, karena addon sifatnya pelengkap dan lazim dibeli beberapa sekaligus.
  - Alasan pemisahan: plugin utama butuh binding lisensi ke domain/server tertentu saat pembelian, sehingga flow-nya lebih baik 1 transaksi = 1 keputusan lisensi. Addon tidak butuh binding terpisah (mengikuti lisensi plugin induknya), sehingga aman dikumpulkan di cart.

### 7.5 Addons Section
- Header: "Addons — Ekspansi & paket tambahan untuk plugin kamu."
- Grid card (3–4 kolom desktop, 1 kolom mobile): gambar, nama addon, deskripsi 1 kalimat, harga, tombol **Add to Cart**.
- Badge "New" atau "Sale" pakai warna aksen (`#c24b6e`/`#a73169`).

### 7.6 Models Section *(Could-have — aktif jika §12 dikonfirmasi)*
- Header: "Models — Model pack siap pakai untuk mempercantik server kamu."
- Grid card (3–4 kolom desktop, 1 kolom mobile): gambar preview model, nama, harga, badge **"Sale"** jika ada diskon (menampilkan harga coret + harga diskon).
- Tombol **Add to Cart**, mengikuti flow yang sama seperti Addons (§7.4).
- Klik card → detail model (di luar scope PRD ini, lihat §6).

### 7.7 Builds Section *(Could-have — aktif jika §12 dikonfirmasi)*
- Header: "Builds — Spawn, arena, dan struktur siap pasang."
- Grid card (3–4 kolom desktop, 1 kolom mobile): gambar preview build, nama, harga, tombol **"Lihat Detail"** → modal download/lisensi.
- Modal saat klik (untuk build yang sudah dibeli): pilihan **"Stable build"** / **"Dev build"**, info kebutuhan lisensi baru per server/domain (lihat §7.9).

### 7.8 Footer
- Background: pola blok warna diagonal solid 4-warna, identik dengan Hero (§5.4) — konsisten top & bottom halaman, **bukan gradient/blend** (tepi antar pita tegas/hard-edge).
- **Bubble border (baru, v1.3):** sudut kiri-atas & kanan-atas container Footer dibulatkan besar (lihat §5.6), simetris dengan gaya Hero.
- **Marquee atas (baru, v1.3):** strip pesan berjalan diletakkan di paling atas Footer, sebelum konten link/logo (lihat §5.7), tidak sticky.
- `vid_footer.mp4` sebagai elemen visual dekoratif berukuran sedang (autoplay, loop, muted), diposisikan di belakang/berdekatan brand mark pada satu sisi footer (lihat §5.3 untuk ukuran & posisi).
- Logo: `logo.png` atau `logo_dark.png` — cek kontras di atas pita warna terang; gunakan varian gelap atau tempatkan di pita warna paling gelap bila perlu (lihat §5.5).
- Copyright: "Copyright © 2026 RichSon Plugins — All rights reserved".
- Disclaimer: "RichSon Plugins is not affiliated with Minecraft or Mojang AB".
- Link: Terms & Conditions, Privacy Policy, Support, About.
- Ikon sosial: Discord, Twitter/X, Instagram, YouTube (opsional).

### 7.9 Sistem Lisensi *(dinaikkan dari "elemen pendukung" — ini core business logic)*
- **Model lisensi:** 1 lisensi terikat ke 1 domain/server (mengikuti pola Phoenix Plugins) — **status: masih perlu konfirmasi bisnis final, lihat §12**. PRD ini disusun dengan asumsi model per-domain sebagai default kerja, karena berdampak langsung ke arsitektur checkout dan skema database produk.
- Saat checkout plugin utama (§7.4), user wajib input domain/IP server tujuan sebelum pembayaran selesai.
- **Modal download/lisensi** (untuk produk yang sudah dibeli, diakses dari portal member/Account):
  - Pilihan **"Stable build"** / **"Dev build"**.
  - Info kebutuhan lisensi baru bila user ingin memindahkan/menambah domain/server.
  - Riwayat lisensi aktif per produk.
- **Mini-cart drawer**: muncul saat klik ikon cart, list item (addon/model, bukan plugin utama — lihat §7.4) + total + tombol checkout.
- **Empty cart state**: ilustrasi + teks lucu + CTA "Belanja sekarang".

---

## 8. Requirement Fungsional

| ID | Requirement | Prioritas |
|----|-------------|-----------|
| F1 | Navbar responsif dengan dropdown Products | Must |
| F2 | Hero dengan CTA menuju `/products` | Must |
| F3 | Carousel logo server (trusted-by) | Should |
| F4 | Grid featured products (dinamis dari data produk) dengan CTA "Beli Lisensi" (direct-purchase flow, §7.4) | Must |
| F5 | Grid addons dengan tombol Add to Cart, state cart tersimpan via **guest cart (localStorage/session)** dengan opsi merge ke akun setelah login (lihat §9 untuk detail) | Must |
| F6 | Grid models/builds dengan badge sale | Could |
| F7 | Mini-cart drawer + badge jumlah item | Must |
| F8 | Footer dengan link legal & sosial media | Must |
| F9 | Semua gambar produk lazy-load | Should |
| F10 | SEO meta tag (title, description, OG image) sesuai brand RichSon | Must |
| F11 | Video footer (`vid_footer.mp4`) autoplay+loop+muted, fallback poster image bila video gagal load, dan otomatis nonaktif/diganti poster statis jika `prefers-reduced-motion: reduce` terdeteksi (lihat §9) | Should |
| F12 | Integrasi analytics (page view, CTA click tracking untuk Hero CTA, Add to Cart, Beli Lisensi, klik Discord) sebagai basis pengukuran §11 | Must |
| F13 | Input domain/IP server pada flow checkout plugin utama, tervalidasi format sebelum submit (lihat §7.9) | Must *(bila model lisensi per-domain dikonfirmasi di §12)* |

## 9. Requirement Non-Fungsional

- **Responsif**: mobile-first, breakpoint desktop/tablet/mobile.
- **Performa**: Lighthouse score ≥ 90 (performance & SEO), gambar dioptimasi (WebP), video footer dikompres & lazy-load saat masuk viewport.
- **Aksesibilitas**:
  - Kontras warna cukup di seluruh section, termasuk verifikasi eksplisit untuk teks di atas pita `#c24b6e` dan `#a73169` (lihat §5.4).
  - Alt text tiap gambar produk.
  - Video footer ditandai `aria-hidden` karena dekoratif.
  - Video footer menghormati `prefers-reduced-motion` — tampilkan poster/frame statis sebagai gantinya jika user mengaktifkan setting ini di OS/browser.
  - Semua elemen interaktif (dropdown, cart, CTA) dapat diakses via keyboard navigation.
- **Branding**: dark theme sebagai base, aksen gradient sesuai §5.4, logo & tipografi pixel-style konsisten di seluruh halaman.
- **Cart persistence**: guest cart disimpan di localStorage per-browser (bertahan lintas sesi di device yang sama, hilang jika ganti device/clear browser data); saat user login, isi guest cart otomatis di-merge ke cart akun di backend.
- **Analytics**: integrasi Google Analytics 4 (atau setara) + event tracking custom untuk seluruh CTA yang disebut di F12, agar metrik §11 bisa diukur sejak hari pertama launch.

## 10. Rekomendasi Tech Stack

- Frontend: Next.js/React + Tailwind CSS (mendukung SSR untuk SEO produk).
- CMS/Data produk: headless CMS (mis. Sanity/Strapi) atau database sendiri jika terintegrasi dengan sistem lisensi plugin.
- Cart & checkout: integrasi payment gateway — **final ditentukan setelah §12 poin 3 dijawab** (currency & target pasar):
  - Jika fokus pasar Indonesia/IDR → Midtrans.
  - Jika fokus pasar global/USD → Stripe atau PayPal.
  - Jika keduanya → dual gateway dengan currency switch berdasarkan lokasi/pilihan user (kompleksitas lebih tinggi, perlu disepakati dari awal karena berdampak ke skema harga produk).
- Hosting: Vercel/Netlify untuk landing page statis-dinamis.

## 11. Metrik Keberhasilan (Success Metrics)

- CTR dari Hero CTA ke halaman Products.
- Conversion rate dari landing page ke Add to Cart / Beli Lisensi.
- Bounce rate homepage.
- Jumlah klik ke Discord (indikator community growth).

> Semua metrik di atas bergantung pada F12 (integrasi analytics) — tanpa event tracking terpasang sejak launch, metrik ini tidak bisa diukur secara akurat.

## 12. Open Questions *(masih perlu keputusan bisnis sebelum development final)*

1. Berapa plugin/addon yang sudah siap jual saat peluncuran (mis. apakah plugin Tier & Honor jadi produk flagship pertama)?
2. Apakah butuh section Models & Builds saat launch pertama, atau fokus awal hanya Plugins + Addons? *(PRD ini sudah menyiapkan spek §7.6–§7.7 agar siap dikerjakan kapan pun keputusan ini diambil.)*
3. Mata uang & metode pembayaran yang digunakan (IDR/lokal vs USD/global vs dual)? — **berdampak langsung ke §10 (pilihan payment gateway) dan format harga di semua card produk.**
4. Apakah sistem lisensi per-domain/server (seperti asumsi kerja di §7.9) memang model final, atau ada model lain (mis. per-seat, unlimited-domain dengan tier harga)? — **ini menentukan skema checkout, F13, dan struktur database produk, sehingga sebaiknya dijawab lebih dulu sebelum development checkout dimulai.**
5. Apakah font pixel pada `logo_navbar.png` juga dipakai sebagai heading font di seluruh halaman, atau hanya untuk logo?

---

## 13. Changelog

### v1.2 → v1.3
- Menambahkan §5.6 **Bubble Border**: sudut lebar melengkung (rounded, bukan siku/tajam) pada semua section terang (Hero & Footer), mengikuti referensi screenshot navbar/hero rounded terbaru.
- Menambahkan §5.7 **Marquee/Pesan Berjalan**: 2 titik penempatan — (1) strip di atas Navbar, eksplisit **tidak sticky**; (2) strip di bawah Hero dan strip terpisah di atas Footer, juga tidak sticky.
- Update §7.1 Navbar: menambahkan sudut bawah rounded (bubble style) meski navbar tetap sticky & berbackground gelap; menjelaskan hubungan posisi dengan marquee atas yang tidak ikut sticky.
- Update §7.2 Hero & §7.8 Footer: menambahkan referensi bubble border (sudut atas rounded) dan posisi strip marquee masing-masing.
- Update §6 Sitemap: menambahkan node `marquee-top`, `marquee-hero-bottom`, `marquee-footer-top` dan catatan rounded corner pada navbar/hero/footer.

### v1.1 → v1.2
- **Mengunci keputusan palet warna** di §5.4: pola diagonal Hero & Footer final memakai **tepat 4 warna** (`#d9626b`, `#ec9a6d`, `#ffc27a`, `#ffeb99`) sesuai referensi screenshot yang diberikan — hex diverifikasi cocok 1:1 lewat sampling piksel langsung dari gambar referensi.
- Menegaskan **scope penerapan eksplisit**: pola diagonal ini *hanya* dipakai sebagai background Hero Section (§7.2) dan background Footer (§7.8); tidak dipakai di section lain.
- Menegaskan ulang **"tidak menggunakan gradient"** secara eksplisit di level spek §7.2 dan §7.8 (sebelumnya aturan ini hanya disebut di §5.4), untuk menghindari ambiguitas saat development — tepi antar pita warna wajib hard-edge (`clip-path`/SVG polygon), bukan `linear-gradient`/blend halus.
- Menandai bagian "Ekstensi ke 6 warna" di §5.4.1 sebagai **di luar scope v1** — disimpan sebagai catatan referensi masa depan, bukan requirement yang perlu dikerjakan sekarang.

### v1.0 → v1.1

- Menambahkan §7.6 (Models Section) dan §7.7 (Builds Section) yang sebelumnya disebut di §4/F6 tapi tidak punya spek detail.
- Menambahkan baris estimasi kontras per warna di §5.4 dan aturan kontras wajib untuk pita `#c24b6e`/`#a73169`.
- Mengklarifikasi perbedaan CTA "Beli Lisensi" (plugin utama, direct-purchase) vs "Add to Cart" (addon/model, cart-based) di §7.4.
- Menaikkan status Sistem Lisensi dari "elemen pendukung" (7.7 lama) menjadi section tersendiri §7.9 dengan status sebagai core business logic, dan menandai F13 bergantung pada keputusan §12 poin 4.
- Menjawab posisi & ukuran `vid_footer.mp4` di §5.3 (sebelumnya Open Question).
- Menjelaskan mekanisme cart persistence (guest cart + merge saat login) di F5 dan §9 (sebelumnya tidak dijelaskan).
- Menambahkan requirement analytics (F12) yang sebelumnya tidak ada padahal §11 butuh data tracking.
- Menambahkan requirement `prefers-reduced-motion` untuk video footer (F11, §9).
- Menambahkan `logo_dark.png` sebagai varian logo untuk kasus kontras kurang di footer (§5.1, §5.5).
- Sitemap (§6) diperbarui dengan `#models` dan `#builds` (opsional).

---

*Dokumen ini adalah PRD tingkat landing page. Detail halaman produk, checkout, dan portal member akan dibuatkan PRD terpisah.*
