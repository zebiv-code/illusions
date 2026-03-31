import { CATEGORIES, ILLUSIONS } from './illusions.js';
import { renderers } from './renderers.js';

// --- State ---
let activeCategory = null;
let searchQuery = '';
let currentCleanup = null;
let cardCleanups = [];

// --- DOM ---
const gallery = document.getElementById('gallery');
const categoriesEl = document.getElementById('categories');
const searchInput = document.getElementById('search');
const searchClear = document.getElementById('search-clear');
const statsEl = document.getElementById('stats');
const modal = document.getElementById('modal');

// --- Init ---
function init() {
    buildCategories();
    renderGallery();
    bindEvents();
}

// --- Categories ---
function buildCategories() {
    const allPill = document.createElement('button');
    allPill.className = 'cat-pill active';
    allPill.textContent = 'All';
    allPill.dataset.cat = '';
    categoriesEl.appendChild(allPill);

    for (const cat of CATEGORIES) {
        const pill = document.createElement('button');
        pill.className = 'cat-pill';
        pill.textContent = cat.name;
        pill.dataset.cat = cat.id;
        categoriesEl.appendChild(pill);
    }
}

function setCategory(catId) {
    activeCategory = catId || null;
    for (const pill of categoriesEl.children) {
        pill.classList.toggle('active', pill.dataset.cat === (catId || ''));
    }
    renderGallery();
}

// --- Gallery ---
function getFilteredIllusions() {
    let items = ILLUSIONS;

    if (activeCategory) {
        items = items.filter(i => i.category === activeCategory);
    }

    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        items = items.filter(i =>
            i.name.toLowerCase().includes(q) ||
            i.description.toLowerCase().includes(q) ||
            i.category.toLowerCase().includes(q)
        );
    }

    return items;
}

function renderGallery() {
    // Clean up previous card animations
    for (const cleanup of cardCleanups) cleanup();
    cardCleanups = [];

    gallery.innerHTML = '';
    const items = getFilteredIllusions();

    statsEl.textContent = `${items.length} of ${ILLUSIONS.length} illusions`;

    for (let idx = 0; idx < items.length; idx++) {
        const illusion = items[idx];
        const card = document.createElement('div');
        card.className = 'card';
        card.style.animationDelay = `${idx * 0.03}s`;

        const catInfo = CATEGORIES.find(c => c.id === illusion.category);
        const catName = catInfo ? catInfo.name : illusion.category;

        card.innerHTML = `
            <div class="card-preview"></div>
            <div class="card-body">
                <div class="card-category">${catName}</div>
                <div class="card-title">${illusion.name}</div>
                <div class="card-desc">${illusion.description}</div>
            </div>
        `;

        card.addEventListener('click', () => openModal(illusion));
        gallery.appendChild(card);

        // Render preview canvas
        const preview = card.querySelector('.card-preview');
        const canvas = document.createElement('canvas');
        const size = 300;
        canvas.width = size;
        canvas.height = size;
        preview.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        const renderer = renderers[illusion.renderer];
        if (renderer) {
            const defaultControls = {};
            if (illusion.controls) {
                for (const ctrl of illusion.controls) {
                    if (ctrl.type === 'range') defaultControls[ctrl.id] = ctrl.value;
                    if (ctrl.type === 'checkbox') defaultControls[ctrl.id] = false;
                }
            }
            const cleanup = renderer(ctx, canvas, defaultControls);
            if (typeof cleanup === 'function') {
                cardCleanups.push(cleanup);
            }
        }
    }
}

