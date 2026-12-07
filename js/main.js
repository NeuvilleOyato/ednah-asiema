/* Ednah Asiema — interactions: copy email, staggered reveal, cursor spotlight, scroll progress */

(function () {
  var btn = document.getElementById('copy-email-btn');
  var label = document.getElementById('copy-email-label');
  if (!btn || !label) return;
  btn.addEventListener('click', function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('asiemaeddy@gmail.com').then(function () {
        label.textContent = 'Copied';
        setTimeout(function () {
          label.textContent = 'Copy Email';
        }, 2000);
      }).catch(function () {});
    }
  });
})();

(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* staggered reveal */
  var targets = [].slice.call(document.querySelectorAll('main .glass-card, main .sec-head'));
  targets.forEach(function (el) {
    el.setAttribute('data-reveal', '');
    var i = [].indexOf.call(el.parentElement.children, el);
    el.style.setProperty('--d', (Math.min(Math.max(i, 0), 4) * 100) + 'ms');
  });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* cursor spotlight on glass cards */
  document.querySelectorAll('.glass-card').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* scroll progress line */
  var bar = document.getElementById('scroll-progress'), ticking = false;
  function update() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? h.scrollTop / max : 0) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
