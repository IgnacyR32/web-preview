'use strict';

/* === NAV + FOOTER INJECTION === */
function renderNav(activePage) {
  const pages = [
    { id: 'o-nas',      label: 'O nas',      href: 'o-nas.html' },
    { id: 'events',     label: 'Wydarzenia', href: 'events.html' },
    { id: 'menu',       label: 'Menu',       href: 'menu.html' },
    { id: 'rezerwacje', label: 'Rezerwacje', href: 'rezerwacje.html' },
  ];

  const desktopLinks = pages.map(p => `
    <a href="${p.href}" class="text-[13px] font-medium tracking-wide transition-colors duration-200 ${p.id === activePage ? 'text-white' : 'text-white/45 hover:text-white'}" ${p.id === activePage ? 'aria-current="page"' : ''}>
      ${p.label}
    </a>`).join('');

  const mobileLinks = pages.map(p => `
    <a href="${p.href}" ${p.id === activePage ? 'class="active" aria-current="page"' : ''}>
      ${p.label}
    </a>`).join('');

  const footerLinks = pages.map(p => `
    <a href="${p.href}" class="text-[13px] text-white/40 hover:text-white/80 transition-colors">${p.label}</a>`).join('');

  const navHTML = `
    <a href="#main" class="skip-link">Przejdź do treści</a>
    <nav id="main-nav" class="fixed top-0 inset-x-0 z-50 h-16" role="navigation" aria-label="Główna nawigacja">
      <div class="max-w-[1280px] mx-auto px-6 h-full flex items-center justify-between">
        <a href="index.html" class="text-[15px] font-bold uppercase tracking-[0.12em]" aria-label="SiSi Wrocław — strona główna">
          Si<span class="text-[#c9a84c]">Si</span>
        </a>
        <div class="hidden md:flex items-center gap-9">
          ${desktopLinks}
          <a href="rezerwacje.html" class="btn-rsvp text-[11px]">Rezerwuj</a>
        </div>
        <button id="hamburger" class="md:hidden flex flex-col gap-[6px] items-end p-2" aria-label="Otwórz menu" aria-expanded="false" aria-controls="mobile-menu">
          <span class="block w-6 h-[1.5px] bg-white transition-all"></span>
          <span class="block w-6 h-[1.5px] bg-white transition-all"></span>
          <span class="block w-4 h-[1.5px] bg-white/50 transition-all"></span>
        </button>
      </div>
    </nav>
    <div id="mobile-menu" hidden role="dialog" aria-label="Menu mobilne" aria-modal="true">
      <button id="mobile-close" style="position:absolute;top:1.25rem;right:1.5rem;background:none;border:none;color:rgba(255,255,255,0.4);font-size:2rem;cursor:pointer;line-height:1;" aria-label="Zamknij menu">&times;</button>
      ${mobileLinks}
    </div>`;

  const footerHTML = `
    <footer class="border-t border-white/[0.07] mt-32">
      <div class="max-w-[1280px] mx-auto px-6 py-16 md:py-20">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div class="md:col-span-1">
            <div class="text-[15px] font-bold uppercase tracking-[0.12em] mb-4">
              Si<span class="text-[#c9a84c]">Si</span> Wrocław
            </div>
            <p class="text-[13px] text-white/35 leading-relaxed">Premium klub muzyczny<br>w centrum Wrocławia.</p>
          </div>
          <div class="flex flex-col gap-3">
            <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-white/22 mb-1">Nawigacja</p>
            ${footerLinks}
          </div>
          <div class="flex flex-col gap-2">
            <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-white/22 mb-1">Kontakt</p>
            <p class="text-[13px] text-white/40">ul. Świdnicka 1<br>50-000 Wrocław</p>
            <a href="tel:+48710000000" class="text-[13px] text-white/40 hover:text-white/80 transition-colors mt-1">+48 71 000 0000</a>
            <a href="mailto:kontakt@sisiwroclaw.pl" class="text-[13px] text-white/40 hover:text-white/80 transition-colors">kontakt@sisiwroclaw.pl</a>
          </div>
          <div class="flex flex-col gap-2">
            <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-white/22 mb-1">Godziny</p>
            <p class="text-[13px] text-white/40">Piątek – Sobota<br>20:00 – 04:00</p>
            <p class="text-[13px] text-white/40 mt-2">Niedziela<br>18:00 – 01:00</p>
            <div class="flex gap-4 mt-4">
              <a href="https://www.instagram.com/sisiwroclaw" rel="noopener noreferrer" class="text-[13px] text-white/40 hover:text-white/80 transition-colors">Instagram</a>
              <a href="https://www.facebook.com/sisiwroclaw" rel="noopener noreferrer" class="text-[13px] text-white/40 hover:text-white/80 transition-colors">Facebook</a>
            </div>
          </div>
        </div>
        <div class="border-t border-white/[0.05] mt-16 pt-8">
          <p class="text-[11px] text-white/18">&copy; 2026 SiSi Wrocław. Wszelkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>`;

  const navEl = document.getElementById('nav-placeholder');
  const footerEl = document.getElementById('footer-placeholder');
  if (navEl) navEl.innerHTML = navHTML;
  if (footerEl) footerEl.innerHTML = footerHTML;

  initHamburger();
  initNavScroll();
}