// --- Modal ---
function openModal(illusion) {
    if (currentCleanup) {
        currentCleanup();
        currentCleanup = null;
    }

    const catInfo = CATEGORIES.find(c => c.id === illusion.category);
    const catName = catInfo ? catInfo.name : illusion.category;

    modal.querySelector('.modal-category').textContent = catName;
    modal.querySelector('.modal-title').textContent = illusion.name;
    modal.querySelector('.modal-description').textContent = illusion.description;
    modal.querySelector('.modal-explanation-text').textContent = illusion.explanation;

    // Controls
    const controlsEl = modal.querySelector('.modal-controls');
    controlsEl.innerHTML = '';

    const controlState = {};
    const controlInputs = {}; // track input elements for cross-control updates

    if (illusion.controls) {
        for (const ctrl of illusion.controls) {
            if (ctrl.type === 'range') {
                controlState[ctrl.id] = ctrl.value;
                const label = document.createElement('label');
                label.innerHTML = `${ctrl.label}: <span>${ctrl.value}</span>`;
                const input = document.createElement('input');
                input.type = 'range';
                input.min = ctrl.min;
                input.max = ctrl.max;
                input.value = ctrl.value;
                controlInputs[ctrl.id] = { input, label };
                let rafPending = false;
                input.addEventListener('input', () => {
                    controlState[ctrl.id] = Number(input.value);
                    label.querySelector('span').textContent = input.value;
                    if (!rafPending) {
                        rafPending = true;
                        requestAnimationFrame(() => {
                            rafPending = false;
                            rerenderModal(illusion, controlState);
                        });
                    }
                });
                label.appendChild(input);
                controlsEl.appendChild(label);
            } else if (ctrl.type === 'checkbox') {
                controlState[ctrl.id] = false;
                const label = document.createElement('label');
                const input = document.createElement('input');
                input.type = 'checkbox';
                input.addEventListener('change', () => {
                    controlState[ctrl.id] = input.checked;
                    rerenderModal(illusion, controlState);
                });
                label.appendChild(input);
                label.appendChild(document.createTextNode(' ' + ctrl.label));
                controlsEl.appendChild(label);
            } else if (ctrl.type === 'button') {
                const btn = document.createElement('button');
                btn.textContent = ctrl.label;
                btn.style.cssText = 'padding:6px 14px; background:var(--accent); color:#fff; border:none; border-radius:6px; cursor:pointer; font-size:0.85rem; font-family:inherit;';
                btn.addEventListener('click', () => {
                    // Reset all range controls to their default values
                    for (const c of illusion.controls) {
                        if (c.type === 'range' && controlInputs[c.id]) {
                            controlState[c.id] = c.value;
                            controlInputs[c.id].input.value = c.value;
                            controlInputs[c.id].label.querySelector('span').textContent = c.value;
                        }
                    }
                    rerenderModal(illusion, controlState);
                });
                controlsEl.appendChild(btn);
            }
        }
    }

    // Source
    modal.querySelector('.modal-source').innerHTML = '';

    // Render
    renderModalCanvas(illusion, controlState);
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function renderModalCanvas(illusion, controls) {
    if (currentCleanup) {
        currentCleanup();
        currentCleanup = null;
    }

    const canvas = document.getElementById('modal-canvas');
    const dpr = window.devicePixelRatio || 1;
    const displaySize = Math.min(600, window.innerWidth * 0.9);
    canvas.style.width = displaySize + 'px';
    canvas.style.height = displaySize + 'px';
    canvas.width = displaySize * dpr;
    canvas.height = displaySize * dpr;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    // Reset canvas logical size for renderers
    canvas.width = displaySize;
    canvas.height = displaySize;

    const renderer = renderers[illusion.renderer];
    if (renderer) {
        const cleanup = renderer(ctx, canvas, controls);
        if (typeof cleanup === 'function') {
            currentCleanup = cleanup;
        }
    }
}

function rerenderModal(illusion, controls) {
    renderModalCanvas(illusion, controls);
}

function closeModal() {
    if (currentCleanup) {
        currentCleanup();
        currentCleanup = null;
    }
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}

// --- Events ---
function bindEvents() {
    // Category pills
    categoriesEl.addEventListener('click', (e) => {
        const pill = e.target.closest('.cat-pill');
        if (pill) setCategory(pill.dataset.cat);
    });

    // Search
    searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value.trim();
        searchClear.classList.toggle('hidden', !searchQuery);
        renderGallery();
    });

    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        searchClear.classList.add('hidden');
        renderGallery();
    });

    // Modal close
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

// --- Start ---
init();
