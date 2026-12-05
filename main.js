(() => {
  const nav = document.getElementById('nav'), btn = document.querySelector('.menu');
  const setOpen = o => { nav.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); };
  btn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.getElementById('yr').textContent = new Date().getFullYear();

  // Hero background: a small neural network with signals flowing through it.
  const c = document.getElementById('net'), x = c.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = [4, 6, 6, 3];
  let W, H, N, E, P = [];
  const pick = () => E[Math.random() * E.length | 0];

  function layout() {
    const d = devicePixelRatio || 1, r = c.getBoundingClientRect();
    W = r.width; H = r.height;
    c.width = W * d; c.height = H * d;
    x.setTransform(d, 0, 0, d, 0, 0);
    const x0 = W > 760 ? W * .5 : W * .08, x1 = W > 760 ? W * .95 : W * .92;
    N = L.map((n, i) => Array.from({ length: n }, (_, j) => ({
      x: x0 + (x1 - x0) * i / (L.length - 1),
      y: H * .14 + H * .72 * (j + .5) / n
    })));
    E = [];
    for (let i = 0; i < N.length - 1; i++) N[i].forEach(a => N[i + 1].forEach(b => E.push([a, b])));
    P = Array.from({ length: 18 }, () => ({ e: pick(), k: Math.random(), s: .004 + Math.random() * .004 }));
    draw();
  }

  function draw() {
    x.clearRect(0, 0, W, H);
    x.lineWidth = 1; x.strokeStyle = 'rgba(120,140,220,.18)';
    E.forEach(([a, b]) => { x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); });
    if (!still) P.forEach(p => {
      const [a, b] = p.e;
      x.fillStyle = 'rgba(92,207,238,' + (1 - Math.abs(p.k - .5)) + ')';
      x.beginPath(); x.arc(a.x + (b.x - a.x) * p.k, a.y + (b.y - a.y) * p.k, 2.4, 0, 7); x.fill();
    });
    x.fillStyle = '#9a8cff';
    N.flat().forEach(n => { x.beginPath(); x.arc(n.x, n.y, 3.2, 0, 7); x.fill(); });
  }

  function tick() {
    P.forEach(p => { p.k += p.s; if (p.k > 1) { p.k = 0; p.e = pick(); } });
    draw();
    requestAnimationFrame(tick);
  }

  layout();
  addEventListener('resize', layout);
  if (!still) requestAnimationFrame(tick);
})();
