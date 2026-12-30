const scents = [
  {name:'Moonlit Veil', mood:'Fresh & luminous', notes:'Bergamot · White musk · Iris', key:'fresh', glow:'#9c777e', back:'#482332', liquid:'#e2c5ae', description:'A luminous fragrance study with a delicate citrus opening and a soft, powdery finish.'},
  {name:'Amber Reverie', mood:'Warm & enveloping', notes:'Amber · Saffron · Sandalwood', key:'warm', glow:'#b28b64', back:'#563921', liquid:'#e0a35e', description:'A warm fragrance study built around amber, gentle spice and a smooth woody base.'},
  {name:'Velvet Dusk', mood:'Deep & mysterious', notes:'Rose · Oud · Patchouli', key:'deep', glow:'#67515b', back:'#251920', liquid:'#a17183', description:'A rich fragrance study pairing dark rose with the depth of oud and earthy woods.'}
];
const $ = s => document.querySelector(s);
const slides = [
  {title:'The essence<br>of the Moon.', description:'A world of refined fragrances, inspired by moonlit elegance and the art of self-expression.', image:'assets/fragrance.jpg', alt:'Hilalia fragrance bottle in a dark studio setting', label:'FRAGRANCE', link:'Discover the collection', target:'#collection'},
  {title:'A signature<br>in scent.', description:'Explore a collection of fragrance studies shaped by artistry, quality and individuality.', image:'assets/packaging.jpg', alt:'Hilalia maroon packaging arranged in a studio', label:'PACKAGING', link:'Explore the scents', target:'#collection'},
  {title:'The art of<br>presentation.', description:'Discover the thoughtful details and distinctive identity behind the Hilalia fragrance house.', image:'assets/packaging-detail.jpg', alt:'Hilalia fragrance packaging and bottle detail', label:'CRAFT', link:'Meet the house', target:'#story'}
];
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let slide = 0, paused = motion.matches, timer, hovering = false;
const number = n => String(n).padStart(2,'0');
function schedule() {
  clearInterval(timer);
  if (!paused && !hovering && !document.hidden) timer = setInterval(() => setSlide(slide+1), 8500);
}
function setSlide(index) {
  slide = (index + slides.length) % slides.length;
  const item = slides[slide];
  $('#hero-title').innerHTML = item.title;
  $('#hero-description').textContent = item.description;
  $('#hero-link').innerHTML = item.link + ' <span>↗</span>';
  $('#hero-link').href = item.target;
  $('#hero-image').src = item.image;
  $('#hero-image').alt = item.alt;
  $('#slide-label').textContent = number(slide+1) + ' — ' + item.label;
  $('#slide-index').textContent = number(slide+1) + ' / 03';
  for (const el of [$('#hero-content'),$('#hero-image')]) {
    el.classList.remove('enter');
    void el.offsetWidth;
    el.classList.add('enter');
  }
}
function updatePause() {
  $('#pause-slide').textContent = paused ? '▶' : 'Ⅱ';
  $('#pause-slide').setAttribute('aria-label',paused ? 'Play slideshow' : 'Pause slideshow');
  schedule();
}
$('#prev-slide').addEventListener('click',() => {setSlide(slide-1);schedule();});
$('#next-slide').addEventListener('click',() => {setSlide(slide+1);schedule();});
$('#pause-slide').addEventListener('click',() => {paused=!paused;updatePause();});
$('.hero').addEventListener('pointerenter', e => {if(e.pointerType==='mouse'){hovering=true;schedule();}});
$('.hero').addEventListener('pointerleave', () => {hovering=false;schedule();});
document.addEventListener('visibilitychange',schedule);
motion.addEventListener('change',() => {paused=motion.matches;updatePause();});
updatePause();

