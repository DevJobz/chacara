/* ============================================================
   CHÁCARA MADRUGADA CAMPONESA — main.js
   Renders all JSON data, handles animations & interactions
   ============================================================ */

'use strict';

/* ============================================================
   1. CONSTANTES E CONFIGURAÇÃO
   ============================================================ */
const WA_NUM_1 = '5514999032924';
const WA_NUM_2 = '5514996851422';
const WA_NUM_3 = '5514996165560';
const BASE_PATH = '/dados/';

/* ============================================================
   2. UTILITÁRIOS
   ============================================================ */
function $(sel, ctx = document) { return ctx.querySelector(sel); }
function $$(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }

function waBuildLink(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function starsHTML(n) {
  return Array.from({ length: 5 }, (_, i) =>
    `<span class="star" aria-hidden="true">${i < n ? '★' : '☆'}</span>`
  ).join('');
}

function svgIcon(name) {
  const icons = {
    leaf: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    waves: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>`,
    flame: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    chevron: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
    users: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    expand: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>`,
    arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    arrowUp: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`,
    mappin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    phone: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.18a16 16 0 0 0 8 8l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 23 17.2v-.28z"/></svg>`,
    clock: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    globe: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  };
  return icons[name] || '';
}

/* ============================================================
   3. FETCH DE DADOS JSON
   ============================================================ */
async function fetchJSON(file) {
  try {
    const res = await fetch(`${BASE_PATH}${file}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    console.error(`Erro ao carregar ${file}:`, e);
    return null;
  }
}

async function fetchAll() {
  const [hero, historia, diferenciais, estruturas, galeria, depoimentos, contato, regras] =
    await Promise.all([
      fetchJSON('hero.json'),
      fetchJSON('historia.json'),
      fetchJSON('diferenciais.json'),
      fetchJSON('estruturas.json'),
      fetchJSON('galeria.json'),
      fetchJSON('depoimentos.json'),
      fetchJSON('contato.json'),
      fetchJSON('regras.json'),
    ]);
  return { hero, historia, diferenciais, estruturas, galeria, depoimentos, contato, regras };
}

/* ============================================================
   4. RENDERIZADORES DE SEÇÃO
   ============================================================ */

/* --- HERO --- */
function renderHero(data) {
  if (!data) return;

  const bg = $('#hero-bg');
  if (bg && data.imagem_fundo) {
    bg.style.backgroundImage = `url('${data.imagem_fundo}')`;
    const img = new Image();
    img.onload = () => bg.classList.add('loaded');
    img.src = data.imagem_fundo;
  }

  const titulo = $('#hero-titulo');
  if (titulo && data.titulo) {
    const parts = data.titulo.split(' ');
    const last = parts.splice(-2).join(' ');
    titulo.innerHTML = `${parts.join(' ')} <em>${last}</em>`;
  }

  const sub = $('#hero-subtitulo');
  if (sub && data.subtitulo) sub.textContent = data.subtitulo;

  const cta = $('#hero-cta');
  if (cta && data.cta_whatsapp_numero) {
    cta.href = waBuildLink(data.cta_whatsapp_numero, data.cta_whatsapp_mensagem);
    if (data.cta_texto) {
      const span = cta.querySelector('span');
      if (span) span.textContent = data.cta_texto;
    }
  }
}

/* --- DIFERENCIAIS --- */
function renderDiferenciais(data) {
  if (!data) return;

  const header = $('#diferenciais-header');
  if (header) {
    header.innerHTML = `
      <h2 class="reveal">${data.titulo}</h2>
      <p class="reveal delay-1">${data.subtitulo}</p>`;
  }

  const grid = $('#diferenciais-grid');
  if (!grid || !data.itens) return;

  grid.innerHTML = data.itens.map((item, i) => `
    <div class="diferencial-card reveal delay-${i + 1}">
      <div class="diferencial-icon">${svgIcon(item.icone)}</div>
      <h3>${item.titulo}</h3>
      <p>${item.descricao}</p>
    </div>`).join('');
}

/* --- HISTÓRIA --- */
function renderHistoria(data) {
  if (!data) return;

  const tag = $('#historia-tag');
  if (tag) tag.innerHTML = `<span></span> Desde ${data.fundada_em}`;

  const titulo = $('#historia-titulo');
  if (titulo) {
    const words = data.titulo.split(' e ');
    titulo.innerHTML = words.length === 2
      ? `${words[0]} e <em>${words[1]}</em>`
      : data.titulo;
  }

  const p1 = $('#historia-p1');
  if (p1 && data.paragrafo1) p1.textContent = data.paragrafo1;

  const p2 = $('#historia-p2');
  if (p2 && data.paragrafo2) p2.textContent = data.paragrafo2;

  const ano = $('#historia-ano-num');
  if (ano && data.fundada_em) ano.textContent = data.fundada_em;

  const img = $('#historia-img');
  if (img && data.imagem) {
    img.src = data.imagem;
    img.alt = data.imagem_alt || 'Chácara Madrugada Camponesa';
    img.onerror = () => {
      img.src = 'https://picsum.photos/seed/rural-family/800/600';
    };
  }

  /* --- Item 5: Marcos 2018 e 2026 abaixo do bloco do ano 2001 --- */
  const anoBloco = document.querySelector('.historia-ano');
  if (anoBloco && !document.querySelector('.historia-marcos')) {
    const marcosHTML = `
      <div class="historia-marcos reveal delay-4">
        <div class="historia-marco">
          <div class="historia-marco-ano">2018</div>
          <div class="historia-marco-desc">Começamos a disponibilizar nosso espaço para que outras famílias possam se reunir e criar memórias em meio à natureza.</div>
        </div>
        <div class="historia-marco">
          <div class="historia-marco-ano">2026</div>
          <div class="historia-marco-desc">Com o turismo rural e pedagógico, abrimos nossas porteiras para que crianças e estudantes possam desfrutar de momentos de lazer aliados ao aprendizado.</div>
        </div>
      </div>`;
    anoBloco.insertAdjacentHTML('afterend', marcosHTML);
  }
}

/* --- ESTRUTURAS (Accordion) --- */
function renderEstruturas(data) {
  if (!data) return;

  const header = $('#estruturas-header');
  if (header) {
    header.innerHTML = `
      <h2 class="reveal">${data.titulo}</h2>
      <p class="reveal delay-1">${data.subtitulo}</p>`;
  }

  const wrap = $('#estruturas-wrap');
  if (!wrap || !data.categorias) return;

  wrap.innerHTML = data.categorias.map(cat => `
    <div class="categoria-bloco reveal" data-cat-id="${cat.id}">
      <div class="categoria-header" role="button" tabindex="0" aria-expanded="false">
        <div class="categoria-header-left">
          <span class="categoria-emoji" aria-hidden="true">${cat.icone}</span>
          <h3 class="categoria-titulo">${cat.titulo}</h3>
        </div>
        <span class="categoria-chevron">${svgIcon('chevron')}</span>
      </div>
      <div class="categoria-body" aria-hidden="true">
        <div class="categoria-itens">
          ${cat.itens.map(item => `
            <div class="item-estrutura" data-item-id="${item.id}">
              <div class="item-header" role="button" tabindex="0">
                <span class="item-nome">${item.nome}</span>
                <span class="item-chevron-sm">${svgIcon('chevron')}</span>
              </div>
              <div class="item-body">
                <div class="item-content">
                  <p class="item-descricao">${item.descricao}</p>
                  <div class="item-capacidade">
                    ${svgIcon('users')}
                    <span>${item.capacidade}</span>
                  </div>
                  <a
                    href="${waBuildLink(WA_NUM_1, item.whatsapp_mensagem)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-whatsapp"
                    aria-label="Consultar disponibilidade de ${item.nome} pelo WhatsApp">
                    ${svgIcon('whatsapp')}
                    Consultar Disponibilidade
                  </a>
                </div>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>`).join('');

  initAccordion();
}

function initAccordion() {
  /* Categorias */
  $$('.categoria-header').forEach(header => {
    const toggle = () => {
      const bloco = header.closest('.categoria-bloco');
      const isOpen = bloco.classList.contains('open');
      $$('.categoria-bloco.open').forEach(b => {
        b.classList.remove('open');
        b.querySelector('.categoria-header').setAttribute('aria-expanded', 'false');
        b.querySelector('.categoria-body').setAttribute('aria-hidden', 'true');
      });
      if (!isOpen) {
        bloco.classList.add('open');
        header.setAttribute('aria-expanded', 'true');
        bloco.querySelector('.categoria-body').setAttribute('aria-hidden', 'false');
      }
    };
    header.addEventListener('click', toggle);
    header.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }});
  });

  /* Itens */
  $$('.item-header').forEach(header => {
    const toggle = () => {
      const item = header.closest('.item-estrutura');
      const isOpen = item.classList.contains('open');
      const cat = item.closest('.categoria-bloco');
      $$('.item-estrutura.open', cat).forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    };
    header.addEventListener('click', toggle);
    header.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }});
  });
}

