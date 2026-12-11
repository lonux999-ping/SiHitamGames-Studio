import { games, statusLabel } from './data/games.js';
import {
  playHover,
  playClick,
  playToggle,
  isSfxEnabled,
  setSfxEnabled
} from './utils/sound.js';

const BASE = import.meta.env.BASE_URL;

const grid = document.getElementById('gameGrid');
const modal = document.getElementById('gameModal');
const modalTitle = document.getElementById('modalTitle');
const modalGenre = document.getElementById('modalGenre');
const modalGallery = document.getElementById('modalGallery');
const modalDesc = document.getElementById('modalDesc');
const modalLink = document.getElementById('modalLink');
const modalGitHub = document.getElementById('modalGitHub');
const closeModalBtn = document.getElementById('closeModal');
const toggleSfxBtn = document.getElementById('toggleSfx');
const toggleCrtBtn = document.getElementById('toggleCrt');

let lastFocused = null;

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function thumbMarkup(game) {
  if (game.thumbnail) {
    return `<img src="${BASE}${game.thumbnail}" alt="${esc(game.title)} — thumbnail" loading="eager" decoding="async" />`;
  }
  return '<div class="thumb-placeholder" aria-hidden="true"><span>WIP PROTOTYPE</span></div>';
}

function cardMarkup(game) {
  const badgeClass = game.status === 'released' ? 'badge released' : 'badge';
  const isReleased = game.status === 'released';

  return `
    <article class="pixel-box game-card">
      <div>
        <div class="game-thumb">
          <span class="${badgeClass}">${statusLabel[game.status]}</span>
          ${thumbMarkup(game)}
        </div>
        <h3>${esc(game.title)}</h3>
        <p>${esc(game.shortDesc)}</p>
      </div>
      <button class="pixel-btn sfx-click" type="button" data-open="${esc(game.id)}">INSPECT ▶</button>
    </article>
  `;
}

function renderGames(filter = 'all') {
  const list = filter === 'all' ? games : games.filter((game) => game.status === filter);

  if (list.length === 0) {
    grid.innerHTML = '<div class="empty-state">BELUM ADA GAME MENUNJUK FILTER INI.</div>';
    return;
  }

  grid.innerHTML = list.map(cardMarkup).join('');
}

function openModal(id) {
  const game = games.find((item) => item.id === id);
  if (!game) return;

  lastFocused = document.activeElement;

  modalTitle.textContent = game.title;
  modalGenre.textContent = `${game.genre} • ${game.year} • ${statusLabel[game.status]}`;

  if (game.screenshots && game.screenshots.length > 0) {
    modalGallery.innerHTML = game.screenshots
      .map(
        (src, index) =>
          `<img src="${BASE}${src}" alt="${esc(game.title)} — screenshot ${index + 1}" loading="eager" decoding="async" />`
      )
      .join('');
  } else {
    modalGallery.innerHTML = '<div class="gallery-empty">SCREENSHOT COMING SOON — PROTOTIPE BELUM RILIS.</div>';
  }

  modalDesc.textContent = game.fullDesc;

  if (game.links.play && game.links.play !== '#') {
    modalLink.href = game.links.play;
    modalLink.hidden = false;
    modalLink.textContent = 'PLAY NOW ▶';
  } else {
    modalLink.href = '#';
    modalLink.hidden = true;
  }

  modalGitHub.href = game.links.github || 'https://github.com/lonux999-ping';

  modal.classList.add('open');
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-content').focus();
}

function closeModal() {
  modal.classList.remove('open');
  document.body.classList.remove('modal-open');
  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus();
  }
}

// Filter buttons
document.querySelectorAll('.filter-bar button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter-bar button').forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    renderGames(button.dataset.filter);
  });
});

// Karty + modal (event delegation agar aman saat re-render)
grid.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-open]');
  if (!trigger) return;
  openModal(trigger.dataset.open);
});

// Modal controls
closeModalBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});

// HUD toggles
toggleSfxBtn.addEventListener('click', () => {
  const next = !isSfxEnabled();
  setSfxEnabled(next);
  toggleSfxBtn.textContent = `SFX: ${next ? 'ON' : 'OFF'}`;
  toggleSfxBtn.classList.toggle('off', !next);
});

toggleCrtBtn.addEventListener('click', () => {
  const active = document.body.classList.toggle('crt-active');
  toggleCrtBtn.textContent = `CRT: ${active ? 'ON' : 'OFF'}`;
  toggleCrtBtn.classList.toggle('off', !active);
  if (active) playToggle();
});

// Audio UX: hover per elemen, click per tombol/tautan
let lastHoverTarget = null;
document.addEventListener(
  'pointerover',
  (event) => {
    const target = event.target.closest('a, button, .game-card');
    if (!target || target === lastHoverTarget) return;
    lastHoverTarget = target;
    playHover();
  },
  true
);

document.addEventListener('click', (event) => {
  if (event.target.closest('#toggleSfx, #toggleCrt')) return;
  if (event.target.closest('a, button')) playClick();
});

// Init
renderGames('all');

// Tagline typewriter (dipertahankan teks utuh untuk no-JS / screen reader via aria-label)
const taglineText = document.getElementById('taglineText');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (taglineText && !reduceMotion) {
  const fullText = taglineText.textContent;
  let index = 0;
  taglineText.textContent = '';

  const typeTick = () => {
    index += 1;
    taglineText.textContent = fullText.slice(0, index);
    if (index < fullText.length) {
      setTimeout(typeTick, 18);
    }
  };

  typeTick();
}