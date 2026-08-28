// script.js — Interactivity and micro-interactions
// Educational comments explain the purpose of each function.

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.getElementById('nav-list');
  const revealEls = document.querySelectorAll('.reveal');
  const modal = document.getElementById('modal');
  const modalContent = document.getElementById('modal-content');
  const toast = document.getElementById('toast');

  // Simple project metadata for modal content (educational placeholder)
  const projects = {
    'proj-1': {
      title: 'Personal Expense Tracker',
      img: './download.jpeg',
      desc: 'A web app to record daily expenses, categorise entries, and view monthly summaries with simple charts.'
    },
    'proj-2': {
      title: 'Student Performance Tracker',
      img: './images (1).jpeg',
      desc: 'A lightweight app to input subject marks, calculate averages, find highs/lows, and visualise performance.'
    },
    'proj-3': {
      title: 'CampusConnect',
      img: './images.jpeg',
      desc: 'A student-focused site concept for announcements, events, and resources — designed for responsive use.'
    }
  };

  // NAV TOGGLE (mobile) — toggle a class for CSS-driven animation
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('open');
  });

  // SMOOTH SCROLL for all internal links (custom offset for sticky header)
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = header.getBoundingClientRect().height + 10;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({top, behavior:'smooth'});
      // close mobile menu after navigation
      if (window.innerWidth < 768) { navList.style.display = 'none'; navToggle.setAttribute('aria-expanded','false'); }
    });
  });

  // INTERSECTION OBSERVER: reveal elements as they enter viewport
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // add a small stagger using setTimeout for visual polish
        setTimeout(() => entry.target.classList.add('show'), idx * 80);
        io.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  revealEls.forEach(el => io.observe(el));

  // STAGGER HERO ON LOAD
  const heroTitle = document.getElementById('hero-title');
  setTimeout(()=>{ heroTitle.classList.add('show'); }, 120);
  // slightly stagger remaining reveals for a pleasant load animation
  revealEls.forEach((el,i)=> setTimeout(()=> el.classList.add('show'), 220 + i*120));

  // MODAL / LIGHTBOX
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="open"]');
    if (btn) {
      const key = btn.dataset.target;
      openModal(key);
    }
    if (e.target.closest('[data-action="close"]')) {
      closeModal();
    }
  });

  // close on Escape
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  function openModal(key){
    const p = projects[key];
    if (!p) return;
    modalContent.innerHTML = `
      <h3>${p.title}</h3>
      <img src="${p.img}" alt="${p.title}" style="width:100%;border-radius:8px;margin:0.5rem 0">
      <p>${p.desc}</p>
      <p><em>Click outside or press Esc to close.</em></p>
    `;
    modal.setAttribute('aria-hidden','false');
  }
  function closeModal(){ modal.setAttribute('aria-hidden','true'); modalContent.innerHTML = ''; }

  // FORM: validation and toast feedback
  const form = document.getElementById('contact-form');
  const inputs = form.querySelectorAll('input, textarea');

  // Toggle checkmark visibility based on validity
  inputs.forEach(inp => {
    inp.addEventListener('input', () => {
      // Browsers provide validation via checkValidity()
      if (inp.checkValidity()) inp.classList.add('valid'); else inp.classList.remove('valid');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // simple validation check
    if (!form.checkValidity()) {
      showToast('Please complete required fields');
      return;
    }
    // pretend to submit: show success toast, reset form
    showToast('Message sent — thanks!', 3000);
    form.reset();
    inputs.forEach(i => i.classList.remove('valid'));
  });

  function showToast(msg, timeout=2500){
    toast.textContent = msg; toast.classList.add('show');
    setTimeout(()=> toast.classList.remove('show'), timeout);
  }

  // THROTTLED scroll handler to add subtle header shadow when scrolling
  let last = 0;
  window.addEventListener('scroll', () => {
    const now = Date.now();
    if (now - last < 120) return; // simple throttle
    last = now;
    if (window.scrollY > 12) header.classList.add('scrolled'); else header.classList.remove('scrolled');
  });

  // Accessibility: allow Enter to open focused project cards
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const btn = card.querySelector('[data-action="open"]'); if (btn) btn.click(); } });
  });

});
