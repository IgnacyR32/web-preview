'use strict';

/* === PITCH PANEL === */

// Update CURRENT_SCORES with real Lighthouse numbers from sisiwroclaw.pl
// before the demo (run in Chrome DevTools → Lighthouse → Mobile).
// See TODOS.md TODO-1.
const CURRENT_SCORES = { perf: 45, seo: 45, a11y: 60, bp: 58 };
const DEMO_SCORES    = { perf: 95, seo: 98, a11y: 95, bp: 95 };

const PITCH_HTML = `
<div class="pitch-overlay" id="pitch-overlay" role="dialog" aria-modal="true" aria-label="Prezentacja porównawcza SiSi Wrocław" hidden>
  <div class="pitch-panel">
    <div class="pitch-panel-header">
      <span class="pitch-panel-title">SiSi Wrocław — Prezentacja</span>
      <button class="pitch-close" aria-label="Zamknij prezentację">×</button>
    </div>
    <div class="pitch-tabs-nav" role="tablist" aria-label="Zakładki prezentacji">
      <button class="pitch-tab-btn active" role="tab" aria-selected="true"  aria-controls="tab-why"      id="tab-btn-why">Co zmieniamy</button>
      <button class="pitch-tab-btn"        role="tab" aria-selected="false" aria-controls="tab-scores"   id="tab-btn-scores">Wyniki</button>
      <button class="pitch-tab-btn"        role="tab" aria-selected="false" aria-controls="tab-timeline" id="tab-btn-timeline">Plan</button>
    </div>

    <!-- TAB 1: CO ZMIENIAMY -->
    <div class="pitch-tab-content active" id="tab-why" role="tabpanel" aria-labelledby="tab-btn-why">
      <div class="pitch-why-list">
        <div class="pitch-why-item">
          <div class="pitch-why-col">
            <p class="pitch-why-col-label current">Teraz — sisiwroclaw.pl</p>
            <p>Statyczna strona bez responsywności — na telefonie tekst się urywa, obrazy nie skalują.</p>
          </div>
          <div class="pitch-why-col">
            <p class="pitch-why-col-label demo">Demo — ta strona</p>
            <p>Mobile-first: każdy element zaprojektowany od 320px. Przetestuj na telefonie teraz.</p>
          </div>
        </div>
        <div class="pitch-why-item">
          <div class="pitch-why-col">
            <p class="pitch-why-col-label current">Teraz</p>
            <p>Brak meta description, Open Graph i danych strukturalnych. Google nie wie co indeksuje.</p>
          </div>
          <div class="pitch-why-col">
            <p class="pitch-why-col-label demo">Demo</p>
            <p>Pełne meta tagi, OG, Twitter Card i schema.org NightClub. Lighthouse SEO ≥95.</p>
          </div>
        </div>
        <div class="pitch-why-item">
          <div class="pitch-why-col">
            <p class="pitch-why-col-label current">Teraz</p>
            <p>Czcionka systemowa (Arial/system-ui) — wygląda jak strona korporacyjna z 2010 roku.</p>
          </div>
          <div class="pitch-why-col">
            <p class="pitch-why-col-label demo">Demo</p>
            <p>Inter, lokalnie bundlowany — 24KB WOFF2, ładuje się offline, spójna identyfikacja we wszystkich przeglądarkach.</p>
          </div>
        </div>
        <div class="pitch-why-item">
          <div class="pitch-why-col">
            <p class="pitch-why-col-label current">Teraz</p>
            <p>Program wydarzeń nie jest na stronie głównej. Gość musi klikać, żeby zobaczyć co gra w ten weekend.</p>
          </div>
          <div class="pitch-why-col">
            <p class="pitch-why-col-label demo">Demo</p>
            <p>Trzy najbliższe wydarzenia tuż pod hero. Data złotą czcionką, gatunek muzyki, RSVP — trzy sekundy do decyzji.</p>
          </div>
        </div>
        <div class="pitch-why-item">
          <div class="pitch-why-col">
            <p class="pitch-why-col-label current">Teraz</p>
            <p>Zero dostępności (WCAG). Brak atrybutów ARIA, kontrast poniżej 3:1, brak obsługi klawiatury.</p>
          </div>
          <div class="pitch-why-col">
            <p class="pitch-why-col-label demo">Demo</p>
            <p>Pełne ARIA, focus trap w menu mobilnym, kontrast 21:1 (biały na #0a0a0a), skip-to-content na każdej stronie.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 2: WYNIKI LIGHTHOUSE -->
    <div class="pitch-tab-content" id="tab-scores" role="tabpanel" aria-labelledby="tab-btn-scores">
      <div class="pitch-scores">
        <div class="pitch-score-col">
          <p class="pitch-score-col-label current">sisiwroclaw.pl (teraz)</p>
          <div class="pitch-score-rows">
            <div class="pitch-score-row">
              <span class="pitch-score-name">Performance</span>
              <span class="pitch-score-value low" data-target="${CURRENT_SCORES.perf}">—</span>
            </div>
            <div class="pitch-score-row">
              <span class="pitch-score-name">SEO</span>
              <span class="pitch-score-value low" data-target="${CURRENT_SCORES.seo}">—</span>
            </div>
            <div class="pitch-score-row">
              <span class="pitch-score-name">Accessibility</span>
              <span class="pitch-score-value low" data-target="${CURRENT_SCORES.a11y}">—</span>
            </div>
            <div class="pitch-score-row">
              <span class="pitch-score-name">Best Practices</span>
              <span class="pitch-score-value low" data-target="${CURRENT_SCORES.bp}">—</span>
            </div>
          </div>
        </div>
        <div class="pitch-score-col">
          <p class="pitch-score-col-label demo">Demo (ta strona)</p>
          <div class="pitch-score-rows">
            <div class="pitch-score-row">
              <span class="pitch-score-name">Performance</span>
              <span class="pitch-score-value high" data-target="${DEMO_SCORES.perf}">—</span>
            </div>
            <div class="pitch-score-row">
              <span class="pitch-score-name">SEO</span>
              <span class="pitch-score-value high" data-target="${DEMO_SCORES.seo}">—</span>
            </div>
            <div class="pitch-score-row">
              <span class="pitch-score-name">Accessibility</span>
              <span class="pitch-score-value high" data-target="${DEMO_SCORES.a11y}">—</span>
            </div>
            <div class="pitch-score-row">
              <span class="pitch-score-name">Best Practices</span>
              <span class="pitch-score-value high" data-target="${DEMO_SCORES.bp}">—</span>
            </div>
          </div>
        </div>
      </div>
      <p class="pitch-disclaimer">Wyniki mierzone przez GitHub Pages (ijurkowski.github.io/web-preview/). Lokalne wyniki file:// mogą się różnić. Obecne wyniki sisiwroclaw.pl są szacunkowe — zaktualizuj przed prezentacją (TODOS.md #1).</p>
    </div>

    <!-- TAB 3: PLAN -->
    <div class="pitch-tab-content" id="tab-timeline" role="tabpanel" aria-labelledby="tab-btn-timeline">
      <div class="pitch-timeline">
        <div class="pitch-timeline-item">
          <div class="pitch-timeline-dot">1</div>
          <div class="pitch-timeline-body">
            <h3>Tydzień 1 — Projekt i zasoby</h3>
            <p>Sesja z zarządem: zebranie zdjęć, treści, kalendarza wydarzeń. Finalizacja identyfikacji wizualnej. Zakończenie: zatwierdzony projekt i zasoby.</p>
          </div>
        </div>
        <div class="pitch-timeline-item">
          <div class="pitch-timeline-dot">2</div>
          <div class="pitch-timeline-body">
            <h3>Tydzień 2–3 — Budowa</h3>
            <p>5 stron: Strona główna, Wydarzenia, Menu, Rezerwacje, O nas. Wszystko w czystym HTML/CSS/JS — bez frameworków, bez zależności. Pełna responsywność mobile-first.</p>
          </div>
        </div>
        <div class="pitch-timeline-item">
          <div class="pitch-timeline-dot">3</div>
          <div class="pitch-timeline-body">
            <h3>Tydzień 4 — Testy i optymalizacja</h3>
            <p>Lighthouse 90+ we wszystkich kategoriach. Testy na Chrome Android, iPhone, iPad. Weryfikacja ścieżek krytycznych: rezerwacje, program, nawigacja.</p>
          </div>
        </div>
        <div class="pitch-timeline-item">
          <div class="pitch-timeline-dot">4</div>
          <div class="pitch-timeline-body">
            <h3>Tydzień 5 — Wdrożenie</h3>
            <p>Migracja na nowy hosting lub GitHub Pages. Przekierowanie domeny. Monitoring po wdrożeniu. Szkolenie z obsługi aktualizacji treści.</p>
          </div>
        </div>
      </div>
      <div class="pitch-cta">
        <p>Gotowy projekt w 5 tygodni. Zero zewnętrznych zależności — strona działa offline, ładuje się w &lt;2s, jest widoczna w Google.</p>
        <a href="rezerwacje.html" class="btn-cta" onclick="closePitchPanel()">Porozmawiajmy →</a>
      </div>
    </div>
  </div>
</div>`;

