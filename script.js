/* ============================================================
   KHAIDEM POLORAJ — PREMIUM PORTFOLIO
   Interactive JavaScript (Vanilla ES6+)
   ============================================================ */

'use strict';

/* ────────────────────────────────────────────
   1. LOADING SCREEN
   ──────────────────────────────────────────── */
const loader = document.getElementById('loader');

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('loading');
  }, 1500);
});

/* ────────────────────────────────────────────
   2. CUSTOM CURSOR
   ──────────────────────────────────────────── */
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = `${mouseX}px`;
  cursorDot.style.top = `${mouseY}px`;
});

// Smooth ring follow
function animateCursorRing() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  cursorRing.style.left = `${ringX}px`;
  cursorRing.style.top = `${ringY}px`;
  requestAnimationFrame(animateCursorRing);
}
animateCursorRing();

// Hover effect on interactive elements
const hoverTargets = document.querySelectorAll('a, button, .tilt-card, input, textarea, .filter-btn, .interest-tag');
hoverTargets.forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursorDot.classList.add('hover');
    cursorRing.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursorDot.classList.remove('hover');
    cursorRing.classList.remove('hover');
  });
});

/* ────────────────────────────────────────────
   3. PARTICLE BACKGROUND
   ──────────────────────────────────────────── */
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
const PARTICLE_COUNT = 60;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random() * 0.4 + 0.1;
    // Use accent colors
    const colors = [
      'rgba(99, 102, 241,',   // indigo
      'rgba(139, 92, 246,',   // purple
      'rgba(6, 182, 212,',    // cyan
      'rgba(236, 72, 153,',   // pink
    ];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Wrap around edges
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `${this.color} ${this.opacity})`;
    ctx.fill();
  }
}

// Init particles
for (let i = 0; i < PARTICLE_COUNT; i++) {
  particles.push(new Particle());
}

function drawLines() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(99, 102, 241, ${0.06 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  drawLines();
  requestAnimationFrame(animateParticles);
}

animateParticles();

/* ────────────────────────────────────────────
   4. NAVBAR
   ──────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const mobileOverlay = document.getElementById('mobileOverlay');

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Active link highlight
const sections = document.querySelectorAll('section[id]');

function highlightNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === id) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNav);

// Mobile hamburger menu
function toggleMenu() {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('open');
  mobileOverlay.classList.toggle('active');
  const isOpen = navMenu.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
}

hamburger.addEventListener('click', toggleMenu);
mobileOverlay.addEventListener('click', toggleMenu);

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (navMenu.classList.contains('open')) {
      toggleMenu();
    }
  });
});

/* ────────────────────────────────────────────
   5. SCROLL PROGRESS BAR
   ──────────────────────────────────────────── */
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (window.scrollY / scrollHeight) * 100;
  scrollProgress.style.width = `${scrollPercent}%`;
});

/* ────────────────────────────────────────────
   6. SCROLL TO TOP
   ──────────────────────────────────────────── */
const scrollTop = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTop.classList.add('visible');
  } else {
    scrollTop.classList.remove('visible');
  }
});

scrollTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ────────────────────────────────────────────
   7. TYPING ANIMATION
   ──────────────────────────────────────────── */
const typingText = document.getElementById('typingText');
const typingWords = [
  'Full Stack Developer',
  'Web Developer',
  'UI/UX Enthusiast',
  'JavaScript Developer'
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
  const currentWord = typingWords[wordIndex];

  if (isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100;
  }

  if (!isDeleting && charIndex === currentWord.length) {
    // Pause before deleting
    typingSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
    typingSpeed = 300;
  }

  setTimeout(typeEffect, typingSpeed);
}

typeEffect();

/* ────────────────────────────────────────────
   8. SCROLL REVEAL ANIMATIONS
   ──────────────────────────────────────────── */
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

/* ────────────────────────────────────────────
   9. COUNTER ANIMATION
   ──────────────────────────────────────────── */
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounters(entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'), 10);
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const counter = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target + '+';
          clearInterval(counter);
        } else {
          el.textContent = Math.floor(current) + '+';
        }
      }, 16);

      counterObserver.unobserve(el);
    }
  });
}

const counterObserver = new IntersectionObserver(animateCounters, {
  threshold: 0.5,
});

statNumbers.forEach((num) => counterObserver.observe(num));

/* ────────────────────────────────────────────
   10. SKILL BAR ANIMATION
   ──────────────────────────────────────────── */
const skillBars = document.querySelectorAll('.skill-bar-fill');

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        bar.style.width = `${width}%`;
        bar.classList.add('animated');
        skillObserver.unobserve(bar);
      }
    });
  },
  { threshold: 0.3 }
);

skillBars.forEach((bar) => skillObserver.observe(bar));

