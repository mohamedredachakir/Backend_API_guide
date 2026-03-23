const sidebar = document.querySelector('[data-sidebar]');
const scrim = document.querySelector('[data-scrim]');
const menuBtn = document.querySelector('[data-menu-btn]');
const navLinks = [...document.querySelectorAll('.nav-link')];
const observerTargets = document.querySelectorAll('.fade-in');
const READ_STORAGE_KEY = 'darijaDocsVisitedPages';

function normalize(path) {
  const cleaned = path.replace(/\/+$/, '').replace(/\/index\.html$/, '');
  return cleaned || '/';
}

function setActiveLink() {
  const current = normalize(window.location.pathname);
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    // Resolve against current page URL so relative links work from /pages/*.
    const url = new URL(href, window.location.href);
    const isActive = normalize(url.pathname) === current;
    link.classList.toggle('active', isActive);
  });
}

function getVisitedPages() {
  try {
    const raw = window.localStorage.getItem(READ_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_error) {
    return [];
  }
}

function setVisitedPages(pages) {
  try {
    window.localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(pages));
  } catch (_error) {
    // Ignore storage errors (private mode/quota); UI should still work.
  }
}

function trackCurrentPageAsRead() {
  const current = normalize(window.location.pathname);
  const visited = new Set(getVisitedPages());
  visited.add(current);
  setVisitedPages([...visited]);
}

function setReadLinkState() {
  const visited = new Set(getVisitedPages());
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    const url = new URL(href, window.location.href);
    const isRead = visited.has(normalize(url.pathname));
    link.classList.toggle('read', isRead);
  });
}

function closeSidebar() {
  if (!sidebar || !scrim) return;
  sidebar.classList.remove('open');
  scrim.classList.remove('visible');
}

function openSidebar() {
  if (!sidebar || !scrim) return;
  sidebar.classList.add('open');
  scrim.classList.add('visible');
}

function bindMobileNav() {
  if (!menuBtn || !scrim) return;
  menuBtn.addEventListener('click', () => {
    if (sidebar && sidebar.classList.contains('open')) {
      closeSidebar();
      return;
    }
    openSidebar();
  });
  scrim.addEventListener('click', closeSidebar);
  navLinks.forEach((link) => link.addEventListener('click', closeSidebar));
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  observerTargets.forEach((target, index) => {
    target.style.transitionDelay = `${Math.min(index * 50, 260)}ms`;
    observer.observe(target);
  });
}

trackCurrentPageAsRead();
setActiveLink();
setReadLinkState();
bindMobileNav();
setupReveal();
window.addEventListener('resize', closeSidebar);
