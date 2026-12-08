/* =====================================================================
   KONFIGURASI: isi bagian ini, sisanya tidak perlu diubah.
   Kosongkan ('') untuk menyembunyikan tombol/tautan yang bersangkutan.
   ===================================================================== */
const CONFIG = {
  // Pilih salah satu cara kirim pesan (urutan prioritas: formEndpoint, lalu email).
  // 1) Formspree (gratis, pesan masuk ke email): 'https://formspree.io/f/xxxxxxx'
  formEndpoint: '',
  // 2) Membuka aplikasi email pengunjung: 'nama@gmail.com'
  email: 'putraaafaabianooo@gmail.com',

  links: {
    github: '',     // contoh: 'https://github.com/username'
    linkedin: '',   // contoh: 'https://www.linkedin.com/in/username'
    instagram: '',  // contoh: 'https://instagram.com/username'
    whatsapp: '',   // contoh: 'https://wa.me/6281234567890'
    cv: '',         // contoh: 'cv-fabiano.pdf' (taruh berkasnya di folder yang sama)
    proyekKasir: '',
    proyekJaringan: '',
    proyekPortofolio: '',
  },
};

(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Tema gelap/terang ------------------------------------------------
  const themeBtns = $$('.theme-toggle');
  const metaTheme = $('meta[name="theme-color"]');
  function setTheme(mode, persist = true) {
    root.setAttribute('data-bs-theme', mode);
    if (metaTheme) metaTheme.content = mode === 'dark' ? '#060606' : '#f7f3ea';
    themeBtns.forEach((b) => {
      b.innerHTML = mode === 'dark'
        ? '<i class="bi bi-sun-fill" aria-hidden="true"></i>'
        : '<i class="bi bi-moon-stars-fill" aria-hidden="true"></i>';
      b.setAttribute('aria-label', mode === 'dark' ? 'Aktifkan mode siang' : 'Aktifkan mode malam');
    });
    if (persist) { try { localStorage.setItem('tema', mode); } catch {} }
  }
  setTheme(root.getAttribute('data-bs-theme') || 'dark', false);
  themeBtns.forEach((b) => b.addEventListener('click', () => {
    if (!reduceMotion) { root.classList.add('theme-fade'); setTimeout(() => root.classList.remove('theme-fade'), 500); }
    setTheme(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
  }));
  // 2. Tautan sosial/proyek: tampil hanya jika diisi --------------------
  $$('[data-link]').forEach((el) => {
    const url = CONFIG.links[el.dataset.link];
    if (url) { el.href = url; el.hidden = false; }
  });

  // 3. Tutup menu geser di HP setelah link diklik -----------------------
  const sidebar = $('#sidebar');
  $$('#sideNav .nav-link').forEach((link) => link.addEventListener('click', () => {
    const inst = bootstrap.Offcanvas.getInstance(sidebar);
    if (inst) inst.hide();
  }));

  // 4. Pratinjau piagam: tombol, keyboard, geser (swipe) ----------------
  const certModalEl = $('#certModal');
  const certModal = new bootstrap.Modal(certModalEl);
  const certBtns = $$('.cert-btn');
  const certImg = $('#certImg');
  const certTitle = $('#certTitle');
  const certCounter = $('#certCounter');
  let certIdx = 0;

  function showCert(i) {
    certIdx = (i + certBtns.length) % certBtns.length;
    const { img, title } = certBtns[certIdx].dataset;
    certImg.src = img; certImg.alt = title;
    certTitle.textContent = title;
    certCounter.textContent = `${certIdx + 1} dari ${certBtns.length}`;
  }
  certBtns.forEach((btn, i) => btn.addEventListener('click', () => { showCert(i); certModal.show(); }));
  $('#certPrev').addEventListener('click', () => showCert(certIdx - 1));
  $('#certNext').addEventListener('click', () => showCert(certIdx + 1));
  certModalEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showCert(certIdx - 1);
    if (e.key === 'ArrowRight') showCert(certIdx + 1);
  });
  let touchX = null;
  const certBody = $('#certBody');
  certBody.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  certBody.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showCert(certIdx + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });
  certModalEl.addEventListener('hidden.bs.modal', () => { certImg.removeAttribute('src'); });

  // 5. Formulir kontak ---------------------------------------------------
  const form = $('#contactForm');
  const statusBox = $('#formStatus');
  const submitBtn = $('#submitBtn');
  const spinner = $('.spinner-border', submitBtn);
  const label = $('.btn-label', submitBtn);
  const pesan = $('#pesan');
  const counter = $('#pesanCount');

  function updateCounter() {
    const max = +pesan.maxLength;
    counter.textContent = `${pesan.value.length}/${max}`;
    counter.classList.toggle('warn', pesan.value.length > max * 0.9);
  }
  pesan.addEventListener('input', updateCounter);
  updateCounter();

  function showStatus(type, text) {
    statusBox.className = `alert alert-${type} mt-3 mb-0`;
    statusBox.setAttribute('role', type === 'danger' ? 'alert' : 'status');
    statusBox.textContent = text;
  }
  function setLoading(on) {
    submitBtn.disabled = on;
    spinner.classList.toggle('d-none', !on);
    label.textContent = on ? 'Mengirim…' : 'Kirim pesan';
  }
  // validasi langsung saat pengunjung mengisi
  $$('.form-control', form).forEach((el) => el.addEventListener('blur', () => {
    el.classList.toggle('is-invalid', !el.checkValidity());
    el.classList.toggle('is-valid', el.checkValidity());
  }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      $(':invalid', form)?.focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    if (data._gotcha) return; // bot
    const nama = data.nama.trim(), email = data.email.trim(), isi = data.pesan.trim();

    if (CONFIG.formEndpoint) {
      setLoading(true);
      try {
        const res = await fetch(CONFIG.formEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ nama, email, pesan: isi }),
        });
        if (!res.ok) throw new Error(res.status);
        showStatus('success', `Terima kasih, ${nama}! Pesan Anda sudah terkirim.`);
        form.reset(); form.classList.remove('was-validated'); updateCounter();
        $$('.form-control', form).forEach((el) => el.classList.remove('is-valid', 'is-invalid'));
      } catch {
        showStatus('danger', 'Pesan belum terkirim. Periksa koneksi Anda lalu coba lagi.');
      } finally { setLoading(false); }
    } else if (CONFIG.email) {
      const subject = encodeURIComponent(`Pesan dari ${nama} (portofolio)`);
      const body = encodeURIComponent(`${isi}\n\nNama: ${nama}\nEmail: ${email}`);
      window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
      showStatus('success', `Terima kasih, ${nama}! Aplikasi email Anda akan terbuka untuk mengirim pesan.`);
    } else {
      // Belum dikonfigurasi: jujur kepada pengunjung, jangan pura-pura terkirim.
      console.warn('Formulir belum aktif: isi CONFIG.formEndpoint atau CONFIG.email di script.js');
      showStatus('warning', 'Formulir ini belum aktif. Silakan hubungi saya lewat tautan di menu samping.');
    }
  });

  // 6. Progres gulir + tombol kembali ke atas ---------------------------
  const bar = $('#progressBar');
  const toTop = $('#toTop');
  let ticking = false;
  function onScroll() {
    const max = root.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    const show = scrollY > 600;
    if (show) toTop.hidden = false;
    toTop.classList.toggle('show', show);
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  // 7. Sorotan kartu mengikuti kursor -----------------------------------
  $$('.tile').forEach((tile) => tile.addEventListener('pointermove', (e) => {
    const r = tile.getBoundingClientRect();
    tile.style.setProperty('--mx', `${e.clientX - r.left}px`);
    tile.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));

  // 8. Bagian muncul halus saat digulir ---------------------------------
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    root.classList.add('js');
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  }

  // 9. Gambar gagal dimuat tetap rapi -----------------------------------
  $$('img').forEach((img) => {
    const fail = () => img.classList.add('img-error');
    img.addEventListener('error', fail);
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
  });

  // 11. Tombol suka (disimpan di peramban pengunjung) ---------------------
  $$('.like-btn').forEach((btn) => {
    const key = `suka:${btn.dataset.like}`;
    const countEl = $('.like-count', btn);
    let state = { liked: false, count: 0 };
    try { state = { ...state, ...JSON.parse(localStorage.getItem(key)) }; } catch {}
    const render = () => {
      countEl.textContent = state.count;
      btn.classList.toggle('liked', state.liked);
      btn.setAttribute('aria-pressed', state.liked);
    };
    render();
    btn.addEventListener('click', () => {
      state.liked = !state.liked;
      state.count = Math.max(0, state.count + (state.liked ? 1 : -1));
      render();
      try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
    });
  });

  // 10. Tahun otomatis di footer ----------------------------------------
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();