/* === HAMBURGER === */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('mobile-close');
  if (!hamburger || !menu) return;

  const focusable = () => Array.from(menu.querySelectorAll('a[href], button:not([disabled])'));

  function open() {
    menu.hidden = false;
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const els = focusable();
    if (els.length) els[0].focus();
  }

  function close() {
    menu.hidden = true;
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.focus();
  }

  hamburger.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);

  menu.addEventListener('keydown', e => {
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    const els = focusable();
    if (!els.length) return;
    const first = els[0], last = els[els.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

/* === NAV SCROLL === */
function initNavScroll() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;
  const update = () => nav.classList.toggle('nav-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* === GSAP ANIMATIONS === */
function initGSAP() {
  if (typeof gsap === 'undefined') return;
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero entrance timeline
  const heroLabel = document.querySelector('.hero-label');
  const heroTitle = document.querySelector('.hero-title');
  const heroSub   = document.querySelector('.hero-sub');
  const heroCtas  = document.querySelector('.hero-ctas');
  const heroScroll = document.querySelector('.hero-scroll-hint');

  if (heroTitle) {
    const tl = gsap.timeline({ delay: 0.08 });
    if (heroLabel)  tl.from(heroLabel,  { opacity: 0, y: 14, duration: 0.65, ease: 'power3.out' }, 0);
    tl.from(heroTitle, { opacity: 0, y: 44, duration: 0.9, ease: 'power3.out' }, 0.12);
    if (heroSub)   tl.from(heroSub,    { opacity: 0, y: 24, duration: 0.7, ease: 'power3.out' }, 0.32);
    if (heroCtas)  tl.from(heroCtas,   { opacity: 0, y: 18, duration: 0.6, ease: 'power3.out' }, 0.46);
    if (heroScroll) tl.from(heroScroll, { opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.9);
  }

  // Hero parallax
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg && typeof ScrollTrigger !== 'undefined') {
    gsap.to(heroBg, {
      y: '28%', ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top', end: 'bottom top', scrub: true,
      }
    });
  }

  // Scroll reveals
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.utils.toArray('.gs-reveal').forEach(el => {
      gsap.from(el, {
        opacity: 0, y: 36, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });

    gsap.utils.toArray('.gs-stagger').forEach(container => {
      const items = Array.from(container.children);
      if (!items.length) return;
      gsap.from(items, {
        opacity: 0, y: 28, stagger: 0.07, duration: 0.65, ease: 'power3.out',
        scrollTrigger: { trigger: container, start: 'top 82%' }
      });
    });

    gsap.utils.toArray('.gs-image').forEach(el => {
      gsap.from(el, {
        opacity: 0, scale: 1.04, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });
  }
}

/* === RESERVATION FORM === */
function initReservationForm() {
  const form = document.getElementById('reservation-form');
  if (!form) return;
  const container = document.querySelector('.form-container');
  const success   = document.querySelector('.success-container');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (container) container.style.display = 'none';
    if (success) { success.classList.add('visible'); success.focus(); }
  });
}

/* === INIT === */
document.addEventListener('DOMContentLoaded', () => {
  initGSAP();
  initReservationForm();
});
