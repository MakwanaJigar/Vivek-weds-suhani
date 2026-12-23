(function () {
  const K = window.KANKOTRI, S = window.SCENE, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, q = new URLSearchParams(location.search);
  const store = { get() { try { return localStorage.getItem('lang'); } catch (e) { return null; } }, set(v) { try { localStorage.setItem('lang', v); } catch (e) {} } };
  let lang = [q.get('lang'), store.get(), 'gu'].find(l => l === 'gu' || l === 'en');
  const num = s => lang === 'gu' ? String(s).replace(/\d/g, d => '૦૧૨૩૪૫૬૭૮૯'[d]) : String(s);
  const tel = n => `<a class="tel" href="tel:+91${n.replace(/\D/g, '')}">${K[lang].mo} ${num(n)}</a>`;
  const map = k => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(K.maps[k]);

  $$('[data-art]').forEach(e => { e.innerHTML = S[e.dataset.art](); });

  /* ---------- text ---------- */
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px' });
  const I = { d: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.500" y="4" width="15" height="13" rx="2"/><path d="M2.500 8H17.500M6.500 2V5.500M13.500 2V5.500"/></svg>', c: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.500"/><path d="M10 5.500V10L13 12"/></svg>' };
  $('#events').innerHTML = K.gu.events.map((_, i) => `<article class="card ev" data-frame="arch"><div class="pic art">${`<svg viewBox="0 0 260 184" aria-hidden="true">${S.pics[i]()}</svg>`}${i === 5 ? '<i class="line a-hands"></i>' : ''}</div><div class="ev-t"></div></article>`).join('');
  $('#units').innerHTML = [0, 1, 2, 3].map(() => `<div class="unit art">${S.niche()}<div><b>0</b><span></span></div></div>`).join('');

  function render(first) {
    const t = K[lang], rv = first ? 'rv' : 'rv in';
    root.lang = lang; document.title = t.title;
    $('meta[property="og:title"]').content = t.title;
    $$('meta[name=description],meta[property="og:description"]').forEach(m => { m.content = t.flap.replace('<br>', ' ') + '. ' + t.dateMain.replace('&nbsp;', ' '); });
    $$('[data-t]').forEach(e => { e.innerHTML = t[e.dataset.t]; });
    $$('[data-h]').forEach(e => { e.textContent = `॥ ${t[e.dataset.h]} ॥`; });
    $$('[data-names]').forEach(u => { u.innerHTML = t.names[u.dataset.names].map(n => `<li class="${rv}">${n}</li>`).join(''); });
    $$('.ev-t').forEach((d, i) => {
      const [h, wk, dt, tm, ln] = t.events[i], place = i === 4 ? 'place' : i === 5 ? 'venue' : 0;
      d.innerHTML = `<h3>॥ ${h} ॥</h3><p class="eyebrow" style="margin-top:6px">${wk}</p><p><span class="meta d">${I.d}${dt}</span></p><p><span class="meta">${I.c}${tm}</span></p>` + (ln ? `<p class="ln">${ln}</p>` : '') +
        (t.evPeople[i].length ? `<ul>${t.evPeople[i].map(p => `<li>${p}</li>`).join('')}</ul>` : '') + (i === 2 ? `<p class="ln"><span class="pers"></span> ${t.persons}</p>` : '') +
        (place ? `<div class="venue"><p class="eyebrow plum" style="margin-top:14px">॥ ${place === 'place' ? t.hPlace : t.hVenue} ॥</p><p>${t[place]}</p><a class="btn" target="_blank" rel="noopener" href="${map(place)}">${t.map}</a></div>` : '');
    });
    $('#countNames').textContent = $('#pair').textContent = `${t.groomS} ${t.and} ${t.brideS}`;
    $('#kids').textContent = '— ' + t.names.kids.join(', ');
    $('#firms').innerHTML = t.firms.map(([n, p], i) => `<li class="${rv}"><b>${n}</b> - ${p}<br>${K.phones[i].map(tel).join('')}</li>`).join('');
    $('#hostPhone').innerHTML = tel(K.hostPhone);
    $('#tag').innerHTML = `${t.groom} ${t.and} ${t.bride} · ${t.dateBig}`;
    $$('.unit span').forEach((e, i) => { e.textContent = t.units[i]; });
    /* optional personal link: ?to=Name&persons=4 */
    const to = (q.get('to') || '').slice(0, 60); $$('.guest').forEach(e => { e.textContent = to; }); const fg = $('#forguest'); if (fg) fg.hidden = !to;
    const p = q.get('persons'); $('.pers').textContent = /^\d{1,2}$/.test(p || '') ? num(p) : '';
    $('.lang').setAttribute('aria-label', t.langLabel);
    const op = $('#open'); if (op) op.setAttribute('aria-label', t.tap);
    $('#scratch').setAttribute('aria-label', t.scratch); $('#prev').setAttribute('aria-label', t.prev); $('#next').setAttribute('aria-label', t.next);
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    labels(); clock();
    $$('.rv:not(.in)').forEach(e => seen.observe(e));
  }
  function labels() { $('#music').setAttribute('aria-label', K[lang][playing ? 'musicOff' : 'music']); $('#auto').setAttribute('aria-pressed', !!auto); $('#auto').setAttribute('aria-label', K[lang][auto ? 'pause' : 'auto']); }
  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return; lang = b.dataset.lang; store.set(lang);
    if (document.startViewTransition && !calm) document.startViewTransition(() => render(false)); else render(false);
  }));

  /* ---------- frames follow the size of their content ---------- */
  const ro = new ResizeObserver(es => es.forEach(({ target: c }) => {
    const w = c.offsetWidth, h = c.offsetHeight; if (!w || c.dataset.s === w + 'x' + h) return; c.dataset.s = w + 'x' + h;
    const o = $(':scope>.frame', c); if (o) o.remove(); c.insertAdjacentHTML('afterbegin', S.frame(w, h, c.dataset.frame));
  }));
  $$('[data-frame]').forEach(c => ro.observe(c));

  /* ---------- opening ---------- */
  let opened = false, auto = 0, playing = false;
  function enter() {
    if (opened) return; opened = true;
    const n = $('#intro'); n.classList.add('done'); $('#main').inert = false; root.classList.remove('sealed'); $('#hero').classList.add('live');
    setTimeout(() => n.remove(), 950); setTimeout(() => { if (!calm && scrollY < 5) setAuto(true); }, 6000);
  }
  $('#open').addEventListener('click', () => { $('#intro').classList.add('go'); setTimeout(enter, calm ? 0 : 3300); });
  $('#skip').addEventListener('click', enter);

  /* ---------- auto-scroll ---------- */
  function setAuto(on) {
    if (on === !!auto) return; if (!on) { cancelAnimationFrame(auto); auto = 0; labels(); return; }
    let y = scrollY, last = performance.now();
    const step = now => { y += Math.min(50, now - last) * .055; last = now; scrollTo(0, y); if (y + innerHeight >= root.scrollHeight - 1) { setAuto(false); return; } auto = requestAnimationFrame(step); };
    auto = requestAnimationFrame(step); labels();
  }
  $('#auto').addEventListener('click', () => setAuto(!auto));
  ['wheel', 'touchmove', 'keydown'].forEach(e => addEventListener(e, () => setAuto(false), { passive: true }));
  $('#scratch').addEventListener('pointerdown', () => setAuto(false));
  let py = 0; addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - py) > 4) { $('.lang').classList.toggle('away', y > py && y > 140 && !auto); py = y; } }, { passive: true });

  /* ---------- petals ---------- */
  const pc = $('#petals'), px = pc.getContext('2d'); let P = [], W = 0, H = 0;
  const mk = (x, y, vx, vy, b) => ({ x, y, vx, vy, b, r: Math.random() * 6, w: (Math.random() - .5) * .03, s: 5 + Math.random() * 6, f: Math.random() * 6, c: Math.random() > .5 ? ['#f6c3cd', '#e893a6'] : ['#fbdde2', '#f0a9b8'] });
  function size() { const d = Math.min(devicePixelRatio || 1, 2); W = pc.clientWidth; H = pc.clientHeight; pc.width = W * d; pc.height = H * d; px.setTransform(d, 0, 0, d, 0, 0); }
  addEventListener('resize', size); size();
  for (let i = 0; i < 15; i++) P.push(mk(Math.random() * W, Math.random() * -H, 0, .5 + Math.random() * .6));
  (function fall(n) {
    if (calm) return;
    px.clearRect(0, 0, W, H);
    if (opened) for (let i = P.length; i--;) {
      const p = P[i]; p.vx *= .97; if (p.b) p.vy += .05; p.vy = Math.min(p.vy, 1.6); p.x += p.vx + Math.sin(n / 70 + p.f) * .5; p.y += p.vy; p.r += p.w;
      if (p.y > H + 20) { if (p.b) { P.splice(i, 1); continue; } p.y = -20; p.x = Math.random() * W; }
      px.save(); px.translate(p.x, p.y); px.rotate(p.r); px.scale(1, .3 + .7 * Math.abs(Math.sin(n / 60 + p.f)));
      const g = px.createLinearGradient(-p.s, 0, p.s, 0); g.addColorStop(0, p.c[1]); g.addColorStop(1, p.c[0]); px.fillStyle = g;
      px.beginPath(); px.moveTo(-p.s * 1.3, 0); px.quadraticCurveTo(0, -p.s * 1.1, p.s * 1.3, 0); px.quadraticCurveTo(0, p.s * 1.1, -p.s * 1.3, 0); px.fill(); px.restore();
    }
    requestAnimationFrame(() => fall(n + 1));
  })(0);
  const burst = el => { const b = el.getBoundingClientRect(), o = pc.getBoundingClientRect(); for (let i = 0; i < 46; i++) { const a = Math.random() * 6.3, v = 2 + Math.random() * 5; P.push(mk(b.left - o.left + b.width / 2, b.top - o.top + b.height / 2, Math.cos(a) * v, Math.sin(a) * v - 2, 1)); } };

  /* ---------- scratch the heart ---------- */
  (function () {
    const c = $('#scratch'), h = $('#heart'), x = c.getContext('2d', { willReadFrequently: true }); c.width = 600; c.height = 540; x.scale(2, 2);
    const shape = new Path2D(S.HEART); x.clip(shape);
    const g = x.createRadialGradient(130, 95, 10, 150, 120, 170); g.addColorStop(0, '#c3cdaa'); g.addColorStop(1, '#93ab86'); x.fillStyle = g; x.fillRect(0, 0, 300, 270);
    x.fillStyle = '#fff'; for (let i = 0; i < 110; i++) { x.globalAlpha = .25 + Math.random() * .6; x.beginPath(); x.arc(Math.random() * 300, Math.random() * 270, Math.random() * 1.6, 0, 7); x.fill(); }
    x.globalAlpha = .95; [[60, 70], [100, 40], [235, 45], [70, 160], [205, 185], [225, 120], [120, 190], [262, 88], [128, 140]].forEach(([a, b], i) => { const r = i % 2 ? 6 : 8; x.beginPath(); x.moveTo(a, b - r); x.quadraticCurveTo(a, b, a + r, b); x.quadraticCurveTo(a, b, a, b + r); x.quadraticCurveTo(a, b, a - r, b); x.quadraticCurveTo(a, b, a, b - r); x.fill(); });
    x.save(); x.translate(133, 92); x.scale(1.5, 1.5); x.rotate(-.2); x.strokeStyle = '#fff'; x.lineWidth = 1.9; x.lineJoin = x.lineCap = 'round'; x.stroke(new Path2D('M8 14V4.500a2 2 0 0 1 4 0V11M12 11V9.500a2 2 0 0 1 4 0V12M16 11.500a2 2 0 0 1 4 0V16a7 7 0 0 1-7 7h-1c-3 0-4.500-1.200-6-3.500L3 15.500a1.800 1.800 0 0 1 3-2L8 16')); x.restore();
    const total = count(); let done = false, last = null, k = 0;
    function count() { const d = x.getImageData(0, 0, 600, 540).data; let n = 0; for (let i = 3; i < d.length; i += 160) if (d[i] > 40) n++; return n; }
    function open() { if (done) return; done = true; h.classList.add('open'); $('#after').classList.add('show'); burst(h); c.tabIndex = -1; }
    const at = e => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left) * 300 / b.width, (e.clientY - b.top) * 270 / b.height]; };
    c.addEventListener('pointerdown', e => { last = at(e); try { c.setPointerCapture(e.pointerId); } catch (_) {} });
    c.addEventListener('pointermove', e => { if (!last || done) return; const p = at(e); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = 1; x.lineWidth = 42; x.lineCap = 'round'; x.beginPath(); x.moveTo(...last); x.lineTo(...p); x.stroke(); last = p; if (++k % 8 === 0 && count() < total * .55) open(); });
    ['pointerup', 'pointercancel'].forEach(n => c.addEventListener(n, () => { last = null; if (!done && k && count() < total * .6) open(); }));
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  })();
  $('#cal').addEventListener('click', () => {
    const t = K[lang], d = s => s.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '').replace(/,/g, '\\,');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Vivek Suhani//Kankotri//EN', 'BEGIN:VEVENT', 'UID:vivek-suhani-20270302@kankotri', 'DTSTAMP:20261201T000000Z', 'DTSTART:20270302T053000Z', 'DTEND:20270302T073000Z', 'SUMMARY:' + t.title, 'LOCATION:' + d(t.venue), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'vivek-suhani.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });

  /* ---------- countdown ---------- */
  function clock() {
    const s = Math.max(0, Math.floor((new Date(K.weddingISO) - Date.now()) / 1000)), v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
    $$('.unit b').forEach((e, i) => { const n = num(String(v[i]).padStart(2, '0')); if (e.textContent !== n) e.textContent = n; });
    if (!s) $('.count .eyebrow').textContent = K[lang].begun;
  }
  setInterval(clock, 1000);

  /* ---------- photos (shown only when some are listed in content.js) ---------- */
  if (K.photos.length) {
    let i = 0; $('#gallery').hidden = false;
    $('#thumbs').innerHTML = K.photos.map((p, n) => `<button type="button"><img src="${p}" alt="${n + 1}" loading="lazy"></button>`).join('');
    const show = n => { i = (n + K.photos.length) % K.photos.length; $('#photo').src = K.photos[i]; $$('#thumbs button').forEach((b, k) => b.setAttribute('aria-current', k === i)); };
    $('#prev').onclick = () => show(i - 1); $('#next').onclick = () => show(i + 1); $$('#thumbs button').forEach((b, n) => { b.onclick = () => show(n); }); show(0);
  }

  /* ---------- a butterfly carries the blessing (an animation only, nothing is sent) ---------- */
  $('#bless').addEventListener('click', e => {
    const b = e.currentTarget.getBoundingClientRect(); $('#blessed').textContent = K[lang].blessed; setTimeout(() => { $('#blessed').textContent = ''; }, 6000); burst(e.currentTarget); if (calm) return;
    for (let i = 0; i < 3; i++) {
      const f = document.createElement('div'); f.className = 'fly art'; f.innerHTML = S.butterfly(); f.style.left = b.left + b.width / 2 - 22 + 'px'; f.style.top = b.top + 'px'; document.body.append(f); const m = i - 1;
      f.animate([{ transform: 'none' }, { transform: `translate(${m * 90 + 40}px,-160px) rotate(16deg)`, offset: .3 }, { transform: `translate(${m * 70 - 50}px,-360px) rotate(-14deg)`, offset: .62 }, { transform: `translate(${m * 150}px,-${innerHeight + 80}px) rotate(8deg)` }], { duration: 4600 + i * 500, delay: i * 180, easing: 'ease-in-out', fill: 'both' }).onfinish = () => f.remove();
    }
  });

  /* ---------- music: a soft santoor-like phrase, composed and played by the browser ---------- */
  let ac, out, timer, beat = 0, next = 0;
  const tune = [0, 4, 7, 11, 12, 11, 7, 4, 2, 4, 7, 9, 7, 4, 2, 0, 0, 4, 7, 12, 14, 12, 11, 7, 9, 7, 4, 2, 4, 2, 0, null];
  const hit = (f, t, v, len) => { const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), g2 = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; o2.frequency.value = f * 3; g2.gain.value = .16; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); o2.connect(g2).connect(g); g.connect(out); o.start(t); o2.start(t); o.stop(t + len); o2.stop(t + len); };
  $('#music').addEventListener('click', () => {
    playing = !playing; $('#music').setAttribute('aria-pressed', playing); labels();
    if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); const d = ac.createDelay(1), fb = ac.createGain(); d.delayTime.value = .33; fb.gain.value = .32; out.connect(ac.destination); out.connect(d); d.connect(fb).connect(d); fb.connect(ac.destination); }
    ac.resume(); out.gain.setTargetAtTime(playing ? .5 : 0, ac.currentTime, .25); clearInterval(timer);
    if (playing) { next = ac.currentTime + .1; timer = setInterval(() => { while (next < ac.currentTime + .4) { const n = tune[beat % 32]; if (n !== null) hit(293.66 * 2 ** (n / 12), next, .22, 1.8); if (beat % 8 === 0) hit(146.83, next, .2, 3.4); if (beat % 8 === 4) hit(220, next, .13, 2.8); next += .42; beat++; } }, 120); }
  });
  document.addEventListener('visibilitychange', () => { if (ac && playing) document.hidden ? ac.suspend() : ac.resume(); });

  history.scrollRestoration = 'manual';
  render(true);
})();
