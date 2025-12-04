// ===== MOBILE MENU TOGGLE =====
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({behavior: 'smooth'});
    // Close mobile menu after click
    if(navLinks.classList.contains('show')) navLinks.classList.remove('show');
  });
});

// ===== FADE-IN ON SCROLL =====
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.3
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.classList.add('show');
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// ===== GALLERY LIGHTBOX =====
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.lightbox .close');

document.querySelectorAll('.gallery-img').forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
  });
});

// Close lightbox
closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});
lightbox.addEventListener('click', (e) => {
  if(e.target !== lightboxImg) lightbox.style.display = 'none';
});

// ===== BACK TO TOP BUTTON (Optional) =====
const backTopBtn = document.createElement('div');
backTopBtn.id = 'backTopBtn';
backTopBtn.innerText = '↑';
document.body.appendChild(backTopBtn);

backTopBtn.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #e67e22;
  color: #fff;
  font-size: 2rem;
  padding: 0.5rem 0.8rem;
  border-radius: 50%;
  cursor: pointer;
  display: none;
  z-index: 999;
  transition: 0.3s;
`;

window.addEventListener('scroll', () => {
  if(window.scrollY > 300) backTopBtn.style.display = 'block';
  else backTopBtn.style.display = 'none';
});

backTopBtn.addEventListener('click', () => {
  window.scrollTo({top: 0, behavior: 'smooth'});
});