/* --- GALERIA + LIGHTBOX --- */
let galeriaData = [];
let lightboxIndex = 0;

function renderGaleria(data) {
  if (!data) return;

  const header = $('#galeria-header');
  if (header) {
    header.innerHTML = `
      <h2 class="reveal">${data.titulo}</h2>
      <p class="reveal delay-1">${data.subtitulo}</p>`;
  }

  const grid = $('#galeria-grid');
  if (!grid || !data.midias) return;

  galeriaData = data.midias;

  grid.innerHTML = data.midias.map((m, i) => `
    <div class="galeria-item reveal" data-index="${i}" role="button" tabindex="0" aria-label="Ver foto: ${m.legenda}">
      <img src="${m.thumb || m.src}"
           alt="${m.legenda}"
           loading="lazy"
           onerror="this.src='https://picsum.photos/seed/chacara${i}/600/400'">
      <div class="galeria-overlay">
        <span class="galeria-legenda">${m.legenda}</span>
      </div>
      <span class="galeria-expand">${svgIcon('expand')}</span>
    </div>`).join('');

  $$('.galeria-item').forEach(item => {
    const openLb = () => openLightbox(parseInt(item.dataset.index));
    item.addEventListener('click', openLb);
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(); }});
  });

  initLightbox();
}

function initLightbox() {
  const lb = $('#lightbox');
  const img = $('#lightbox-img');
  const cap = $('#lightbox-caption');
  const closeBtn = $('#lightbox-close');
  const prev = $('#lightbox-prev');
  const next = $('#lightbox-next');

  if (!lb) return;

  closeBtn?.addEventListener('click', closeLightbox);
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  prev?.addEventListener('click', () => navigateLightbox(-1));
  next?.addEventListener('click', () => navigateLightbox(1));

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });
}

