/**
 * Ari Finishing — script.js
 * Rotan & Furnitur Anyaman Tangan, Cirebon
 * =========================================
 * Konfigurasi: ubah WA_NUMBER sesuai nomor asli
 */

/* ================================================================
   KONFIGURASI
================================================================ */
const CONFIG = {
  // Nomor WhatsApp format internasional tanpa tanda + dan tanpa 0 di awal
  // Contoh: '6281234567890'  (untuk nomor 0812-3456-7890)
  WA_NUMBER: '62XXXXXXXXXX', // <-- GANTI DENGAN NOMOR ASLI
  BRAND_NAME: 'Ari Finishing',
};

function waLink(pesan) {
  return `https://wa.me/${CONFIG.WA_NUMBER}?text=${encodeURIComponent(pesan)}`;
}

function pesanProduk(nama) {
  return `Halo ${CONFIG.BRAND_NAME}, saya tertarik dengan produk ${nama}. Boleh saya mendapatkan informasi harga dan ketersediaan?`;
}

function pesanUmum() {
  return `Halo ${CONFIG.BRAND_NAME}, saya ingin konsultasi mengenai produk rotan. Bisa dibantu?`;
}

function pesanCustom() {
  return `Halo ${CONFIG.BRAND_NAME}, saya ingin memesan produk rotan custom. Bisa diskusi lebih lanjut?`;
}

/* ================================================================
   DATA PRODUK
================================================================ */
const PRODUK = [
  // Kursi & Sofa
  {
    id: 'kursi-rotan-klasik',
    kategori: 'kursi',
    nama: 'Kursi Rotan Klasik',
    deskripsi: 'Kursi rotan solid dengan anyaman kepang ganda, cocok untuk ruang tamu atau teras. Rangka kuat tahan lama.',
    ukuran: '60 × 60 × 90 cm',
    finishing: 'Natural, Cokelat Madu, Putih Susu',
    foto: 'assets/images/kursi-klasik.jpg',
  },
  {
    id: 'sofa-rotan-2-dudukan',
    kategori: 'kursi',
    nama: 'Sofa Rotan 2 Dudukan',
    deskripsi: 'Sofa rotan dua dudukan dengan bantal empuk, ideal untuk sudut santai ruang keluarga.',
    ukuran: '120 × 68 × 85 cm',
    finishing: 'Natural, Walnut, Antique',
    foto: 'assets/images/sofa-2-dudukan.jpg',
  },
  {
    id: 'kursi-makan-rotan',
    kategori: 'kursi',
    nama: 'Kursi Makan Rotan',
    deskripsi: 'Kursi makan ringan dan kokoh, anyaman penuh dengan sandaran ergonomis.',
    ukuran: '45 × 50 × 92 cm',
    finishing: 'Natural, Honey, Dark Brown',
    foto: 'assets/images/kursi-makan.jpg',
  },
  // Meja Rotan
  {
    id: 'meja-kopi-rotan',
    kategori: 'meja',
    nama: 'Meja Kopi Rotan',
    deskripsi: 'Meja kopi bundar dengan kaki anyam rotan dan permukaan kaca tempered.',
    ukuran: 'Ø 70 × 42 cm',
    finishing: 'Natural, Cokelat Tua',
    foto: 'assets/images/meja-kopi.jpg',
  },
  {
    id: 'meja-makan-rotan',
    kategori: 'meja',
    nama: 'Meja Makan Rotan',
    deskripsi: 'Meja makan persegi panjang dengan rangka rotan dan permukaan kayu jati, elegan dan natural.',
    ukuran: '140 × 80 × 75 cm',
    finishing: 'Natural, Teak Finish',
    foto: 'assets/images/meja-makan.jpg',
  },
  {
    id: 'meja-sudut-rotan',
    kategori: 'meja',
    nama: 'Meja Sudut Rotan',
    deskripsi: 'Meja sudut minimalis untuk teras atau balkon, ringan dan mudah dipindahkan.',
    ukuran: '50 × 50 × 55 cm',
    finishing: 'Natural, Honey',
    foto: 'assets/images/meja-sudut.jpg',
  },
  // Ayunan & Kursi Gantung
  {
    id: 'kursi-gantung-kepompong',
    kategori: 'ayunan',
    nama: 'Kursi Gantung Kepompong',
    deskripsi: 'Kursi gantung berbentuk kepompong dengan anyaman rotan rapat. Dilengkapi bantalan bantal.',
    ukuran: 'Ø 100 × 120 cm',
    finishing: 'Natural, White Wash',
    foto: 'assets/images/kursi-kepompong.jpg',
  },
  {
    id: 'ayunan-teras-rotan',
    kategori: 'ayunan',
    nama: 'Ayunan Teras Rotan',
    deskripsi: 'Ayunan dua dudukan untuk teras, anyaman rapat tidak berderit, tahan cuaca.',
    ukuran: '130 × 65 × 100 cm',
    finishing: 'Natural, Antique Brown',
    foto: 'assets/images/ayunan-teras.jpg',
  },
  // Keranjang & Dekorasi
  {
    id: 'keranjang-rotan-serbaguna',
    kategori: 'dekorasi',
    nama: 'Keranjang Rotan Serbaguna',
    deskripsi: 'Keranjang rotan multifungsi, cocok untuk penyimpanan majalah, mainan, atau tanaman.',
    ukuran: 'Ø 35 × 40 cm',
    finishing: 'Natural, Bleached',
    foto: 'assets/images/keranjang.jpg',
  },
  {
    id: 'tudung-lampu-rotan',
    kategori: 'dekorasi',
    nama: 'Tudung Lampu Rotan',
    deskripsi: 'Tudung lampu gantung rotan anyaman geometri, menciptakan cahaya hangat yang dramatis.',
    ukuran: 'Ø 40 × 30 cm',
    finishing: 'Natural, Madu',
    foto: 'assets/images/tudung-lampu.jpg',
  },
  {
    id: 'pot-rotan-tanaman',
    kategori: 'dekorasi',
    nama: 'Pot Selongsong Rotan',
    deskripsi: 'Selongsong pot rotan anyam untuk tanaman hias indoor, tampilan bohemian-natural.',
    ukuran: 'Berbagai ukuran',
    finishing: 'Natural, White Wash',
    foto: 'assets/images/pot-rotan.jpg',
  },
  // Produk Custom
  {
    id: 'custom-order',
    kategori: 'custom',
    nama: 'Produk Custom',
    deskripsi: 'Desain sesuai keinginan Anda — ukuran, pola anyaman, jenis finishing, dan fungsi bisa disesuaikan sepenuhnya.',
    ukuran: 'Sesuai pesanan',
    finishing: 'Semua pilihan tersedia',
    foto: 'assets/images/custom.jpg',
  },
];

