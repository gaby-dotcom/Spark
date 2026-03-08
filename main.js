/* ─── SPARKCRAFT SHARED JS ─── */

// Highlight active nav link based on current page
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === 'index.html' && href === 'index.html') || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  // Scroll-triggered fade-in
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('vis'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Stagger children
  document.querySelectorAll('[data-stagger]').forEach(parent => {
    parent.querySelectorAll('.card, .gal-item, .tcard, .team-card').forEach((child, i) => {
      child.style.transitionDelay = `${i * 80}ms`;
      child.classList.add('fade-in');
    });
  });

  // Navbar scroll glass
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 40
      ? 'rgba(7,8,13,.97)'
      : 'rgba(7,8,13,.88)';
  });
});

// Contact form → WhatsApp redirect
function sendToWhatsApp(e) {
  e.preventDefault();
  const f = e.target;
  const name    = f.querySelector('[name=name]')?.value    || '';
  const email   = f.querySelector('[name=email]')?.value   || '';
  const subject = f.querySelector('[name=subject]')?.value || '';
  const message = f.querySelector('[name=message]')?.value || '';
  const WA = '27600000000'; // ← REPLACE WITH YOUR NUMBER
  const text = encodeURIComponent(
    `Hi SparkCraft! 👋\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`
  );
  window.open(`https://wa.me/${WA}?text=${text}`, '_blank');
  const success = document.getElementById('form-success');
  if (success) { success.style.display = 'flex'; f.style.display = 'none'; }
}

// Gallery filter
function initGalleryFilter() {
  const pills = document.querySelectorAll('.filter-pill');
  const items = document.querySelectorAll('.gal-item');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('on'));
      pill.classList.add('on');
      const cat = pill.dataset.cat;
      items.forEach(item => {
        item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
      });
    });
  });
}
document.addEventListener('DOMContentLoaded', initGalleryFilter);