function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  $('#lightbox')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  $('#lightbox')?.classList.remove('open');
  document.body.style.overflow = '';
}

function navigateLightbox(dir) {
  lightboxIndex = (lightboxIndex + dir + galeriaData.length) % galeriaData.length;
  updateLightbox();
}

function updateLightbox() {
  const m = galeriaData[lightboxIndex];
  if (!m) return;
  const img = $('#lightbox-img');
  if (img) { img.src = m.src; img.alt = m.legenda; }
  const cap = $('#lightbox-caption');
  if (cap) cap.textContent = `${m.legenda} (${lightboxIndex + 1}/${galeriaData.length})`;
}

/* --- DEPOIMENTOS (Carousel) --- */
let carouselIndex = 0;
let carouselTotal = 0;
let autoplayTimer;

function renderDepoimentos(data) {
  if (!data) return;

  const header = $('#depoimentos-header');
  if (header) {
    header.innerHTML = `
      <h2 class="reveal">${data.titulo}</h2>
      <p class="reveal delay-1">${data.subtitulo}</p>`;
  }

  const track = $('#depoimentos-track');
  const dots = $('#carousel-dots');
  if (!track || !data.itens) return;

  carouselTotal = data.itens.length;

  track.innerHTML = data.itens.map(item => `
    <div class="depoimento-slide" role="article">
      <div class="depoimento-stars" aria-label="${item.avaliacao} de 5 estrelas">
        ${starsHTML(item.avaliacao)}
      </div>
      <blockquote class="depoimento-texto">"${item.texto}"</blockquote>
      <div class="depoimento-autor">
        <img src="${item.foto}"
             alt="Foto de ${item.nome}"
             class="depoimento-foto"
             loading="lazy"
             onerror="this.src='https://picsum.photos/seed/${item.nome}/150/150'">
        <div class="depoimento-info">
          <div class="depoimento-nome">${item.nome}</div>
          <div class="depoimento-data">${item.data}</div>
        </div>
      </div>
    </div>`).join('');

  if (dots) {
    dots.innerHTML = data.itens.map((_, i) =>
      `<button class="carousel-dot ${i === 0 ? 'active' : ''}"
               aria-label="Ir para depoimento ${i + 1}"
               data-index="${i}"></button>`
    ).join('');

    $$('.carousel-dot', dots).forEach(dot => {
      dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.index)));
    });
  }

  $('#carousel-prev')?.addEventListener('click', () => goToSlide(carouselIndex - 1));
  $('#carousel-next')?.addEventListener('click', () => goToSlide(carouselIndex + 1));

  startAutoplay();
}