/* === COUNTER ANIMATION === */
function animateCounter(el, target, duration) {
  const start = performance.now();
  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    el.textContent = Math.round(ease * target);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function animateScores() {
  document.querySelectorAll('.pitch-score-value[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    if (isNaN(target)) return;
    animateCounter(el, target, 900);
  });
}

/* === FOCUS TRAP (pitch panel) === */
function trapFocus(panel) {
  const selectors = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';
  const focusable = Array.from(panel.querySelectorAll(selectors));
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];

  panel.addEventListener('keydown', function handler(e) {
    if (e.key === 'Escape') { closePitchPanel(); return; }
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
    }
  });
}

/* === OPEN / CLOSE === */
function openPitchPanel() {
  const overlay = document.getElementById('pitch-overlay');
  if (!overlay) return;
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeBtn = overlay.querySelector('.pitch-close');
  if (closeBtn) closeBtn.focus();
}

function closePitchPanel() {
  const overlay = document.getElementById('pitch-overlay');
  if (!overlay) return;
  overlay.hidden = true;
  document.body.style.overflow = '';
  const pitchBtn = document.querySelector('.pitch-btn');
  if (pitchBtn) pitchBtn.focus();
}

/* === TABS === */
function switchTab(targetId) {
  const panel = document.getElementById('pitch-overlay');
  if (!panel) return;

  panel.querySelectorAll('.pitch-tab-btn').forEach(btn => {
    const isTarget = btn.getAttribute('aria-controls') === targetId;
    btn.classList.toggle('active', isTarget);
    btn.setAttribute('aria-selected', isTarget ? 'true' : 'false');
  });

  panel.querySelectorAll('.pitch-tab-content').forEach(content => {
    content.classList.toggle('active', content.id === targetId);
  });

  if (targetId === 'tab-scores') {
    setTimeout(animateScores, 100);
  }
}

/* === INIT === */
function initPitch() {
  document.body.insertAdjacentHTML('beforeend', PITCH_HTML);

  const pitchBtn = document.createElement('button');
  pitchBtn.className = 'pitch-btn';
  pitchBtn.setAttribute('aria-label', 'Otwórz prezentację porównawczą');
  pitchBtn.textContent = '↗ PITCH';
  document.body.appendChild(pitchBtn);

  pitchBtn.addEventListener('click', () => {
    pitchBtn.classList.add('no-pulse');
    openPitchPanel();
  });

  const overlay = document.getElementById('pitch-overlay');
  const closeBtn = overlay.querySelector('.pitch-close');
  if (closeBtn) closeBtn.addEventListener('click', closePitchPanel);

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closePitchPanel();
  });

  overlay.querySelectorAll('.pitch-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('aria-controls')));
  });

  trapFocus(overlay);
}

document.addEventListener('DOMContentLoaded', initPitch);
