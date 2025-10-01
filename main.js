/* Main interactions:
  - responsive menu toggle
  - smooth scroll with header offset
  - intersection observer for fade-in
  - gallery lightbox open/close (keyboard accessible)
*/

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navList = document.getElementById('mainMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const header = document.querySelector('.header');
  const headerHeight = () => header.getBoundingClientRect().height;

  // Menu toggle for small screens
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('show');
  });

  // Smooth scroll that accounts for fixed header
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;
      const y = target.getBoundingClientRect().top + window.scrollY - headerHeight() - 12;
      window.scrollTo({ top: y, behavior: 'smooth' });
      // close nav on mobile
      if (navList.classList.contains('show')) navList.classList.remove('show');
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('main section[id]');
  const setActive = () => {
    let currentId = '';
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top - headerHeight() - 20;
      if (top <= 0) currentId = sec.id;
    });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`));
  };
  document.addEventListener('scroll', setActive, { passive:true });
  setActive();

  // IntersectionObserver for fade-in
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

  // Lightbox for gallery
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');

  function openLightbox(src, alt){
    lbImage.src = src;
    lbImage.alt = alt || '';
    lbCaption.textContent = alt || '';
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden','false');
    lbClose.focus();
  }
  function closeLightbox(){
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden','true');
    lbImage.src = '';
    lbImage.alt = '';
  }

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-full') || item.querySelector('img').src;
      const alt = item.querySelector('img').alt || '';
      openLightbox(src, alt);
    });
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
});