function goToSlide(index) {
  carouselIndex = (index + carouselTotal) % carouselTotal;
  const track = $('#depoimentos-track');
  if (track) track.style.transform = `translateX(-${carouselIndex * 100}%)`;

  $$('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === carouselIndex));

  clearInterval(autoplayTimer);
  startAutoplay();
}

function startAutoplay() {
  autoplayTimer = setInterval(() => goToSlide(carouselIndex + 1), 5000);
}

/* --- CONTATO --- */
function renderContato(data) {
  if (!data) return;

  const header = $('#contato-header');
  if (header) {
    header.innerHTML = `
      <h2 class="reveal">${data.titulo}</h2>`;
  }

  const info = $('#contato-info');
  if (info) {
    info.innerHTML = `
      <div class="contato-card reveal">
        <div class="contato-card-icon">📍</div>
        <div class="contato-card-content">
          <h4>Localização</h4>
          <p>${data.endereco}</p>
          <p><small>${data.endereco_referencia}</small></p>
        </div>
      </div>
      <div class="contato-card reveal delay-1">
        <div class="contato-card-icon">📞</div>
        <div class="contato-card-content">
          <h4>WhatsApp</h4>
          <div class="contato-telefones">
            <a href="${waBuildLink(data.telefone_1_whatsapp, 'Olá! Gostaria de saber mais sobre a Chácara Madrugada Camponesa.')}"
               target="_blank" rel="noopener" class="contato-tel-btn" aria-label="WhatsApp ${data.telefone_1_nome}">
              ${svgIcon('whatsapp')} ${data.telefone_1} — ${data.telefone_1_nome}
            </a>
            <a href="${waBuildLink(data.telefone_2_whatsapp, 'Olá! Gostaria de saber mais sobre a Chácara Madrugada Camponesa.')}"
               target="_blank" rel="noopener" class="contato-tel-btn" aria-label="WhatsApp ${data.telefone_2_nome}">
              ${svgIcon('whatsapp')} ${data.telefone_2} — ${data.telefone_2_nome}
            </a>
            <a href="${waBuildLink(WA_NUM_3, 'Olá! Gostaria de saber mais sobre a Chácara Madrugada Camponesa.')}"
               target="_blank" rel="noopener" class="contato-tel-btn" aria-label="WhatsApp Chácara">
              ${svgIcon('whatsapp')} (14) 99616-5560 — Chácara
            </a>
          </div>
        </div>
      </div>
      <div class="contato-card reveal delay-2">
        <div class="contato-card-icon">🕐</div>
        <div class="contato-card-content">
          <h4>Visitas e Horários</h4>
          <p>${data.visitas_info}</p>
          <p>${data.horario_info}</p>
        </div>
      </div>
      <div class="contato-card reveal delay-3">
        <div class="contato-card-icon">🔗</div>
        <div class="contato-card-content">
          <h4>Nos Encontre Online</h4>
          <div class="contato-sociais">
            <a href="${data.instagram}" target="_blank" rel="noopener" class="social-btn instagram">
              ${svgIcon('instagram')} Instagram
            </a>
            <a href="${data.facebook}" target="_blank" rel="noopener" class="social-btn facebook">
              ${svgIcon('facebook')} Facebook
            </a>
            <a href="${data.site_airbnb}" target="_blank" rel="noopener" class="social-btn airbnb">
              🏠 Airbnb
            </a>
            <a href="${data.site_chacaras}" target="_blank" rel="noopener" class="social-btn site">
              ${svgIcon('globe')} Chácaras para Alugar
            </a>
          </div>
        </div>
      </div>`;
  }

  const mapa = $('#contato-mapa');
  if (mapa && data.mapa_embed) {
    mapa.innerHTML = `<iframe
      src="${data.mapa_embed}"
      width="100%"
      height="100%"
      style="border:0;"
      allowfullscreen=""
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      title="Localização da Chácara Madrugada Camponesa"></iframe>`;
  }
}

/* --- REGRAS --- */
function renderRegras(data) {
  if (!data) return;

  const header = $('#regras-header');
  if (header) {
    header.innerHTML = `
      <h2 class="reveal">${data.titulo}</h2>
      <p class="reveal delay-1">${data.subtitulo}</p>`;
  }

  const grid = $('#regras-grid');
  if (!grid || !data.itens) return;

  grid.innerHTML = data.itens.map((item, i) => `
    <div class="regra-card reveal delay-${(i % 3) + 1}">
      <span class="regra-emoji" aria-hidden="true">${item.icone}</span>
      <div class="regra-content">
        <h4>${item.titulo}</h4>
        <p>${item.texto}</p>
      </div>
    </div>`).join('');
}

/* --- FOOTER --- */
function renderFooter(data) {
  if (!data) return;

  const sociais = $('#footer-sociais');
  if (sociais && data.instagram && data.facebook) {
    sociais.innerHTML = `
      <a href="${data.instagram}" target="_blank" rel="noopener" class="footer-social-ico" aria-label="Instagram">
        ${svgIcon('instagram')}
      </a>
      <a href="${data.facebook}" target="_blank" rel="noopener" class="footer-social-ico" aria-label="Facebook">
        ${svgIcon('facebook')}
      </a>`;
  }
}

/* ============================================================
   5. ANIMAÇÃO — VAGALUMES (CANVAS)
   ============================================================ */
function initFireflies() {
  const canvas = $('#firefly-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId;
  let running = true;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Firefly {
    constructor() { this.reset(true); }

    reset(init = false) {
      this.x = Math.random() * canvas.width;
      this.y = init ? Math.random() * canvas.height : Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.8;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.3 - 0.1;
      this.glowPhase = Math.random() * Math.PI * 2;
      this.glowSpeed = Math.random() * 0.025 + 0.008;
      this.opacity = Math.random();
      this.color = Math.random() > 0.5
        ? { r: 200, g: 255, b: 140 }
        : { r: 240, g: 220, b: 100 };
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.glowPhase += this.glowSpeed;
      this.opacity = 0.25 + 0.75 * Math.abs(Math.sin(this.glowPhase));

      if (this.x < -10 || this.x > canvas.width + 10 ||
          this.y < -10 || this.y > canvas.height + 10) {
        this.reset();
      }
    }

    draw() {
      const { r, g, b } = this.color;
      const glow = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 10);
      glow.addColorStop(0, `rgba(${r},${g},${b},${this.opacity * 0.6})`);
      glow.addColorStop(0.3, `rgba(${r},${g},${b},${this.opacity * 0.15})`);
      glow.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 10, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(this.opacity + 0.2, 1)})`;
      ctx.fill();
    }
  }

  function init() {
    resize();
    const count = Math.min(Math.floor(canvas.width * canvas.height / 18000), 55);
    particles = Array.from({ length: count }, () => new Firefly());
  }

  function animate() {
    if (!running) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    animId = requestAnimationFrame(animate);
  }

  const resizeObs = new ResizeObserver(init);
  resizeObs.observe(document.body);

  // Pause when hero is not visible (performance)
  const heroObs = new IntersectionObserver(entries => {
    running = entries[0].isIntersecting;
    if (running) animate();
    else cancelAnimationFrame(animId);
  }, { threshold: 0 });
  heroObs.observe($('#hero'));

  init();
  animate();

  return () => {
    running = false;
    cancelAnimationFrame(animId);
    resizeObs.disconnect();
    heroObs.disconnect();
  };
}

/* ============================================================
   6. SCROLL ANIMATIONS (IntersectionObserver)
   ============================================================ */
function initReveal() {
  const opts = { threshold: 0.12, rootMargin: '0px 0px -60px 0px' };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, opts);

  const observe = () => {
    $$('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
  };

  observe();

  // Re-observe after dynamic content loads
  const mutObs = new MutationObserver(observe);
  mutObs.observe(document.body, { childList: true, subtree: true });
}

/* ============================================================
   7. NAVBAR SCROLL BEHAVIOR
   ============================================================ */
function initNavbar() {
  const navbar = $('#navbar');
  if (!navbar) return;

  let lastY = 0;

  const updateNav = () => {
    const y = window.scrollY;
    if (y > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
    lastY = y;
  };

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // Active link on scroll
  const sections = $$('section[id]');
  const links = $$('.navbar-links a, .nav-mobile a');

  const secObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => {
          l.classList.toggle('ativo', l.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });

  sections.forEach(s => secObs.observe(s));
}

/* ============================================================
   8. HAMBURGER MENU
   ============================================================ */
function initMobileMenu() {
  const ham = $('#hamburger');
  const menu = $('#nav-mobile');
  const closeBtn = $('#nav-mobile-close');

  const open = () => {
    ham?.classList.add('open');
    menu?.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    ham?.classList.remove('open');
    menu?.classList.remove('open');
    document.body.style.overflow = '';
  };

  ham?.addEventListener('click', () => ham.classList.contains('open') ? close() : open());
  closeBtn?.addEventListener('click', close);
  $$('.nav-mobile a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

/* ============================================================
   9. BOTÃO VOLTAR AO TOPO
   ============================================================ */
function initBtnTopo() {
  const btn = $('#btn-topo');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================================
   10. HERO PARALLAX (sutil)
   ============================================================ */
function initParallax() {
  const bg = $('#hero-bg');
  if (!bg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.5) {
      bg.style.transform = `scale(1.05) translateY(${y * 0.25}px)`;
    }
  }, { passive: true });
}

/* ============================================================
   11. INICIALIZAÇÃO PRINCIPAL
   ============================================================ */
async function init() {
  // Inicializar comportamentos imediatos
  initNavbar();
  initMobileMenu();
  initBtnTopo();
  initReveal();
  initFireflies();
  initParallax();
  initLightbox();

  // Carregar e renderizar dados
  const data = await fetchAll();

  renderHero(data.hero);
  renderDiferenciais(data.diferenciais);
  renderHistoria(data.historia);
  renderEstruturas(data.estruturas);
  renderGaleria(data.galeria);
  renderDepoimentos(data.depoimentos);
  renderContato(data.contato);
  renderFooter(data.contato);
  renderRegras(data.regras);

  // Re-iniciar observadores após renderização
  initReveal();
}

/* Iniciar quando o DOM estiver pronto */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