const GALERI = [
  { foto: 'assets/images/galeri-01.jpg', caption: 'Set kursi ruang tamu, finishing natural' },
  { foto: 'assets/images/galeri-02.jpg', caption: 'Meja kopi dengan kaca bulat' },
  { foto: 'assets/images/galeri-03.jpg', caption: 'Kursi gantung kepompong' },
  { foto: 'assets/images/galeri-04.jpg', caption: 'Sofa rotan 3 dudukan, bantal hijau' },
  { foto: 'assets/images/galeri-05.jpg', caption: 'Keranjang dekorasi set' },
  { foto: 'assets/images/galeri-06.jpg', caption: 'Ayunan teras, finishing antique' },
  { foto: 'assets/images/galeri-07.jpg', caption: 'Meja makan rotan 6 kursi' },
  { foto: 'assets/images/galeri-08.jpg', caption: 'Tudung lampu anyam geometri' },
];

/* ================================================================
   KATALOG — RENDER & FILTER
================================================================ */
function renderKatalog(filterKategori = 'semua') {
  const container = document.getElementById('katalogGrid');
  if (!container) return;

  const tampil = filterKategori === 'semua'
    ? PRODUK
    : PRODUK.filter(p => p.kategori === filterKategori);

  container.innerHTML = tampil.map(p => `
    <div class="produk-card" data-kategori="${p.kategori}">
      <div class="thumb">
        ${imgOrPlaceholder(p.foto, p.nama, 'weave-ph')}
        <span class="cat-badge">${labelKategori(p.kategori)}</span>
      </div>
      <div class="body">
        <h3>${p.nama}</h3>
        <p class="desc">${p.deskripsi}</p>
        <div class="produk-meta">
          <span><b>Ukuran:</b> ${p.ukuran}</span>
          <span><b>Finishing:</b> ${p.finishing}</span>
        </div>
        <a href="${waLink(pesanProduk(p.nama))}" target="_blank" rel="noopener" class="card-wa" aria-label="Tanyakan produk ${p.nama} via WhatsApp">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.556 4.116 1.526 5.844L.057 23.18a.75.75 0 0 0 .916.932l5.42-1.459A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.985 0-3.846-.55-5.44-1.506l-.388-.232-4.027 1.085 1.103-4.034-.253-.4A9.952 9.952 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
          Tanyakan Produk
        </a>
      </div>
    </div>
  `).join('');
}

