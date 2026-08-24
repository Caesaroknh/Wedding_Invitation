document.addEventListener('DOMContentLoaded', () => {

  /* =========================================================
     0. GUEST NAME FROM URL (?to=Nama)
     Contoh link: index.html?to=Budi%20Santoso
  ========================================================= */
  const params = new URLSearchParams(window.location.search);
  const guestParam = params.get('to');
  const guestWrap = document.getElementById('opening-guest');
  const guestNameEl = document.getElementById('guest-name');
  if (guestParam && guestWrap && guestNameEl) {
    guestNameEl.textContent = decodeURIComponent(guestParam);
    guestWrap.hidden = false;
  }

  /* =========================================================
     1. BUKA UNDANGAN (opening cover)
  ========================================================= */
  const opening = document.getElementById('opening');
  const openBtn = document.getElementById('open-invitation');
  const body = document.body;
  const music = document.getElementById('bg-music');
  const musicToggle = document.getElementById('music-toggle');

  body.classList.add('no-scroll');

  openBtn.addEventListener('click', () => {
    opening.classList.add('is-hidden');
    body.classList.remove('no-scroll');

    // Coba putar musik otomatis setelah interaksi pengguna
    music.play().then(() => {
      musicToggle.classList.add('is-playing');
    }).catch(() => {
      // Jika gagal (misal file audio belum ditambahkan), abaikan tanpa error di UI
    });

    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 50);
  });

  /* =========================================================
     2. TOMBOL MUSIK
  ========================================================= */
  musicToggle.addEventListener('click', () => {
    if (music.paused) {
      music.play().then(() => musicToggle.classList.add('is-playing')).catch(() => {
        showToast('Tambahkan file musik di assets/audio/backsound.mp3');
      });
    } else {
      music.pause();
      musicToggle.classList.remove('is-playing');
    }
  });

  /* =========================================================
     3. NAVBAR: scroll style + hamburger mobile
  ========================================================= */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navbarMenu = document.getElementById('navbar-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);
    toggleBackToTop();
    setActiveNavLink();
  });

  hamburger.addEventListener('click', () => {
    const isOpen = navbarMenu.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navbarMenu.classList.remove('is-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', false);
    });
  });

  function setActiveNavLink() {
    const sections = ['hero', 'mempelai', 'kisah', 'acara', 'galeri', 'gift'];
    let current = sections[0];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 140) current = id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`);
    });
  }

  /* =========================================================
     4. COUNTDOWN
  ========================================================= */
  const weddingDate = new Date('2026-09-05T09:00:00+07:00').getTime();
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMinutes = document.getElementById('cd-minutes');
  const elSeconds = document.getElementById('cd-seconds');

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
      elDays.textContent = '00';
      elHours.textContent = '00';
      elMinutes.textContent = '00';
      elSeconds.textContent = '00';
      return;
    }
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    elDays.textContent = String(days).padStart(2, '0');
    elHours.textContent = String(hours).padStart(2, '0');
    elMinutes.textContent = String(minutes).padStart(2, '0');
    elSeconds.textContent = String(seconds).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* =========================================================
     5. FADE-IN ON SCROLL (IntersectionObserver)
  ========================================================= */
  const faders = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  faders.forEach(el => observer.observe(el));

  /* =========================================================
     6. BACK TO TOP
  ========================================================= */
  const backToTop = document.getElementById('back-to-top');
  function toggleBackToTop() {
    backToTop.classList.toggle('is-visible', window.scrollY > 500);
  }
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* =========================================================
     7. SALIN NOMOR REKENING
  ========================================================= */
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const number = btn.getAttribute('data-copy');

      if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(number);
          showToast('Nomor berhasil disalin');
          return;
        } catch (err) {
          // lanjut ke fallback execCommand di bawah
        }
      }

      // Fallback untuk file:// atau browser lama (tidak butuh secure context)
      try {
        const temp = document.createElement('textarea');
        temp.value = number;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast('Nomor berhasil disalin');
      } catch (err) {
        showToast('Nomor: ' + number);
      }
    });
  });

  /* =========================================================
     8. TOAST NOTIFICATION
  ========================================================= */
  const toast = document.getElementById('toast');
  let toastTimeout;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  /* =========================================================
     9. BUKU UCAPAN & DOA (disimpan sementara di memori halaman)
  ========================================================= */
  const wishForm = document.getElementById('wish-form');
  const wishList = document.getElementById('wish-list');
  const wishName = document.getElementById('wish-name');
  const wishMessage = document.getElementById('wish-message');

  wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = wishName.value.trim();
    const message = wishMessage.value.trim();
    if (!name || !message) return;

    const card = document.createElement('div');
    card.className = 'wish-card fade-in';
    card.innerHTML = `
      <p class="wish-card__name">${escapeHTML(name)}</p>
      <p class="wish-card__text">${escapeHTML(message)}</p>
    `;
    wishList.insertBefore(card, wishList.firstChild);
    requestAnimationFrame(() => card.classList.add('is-visible'));

    wishForm.reset();
    showToast('Ucapan terkirim, terima kasih');
  });

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* =========================================================
     10. TOMBOL BAGIKAN UNDANGAN
  ========================================================= */
  const shareBtn = document.getElementById('share-btn');
  const isSecureCtx = window.isSecureContext; // false jika dibuka via file:// langsung (bukan Live Server)

  shareBtn.addEventListener('click', async () => {
    const shareData = {
      title: 'The Wedding of Alfarisqi & Nayla',
      text: 'Kami mengundang Anda pada acara pernikahan kami, 05 September 2026.',
      url: window.location.href
    };

    // navigator.share & navigator.clipboard butuh secure context (https / localhost).
    // Di file:// (klik dua kali file), API ini bisa gagal aneh di sebagian Chrome,
    // jadi langsung pakai fallback manual yang aman di semua kondisi.
    if (isSecureCtx && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        // pengguna membatalkan share, lanjut ke fallback di bawah jika perlu
        return;
      }
    }

    if (isSecureCtx && navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Tautan undangan disalin');
        return;
      } catch (err) {
        // lanjut ke fallback execCommand di bawah
      }
    }

    // Fallback manual: gunakan execCommand (tidak butuh secure context)
    try {
      const temp = document.createElement('textarea');
      temp.value = window.location.href;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      showToast('Tautan undangan disalin');
    } catch (err) {
      showToast('Tautan: ' + window.location.href);
    }
  });

});
