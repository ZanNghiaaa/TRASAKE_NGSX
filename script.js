/* =====================================================
   SAKEGO – script.js
   Xử lý tương tác và animation
   ===================================================== */

/* ----- Navbar: đổi style khi scroll ----- */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  toggleScrollTop();
});

/* ----- Hamburger Menu (Mobile) ----- */
const hamburger     = document.getElementById('hamburger');
const mobileNav     = document.getElementById('mobileNav');
const mobileClose   = document.getElementById('mobileNavClose');
const mobileLinks   = document.querySelectorAll('.mobile-link');

function openMobileNav() {
  mobileNav.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileNav() {
  mobileNav.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openMobileNav);
mobileClose.addEventListener('click', closeMobileNav);
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    closeMobileNav();
    // Smooth scroll với offset cho navbar
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      setTimeout(() => {
        const offset = navbar.offsetHeight + 16;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }, 100);
    }
  });
});

/* ----- Smooth scroll cho nav links trên desktop ----- */
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = navbar.offsetHeight + 16;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  });
});

/* ----- Intersection Observer: animate-on-scroll ----- */
const animatables = document.querySelectorAll('.animate-on-scroll');

const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // chỉ animate 1 lần
    }
  });
}, observerOptions);

animatables.forEach(el => observer.observe(el));

/* ----- Lightbox Gallery ----- */
const lightbox    = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

/**
 * Mở lightbox với ảnh và alt text
 * @param {string} src  - đường dẫn ảnh
 * @param {string} alt  - mô tả ảnh
 */
function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

// Đóng lightbox khi nhấn phím Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// Ngăn propagation khi click vào ảnh bên trong lightbox
lightboxImg.addEventListener('click', e => e.stopPropagation());

/* ----- Scroll-to-Top Button ----- */
const scrollTopBtn = document.getElementById('scrollTop');

function toggleScrollTop() {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}

/* ----- Certificate Download ----- */
/**
 * Giả lập tải PDF chứng nhận (thay bằng link thực khi có file)
 * @param {string} name - tên chứng nhận
 */
function downloadCert(name) {
  // Hiển thị thông báo cho đến khi có file PDF thực
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed; top: 24px; left: 50%; transform: translateX(-50%);
    background: #2d6a4f; color: #fff; padding: 14px 28px;
    border-radius: 999px; font-size: .9rem; font-weight: 600;
    box-shadow: 0 8px 32px rgba(0,0,0,.2); z-index: 99999;
    display: flex; align-items: center; gap: 10px;
    animation: fadeInDown .4s ease;
    white-space: nowrap;
  `;
  notification.innerHTML = `<i class="fa-solid fa-circle-check"></i> Đang tải chứng nhận <strong>${name}</strong>...`;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.transition = 'opacity .4s, transform .4s';
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(-50%) translateY(-12px)';
    setTimeout(() => notification.remove(), 400);
  }, 2500);
}

/* ----- Active nav link khi scroll qua section ----- */
const sections    = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');

function updateActiveNavLink() {
  const scrollPos = window.scrollY + navbar.offsetHeight + 40;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < bottom) {
        navLinksAll.forEach(l => l.style.color = '');
        link.style.color = 'var(--green-700)';
      }
    }
  });
}
window.addEventListener('scroll', updateActiveNavLink, { passive: true });

/* ----- Parallax nhẹ trên Hero section ----- */
const heroBgPattern = document.querySelector('.hero-bg-pattern');
const heroGlow      = document.querySelector('.hero-glow');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  if (heroBgPattern) heroBgPattern.style.transform = `translateY(${scrolled * 0.2}px)`;
  if (heroGlow)      heroGlow.style.transform      = `translateY(${scrolled * 0.15}px)`;
}, { passive: true });

/* ----- Floating cards animation ----- */
const floatingCards = document.querySelectorAll('.hero-floating-card');
let floatTick = 0;
function animateFloating() {
  floatTick += 0.02;
  floatingCards.forEach((card, i) => {
    const offset = Math.sin(floatTick + i * Math.PI) * 6;
    card.style.transform = `translateY(${offset}px)`;
  });
  requestAnimationFrame(animateFloating);
}
animateFloating();

/* ----- Counter animation (số liệu) ----- */
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

// Quan sát phần badge "100%"
const originBadge = document.querySelector('.origin-badge-float .num');
if (originBadge) {
  const counterObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      counterObserver.disconnect();
    }
  }, { threshold: 0.5 });
  counterObserver.observe(originBadge);
}

/* ----- Khởi tạo ban đầu ----- */
document.addEventListener('DOMContentLoaded', () => {
  toggleScrollTop();
  updateActiveNavLink();

  // Đảm bảo section hero animate đúng ngay khi load
  document.querySelectorAll('#hero .animate-on-scroll').forEach(el => {
    el.classList.add('visible');
  });
});