function labelKategori(k) {
  const map = { kursi: 'Kursi & Sofa', meja: 'Meja', ayunan: 'Ayunan & Gantung', dekorasi: 'Dekorasi', custom: 'Custom' };
  return map[k] || k;
}

function imgOrPlaceholder(src, alt, cls) {
  return `
    <img
      src="${src}" alt="${alt}"
      loading="lazy"
      onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
    >
    <div class="img-placeholder ${cls}" style="display:none;">
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
      <span>Foto segera<br>hadir</span>
    </div>
  `;
}

/* ================================================================
   GALERI HASIL — RENDER & LIGHTBOX
================================================================ */
function renderGaleri() {
  const container = document.getElementById('galeriGrid');
  if (!container) return;

  container.innerHTML = GALERI.map((g, i) => `
    <div class="galeri-item" data-index="${i}" role="button" aria-label="Lihat ${g.caption}" tabindex="0">
      <img src="${g.foto}" alt="${g.caption}" loading="lazy"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
      <div class="img-placeholder weave-ph" style="display:none;">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
        <span>Foto hadir</span>
      </div>
      <div class="gi-overlay">
        <span class="gi-caption">${g.caption}</span>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.galeri-item').forEach(el => {
    el.addEventListener('click', () => openLightbox(parseInt(el.dataset.index)));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openLightbox(parseInt(el.dataset.index)); });
  });
}

let lbIndex = 0;
function openLightbox(index) {
  lbIndex = index;
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const cap = document.getElementById('lbCaption');
  const item = GALERI[index];
  img.src = item.foto;
  img.alt = item.caption;
  cap.textContent = item.caption;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function lbGo(dir) {
  lbIndex = (lbIndex + dir + GALERI.length) % GALERI.length;
  openLightbox(lbIndex);
}

/* ================================================================
   MOBILE NAV
================================================================ */
function initNav() {
  const burger = document.getElementById('burgerBtn');
  const menu   = document.getElementById('mobileMenu');
  if (!burger || !menu) return;
  burger.addEventListener('click', () => {
    menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', menu.classList.contains('open'));
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));
}

/* ================================================================
   KATALOG TABS
================================================================ */
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderKatalog(btn.dataset.kat);
    });
  });
}

/* ================================================================
   WHATSAPP LINKS — patch semua placeholder
================================================================ */
function initWaLinks() {
  // Floating button
  const floatBtn = document.getElementById('floatWaBtn');
  if (floatBtn) floatBtn.href = waLink(pesanUmum());

  // CTA band
  const ctaWa = document.getElementById('ctaWaBtn');
  if (ctaWa) ctaWa.href = waLink(pesanUmum());

  // Kontak
  const kontakWa = document.getElementById('kontakWaBtn');
  if (kontakWa) kontakWa.href = waLink(pesanCustom());

  // Nav CTA
  const navCta = document.getElementById('navCtaBtn');
  if (navCta) navCta.href = waLink(pesanCustom());

  // Hero
  const heroWa = document.getElementById('heroWaBtn');
  if (heroWa) heroWa.href = waLink(pesanUmum());
}

/* ================================================================
   LIGHTBOX EVENTS
================================================================ */
function initLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => lbGo(-1));
  document.getElementById('lbNext').addEventListener('click', () => lbGo(1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft')  lbGo(-1);
    if (e.key === 'ArrowRight') lbGo(1);
  });
}

/* ================================================================
   INIT
================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderKatalog('semua');
  renderGaleri();
  initNav();
  initTabs();
  initWaLinks();
  initLightbox();
});
