(function () {
  const K = window.KANKOTRI, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const q = new URLSearchParams(location.search);
  const digits = { gu: '૦૧૨૩૪૫૬૭૮૯', hi: '०१२३४५६७८९' };
  const local = (s, l) => String(s).replace(/\d/g, d => digits[l][d]);
  const store = { get() { try { return localStorage.getItem('lang'); } catch (e) { return null; } }, set(v) { try { localStorage.setItem('lang', v); } catch (e) {} } };
  let lang = [q.get('lang'), store.get(), 'gu'].find(l => l === 'gu' || l === 'hi');

  /* ---------- text ---------- */
  const evArt = ['kalash', 'mandap', 'thali', 'dandiya', 'car', 'hands'];
  const tel = (n, l) => `<a href="tel:+91${n.replace(/\D/g, '')}">${local(n, l)}</a>`;
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });

  function render(first) {
    const t = K[lang], rv = first ? 'rv' : 'rv in';
    root.lang = lang; document.title = t.title;
    $$('[data-t]').forEach(e => { e.innerHTML = t[e.dataset.t]; });
    $$('[data-h]').forEach(e => { e.textContent = `॥ ${t[e.dataset.h]} ॥`; });
    $$('[data-aria]').forEach(e => e.setAttribute('aria-label', t[e.dataset.aria]));
    const seal = $('#seal'); if (seal) seal.setAttribute('aria-label', t.open); /* gone once the envelope is open */
    $$('meta[name=description],meta[property="og:description"]').forEach(m => { m.content = t.flap.replace('<br>', ' ') + '. ' + t.dateMain.replace('&nbsp;', ' '); });
    $('meta[property="og:title"]').content = t.title;
    $('.lang').setAttribute('aria-label', t.langLabel); $('[data-lang=gu]').textContent = t.guName; $('[data-lang=gu]').lang = lang;
    $$('[data-names]').forEach(u => { u.innerHTML = t.names[u.dataset.names].map((n, i) => `<li class="${rv}" style="--i:${i % 8}">${n}</li>`).join(''); });
    $$('[data-events]').forEach(d => {
      const ids = d.dataset.events.split(','); d.style.setProperty('--n', ids.length);
      d.innerHTML = ids.map(i => {
        const [h, dt, tm, ln] = t.events[i];
        return `<article class="ev ${rv}"><div class="ev-art"><i class="art a-${evArt[i]}"></i></div><h3>॥ ${h} ॥</h3><p class="dt">${dt}</p><p class="tm">${tm}</p>` +
          (ln ? `<p class="ln">${ln}</p>` : '') + `<ul>${t.evPeople[i].map(p => `<li>${p}</li>`).join('')}</ul>` +
          (i === '2' ? `<p class="ln"><span class="pers"></span> ${t.persons}</p>` : '') + '</article>';
      }).join('');
    });
    $('#song').innerHTML = t.tahuko.split(' ').map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' ');
    $('#kids').innerHTML = t.names.kids.map((n, i) => `<li><button type="button" style="--i:${i}">${n}</button></li>`).join('');
    $('#firms').innerHTML = t.firms.map(([n, p], i) => `<li class="${rv}"><b>${n}</b> - ${p}<br>${t.mo} ${K.phones[i].map(x => tel(x, lang)).join(', ')}</li>`).join('');
    $('#hostPhone').innerHTML = `${t.mo} ${tel(K.hostPhone, lang)}`;
    /* optional personal link: ?to=Name&persons=4 */
    $$('.guest').forEach(e => { e.textContent = (lang === 'hi' ? K.toHi : String)((q.get('to') || '').slice(0, 60)); });
    const p = q.get('persons'); $('.pers').textContent = /^\d{1,2}$/.test(p || '') ? local(p, lang) : '';
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    $$('.rv:not(.in),.song:not(.in)').forEach(e => seen.observe(e));
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang; store.set(lang);
    if (document.startViewTransition && !calm) document.startViewTransition(() => { render(false); scrub(); }); else { render(false); scrub(); }
  }));
  $$('[data-map]').forEach(a => { a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(K.maps[a.dataset.map]); });
  $('#kids').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    b.classList.remove('jump'); void b.offsetWidth; b.classList.add('jump');
    b.addEventListener('animationend', () => b.classList.remove('jump'), { once: true });
  });

  /* ---------- bandhani (tie-dye) cloth tile ---------- */
  (function tile() {
    const c = document.createElement('canvas'), s = 264, x = c.getContext('2d'); c.width = c.height = s;
    x.strokeStyle = 'rgba(255,255,255,.17)'; x.lineWidth = 3;
    const dot = (a, b, r = 4) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.stroke(); };
    for (let i = 11; i < s; i += 22) { dot(i, 1); dot(i, s - 1); dot(1, i); dot(s - 1, i); }
    const m = s / 2;
    [[8, 26], [16, 50]].forEach(([n, r]) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; dot(m + Math.cos(a) * r, m + Math.sin(a) * r); } });
    dot(m, m, 6);
    [[38, 38], [s - 38, 38], [38, s - 38], [s - 38, s - 38]].forEach(([a, b]) => { dot(a, b); dot(a - 14, b); dot(a + 14, b); dot(a, b - 14); dot(a, b + 14); });
    root.style.setProperty('--tile', `url(${c.toDataURL()})`);
  })();

  /* ---------- hero: the knots of the cloth bloom out and answer to touch ---------- */
  const hero = $('#hero'), cv = $('#bandhani'), cx = cv.getContext('2d');
  let dots = [], W = 0, H = 0, bloom = 0, opened = false, vis = true, px = -999, py = -999;
  function lay() {
    const dpr = Math.min(devicePixelRatio || 1, 2); W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); dots = [];
    const rx = Math.min(W * .5, 570), ry = Math.min(H * .49, W < 700 ? 1e4 : 420), step = W < 700 ? 13 : 17, n = W < 700 ? 3.4 : 2.5;
    const cols = ['#fff4e2', '#f6b51e', '#fff4e2', '#5fc3a0'];
    for (let ring = 0; ring < 70; ring++) {
      const g = ring * step, a = rx + g, b = ry + g; let any = false;
      if (ring % 6 === 5) continue;
      const cnt = Math.round(Math.PI * (a + b) / (step * 1.05) / 24) * 24;
      for (let i = 0; i < cnt; i++) {
        const th = i / cnt * Math.PI * 2 + (ring % 2) * Math.PI / cnt, c = Math.cos(th), s = Math.sin(th);
        const x = W / 2 + a * Math.sign(c) * Math.abs(c) ** (2 / n), y = H / 2 + b * Math.sign(s) * Math.abs(s) ** (2 / n);
        if (x < -9 || x > W + 9 || y < -9 || y > H + 9) continue;
        any = true;
        const petal = Math.cos(th * 24 + (ring % 12) * .5), band = ring % 6;
        dots.push({ x, y, d: g, c: cols[band < 1 ? 1 : band === 2 && petal > 0 ? 3 : band === 3 && petal < -.2 ? 1 : 0], r: 2 + (petal + 1) * .85 });
      }
      if (!any && ring > 8) break;
    }
  }
  function draw(now) {
    if (vis && (opened || calm)) {
      if (opened && bloom < 900) bloom += calm ? 900 : 11;
      cx.clearRect(0, 0, W, H); cx.lineWidth = 1.7;
      for (const o of dots) {
        const k = Math.min(1, Math.max(0, (bloom - o.d) / 90)); if (!k) continue;
        let r = o.r * k * (calm ? 1 : 1 + .16 * Math.sin(now / 900 - o.d / 42));
        const dd = Math.hypot(o.x - px, o.y - py); if (dd < 110) r += (1 - dd / 110) * 3.4;
        cx.strokeStyle = o.c; cx.beginPath(); cx.arc(o.x, o.y, r, 0, 6.3); cx.stroke();
      }
    }
    if (!(calm && opened)) requestAnimationFrame(draw);
  }
  hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(); px = e.clientX - b.left; py = e.clientY - b.top; });
  hero.addEventListener('pointerleave', () => { px = py = -999; });
  new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(hero);
  let lastW = 0, lastH = 0;
  new ResizeObserver(() => { if (hero.clientWidth !== lastW || hero.clientHeight !== lastH) { lastW = hero.clientWidth; lastH = hero.clientHeight; lay(); if (calm && opened) draw(0); } }).observe(hero);

  /* ---------- kanku, rice and petals when the seal is broken ---------- */
  function burst(x0, y0) {
    if (calm) return;
    const c = $('#fx'), x = c.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2); c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.scale(dpr, dpr);
    const col = ['#f6b51e', '#ff8a1f', '#fff4e2', '#e0285f'], P = Array.from({ length: 130 }, (_, i) => {
      const a = Math.random() * 6.3, v = 3 + Math.random() * 13;
      return { x: x0, y: y0, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, r: Math.random() * 6, w: (Math.random() - .5) * .2, s: 4 + Math.random() * 7, c: col[i % 4], f: Math.random() * 6 };
    });
    let n = 0; (function go() {
      x.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of P) {
        p.vx *= .975; p.vy = p.vy * .975 + .12; p.x += p.vx + Math.sin(n / 18 + p.f) * .7; p.y += p.vy; p.r += p.w;
        x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, .35 + .65 * Math.abs(Math.cos(n / 14 + p.f)));
        x.fillStyle = p.c; x.beginPath(); x.ellipse(0, 0, p.s, p.c === '#fff4e2' ? p.s * .3 : p.s * .62, 0, 0, 6.3); x.fill(); x.restore();
      }
      if (++n < 330) requestAnimationFrame(go); else c.remove();
    })();
  }

  $('#seal').addEventListener('click', () => {
    if (opened) return;
    const r = $('#seal').getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2);
    $('#env').classList.add('open'); $('#main').inert = false;
    setTimeout(() => { opened = true; root.classList.remove('sealed'); if (calm) draw(0); }, calm ? 0 : 800);
    setTimeout(() => $('#env').remove(), calm ? 50 : 2100);
  });

  /* ---------- scroll-linked: the couple walk towards each other, the car drives ---------- */
  function scrub() {
    if (calm) return;
    const at = e => { const b = e.getBoundingClientRect(); return Math.min(1, Math.max(0, (innerHeight - b.top) / (innerHeight * .75))); };
    const w = $('#wed'), away = (1 - at(w)) * 34;
    $('.a-groom').style.setProperty('--x', -away + 'vw'); $('.a-bride').style.setProperty('--x', away + 'vw');
    const car = $('.a-car'), box = car.parentElement, b = box.getBoundingClientRect(), k = (innerHeight - b.top) / (innerHeight + b.height);
    car.style.setProperty('--car', (0.5 - Math.min(1, Math.max(0, k))) * b.width * .75 + 'px');
  }
  let tick = false;
  let prevY = 0;
  addEventListener('scroll', () => {
    const y = scrollY; if (Math.abs(y - prevY) > 6) { $('.lang').classList.toggle('away', y > prevY && y > 120); prevY = y; }
    if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; scrub(); }); } }, { passive: true });
  addEventListener('resize', scrub);

  history.scrollRestoration = 'manual';
  render(true); scrub(); requestAnimationFrame(draw);
})();
