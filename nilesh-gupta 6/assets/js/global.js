/* ============================================================
   NILESH GUPTA — GLOBAL JS v3.0
   Features: Loading Screen, Hamburger, WhatsApp, Counter,
             Sparkle, Typing Animation, Scroll Reveal
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── 1. LOADING SCREEN (Home page only) ──────────────────── */
  if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
    const loader = document.getElementById('siteLoader');
    if (loader) {
      setTimeout(function () { loader.classList.add('hidden'); }, 1800);
    }
  }

  /* ── 2. HAMBURGER MENU ───────────────────────────────────── */
  const nav   = document.querySelector('.site-nav');
  const links = document.querySelector('.nav-links');
  const cta   = document.querySelector('.nav-cta');
  if (nav && links) {
    const burger = document.createElement('button');
    burger.className = 'nav-burger';
    burger.setAttribute('aria-label', 'Toggle Menu');
    burger.innerHTML = '<span></span><span></span><span></span>';
    if (cta) nav.insertBefore(burger, cta); else nav.appendChild(burger);
    burger.addEventListener('click', function (e) {
      e.stopPropagation();
      links.classList.toggle('open');
      burger.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        burger.classList.remove('open');
      });
    });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) {
        links.classList.remove('open');
        burger.classList.remove('open');
      }
    });
  }

  /* ── 3. WHATSAPP FLOATING BUTTON ─────────────────────────── */
  const waBtn = document.createElement('a');
  waBtn.href = 'https://wa.me/919540310433?text=Hello%20Nilesh%20bhai%2C%20I%20would%20like%20to%20connect%20with%20you.';
  waBtn.className = 'whatsapp-fab';
  waBtn.target = '_blank';
  waBtn.rel = 'noopener noreferrer';
  waBtn.setAttribute('aria-label', 'Chat on WhatsApp');
  waBtn.innerHTML = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  document.body.appendChild(waBtn);
  const tooltip = document.createElement('div');
  tooltip.className = 'whatsapp-tooltip';
  tooltip.textContent = 'Message on WhatsApp';
  document.body.appendChild(tooltip);
  waBtn.addEventListener('mouseenter', function () { tooltip.classList.add('show'); });
  waBtn.addEventListener('mouseleave', function () { tooltip.classList.remove('show'); });

  /* ── 4. ANIMATED COUNTER ─────────────────────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el      = entry.target;
        const target  = parseInt(el.dataset.count);
        const suffix  = el.dataset.suffix || '';
        const prefix  = el.dataset.prefix || '';
        const dur     = 1600;
        const start   = performance.now();
        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / dur, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          el.textContent = prefix + Math.floor(ease * target) + suffix;
          if (progress < 1) requestAnimationFrame(update);
          else el.textContent = prefix + target + suffix;
        }
        requestAnimationFrame(update);
        countObserver.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { countObserver.observe(c); });
  }

  /* ── 5. SPARKLE ON HOVER ─────────────────────────────────── */
  const sparkTargets = document.querySelectorAll('.stat-num, .sparkle-target');
  const sparkColors  = ['#fbbf24','#a78bfa','#34d399','#f472b6','#60a5fa','#fb923c'];
  sparkTargets.forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      for (let i = 0; i < 8; i++) {
        const p = document.createElement('span');
        p.className = 'sparkle-particle';
        const angle = (i / 8) * 360 * (Math.PI / 180);
        const dist  = 30 + Math.random() * 30;
        const size  = 4 + Math.random() * 6;
        p.style.cssText = [
          'width:' + size + 'px', 'height:' + size + 'px',
          'background:' + sparkColors[i % sparkColors.length],
          '--tx:' + Math.round(Math.cos(angle) * dist) + 'px',
          '--ty:' + Math.round(Math.sin(angle) * dist) + 'px',
          'left:50%', 'top:50%',
          'margin-left:-' + (size/2) + 'px',
          'margin-top:-' + (size/2) + 'px',
          'animation-delay:' + (i * 0.05) + 's'
        ].join(';');
        el.style.position = 'relative';
        el.appendChild(p);
        setTimeout(function () { p.remove(); }, 900);
      }
    });
  });

  /* ── 6. TYPING ANIMATION ─────────────────────────────────── */
  const typedEl = document.getElementById('typedWord');
  if (typedEl) {
    const words = [
      'Capital Markets Professional',
      'Quant Developer & Algo Builder',
      'Independent Financial Analyst',
      'Research-Driven Investor',
      'NISM Certified Analyst'
    ];
    let wi = 0, ci = 0, deleting = false;
    function type() {
      const word = words[wi];
      if (!deleting) {
        typedEl.textContent = word.slice(0, ++ci);
        if (ci === word.length) { deleting = true; setTimeout(type, 2000); return; }
      } else {
        typedEl.textContent = word.slice(0, --ci);
        if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
      }
      setTimeout(type, deleting ? 45 : 85);
    }
    type();
  }

  /* ── 7. SCROLL REVEAL ────────────────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (r) { io.observe(r); });
  }

  /* ── 8. HINDI TOGGLE ─────────────────────────────────────── */
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        langToggle.querySelectorAll('.lang-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        if (btn.dataset.lang === 'hi') document.body.classList.add('hindi-mode');
        else document.body.classList.remove('hindi-mode');
      });
    });
  }

});
