const root = document.documentElement;
const body = document.body;
const nav = document.getElementById('mainNav');
const menuButton = document.getElementById('menuButton');
const progressBar = document.getElementById('progressBar');
const backToTop = document.getElementById('backToTop');
const themeButton = document.getElementById('toggleTheme');
const themeIcon = themeButton.querySelector('.theme-icon');
const themeLabel = themeButton.querySelector('.theme-label');
const sections = [...document.querySelectorAll('.lesson-section')];
const navLinks = [...document.querySelectorAll('.main-nav a')];
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');

let fontSize = Number(localStorage.getItem('tema17-font-size')) || 17;
root.style.setProperty('--base-font', `${fontSize}px`);

function applyTheme(theme) {
  const dark = theme === 'dark';
  body.classList.toggle('dark-theme', dark);
  themeIcon.textContent = dark ? '☀' : '☾';
  themeLabel.textContent = dark ? 'Tema claro' : 'Tema oscuro';
  const accessibleLabel = dark ? 'Activar tema claro' : 'Activar tema oscuro';
  themeButton.setAttribute('aria-label', accessibleLabel);
  themeButton.title = accessibleLabel;
  localStorage.setItem('tema17-theme', dark ? 'dark' : 'light');
}

const savedTheme = localStorage.getItem('tema17-theme');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

themeButton.addEventListener('click', () => {
  applyTheme(body.classList.contains('dark-theme') ? 'light' : 'dark');
});

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

navLinks.forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

document.getElementById('increaseFont').addEventListener('click', () => {
  fontSize = Math.min(fontSize + 1, 22);
  root.style.setProperty('--base-font', `${fontSize}px`);
  localStorage.setItem('tema17-font-size', String(fontSize));
});

document.getElementById('decreaseFont').addEventListener('click', () => {
  fontSize = Math.max(fontSize - 1, 14);
  root.style.setProperty('--base-font', `${fontSize}px`);
  localStorage.setItem('tema17-font-size', String(fontSize));
});

function openLightbox(figure) {
  const image = figure.querySelector('img');
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightbox.hidden = false;
  body.style.overflow = 'hidden';
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = '';
  body.style.overflow = '';
}

document.querySelectorAll('.zoomable').forEach(figure => {
  figure.addEventListener('click', () => openLightbox(figure));
  figure.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openLightbox(figure);
    }
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
});

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${scrollable > 0 ? (scrollTop / scrollable) * 100 : 0}%`;
  backToTop.classList.toggle('show', scrollTop > 700);

  let current = sections[0]?.id;
  sections.forEach(section => {
    if (scrollTop >= section.offsetTop - 150) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('resize', updateScrollUI);
updateScrollUI();

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
