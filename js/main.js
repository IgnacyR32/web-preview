'use strict';

/* === NAV INJECTION === */
function renderNav(activePage) {
  const pages = [
    { id: 'o-nas',       label: 'O nas',        href: 'o-nas.html' },
    { id: 'events',      label: 'Wydarzenia',   href: 'events.html' },
    { id: 'menu',        label: 'Menu',         href: 'menu.html' },
    { id: 'rezerwacje',  label: 'Rezerwacje',   href: 'rezerwacje.html' },
  ];

  const links = pages
    .map(p => {
      const isActive = p.id === activePage;
      return `<li><a href="${p.href}"${isActive ? ' class="active" aria-current="page"' : ''}>${p.label}</a></li>`;
    })
    .join('');

  const navHtml = `
<nav aria-label="Nawigacja główna" id="main-nav">
  <a href="index.html" class="logo" aria-label="SiSi Wrocław – strona główna">
    <span class="si-white">Si</span><span class="si-gold">Si</span>
  </a>
  <ul class="nav-links" role="list">${links}</ul>
  <button class="hamburger" aria-expanded="false" aria-controls="mobile-menu" aria-label="Otwórz menu">☰</button>
</nav>
<div id="mobile-menu" class="mobile-menu" role="dialog" aria-label="Menu nawigacji" aria-modal="true" hidden>
  <button class="mobile-close" aria-label="Zamknij menu">×</button>
  <ul class="mobile-nav-links" role="list">
    <li><a href="index.html"${activePage === 'index' ? ' class="active" aria-current="page"' : ''}>Strona główna</a></li>
    ${pages.map(p => `<li><a href="${p.href}"${p.id === activePage ? ' class="active" aria-current="page"' : ''}>${p.label}</a></li>`).join('')}
  </ul>
</div>`;

  const footerHtml = `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="logo" aria-label="SiSi Wrocław – strona główna">
          <span class="si-white">Si</span><span class="si-gold">Si</span>
        </a>
        <p>Muzyczna ewolucja w sercu Wrocławia. Piątek i sobota — najlepsza muzyka w mieście.</p>
      </div>
      <div class="footer-col">
        <h4>Nawigacja</h4>
        <ul>
          <li><a href="index.html">Strona główna</a></li>
          <li><a href="events.html">Wydarzenia</a></li>
          <li><a href="menu.html">Menu</a></li>
          <li><a href="rezerwacje.html">Rezerwacje</a></li>
          <li><a href="o-nas.html">O nas</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Kontakt</h4>
        <p>ul. Świdnicka 1<br>50-000 Wrocław</p>
        <p style="margin-top:12px"><a href="tel:+48710000000">+48 71 000 0000</a></p>
        <p><a href="mailto:kontakt@sisiwroclaw.pl">kontakt@sisiwroclaw.pl</a></p>
        <p style="margin-top:12px">Pt–Sb 20:00–04:00<br>Nd 18:00–01:00</p>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 SiSi Wrocław. Wszelkie prawa zastrzeżone.</p>
      <p><a href="https://www.instagram.com/sisiwroclaw" rel="noopener noreferrer">Instagram</a> · <a href="https://www.facebook.com/sisiwroclaw" rel="noopener noreferrer">Facebook</a></p>
    </div>
  </div>
</footer>`;

  const navEl = document.getElementById('nav-placeholder');
  if (navEl) {
    navEl.innerHTML = navHtml;
    initHamburger();
    initNavScroll();
  }

  const footerEl = document.getElementById('footer-placeholder');
  if (footerEl) footerEl.innerHTML = footerHtml;
}

/* === HAMBURGER MENU === */
function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const menu      = document.getElementById('mobile-menu');
  const close     = document.querySelector('.mobile-close');
  if (!hamburger || !menu) return;

  const focusableSelectors = 'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])';
  let focusableEls = [];

  function openMenu() {
    menu.hidden = false;
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Zamknij menu');
    document.body.style.overflow = 'hidden';
    focusableEls = Array.from(menu.querySelectorAll(focusableSelectors));
    if (focusableEls.length) focusableEls[0].focus();
  }

  function closeMenu() {
    menu.hidden = true;
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Otwórz menu');
    document.body.style.overflow = '';
    hamburger.focus();
  }

  hamburger.addEventListener('click', () => {
    menu.hidden ? openMenu() : closeMenu();
  });

  if (close) close.addEventListener('click', closeMenu);

  menu.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeMenu(); return; }
    if (e.key !== 'Tab') return;
    focusableEls = Array.from(menu.querySelectorAll(focusableSelectors));
    const first = focusableEls[0];
    const last  = focusableEls[focusableEls.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
    }
  });

  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
}

/* === NAV SCROLL BACKGROUND === */
function initNavScroll() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  function update() {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* === HERO PARALLAX (rAF + ticking flag) === */
function initParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  const MAX_OFFSET = 200;
  let ticking = false;

  function applyParallax() {
    const offset = Math.min(window.scrollY * 0.4, MAX_OFFSET);
    heroBg.style.transform = `translateY(${offset}px)`;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(applyParallax);
      ticking = true;
    }
  }, { passive: true });
}

/* === INTERSECTION OBSERVER FADE-INS === */
function initFadeIns() {
  const STAGGER_MS = 80;

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el    = entry.target;
        const delay = parseInt(el.dataset.stagger || '0', 10);
        setTimeout(() => el.classList.add('visible'), delay);
        observer.unobserve(el);
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.fade-in').forEach((el, i) => {
    if (!el.dataset.stagger) el.dataset.stagger = String(i * STAGGER_MS);
    observer.observe(el);
  });
}

/* === RESERVATION FORM SUCCESS STATE === */
function initReservationForm() {
  const form    = document.getElementById('reservation-form');
  const success = document.querySelector('.success-container');
  const container = document.querySelector('.form-container');
  if (!form || !success) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (container) container.style.display = 'none';
    success.classList.add('visible');
    success.focus();
    window.scrollTo({ top: success.offsetTop - 100, behavior: 'smooth' });
  });
}

/* === INIT === */
document.addEventListener('DOMContentLoaded', () => {
  initParallax();
  initFadeIns();
  initReservationForm();
});