function bottle(i, liquid) {
  return `<svg viewBox="0 0 300 320" role="img" aria-label="Illustrated fragrance bottle">
    <defs>
      <linearGradient id="glass${i}" x1="0" x2="1" y1="0" y2=".15"><stop stop-color="#f5e3cd" stop-opacity=".8"/><stop offset=".06" stop-color="#897b72"/><stop offset=".14" stop-color="#f2e4d4" stop-opacity=".7"/><stop offset=".24" stop-color="#685751"/><stop offset=".52" stop-color="${liquid}"/><stop offset=".82" stop-color="#785e55"/><stop offset=".94" stop-color="#efe2d2" stop-opacity=".8"/><stop offset="1" stop-color="#65534e"/></linearGradient>
      <linearGradient id="cap${i}"><stop stop-color="#544331"/><stop offset=".12" stop-color="#ab8c69"/><stop offset=".32" stop-color="#ebd6b8"/><stop offset=".57" stop-color="#b99c77"/><stop offset=".85" stop-color="#80694c"/><stop offset="1" stop-color="#c8af89"/></linearGradient>
      <linearGradient id="shine${i}" x2=".1" y2="1"><stop stop-color="#fff" stop-opacity=".48"/><stop offset=".35" stop-color="#fff" stop-opacity=".02"/><stop offset=".85" stop-color="#22151a" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient>
    </defs>
    <ellipse cx="150" cy="284" rx="86" ry="8" fill="#160d12" opacity=".35"/>
    <rect x="128" y="71" width="44" height="26" rx="3" fill="url(#cap${i})"/>
    <rect x="119" y="39" width="62" height="43" rx="5" fill="url(#cap${i})" stroke="#6d563d"/>
    <ellipse cx="150" cy="40" rx="29" ry="3" fill="#dbc5a7"/>
    <path d="M84 91 Q150 84 216 91 Q225 93 226 104 L226 265 Q226 278 213 280 L87 280 Q74 278 74 265 L74 104 Q75 94 84 91Z" fill="url(#glass${i})" stroke="#ebd8bd" stroke-opacity=".6" stroke-width="2"/>
    <path d="M88 106 Q150 101 212 106 L212 257 Q150 265 88 257Z" fill="${liquid}" opacity=".65"/>
    <path d="M88 112 Q150 108 212 112" stroke="#fff1d9" stroke-opacity=".5" fill="none"/>
    <rect x="77" y="94" width="146" height="181" rx="10" fill="url(#shine${i})"/>
    <path d="M83 109 L83 257 M218 110 L218 260 M86 269 Q150 276 214 269" stroke="#f5e3cd" stroke-opacity=".65" stroke-width="2" fill="none"/>
    <rect x="112" y="151" width="76" height="69" rx="1" fill="#411420" opacity=".9"/>
    <image href="assets/symbol.png" x="140" y="160" width="20" height="20" preserveAspectRatio="xMidYMid meet"/>
    <text x="150" y="199" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" letter-spacing="2" fill="#e2cdae">HILALIA</text>
    <path d="M133 207 H167" stroke="#e2cdae" stroke-opacity=".6"/>
  </svg>`;
}
$('#scent-grid').innerHTML = scents.map((s,i) => `<article class="scent-card reveal">
  <div class="scent-art" style="--glow:${s.glow};--back:${s.back}"><span class="scent-number">STUDY / ${number(i+1)}</span>${bottle(i,s.liquid)}</div>
  <div class="scent-info"><div><h3>${s.name}</h3><p>${s.mood}</p></div><button class="circle-button" data-detail="${i}" aria-label="Explore ${s.name}">↗</button></div>
</article>`).join('');

let saved = [];
try {
  const stored = JSON.parse(localStorage.getItem('hilalia-saved') || '[]');
  if(Array.isArray(stored)) saved = [...new Set(stored.filter(i => Number.isInteger(i) && scents[i]))];
} catch {}
function updateSaved() {
  $('#saved-count').textContent = saved.length;
  try {localStorage.setItem('hilalia-saved',JSON.stringify(saved));} catch {}
}
function dialog(html) {
  $('#dialog-content').innerHTML = html;
  if (!$('#detail-dialog').open) $('#detail-dialog').showModal();
}
function showDetail(i) {
  const s = scents[i];
  if(!s) return;
  dialog(`<div class="kicker dark"><span class="line"></span> FRAGRANCE STUDY / ${number(i+1)}</div>
    <h2>${s.name}</h2><p>${s.description}</p><p><strong>Notes</strong> · ${s.notes}</p>
    <button class="pill dark-pill" data-save="${i}">${saved.includes(i) ? 'Remove from saved' : 'Save this scent'} <span>↗</span></button>`);
}
function showSaved() {
  dialog(`<div class="kicker dark"><span class="line"></span> YOUR COLLECTION</div><h2>Saved scents.</h2>` +
    (saved.length ? `<ul class="saved-list">${saved.map(i => `<li><strong>${scents[i].name}</strong><button data-detail="${i}">View details</button></li>`).join('')}</ul>` : '<p>No scents saved yet. Explore the collection to save a fragrance study.</p>'));
}
function showFinder() {
  dialog(`<div class="kicker dark"><span class="line"></span> SCENT FINDER</div><h2>Choose a mood.</h2><p>Which fragrance character speaks to you?</p>
    <div class="dialog-actions">${scents.map((s,i) => `<button class="pill dark-pill" data-detail="${i}">${s.mood}</button>`).join('')}</div>`);
}
document.addEventListener('click',e => {
  const b = e.target.closest('button');
  if(!b) return;
  if(b.dataset.detail !== undefined) showDetail(Number(b.dataset.detail));
  if(b.dataset.save !== undefined) {
    const i = Number(b.dataset.save);
    saved = saved.includes(i) ? saved.filter(n => n!==i) : [...saved,i];
    updateSaved();showDetail(i);
  }
  if(b.id==='saved-button') showSaved();
  if(b.id==='finder-button') showFinder();
  if(b.classList.contains('close')) $('#detail-dialog').close();
  if(b.id==='menu-button') {
    const open = $('#navigation').classList.toggle('open');
    b.setAttribute('aria-expanded',String(open));
  }
});
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click',() => {
  $('#navigation').classList.remove('open');$('#menu-button').setAttribute('aria-expanded','false');
}));
updateSaved();
if ('IntersectionObserver' in window && !motion.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
  }),{threshold:.1});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  document.documentElement.classList.add('reveal-ready');
}
