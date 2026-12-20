(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Theme
  const root = document.documentElement;
  try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch (e) {}
  $('#theme').onclick = () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    drawColor();
  };

  // Mobile menu
  const menu = $('#menu'), burger = $('#burger');
  burger.onclick = () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
  $$('#menu a').forEach(a => a.onclick = () => menu.classList.remove('open'));

  // Typed text
  const roles = ['Full-Stack Developer', 'Java & Spring Boot Enthusiast', 'MERN Stack Engineer', 'AI/ML Researcher'];
  let r = 0, c = 0, del = false;
  const el = $('#typed');
  (function type() {
    const word = roles[r];
    el.textContent = word.slice(0, del ? --c : ++c);
    let wait = del ? 40 : 85;
    if (!del && c === word.length) { wait = 1600; del = true; }
    else if (del && c === 0) { del = false; r = (r + 1) % roles.length; wait = 400; }
    setTimeout(type, wait);
  })();

  // Scroll: progress, nav state, back-to-top, active link
  const secs = $$('main section[id]'), links = $$('#menu a');
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    $('#progress').style.width = (y / h * 100) + '%';
    $('#nav').classList.toggle('scrolled', y > 40);
    $('#totop').classList.toggle('show', y > 500);
    let cur = '';
    secs.forEach(s => { if (y >= s.offsetTop - 140) cur = s.id; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('#totop').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

  // Reveal + counters
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-count]', e.target).forEach(count);
    io.unobserve(e.target);
  }), { threshold: .15 });
  $$('.reveal').forEach((n, i) => { n.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(n); });

  function count(b) {
    const end = +b.dataset.count, suf = b.dataset.suffix || '';
    if (end > 1000) { b.textContent = end; return; }
    let n = 0; const step = Math.max(1, Math.ceil(end / 40));
    const t = setInterval(() => {
      n = Math.min(end, n + step);
      b.textContent = n + (n === end ? suf : '');
      if (n === end) clearInterval(t);
    }, 30);
  }

  // Project filters
  $$('#filters button').forEach(btn => btn.onclick = () => {
    $$('#filters button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    $$('.proj').forEach(p => p.classList.toggle('hide', btn.dataset.f !== 'all' && p.dataset.cat !== btn.dataset.f));
  });

  // Contact form -> mailto
  $('#form').onsubmit = e => {
    e.preventDefault();
    const n = $('#fname').value, m = $('#femail').value, b = $('#fmsg').value;
    location.href = `mailto:018vishnuteja@gmail.com?subject=${encodeURIComponent('Portfolio message from ' + n)}&body=${encodeURIComponent(b + '\n\nFrom: ' + n + ' (' + m + ')')}`;
  };

  $('#year').textContent = new Date().getFullYear();

  // Particle network background
  const cv = $('#bg'), ctx = cv.getContext('2d');
  let W, H, pts = [], col = '99,102,241';
  function drawColor() { col = root.dataset.theme === 'light' ? '79,70,229' : '120,140,255'; }
  drawColor();
  function resize() {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    pts = Array.from({ length: Math.min(70, Math.floor(W * H / 22000)) }, () => ({
      x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35
    }));
  }
  addEventListener('resize', resize); resize();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) (function loop() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fillStyle = `rgba(${col},.7)`; ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) { ctx.strokeStyle = `rgba(${col},${.18 * (1 - d / 130)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
    });
    requestAnimationFrame(loop);
  })();
})();
