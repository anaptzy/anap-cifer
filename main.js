// ===== TEMA: tersimpan dan diterapkan ke seluruh halaman =====
function applyTheme(theme) {
  const selected = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = selected;
  localStorage.setItem('siteTheme', selected);
  const icon = document.getElementById('themeIcon');
  const label = document.getElementById('themeLabel');
  const toggle = document.getElementById('modeToggle');
  if (icon) icon.textContent = selected === 'dark' ? '☾' : '☀';
  if (label) label.textContent = selected === 'dark' ? 'Dark' : 'Light';
  if (toggle) toggle.setAttribute('aria-label', selected === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = selected === 'dark' ? '#101411' : '#f1f3ed';
}
function toggleMode() {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
}

// ===== NAVIGASI =====
function hideAll() {
  document.getElementById('home').style.display = 'none';
  document.querySelectorAll('.page').forEach(page => page.style.display = 'none');
}
function openPage(pageId) {
  hideAll();
  const page = document.getElementById(pageId);
  if (page) page.style.display = 'flex';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function goHome() {
  hideAll();
  document.getElementById('home').style.display = 'flex';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== NAMA PENGUNJUNG =====
const NAME_STORAGE_KEY = 'visitorName_v2'; // key baru agar pengunjung diminta mengisi nama lagi setelah pembaruan

function saveName() {
  const input = document.getElementById('nameInput');
  const name = input.value.trim();
  if (!name) {
    input.focus();
    return;
  }
  try { localStorage.setItem(NAME_STORAGE_KEY, name); } catch (error) { /* tetap lanjut jika penyimpanan browser dibatasi */ }
  document.getElementById('nameModal').style.display = 'none';
  showGreeting(name);
}
function showGreeting(name) {
  document.getElementById('greeting').textContent = `Halo king ${name} 👋, selamat datang.`;
}
function initVisitor() {
  let saved = '';
  try { saved = localStorage.getItem(NAME_STORAGE_KEY) || ''; } catch (error) { /* jika storage diblokir, minta nama setiap sesi */ }
  const modal = document.getElementById('nameModal');
  const input = document.getElementById('nameInput');
  if (saved.trim()) {
    modal.style.display = 'none';
    showGreeting(saved);
  } else {
    modal.style.display = 'flex';
    // Fokus setelah modal tampil agar prompt nama langsung siap diketik di HP.
    requestAnimationFrame(() => input.focus({ preventScroll: true }));
  }
}

// ===== LINK SALURAN (tautan asli dipertahankan) =====
const linkSaluran = [
  { name: 'Saluran V1', link: 'https://whatsapp.com/channel/0029VbAhoIMCRs1qvCsddA44' },
  { name: 'Saluran V2', link: 'https://whatsapp.com/channel/0029VasvJyKLdQea2atz4a0a' },
  { name: 'Saluran V3', link: 'https://whatsapp.com/channel/0029Vb84CL6KLaHoXEFidT2C' },
  { name: 'Saluran V4', link: 'https://whatsapp.com/channel/0029Vb7DKQU1NCrZpafT6y3Y' },
  { name: 'Saluran V5', link: 'https://whatsapp.com/channel/0029VbDtB0WJJhzYEYfirc3b' }
];
function renderLinkSaluran() {
  const container = document.getElementById('linkSaluran');
  const card = document.createElement('section');
  card.className = 'subpage-card';
  card.innerHTML = '<div class="subpage-heading"><span class="eyebrow">BROADCAST / 03</span><span class="subpage-symbol">◈</span></div><h2>Stay<br><em>connected.</em></h2><p class="subpage-copy">Pilih saluran WhatsApp untuk mendapatkan update.</p><div class="subpage-links" id="channelLinks"></div><button type="button" onclick="goHome()" class="back">← <span>Kembali ke beranda</span></button>';
  container.replaceChildren(card);
  const list = card.querySelector('#channelLinks');
  linkSaluran.forEach(item => {
    const link = document.createElement('a');
    link.className = 'btn-sm';
    link.href = item.link;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = item.name;
    list.appendChild(link);
  });
}

// ===== PARTIKEL =====
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
class Particle {
  constructor() { this.x = Math.random() * window.innerWidth; this.y = Math.random() * window.innerHeight; this.r = Math.random() * 1.7 + .5; this.vx = (Math.random() - .5) * .22; this.vy = (Math.random() - .5) * .22; this.alpha = Math.random() * .35 + .12; }
  update() { this.x += this.vx; this.y += this.vy; if (this.x < 0 || this.x > window.innerWidth) this.vx *= -1; if (this.y < 0 || this.y > window.innerHeight) this.vy *= -1; }
  draw() { const rgb = getComputedStyle(document.documentElement).getPropertyValue('--particle').trim() || '184,242,139'; ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(${rgb},${this.alpha})`; ctx.fill(); }
}
function initParticles() { particles = Array.from({ length: Math.min(65, Math.floor(window.innerWidth / 6)) }, () => new Particle()); }
function animateParticles() { ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); particles.forEach(p => { p.update(); p.draw(); }); requestAnimationFrame(animateParticles); }
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });

// ===== START =====
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(localStorage.getItem('siteTheme') || 'dark');
  initVisitor();
  renderLinkSaluran();
  resizeCanvas();
  initParticles();
  animateParticles();
});
