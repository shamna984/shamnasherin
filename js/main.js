/* Shamna Sherin | Portfolio interactions (vanilla JS + Bootstrap 5 bundle) */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Marquees: duplicate content for a seamless loop ---------- */
  document.querySelectorAll('[data-marquee]').forEach(function (track) {
    var originals = Array.prototype.slice.call(track.children);
    // repeat the set until one copy is wider than the screen, then double it
    var copies = 1;
    while (track.scrollWidth < window.innerWidth * 1.1 && copies < 6) {
      originals.forEach(function (n) { var c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
      copies++;
    }
    var set = Array.prototype.slice.call(track.children);
    set.forEach(function (n) { var c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
  });

  /* ---------- Header: solid background after scroll, mobile menu state ---------- */
  var header = document.querySelector('.site-header');
  function onScrollHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  var nav = document.getElementById('mainNav');
  if (nav) {
    nav.addEventListener('show.bs.collapse', function () { header.classList.add('is-open'); });
    nav.addEventListener('hidden.bs.collapse', function () { header.classList.remove('is-open'); });
    nav.querySelectorAll('a.nav-link, a.nav-cta').forEach(function (a) {
      a.addEventListener('click', function () {
        if (nav.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(nav).hide();
      });
    });
  }

  /* ---------- Scroll spy for nav links ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.navbar-nav .nav-link'));
  var targets = links.map(function (l) { return document.querySelector(l.getAttribute('href')); });
  function spy() {
    var y = window.scrollY + window.innerHeight * 0.35;
    var current = 0;
    targets.forEach(function (t, i) { if (t && t.offsetTop <= y) current = i; });
    links.forEach(function (l, i) { l.classList.toggle('is-active', i === current); });
  }
  spy();
  window.addEventListener('scroll', spy, { passive: true });
  window.addEventListener('resize', spy);

  /* ---------- Heading word-by-word split ---------- */
  if (!reduceMotion) {
    document.querySelectorAll('main .display').forEach(function (hd) {
      var label = hd.textContent.replace(/\s+/g, ' ').trim();
      var frag = document.createDocumentFragment(), idx = 0;
      Array.prototype.slice.call(hd.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
            var i = document.createElement('span'); i.textContent = t; i.style.transitionDelay = (idx++ * 55) + 'ms';
            w.appendChild(i); frag.appendChild(w);
          });
        } else { frag.appendChild(n.cloneNode(true)); }
      });
      hd.setAttribute('aria-label', label);
      hd.textContent = ''; hd.appendChild(frag); hd.classList.add('split');
    });
  }

  /* ---------- Reveal on scroll (fade-up, image curtains, headings) ---------- */
  var reveals = document.querySelectorAll('.reveal, .img-reveal, .split');
  function finish(el, delay) {
    // once the entrance is done, drop the helper classes so hover effects work normally
    if (el.classList.contains('split')) return;
    setTimeout(function () { el.classList.remove('reveal', 'img-reveal', 'in'); el.style.transitionDelay = ''; }, 1900 + delay);
  }
  if ('IntersectionObserver' in window && !reduceMotion) {
    // clipped (img-reveal) elements can never intersect, so watch their parent instead
    var map = new Map();
    var io = new IntersectionObserver(function (entries) {
      var batch = 0;
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var delay = e.target.classList.contains('split') ? 0 : batch++ * 90;
        (map.get(e.target) || []).forEach(function (el) {
          if (delay) el.style.transitionDelay = delay + 'ms';
          el.classList.add('in');
          finish(el, delay);
        });
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) {
      var t = el.classList.contains('img-reveal') ? el.parentElement : el;
      if (!map.has(t)) { map.set(t, []); io.observe(t); }
      map.get(t).push(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Skill cards: earlier cards shrink and dim as the next one stacks on top ---------- */
  var cards = Array.prototype.slice.call(document.querySelectorAll('.skill-card'));
  var ticking = false;
  function onScrollFx() {
    ticking = false;
    var y = window.scrollY;
    var on = !reduceMotion && window.innerWidth >= 768;
    cards.forEach(function (c, i) {
      var n = cards[i + 1];
      if (!on || !n) { if (!on) { c.style.transform = ''; c.style.filter = ''; } return; }
      var top = parseFloat(getComputedStyle(c).top) || 0;
      var p = Math.max(0, Math.min(1, 1 - (n.getBoundingClientRect().top - top) / c.offsetHeight));
      c.style.transform = 'scale(' + (1 - p * 0.05).toFixed(4) + ')';
      c.style.filter = 'brightness(' + (1 - p * 0.12).toFixed(3) + ')';
    });
  }
  function requestFx() { if (!ticking) { ticking = true; requestAnimationFrame(onScrollFx); } }
  window.addEventListener('scroll', requestFx, { passive: true });
  window.addEventListener('resize', requestFx);
  onScrollFx();

  /* ---------- Accordion (experience) ---------- */
  document.querySelectorAll('[data-accordion]').forEach(function (acc) {
    acc.querySelectorAll('.acc__head').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.acc__item');
        var open = !item.classList.contains('is-open');
        item.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
      });
    });
  });

  /* ---------- Project details modal ---------- */
  var projectModalEl = document.getElementById('projectModal');
  var projectModal = projectModalEl ? bootstrap.Modal.getOrCreateInstance(projectModalEl) : null;
  document.querySelectorAll('[data-project]').forEach(function (card) {
    function open() {
      document.getElementById('projectModalTitle').textContent = card.dataset.title;
      document.getElementById('projectModalText').textContent = card.dataset.text;
      var img = document.getElementById('projectModalImg');
      img.src = card.dataset.img; img.alt = card.dataset.title + ' project';
      var link = document.getElementById('projectModalLink');
      var url = (card.dataset.link || '').trim();
      if (url) { link.href = url; link.hidden = false; } else { link.hidden = true; link.removeAttribute('href'); }
      projectModal.show();
    }
    card.querySelector('.project__media').addEventListener('click', open);
    card.querySelector('[data-open]').addEventListener('click', open);
  });

  /* ---------- Certificate preview modal ---------- */
  var certModalEl = document.getElementById('certModal');
  var certModal = certModalEl ? bootstrap.Modal.getOrCreateInstance(certModalEl) : null;
  document.querySelectorAll('[data-cert]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var img = document.getElementById('certModalImg');
      img.src = btn.dataset.img; img.alt = btn.dataset.title;
      document.getElementById('certModalTitle').textContent = btn.dataset.title;
      certModal.show();
    });
  });

  /* ---------- Contact form: opens WhatsApp with the message ready to send (no backend needed) ---------- */
  var WHATSAPP_NUMBER = '919645803984'; // country code + number, digits only
  var form = document.getElementById('contactForm');
  if (form) {
    var note = document.getElementById('formNote');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        note.textContent = '';
        return;
      }
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      var text = 'Hi Shamna, my name is ' + name + ' (' + email + ').\n\n' + msg;
      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
      var link = document.createElement('a');
      link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      document.body.appendChild(link); link.click(); document.body.removeChild(link);
      note.textContent = 'WhatsApp should open with your message ready to send.';
      form.reset();
      form.classList.remove('was-validated');
    });
  }
})();
