const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));

// Project filters
const filters = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project-card');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const selected = button.dataset.filter;
  projects.forEach(card => {
    const categories = card.dataset.category.split(' ');
    card.classList.toggle('hide', selected !== 'all' && !categories.includes(selected));
  });
}));

// Image galleries for each portfolio project
const galleries = {
  wafu: ['assets/wafu-poster-1.jpg','assets/wafu-poster-2.jpg','assets/wafu-poster-3.jpg','assets/Wafu Sandwich.jpg'],
  mang: ['assets/mang-inasal-leaflet-1.png','assets/mang-inasal-leaflet-2.png'],
  ict: ['assets/ict-graphic-1.jpg','assets/ict-graphic-2.jpg','assets/ict-graphic-3.jpg','assets/ict-graphic-4.jpg','assets/ict-graphic-5.jpg','assets/ict-graphic-6.jpg','assets/ict-graphic-7.jpg'],
  hr: ['assets/hr-branding-1.jpg','assets/hr-branding-2.jpg','assets/hr-branding-3.jpg','assets/hr-branding-4.jpg','assets/hr-branding-5.jpg','assets/hr-branding-6.jpg'],
  salin: ['assets/salin-mockup-1.png','assets/salin-mockup-2.png','assets/salin-mockup-3.png', 'assets/salin-mockup-4.png'],
  extras: ['assets/magazine-1.jpg','assets/magazine-2.jpg','assets/magazine-3.png']
};
const galleryTitles = {
  wafu: 'Wafu Wafu Co. — Promotional Design',
  mang: 'Mang Inasal — Trifold Leaflet',
  ict: 'ICT Week — Awareness Campaign',
  hr: 'HR Application System — Branding & UI',
  salin: 'Salin Kuwento — Website Mockups',
  extras: 'Additional Creative Works'
};
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const caption = lightbox.querySelector('figcaption');
const count = lightbox.querySelector('.lightbox-count');
let currentGallery = [];
let currentIndex = 0;
function showImage(index) {
  currentIndex = (index + currentGallery.length) % currentGallery.length;
  lightboxImage.src = currentGallery[currentIndex];
  lightboxImage.alt = galleryTitles[activeGallery] || 'Portfolio project image';
  caption.textContent = galleryTitles[activeGallery];
  count.textContent = `${currentIndex + 1} / ${currentGallery.length}`;
}
let activeGallery = '';
function openGallery(name) {
  activeGallery = name;
  currentGallery = galleries[name];
  showImage(0);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeGallery() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => openGallery(button.dataset.gallery)));
lightbox.querySelector('.lightbox-close').addEventListener('click', closeGallery);
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showImage(currentIndex - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showImage(currentIndex + 1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeGallery(); });
document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeGallery();
  if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
  if (event.key === 'ArrowRight') showImage(currentIndex + 1);
});

// Subtle sparkle follows the pointer on desktop
const sparkle = document.querySelector('.cursor-sparkle');
if (window.matchMedia('(pointer:fine)').matches) {
  document.addEventListener('mousemove', event => {
    sparkle.style.opacity = '.8';
    sparkle.style.left = `${event.clientX}px`;
    sparkle.style.top = `${event.clientY}px`;
  });
  document.addEventListener('mouseleave', () => sparkle.style.opacity = '0');
}

// Reveal cards gently as they enter the viewport
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.project-card,.mini-card,.bio-card,.toolbox-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity .55s ease, transform .55s ease';
    observer.observe(el);
  });
  const revealStyle = document.createElement('style');
  revealStyle.textContent = '.revealed{opacity:1!important;transform:translateY(0)!important}';
  document.head.appendChild(revealStyle);
}
