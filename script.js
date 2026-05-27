// JavaScript for mobile navigation and scroll animations
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu open/close
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

// Close mobile menu when a navigation link is clicked
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});

// Update active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 120;
    const sectionId = section.getAttribute('id');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelector('.nav-link.active')?.classList.remove('active');
      document.querySelector(`.nav-link[href*='${sectionId}']`)?.classList.add('active');
    }
  });
});

// Animate skill bars when section enters viewport
const skillBars = document.querySelectorAll('.skill-bar span');
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.3,
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const target = entry.target;
      target.classList.add('visible');
      if (target.matches('.skill-bar span')) {
        const width = target.style.getPropertyValue('--skill-width');
        target.style.width = width;
      }
    }
  });
}, observerOptions);

skillBars.forEach((bar) => revealObserver.observe(bar));

// Reveal sections with fade in animation
const revealSections = document.querySelectorAll('.section, .hero-card, .project-card');
revealSections.forEach((section) => {
  section.style.opacity = 0;
  section.style.transform = 'translateY(30px)';
  revealObserver.observe(section);
});