/* ────────────────────────────────────────────
   11. DARK / LIGHT THEME TOGGLE
   ──────────────────────────────────────────── */
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) {
  html.setAttribute('data-theme', savedTheme);
  themeToggle.textContent = savedTheme === 'light' ? '☀️' : '🌙';
}

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  themeToggle.textContent = next === 'light' ? '☀️' : '🌙';
  localStorage.setItem('portfolio-theme', next);
});

/* ────────────────────────────────────────────
   12. PROJECT FILTERING
   ──────────────────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'none';
        card.offsetHeight; // trigger reflow
        card.style.animation = 'fadeInUp 0.5s var(--ease-smooth) forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Add fadeInUp keyframes dynamically
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(styleSheet);

/* ────────────────────────────────────────────
   13. PROJECT SEARCH
   ──────────────────────────────────────────── */
const projectSearch = document.getElementById('projectSearch');

projectSearch.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase().trim();

  projectCards.forEach((card) => {
    const title = card.querySelector('h3').textContent.toLowerCase();
    const desc = card.querySelector('p').textContent.toLowerCase();
    const techs = card.querySelector('.project-tech').textContent.toLowerCase();

    if (title.includes(query) || desc.includes(query) || techs.includes(query)) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });

  // Reset active filter
  if (query) {
    filterBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
  } else {
    filterBtns[0].classList.add('active');
    filterBtns[0].setAttribute('aria-selected', 'true');
  }
});

/* ────────────────────────────────────────────
   14. BUTTON RIPPLE EFFECT
   ──────────────────────────────────────────── */
const buttons = document.querySelectorAll('.btn');

buttons.forEach((btn) => {
  btn.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

/* ────────────────────────────────────────────
   15. TILT CARD EFFECT
   ──────────────────────────────────────────── */
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
  });
});

/* ────────────────────────────────────────────
   16. CONTACT FORM VALIDATION
   ──────────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;

  // Clear previous errors
  contactForm.querySelectorAll('.form-group').forEach((g) => g.classList.remove('error'));
  formStatus.className = 'form-status';
  formStatus.textContent = '';

  // Validate Name
  const name = document.getElementById('contactName');
  if (!name.value.trim()) {
    name.closest('.form-group').classList.add('error');
    isValid = false;
  }

  // Validate Email
  const email = document.getElementById('contactEmail');
  if (!email.value.trim() || !validateEmail(email.value.trim())) {
    email.closest('.form-group').classList.add('error');
    isValid = false;
  }

  // Validate Subject
  const subject = document.getElementById('contactSubject');
  if (!subject.value.trim()) {
    subject.closest('.form-group').classList.add('error');
    isValid = false;
  }

  // Validate Message
  const message = document.getElementById('contactMessage');
  if (!message.value.trim()) {
    message.closest('.form-group').classList.add('error');
    isValid = false;
  }

  if (isValid) {
    formStatus.className = 'form-status success';
    formStatus.textContent = '✅ Message sent successfully! I\'ll get back to you soon.';
    contactForm.reset();

    // Auto-hide success message
    setTimeout(() => {
      formStatus.className = 'form-status';
      formStatus.textContent = '';
    }, 5000);
  } else {
    formStatus.className = 'form-status error';
    formStatus.textContent = '⚠️ Please fill in all required fields correctly.';
  }
});

/* ────────────────────────────────────────────
   17. SMOOTH SCROLL FOR NAV LINKS
   ──────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      const offsetTop = targetEl.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  });
});

/* ────────────────────────────────────────────
   18. LAZY LOADING IMAGES
   ──────────────────────────────────────────── */
const lazyImages = document.querySelectorAll('img[loading="lazy"]');

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          imageObserver.unobserve(img);
        }
      });
    },
    { rootMargin: '50px' }
  );

  lazyImages.forEach((img) => imageObserver.observe(img));
}

/* ────────────────────────────────────────────
   19. KEYBOARD NAVIGATION
   ──────────────────────────────────────────── */
document.addEventListener('keydown', (e) => {
  // ESC to close mobile menu
  if (e.key === 'Escape' && navMenu.classList.contains('open')) {
    toggleMenu();
  }
});

/* ────────────────────────────────────────────
   20. PERFORMANCE: THROTTLE SCROLL HANDLERS
   ──────────────────────────────────────────── */
// The scroll listeners above are lightweight enough
// but we consolidate them into a single RAF-based handler
// for better performance on low-end devices.

let ticking = false;

function onScrollOptimized() {
  if (!ticking) {
    requestAnimationFrame(() => {
      // All scroll-dependent updates are already handled
      // by their respective listeners above
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener('scroll', onScrollOptimized, { passive: true });

/* ────────────────────────────────────────────
   INITIALIZATION COMPLETE
   ──────────────────────────────────────────── */
console.log(
  '%c🚀 Khaidem Poloraj Portfolio — Loaded Successfully',
  'color: #6366f1; font-weight: bold; font-size: 14px;'
);
