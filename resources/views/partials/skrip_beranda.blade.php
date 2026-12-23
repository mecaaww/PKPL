{{-- Skrip khusus beranda. Isinya sama dengan bagian public/js/index.js yang dipakai beranda, ditambah tombol peta. --}}
<script>
document.addEventListener('DOMContentLoaded', () => {
  const el = (id) => document.getElementById(id);

  // Geser produk diskon
  const slider = el('diskonSlider'), diskonPrev = el('diskonPrev'), diskonNext = el('diskonNext');
  diskonNext.onclick = () => slider.scrollBy({ left: 220, behavior: 'smooth' });
  diskonPrev.onclick = () => slider.scrollBy({ left: -220, behavior: 'smooth' });
  if (document.querySelectorAll('#diskonItems > a').length < 6) {
    diskonPrev.classList.add('hidden');
    diskonNext.classList.add('hidden');
  }

  // Navbar saat halaman digulir
  const navbar = el('navbar'), gaya = ['shadow-md', 'bg-white/40', 'backdrop-blur-sm', 'rounded-2xl'];
  let terakhir = 0;
  window.addEventListener('scroll', () => {
    const posisi = window.pageYOffset;
    if (posisi === 0) {
      navbar.style.transform = 'translateY(0)';
      navbar.classList.remove(...gaya);
    } else if (posisi > terakhir) {
      navbar.style.transform = 'translateY(10px)';
      navbar.classList.add(...gaya);
    }
    terakhir = posisi;
  });

  // Banner
  const banner = ["{{ asset('assets/images/banner_1.webp') }}", "{{ asset('assets/images/banner_2.webp') }}"];
  const hero = el('hero');
  let gambar = el('heroImg'), urutan = 0;
  function geser(arah) {
    const berikut = (urutan + arah + banner.length) % banner.length;
    const baru = gambar.cloneNode();
    baru.src = banner[berikut];
    baru.style.transform = `translateX(${arah * 100}%)`;
    hero.appendChild(baru);
    requestAnimationFrame(() => {
      gambar.style.transform = `translateX(${arah * -100}%)`;
      baru.style.transform = 'translateX(0)';
    });
    setTimeout(() => {
      gambar.remove();
      gambar = baru;
      urutan = berikut;
    }, 500);
  }
  el('nextBtn').onclick = () => geser(1);
  el('prevBtn').onclick = () => geser(-1);

  // Filter kategori dan pindah halaman tanpa muat ulang
  const tombol = el('filterButton'), menu = el('filterMenu'), form = el('filterForm'), wadah = el('produkContainer');
  const muat = (url) => fetch(url, { headers: { 'X-Requested-With': 'XMLHttpRequest' } })
    .then((res) => res.text())
    .then((html) => { wadah.innerHTML = html; })
    .catch((err) => console.error(err));

  tombol.onclick = () => menu.classList.toggle('hidden');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const alamat = '?' + new URLSearchParams(new FormData(form)).toString();
    muat(alamat).then(() => window.history.replaceState({}, '', alamat));
  });
  document.addEventListener('click', (e) => {
    if (!tombol.contains(e.target) && !menu.contains(e.target)) menu.classList.add('hidden');
    const tautan = e.target.closest('a');
    if (tautan && tautan.href.includes('page=')) {
      e.preventDefault();
      muat(tautan.href);
    }
  });

  // Peta Google Maps dimuat setelah diklik
  el('tampilkanPeta').onclick = () => {
    const kotak = el('petaLokasi'), peta = document.createElement('iframe');
    peta.src = kotak.dataset.src;
    peta.title = 'Peta lokasi Apotek Alfina Rizqy';
    peta.className = 'w-full h-full';
    kotak.replaceWith(peta);
  };
});
</script>
