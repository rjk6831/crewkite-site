(() => {
  const d = document;
  const root = d.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Kite entrance. Decorative only: nothing on the page waits for it. Wide screens: it starts in the
  // left margin level with the Google line of the headline and rises up that margin with two and a
  // half slow sways, a string trailing below, then shrinks to header size and clicks into place.
  // Narrow screens: a short rise from just below the header. Any scroll, click or key ends it.
  const kiteIntro = () => {
    if (!root.classList.contains('kite-intro') || still) return;
    const box = d.querySelector('.top .kite-x');
    if (!box || !box.animate) return;
    const kite = box.querySelector('.kite-y');
    const glow = box.querySelector('.kite-glow');
    const string = box.querySelector('.kite-string');
    const wide = innerWidth >= 768;
    const anims = [];
    const run = (el, frames, opts) => { if (el) anims.push(el.animate(frames, { fill: 'backwards', ...opts })); };
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const start = () => {
      const home = box.getBoundingClientRect();
      const anchor = d.querySelector('.n-g');
      const dy = wide
        ? (anchor ? anchor.getBoundingClientRect().top + anchor.getBoundingClientRect().height / 2 : innerHeight * 0.45) - (home.top + home.height / 2)
        : 56;
      const D = wide ? 3200 : 1200;
      const shrink = wide ? 600 : 400;
      const snap = 180;
      const land = D - snap;
      // It flies at 44 px tall on wide screens and 32 px on phones, then settles at the wordmark's size.
      const big = Math.max(1, (wide ? 44 : 32) / (home.height || 17));
      const frames = [];
      const N = wide ? 90 : 30;
      for (let i = 0; i <= N; i++) {
        const t = (i / N) * land;
        const p = t / land;
        const rise = easeOut(p);
        const fade = 1 - p;
        const x = wide ? 10 * fade * Math.sin(p * Math.PI * 5) : 0;
        const rot = wide ? 8 * fade * Math.cos(p * Math.PI * 5) : 0;
        const k = Math.min(1, Math.max(0, (t - (land - shrink)) / shrink));
        const sc = big + (1.08 - big) * (k * k * (3 - 2 * k));
        frames.push({
          offset: t / D,
          opacity: Math.min(1, t / 160),
          transform: `translate(${x.toFixed(2)}px, ${(dy * (1 - rise)).toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`,
        });
      }
      frames[frames.length - 1].easing = 'cubic-bezier(0.3, 0, 0.2, 1)';
      frames.push({ offset: 1, opacity: 1, transform: 'none' });
      box.style.animation = 'none';
      box.style.opacity = '1';
      run(box, frames, { duration: D, easing: 'linear' });

      // The string trails below while it flies and is gone before the landing.
      if (wide) {
        run(string, [
          { opacity: 0, transform: 'rotate(10deg) scaleY(0.6)' },
          { opacity: 0.9, transform: 'rotate(-6deg) scaleY(1)', offset: 0.15 },
          { opacity: 0.8, transform: 'rotate(8deg) scaleY(1)', offset: 0.45 },
          { opacity: 0, transform: 'rotate(0deg) scaleY(0.8)', offset: 0.74 },
          { opacity: 0, transform: 'none' },
        ], { duration: D, easing: 'ease-in-out' });
      }

      // The facets fly a little loose and lock in, in family order, as it lands.
      ['k-o', 'k-a', 'k-g', 'k-l'].forEach((cls, i) => {
        const f = kite.querySelector(`.${cls}`);
        if (!f) return;
        f.style.transformBox = 'fill-box';
        f.style.transformOrigin = 'center';
        run(f, [{ opacity: 0.55, transform: 'scale(0.8)' }, { opacity: 1, transform: 'none' }], {
          duration: 160,
          delay: land - 240 + i * 60,
          easing: 'cubic-bezier(0.2, 0, 0, 1)',
        });
      });

      // A brief soft glow on the click.
      run(glow, [
        { opacity: 0, transform: 'scale(0.6)' },
        { opacity: 0.9, transform: 'scale(1)', offset: 0.25 },
        { opacity: 0, transform: 'scale(1.25)' },
      ], { duration: 520, delay: land, easing: 'ease-out' });

      let cued = false;
      const stop = () => {
        anims.forEach((a) => { try { a.finish(); } catch (e) {} });
        // Once the kite has landed, point at the theme toggle once.
        if (!cued) {
          cued = true;
          const t = d.querySelector('.theme');
          if (t) {
            t.addEventListener('animationend', (e) => { if (e.target === t) t.classList.remove('cue'); });
            t.classList.add('cue');
          }
        }
        removeEventListener('scroll', stop);
        removeEventListener('pointerdown', stop, true);
        removeEventListener('keydown', stop, true);
      };
      addEventListener('scroll', stop, { passive: true, once: true });
      addEventListener('pointerdown', stop, { capture: true, once: true });
      addEventListener('keydown', stop, { capture: true, once: true });
      Promise.all(anims.map((a) => a.finished)).then(stop, () => {});
    };

    // About 300 ms after first paint, measured from the browser's paint timing when it has one.
    requestAnimationFrame(() => {
      const fp = performance.getEntriesByType?.('paint').find((e) => e.name === 'first-paint');
      const t0 = fp ? fp.startTime : performance.now();
      setTimeout(start, Math.max(0, t0 + 300 - performance.now()));
    });
  };
  kiteIntro();

  // Theme. A first visit follows the system setting; the head script applies it, or a saved choice,
  // before first paint. The toggle overrides it and remembers the choice in this browser. Until a
  // choice is saved, a change to the system setting carries through live.
  const toggle = d.querySelector('.theme');
  const saved = () => { try { const v = localStorage.getItem('theme'); return v === 'light' || v === 'dark' ? v : null; } catch (e) { return null; } };
  const sync = () => {
    const light = root.dataset.theme === 'light';
    // The label and tooltip name the action the button takes.
    const action = light ? 'Switch to dark theme' : 'Switch to light theme';
    toggle?.setAttribute('aria-label', action);
    toggle?.setAttribute('title', action);
    d.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f7f8f5' : '#151718');
  };
  sync();
  try {
    matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
      if (saved()) return;
      root.dataset.theme = e.matches ? 'light' : 'dark';
      sync();
    });
  } catch (e) {}
  toggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      sync();
    };
    if (still || !d.startViewTransition) { apply(); return; }
    // The new theme grows from the button. global.css draws the circle from these three values.
    const r = toggle.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    root.style.setProperty('--tx', `${x}px`);
    root.style.setProperty('--ty', `${y}px`);
    root.style.setProperty('--tr', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
    root.classList.add('theme-switch');
    d.startViewTransition(apply).finished.finally(() => root.classList.remove('theme-switch'));
  });

  // Download count. The Worker renders it on the page only at or above its threshold, so a hidden
  // slot stays hidden and nothing here can make the row reflow. A visible count counts up from 0 over
  // about 600 ms (shown as is with reduced motion), then checks /api/downloads every five minutes
  // while the tab is visible and only ever ticks up. Screen readers hear the first render once.
  const counts = [...d.querySelectorAll('[data-downloads]:not([hidden])')];
  if (counts.length) {
    const nf = (() => { try { return new Intl.NumberFormat(navigator.language, { maximumFractionDigits: 1 }); } catch (e) { return new Intl.NumberFormat('en'); } })();
    const fmt = (n) => (n >= 10000 ? `${nf.format(Math.floor(n / 100) / 10)}k` : nf.format(Math.round(n)));
    let total = Math.max(...counts.map((c) => +c.querySelector('[data-total]')?.dataset.total || 0));
    const paint = (n) => counts.forEach((c) => {
      const el = c.querySelector('[data-total]');
      if (!el) return;
      el.textContent = fmt(n);
      el.style.minWidth = `${Math.max(fmt(total).length, parseFloat(el.style.minWidth) || 0)}ch`;
    });
    const announce = () => counts.forEach((c, i) => {
      const sr = c.querySelector('[data-downloads-sr]');
      if (!sr) return;
      const text = `${fmt(total)} downloads`;
      if (i === 0) {
        sr.setAttribute('aria-live', 'polite');
        sr.textContent = '';
        requestAnimationFrame(() => { sr.textContent = text; setTimeout(() => sr.removeAttribute('aria-live'), 1000); });
      } else sr.textContent = text;
    });
    const countUp = (from, to, ms, done) => {
      if (still || !window.requestAnimationFrame) { paint(to); done?.(); return; }
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / ms);
        paint(from + (to - from) * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step); else done?.();
      };
      requestAnimationFrame(step);
    };
    countUp(0, total, 600, announce);
    const poll = async () => {
      if (d.hidden) return;
      try {
        const r = await fetch('/api/downloads', { headers: { accept: 'application/json' } });
        const j = await r.json();
        if (j.visible && j.total > total) {
          const from = total;
          total = j.total;
          counts.forEach((c) => c.querySelector('[data-downloads-sr]') && (c.querySelector('[data-downloads-sr]').textContent = `${fmt(total)} downloads`));
          countUp(from, total, 600);
        }
      } catch (e) {}
    };
    let timer = null;
    const arm = () => { clearInterval(timer); timer = d.hidden ? null : setInterval(poll, 300000); };
    d.addEventListener('visibilitychange', arm);
    arm();
  }

  // Runs once, the first time an element is on screen.
  const once = (el, fn, threshold = 0.4) => {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { fn(); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      fn();
    }, { threshold });
    io.observe(el);
  };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // The kite's slices glide in with the reveal below. After the launch their transform transition is
  // dropped, so a later change of light is immediate.
  d.querySelectorAll('.klive').forEach((k) => once(k, () => setTimeout(() => k.classList.add('landed'), 1300), 0.12));

  // A looping figure runs only while it is on screen. CSS leaves it still with reduced motion.
  const loops = d.querySelectorAll('[data-loop]');
  if (loops.length && 'IntersectionObserver' in window && !still) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('playing', e.isIntersecting)), { threshold: 0.3 });
    loops.forEach((el) => io.observe(el));
  }

  // The kite line from the Gx slice to the Grok half. It is worked out from where the two sit, so it
  // pays out as the kite follows the page. Scrolling or lighting Grok sets it swaying, then it settles and
  // nothing runs until the next time. With reduced motion it is drawn once and only follows the page.
  function kiteLine(prov) {
    const svg = prov.querySelector('.prov-line');
    const kite = prov.querySelector('.klive');
    const list = prov.querySelector('.prov-list');
    const nod = prov.querySelector('.prov-nod');
    const tile = prov.querySelector('[data-prov-row="x"] .fam');
    if (!svg || !kite || !list || !tile) return { draw() {}, lit() {} };
    const [glow, path] = svg.querySelectorAll('path');
    const [from, to, bead] = svg.querySelectorAll('circle');
    let shown = 0, energy = 0, phase = 0, pulse = -1, last = 0, raf = 0, on = false;

    // The points the line passes: over the top of the kite, then across the Google half, or down the
    // kite's right side when the list is below it.
    const route = () => {
      const p = prov.getBoundingClientRect(), k = kite.getBoundingClientRect(), l = list.getBoundingClientRect(), t = tile.getBoundingClientRect();
      const u = k.width / 90;
      const at = (x, y) => [k.left - p.left + (x + 4) * u, k.top - p.top + (y + 4) * u];
      const s = at(44.5, 9.5), tip = at(55.23, 0), right = at(80.73, 55.34);
      const lx = l.left - p.left, ly = l.top - p.top;
      const e = [t.left - p.left + t.width / 2, t.top - p.top - 3];
      if (l.top > k.bottom - 8) {
        const n = nod.getBoundingClientRect();
        const edge = Math.min(right[0] + 110, p.width - 10);
        return [s, [s[0] - 2, tip[1] - 16], [tip[0] + 34, tip[1] - 10], [edge - 14, right[1]], [edge, n.top - p.top], [(edge + e[0]) / 2 + 16, ly - 14], e];
      }
      const drop = Math.max(0, tip[1] - ly - 34);
      return [s, [s[0] - 2, tip[1] - 26], [tip[0] + 44, tip[1] - 30], [lx - 40, ly - 17 + drop * 0.5], [lx + 26, ly - 27], [(lx + 26 + e[0]) / 2, ly - 29], [e[0] - 30, ly - 24], e];
    };

    // A smooth curve through the points, cut into even steps, with the squiggle laid across it.
    const shape = () => {
      const q = route();
      const raw = [];
      for (let i = 0; i < q.length - 1; i++) {
        const a = q[Math.max(0, i - 1)], b = q[i], c = q[i + 1], e = q[Math.min(q.length - 1, i + 2)];
        for (let j = 0; j < 14; j++) {
          const t = j / 14;
          raw.push([0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - e[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + e[n]) * t * t * t)));
        }
      }
      raw.push(q[q.length - 1]);
      let len = 0;
      const sum = raw.map((r, i) => (len += i ? Math.hypot(r[0] - raw[i - 1][0], r[1] - raw[i - 1][1]) : 0));
      const count = Math.max(12, Math.round(len / 5));
      const base = [];
      for (let i = 0, j = 1; i <= count; i++) {
        const at = (len * i) / count;
        while (j < raw.length - 1 && sum[j] < at) j++;
        const a = raw[j - 1], b = raw[j], span = sum[j] - sum[j - 1] || 1, f = (at - sum[j - 1]) / span;
        base.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
      }
      return base.map((pt, i) => {
        const at = (len * i) / count;
        const a = base[Math.max(0, i - 3)], b = base[Math.min(count, i + 3)], span = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const ends = Math.min(1, at / 46, (len - at) / 46);
        const amp = 6.5 * (1 + energy * 0.5) * ends * ends * (3 - 2 * ends);
        const w = amp * Math.sin((at / 58) * Math.PI * 2 - phase);
        return [pt[0] - ((b[1] - a[1]) / span) * w, pt[1] + ((b[0] - a[0]) / span) * w];
      });
    };

    const put = (c, pt, r) => { c.setAttribute('cx', pt[0].toFixed(1)); c.setAttribute('cy', pt[1].toFixed(1)); c.setAttribute('r', r); };
    const render = () => {
      const all = shape();
      const pts = all.slice(0, Math.max(2, Math.ceil(all.length * shown)));
      const f = (n) => n.toFixed(1);
      let dd = `M${f(pts[0][0])} ${f(pts[0][1])}`;
      for (let i = 1; i < pts.length - 1; i++) dd += `Q${f(pts[i][0])} ${f(pts[i][1])} ${f((pts[i][0] + pts[i + 1][0]) / 2)} ${f((pts[i][1] + pts[i + 1][1]) / 2)}`;
      const end = pts[pts.length - 1];
      dd += `L${f(end[0])} ${f(end[1])}`;
      path.setAttribute('d', dd);
      glow.setAttribute('d', dd);
      put(from, all[0], 3);
      put(to, end, 3);
      put(bead, all[Math.min(all.length - 1, Math.max(0, Math.round(pulse * (all.length - 1))))], pulse >= 0 ? 3.5 : 0);
    };
    const step = (time) => {
      const dt = Math.min(50, time - last || 16) / 1000;
      last = time;
      shown = Math.min(1, shown + dt / 1.1);
      energy *= Math.exp(-dt / 1.4);
      phase += dt * 6 * energy;
      if (pulse >= 0) { pulse += dt / 1.1; if (pulse >= 1) pulse = -1; }
      render();
      raf = shown < 1 || energy > 0.02 || pulse >= 0 ? requestAnimationFrame(step) : 0;
    };
    const wake = (e) => {
      if (!on) return;
      if (still) { shown = 1; render(); return; }
      energy = Math.max(energy, e);
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    };
    const near = () => { const r = prov.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    addEventListener('scroll', () => { if (on && near()) wake(0.45); }, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(() => wake(0.1)).observe(prov);
    return {
      draw() { on = true; wake(1); },
      lit(yes) {
        svg.classList.toggle('lit', yes);
        if (yes && on) { if (!still) pulse = 0; wake(1); }
      },
    };
  }

  // Providers. Pointing at a row or a slice, focusing a row or opening it lights its slice of the kite,
  // dims the rest and names it under the kite. On first view the slices do this once in order: Google,
  // Grok, OpenAI, Anthropic, Local.
  const prov = d.querySelector('[data-prov]');
  if (prov) {
    const rows = [...prov.querySelectorAll('[data-prov-row]')];
    const slices = [...prov.querySelectorAll('[data-slice]')];
    const letters = [...prov.querySelectorAll('[data-letter]')];
    const nods = [...prov.querySelectorAll('[data-nod]')];
    const line = kiteLine(prov);
    let now = '';
    const light = (key) => {
      slices.forEach((p) => p.classList.toggle('lit', !key || p.dataset.slice === key));
      letters.forEach((p) => p.classList.toggle('lit', !key || p.dataset.letter === key));
      nods.forEach((n) => n.classList.toggle('on', n.dataset.nod === key));
      rows.forEach((r) => r.classList.toggle('lit', r.dataset.provRow === key));
      if (key !== now) line.lit(key === 'x');
      now = key;
      const row = rows.find((r) => r.dataset.provRow === key);
      if (row) prov.style.setProperty('--lit', getComputedStyle(row).getPropertyValue('--c'));
      else prov.style.removeProperty('--lit');
    };
    let touched = false;
    const rest = () => light(prov.querySelector('[data-prov-row]:focus-within')?.dataset.provRow || prov.querySelector('[data-prov-row][open]')?.dataset.provRow || '');
    rows.forEach((r) => {
      r.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { touched = true; light(r.dataset.provRow); } });
      r.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') rest(); });
      r.addEventListener('focusin', () => { touched = true; light(r.dataset.provRow); });
      r.addEventListener('focusout', () => setTimeout(rest));
      r.addEventListener('toggle', () => { touched = true; if (r.open) light(r.dataset.provRow); else rest(); });
    });
    // The slices answer to the pointer as the rows do. A click opens the row, and a tap only names it.
    slices.forEach((s) => {
      const row = rows.find((r) => r.dataset.provRow === s.dataset.slice);
      s.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { touched = true; light(s.dataset.slice); } });
      s.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') rest(); });
      s.addEventListener('click', (e) => {
        touched = true;
        if (e.pointerType === 'touch') light(now === s.dataset.slice ? '' : s.dataset.slice);
        else if (row) row.open = !row.open;
      });
    });
    once(prov.querySelector('.klive'), async () => {
      if (still) { line.draw(); return; }
      await sleep(1300);
      line.draw();
      await sleep(900);
      for (const r of rows) {
        if (touched) return;
        light(r.dataset.provRow);
        await sleep(r.dataset.provRow === 'x' ? 2800 : 1500);
      }
      if (!touched) light('');
    }, 0.5);
  }

  // Two accounts. Three small plans, each worked out in full by the app's rules before it plays: a row's
  // steps run in order, an account does one thing at a time, and a step that opens on an account at its
  // usage stop opens on Google, inside the same set. A row never moves to the other account of its
  // provider. The first plan plays once on first view, unless the reader is already there.
  const sets = d.querySelector('[data-sets]');
  if (sets) {
    const STOP = 1;
    const TIME = { Build: [10, 7], Fix: [7, 5], Review: [8, 4] };
    const NAMES = { a: 'Anthropic', o: 'OpenAI' };
    const MS = 105;
    const go = sets.querySelector('[data-sets-go]');
    const reset = sets.querySelector('[data-sets-reset]');
    const line = sets.querySelector('[data-sets-line]');
    const scenes = [...sets.querySelectorAll('[data-scene]')];
    const plans = [...sets.querySelectorAll('[data-plan]')].map((el) => ({
      el,
      id: el.dataset.plan,
      left: JSON.parse(el.dataset.left),
      rows: [...el.querySelectorAll('[data-lane]')].map((row) => ({
        row,
        box: row.querySelector('fieldset'),
        track: row.querySelector('.lane-track'),
        name: row.querySelector('b').textContent,
        fam: row.dataset.fam,
        steps: row.dataset.steps.split(',').map((x) => { const [name, after] = x.split('<'); return { name, after: +after || 0 }; }),
      })),
    }));
    const picked = (plan) => plan.rows.map((r) => +r.box.querySelector(':checked').value);
    const schedule = (plan, chosen) => {
      const free = {};
      const spent = {};
      const out = [];
      const next = plan.rows.map(() => ({ at: 0, last: 0, moved: false }));
      const ends = plan.rows.map(() => []);
      for (;;) {
        let best = null;
        plan.rows.forEach((r, i) => {
          const n = next[i];
          const step = r.steps[n.at];
          if (!step || (step.after && ends[0][step.after - 1] === undefined)) return;
          const own = r.fam + chosen[i];
          const full = !n.moved && plan.left[own] - (spent[own] || 0) <= STOP;
          const route = n.moved || full ? 'g' : own;
          const start = Math.max(n.last, step.after ? ends[0][step.after - 1] : 0, free[route] || 0);
          if (!best || start < best.start || (start === best.start && n.last < best.last)) best = { i, step, route, start, last: n.last, full };
        });
        if (!best) return { steps: out, end: Math.max(...out.map((x) => x.end)) };
        const [time, cost] = TIME[best.step.name.split(' ')[0]];
        const end = best.start + time;
        out.push({ row: best.i, name: best.step.name, route: best.route, start: best.start, end, cost, stopped: best.full });
        free[best.route] = end;
        spent[best.route] = (spent[best.route] || 0) + cost;
        ends[best.i].push(end);
        Object.assign(next[best.i], { at: next[best.i].at + 1, last: end, moved: best.route === 'g' });
      }
    };
    // The track is as long as the slowest way to set up this plan, so a faster one ends early on it.
    plans.forEach((p) => {
      p.first = picked(p);
      p.long = Math.max(...Array.from({ length: 2 ** p.rows.length }, (_, m) => schedule(p, p.rows.map((_r, i) => ((m >> i) & 1) + 1)).end));
    });
    let plan = plans[0];
    let run = 0;
    let told = '';
    const say = (text) => { if (text !== told) { told = text; line.textContent = text; } };
    const most = (steps) => Math.max(...steps.map((x) => steps.filter((y) => y.start <= x.start && y.end > x.start).length));
    const ending = (steps) => {
      const n = most(steps);
      if (plan.id === 'lanes') return n === 4 ? 'Plan finished. Four lanes worked at once.' : `Plan finished. ${n === 1 ? 'One lane' : `Up to ${['two', 'three'][n - 2]} lanes`} worked at once. Lanes on the same account wait for each other.`;
      if (plan.id === 'roles') return n === 2 ? 'Plan finished. Each review ran while the next slice was built.' : 'Plan finished. On one account, the builder and the reviewer took turns.';
      const moved = steps.find((x) => x.stopped);
      return moved ? `Plan finished. ${plan.rows[moved.row].name} ended on Google and kept its set. The other lanes never stopped.` : 'Plan finished. No lane ran into the stop with this setup.';
    };
    // Everything on screen follows from the plan's steps and the time.
    const draw = (steps, t) => {
      const left = { ...plan.left };
      const busy = new Set();
      steps.forEach((x) => {
        const part = Math.max(0, Math.min(1, (t - x.start) / (x.end - x.start)));
        if (x.route !== 'g') left[x.route] -= x.cost * part;
        if (!part) return;
        const { row, track } = plan.rows[x.row];
        if (!x.el) {
          x.el = d.createElement('i');
          x.el.dataset.c = x.route[0];
          x.el.append(d.createElement('span'));
          const slice = x.name.match(/\d+$/);
          x.el.classList.toggle('num', !!slice);
          x.el.firstChild.textContent = slice ? slice[0] : x.name;
          x.el.style.setProperty('--at', (x.start / plan.long) * 100);
          track.append(x.el);
          row.dataset.now = x.route[0];
          if (x.stopped) say(`${plan.rows[x.row].name} continued on Google from ${NAMES[plan.rows[x.row].fam]}. Reason: the stop for ${NAMES[plan.rows[x.row].fam]} at ${STOP}% left.`);
        }
        x.el.style.setProperty('--w', (((x.end - x.start) * part) / plan.long) * 100);
        if (part < 1) busy.add(x.route);
      });
      Object.entries(left).forEach(([k, v]) => {
        sets.querySelector(`[data-k="${k}"]`).style.setProperty('--v', v);
        sets.querySelector(`[data-kt="${k}"]`).textContent = Math.round(v);
        sets.querySelector(`[data-account="${k}"]`).classList.toggle('on', busy.has(k));
      });
      [1, 2].forEach((n) => sets.querySelector(`[data-set="${n}"]`).classList.toggle('on', busy.has(`o${n}`) || busy.has(`a${n}`)));
    };
    const race = (end, one, t) => {
      const width = (v) => (Math.min(v, t) / plan.long) * 100;
      sets.querySelector('[data-race="mine"]').style.setProperty('--w', width(end));
      sets.querySelector('[data-race="one"]').style.setProperty('--w', width(one));
    };
    const same = () => picked(plan).join() === plan.first.join();
    const ready = () => {
      run += 1;
      sets.dataset.step = 'ready';
      plan.rows.forEach((r) => { r.box.disabled = false; r.track.replaceChildren(); r.row.dataset.now = r.fam; });
      draw([], 0);
      race(0, 0, 0);
      say(plan.id === 'roles' ? 'Ready. Choose an account set for each role, then run it.' : 'Plan ready. Check where each slice goes, then run it.');
      go.textContent = 'Run';
      reset.disabled = same();
    };
    const start = () => {
      ready();
      const mine = run;
      const { steps, end } = schedule(plan, picked(plan));
      const one = schedule(plan, plan.rows.map(() => 1)).end;
      const finish = () => {
        sets.dataset.step = 'done';
        draw(steps, end);
        plan.rows.forEach((r) => { r.box.disabled = false; });
        say(ending(steps));
        go.textContent = 'Run again';
      };
      sets.dataset.step = 'run';
      reset.disabled = false;
      plan.rows.forEach((r) => { r.box.disabled = true; });
      say(plan.id === 'roles' ? 'Each role keeps its set while the plan runs.' : 'Each lane keeps its set while the plan runs.');
      go.textContent = 'Restart';
      if (still) { race(end, one, Infinity); finish(); return; }
      const t0 = performance.now();
      const tick = (now) => {
        if (mine !== run) return;
        const t = Math.max(0, now - t0) / MS;
        race(end, one, t);
        if (t < end) draw(steps, t); else if (sets.dataset.step === 'run') finish();
        if (t < Math.max(end, one)) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const choose = (id) => {
      plan.el.hidden = true;
      plan = plans.find((p) => p.id === id);
      plan.el.hidden = false;
      scenes.forEach((s) => {
        s.classList.toggle('on', s.dataset.scene === id);
        s.querySelector('button').setAttribute('aria-pressed', String(s.dataset.scene === id));
      });
      start();
      // On a phone the figure is under the list, so bring it up.
      const fig = sets.querySelector('.sets');
      if (fig.getBoundingClientRect().top > innerHeight * 0.5) fig.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' });
    };
    ready();
    sets.querySelector('[data-sets-ctl]').hidden = false;
    let touched = false;
    ['pointerdown', 'focusin'].forEach((n) => sets.addEventListener(n, () => { touched = true; }, { once: true }));
    scenes.forEach((s) => {
      const b = s.querySelector('button');
      b.hidden = false;
      b.addEventListener('click', () => choose(s.dataset.scene));
    });
    sets.addEventListener('change', ready);
    go.addEventListener('click', start);
    reset.addEventListener('click', () => {
      plan.rows.forEach((r, i) => { r.box.querySelector(`[value="${plan.first[i]}"]`).checked = true; });
      ready();
    });
    if (!still) once(sets.querySelector('.sets'), async () => { await sleep(900); if (!touched) start(); }, 0.6);
  }

  // The line. A change runs to the first gate that belongs to the reader and waits there for the click.
  // The first one starts once its second step is on screen, unless the reader is already there. With reduced motion a run
  // shows where it stops, with no steps in between.
  const belt = d.querySelector('[data-line]');
  if (belt) {
    const runs = JSON.parse(belt.dataset.runs);
    const token = belt.querySelector('[data-token]');
    const say = belt.querySelector('[data-line-say]');
    const go = belt.querySelector('[data-line-go]');
    const picks = [...belt.querySelectorAll('[data-run]')];
    const stops = [...belt.querySelectorAll('[data-st]')];
    const spots = [...belt.querySelectorAll('[data-nd]')];
    let job = runs[0];
    let n = 0;
    let turn = 0;
    let here = null;
    const place = () => {
      if (!here) return;
      const node = here.getBoundingClientRect();
      const box = token.parentNode.getBoundingClientRect();
      token.style.setProperty('--x', `${node.right - box.left - (here.dataset.nd ? 6 : 13)}px`);
      token.style.setProperty('--y', `${node.top - box.top - (here.dataset.nd ? 18 : 13)}px`);
    };
    const show = ([id, state, words]) => {
      const spot = spots.find((x) => x.dataset.nd === id);
      const n = stops.findIndex((x) => x.dataset.st === id);
      spots.forEach((x) => {
        for (const el of [x, x.closest('[data-arc]')]) if (el) { if (x === spot) el.dataset.on = state; else delete el.dataset.on; }
      });
      if (spot) {
        // The loop starts a new run, so the gates are ahead of it again.
        if (id === 'loop' && state === 'via') stops.forEach((x) => delete x.dataset.s);
      } else {
        // A change that goes back has the later gates ahead of it again.
        stops.forEach((x, i) => { if (i > n) delete x.dataset.s; });
        stops[n].dataset.s = state;
      }
      stops.forEach((x, i) => x.toggleAttribute('data-now', i === n));
      here = spot || stops[n].querySelector('.st-node');
      place();
      token.classList.add('on');
      say.textContent = words;
    };
    const play = async () => {
      const mine = ++turn;
      // It stays in place while the change moves, so the keyboard keeps its focus.
      go.setAttribute('aria-disabled', 'true');
      go.removeAttribute('data-yours');
      while (n < job.steps.length) {
        const step = job.steps[n];
        n += 1;
        show(step);
        if (step[1] === 'wait') {
          go.textContent = step[0] === 'accept' ? 'Accept' : 'Merge';
          go.toggleAttribute('data-yours', true);
          go.removeAttribute('aria-disabled');
          return;
        }
        if (n < job.steps.length && !still) await sleep({ stop: 2300, ready: 2600 }[step[1]] || (step[0] === 'loop' ? 2200 : 1400));
        if (mine !== turn) return;
      }
      go.textContent = 'Run again';
      go.removeAttribute('aria-disabled');
    };
    const start = () => {
      n = 0;
      go.textContent = 'Running';
      stops.forEach((s) => delete s.dataset.s);
      play();
    };
    let touched = false;
    picks.forEach((b) => b.addEventListener('click', () => {
      touched = true;
      job = runs.find((r) => r.id === b.dataset.run);
      picks.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      start();
    }));
    go.addEventListener('click', () => { if (go.hasAttribute('aria-disabled')) return; touched = true; if (n < job.steps.length) play(); else start(); });
    addEventListener('resize', place);
    belt.querySelector('[data-line-ctl]').hidden = false;
    go.hidden = false;
    if (!still) once(stops[1], async () => { await sleep(700); if (!touched) start(); }, 0.6);
  }

  // The API budget. The slider is the month's spend, and the message follows the app's rules: amber
  // from 80%, and at the budget the next turn is refused before it is sent.
  const bud = d.querySelector('[data-bud]');
  if (bud) {
    const input = bud.querySelector('[data-bud-input]');
    const LIMIT = 50;
    const money = (n) => `$${n.toFixed(2)}`;
    const show = (cents) => {
      const v = cents / 100;
      const pct = (v / LIMIT) * 100;
      const state = pct >= 100 ? 'over' : pct >= 80 ? 'warn' : 'under';
      bud.dataset.state = state;
      bud.querySelector('[data-bud-fill]').style.setProperty('--v', pct);
      bud.querySelector('[data-bud-n]').textContent = money(v);
      bud.querySelector('[data-bud-msg]').textContent = state === 'over'
        ? `${money(v)} spent this month. The next turn on this connection is refused before it is sent.`
        : `${money(v)} spent this month${state === 'warn' ? `, ${Math.floor(pct)}% of the $50 budget` : ''}. The next turn is sent.`;
      input.setAttribute('aria-valuetext', `${money(v)} of $50`);
    };
    bud.querySelector('[data-bud-control]').hidden = false;
    let held = false;
    input.addEventListener('input', () => { held = true; show(+input.value); });
    if (!still) {
      input.value = 1240;
      show(1240);
      once(bud, () => {
        const t0 = performance.now() + 400;
        const step = (now) => {
          if (held) return;
          const p = Math.min(1, Math.max(0, (now - t0) / 2200));
          const v = Math.round(1240 + (4210 - 1240) * (1 - Math.pow(1 - p, 3)));
          input.value = v;
          show(p === 1 ? 4210 : v);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, 0.6);
    }
  }

  // Pointing at a gauge in the large rail reads it out under the figure.
  d.querySelectorAll('[data-tips]').forEach((fig) => {
    const out = fig.querySelector('[data-tip-out]');
    const base = out.textContent;
    fig.addEventListener('pointerover', (e) => { out.textContent = e.target.closest('[data-tip]')?.dataset.tip || base; });
    fig.addEventListener('pointerleave', () => { out.textContent = base; });
  });

  // Card light. The position is written at most once a frame, for the card under a real pointer.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let card = null;
    let x = 0;
    let y = 0;
    let queued = false;
    d.addEventListener('pointermove', (e) => {
      card = e.target.closest?.('.spot');
      if (!card) return;
      x = e.clientX;
      y = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${x - r.left}px`);
        card.style.setProperty('--my', `${y - r.top}px`);
      });
    }, { passive: true });
  }

  // Section links. They come in once the hero has passed, and the section across the upper third of
  // the window is marked.
  const secnav = d.querySelector('[data-secnav]');
  const hero = d.querySelector('[data-hero]');
  if (secnav && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => secnav.classList.toggle('on', !e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: '-120px 0px 0px' }).observe(hero);
    const links = [...secnav.querySelectorAll('[data-spy]')];
    const sections = [...d.querySelectorAll('main > section')];
    const mark = (id) => links.forEach((a) => {
      const on = a.dataset.spy === id;
      if (on === a.hasAttribute('aria-current')) return;
      if (on) {
        a.setAttribute('aria-current', 'true');
        if (secnav.scrollWidth > secnav.clientWidth) secnav.scrollTo({ left: a.offsetLeft - secnav.clientWidth / 2 + a.offsetWidth / 2, behavior: still ? 'auto' : 'smooth' });
      } else a.removeAttribute('aria-current');
    });
    const spy = new IntersectionObserver((entries) => {
      const hit = entries.find((e) => e.isIntersecting);
      if (!hit) return;
      // A section with no link of its own belongs to the last linked one above it.
      let n = sections.indexOf(hit.target);
      while (n > 0 && !links.some((a) => a.dataset.spy === sections[n].id)) n -= 1;
      mark(sections[n]?.id);
    }, { rootMargin: '-33% 0px -66% 0px' });
    sections.forEach((x) => spy.observe(x));
  }

  // Tabs. The panels are all in the page, so a link to #hooks opens its tab and the browser's own find
  // opens the panel that holds a match.
  d.querySelectorAll('[data-tabs]').forEach((box) => {
    const list = box.querySelector('[role="tablist"]');
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((t) => d.getElementById(t.getAttribute('aria-controls')));
    const pick = (n, focus) => {
      tabs.forEach((t, i) => {
        t.setAttribute('aria-selected', String(i === n));
        t.tabIndex = i === n ? 0 : -1;
        if (i === n) panels[i].removeAttribute('hidden'); else panels[i].setAttribute('hidden', 'until-found');
        panels[i].classList.toggle('enter', i === n);
      });
      if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: tabs[n].offsetLeft - list.clientWidth / 2 + tabs[n].offsetWidth / 2, behavior: still ? 'auto' : 'smooth' });
      if (focus) tabs[n].focus({ preventScroll: true });
    };
    list.hidden = false;
    panels.forEach((p, i) => {
      p.setAttribute('role', 'tabpanel');
      p.setAttribute('aria-labelledby', tabs[i].id);
      p.addEventListener('beforematch', () => pick(i));
      tabs[i].addEventListener('click', () => pick(i));
    });
    list.addEventListener('keydown', (e) => {
      const at = tabs.indexOf(d.activeElement);
      const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined || at < 0) return;
      e.preventDefault();
      pick((to + tabs.length) % tabs.length, true);
    });
    const fromHash = () => {
      const n = panels.findIndex((p) => p.id === location.hash.slice(1));
      if (n < 0) return false;
      pick(n);
      box.scrollIntoView();
      return true;
    };
    if (!fromHash()) pick(0);
    addEventListener('hashchange', fromHash);
  });

  // A picture opens larger in a dialog. The button appears only on a picture shown below its own size.
  const zoom = d.querySelector('[data-zoom-dialog]');
  if (zoom?.showModal) {
    const big = zoom.querySelector('img');
    const text = zoom.querySelector('figcaption');
    const buttons = [...d.querySelectorAll('[data-zoom]')];
    const shown = (b) => [...b.closest('.shot-frame').querySelectorAll('img')].find((i) => i.getClientRects().length);
    const fit = () => buttons.forEach((b) => {
      const img = shown(b);
      if (img) b.hidden = img.clientWidth >= +img.getAttribute('width') * 0.96;
    });
    fit();
    let timer = 0;
    addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(fit, 150); });
    buttons.forEach((b) => b.addEventListener('click', () => {
      const img = shown(b);
      big.src = img.srcset.split(',').pop().trim().split(' ')[0];
      big.width = +img.getAttribute('width');
      big.height = +img.getAttribute('height');
      big.alt = img.alt;
      text.textContent = b.closest('figure').querySelector('figcaption').textContent;
      zoom.showModal();
    }));
    zoom.addEventListener('click', (e) => { if (e.target === zoom || e.target === big) zoom.close(); });
    zoom.addEventListener('close', () => big.removeAttribute('src'));
  }

  // Release clips. Each plays muted and looped while it is on screen and pauses when it leaves;
  // only the video for the current theme plays. With reduced motion nothing starts on its own.
  // A clip the reader paused stays paused until they press Play.
  const clips = [...d.querySelectorAll('[data-clip] video')];
  if (clips.length && 'IntersectionObserver' in window && !still) {
    const shown = (v) => v.getClientRects().length > 0;
    const held = new WeakSet();
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      const v = e.target;
      if (d.fullscreenElement === v) return;
      if (e.isIntersecting && shown(v)) { if (!held.has(v) && v.loop) { v.preload = 'auto'; v.play().catch(() => {}); } } else v.pause();
    }), { threshold: 0.5 });
    // The markup carries controls for no-script and reduced motion; a clip that plays itself drops them
    // for the buttons under it, and gets them back in full screen.
    clips.forEach((v) => {
      v.controls = false;
      v.addEventListener('fullscreenchange', () => { v.controls = d.fullscreenElement === v || !v.loop; });
      io.observe(v);
    });
    d.querySelectorAll('[data-clip]').forEach((fig) => {
      const own = clips.filter((v) => fig.contains(v));
      const current = () => own.find(shown) || own[0];
      const toggle = fig.querySelector('[data-clip-toggle]');
      const sync = () => toggle.classList.toggle('paused', current().paused);
      own.forEach((v) => ['play', 'pause'].forEach((n) => v.addEventListener(n, sync)));
      sync();
      toggle.addEventListener('click', () => {
        const v = current();
        if (v.paused) { own.forEach((o) => held.delete(o)); v.play().catch(() => {}); } else { own.forEach((o) => held.add(o)); v.pause(); }
      });
      // The longer cut takes the loop's place, plays once and brings the browser's controls with it.
      const long = fig.querySelector('[data-clip-long]');
      long?.addEventListener('click', () => {
        const v = current();
        const on = v.loop;
        v.dataset.loop ||= v.getAttribute('src');
        v.dataset.label ||= v.getAttribute('aria-label');
        v.setAttribute('aria-label', on ? long.dataset.label : v.dataset.label);
        long.setAttribute('aria-pressed', String(on));
        v.loop = !on;
        v.controls = on;
        toggle.hidden = on;
        v.src = on ? long.dataset.clipLong : v.dataset.loop;
        own.forEach((o) => held.delete(o));
        v.play().catch(() => {});
      });
      const full = fig.querySelector('[data-clip-full]');
      full?.addEventListener('click', () => {
        const v = current();
        if (v.requestFullscreen) v.requestFullscreen().catch(() => {}); else v.webkitEnterFullscreen?.();
      });
      fig.querySelector('[data-clip-ctl]').hidden = false;
    });
    new MutationObserver(() => clips.forEach((v) => { if (!shown(v)) v.pause(); }))
      .observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  }

  const top = d.getElementById('top');
  const onScroll = () => top?.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Copy buttons stay hidden without JavaScript, so nothing on the page is a dead control.
  const copyJobs = new WeakMap();
  const copy = async (btn, text) => {
    copyJobs.get(btn)?.();
    const label = btn.querySelector('[data-label]');
    const was = label?.textContent;
    const name = btn.getAttribute('aria-label');
    let timer, fallback;
    const reset = () => {
      clearTimeout(timer);
      fallback?.remove();
      delete btn.dataset.done;
      if (label) label.textContent = was;
      if (name === null) btn.removeAttribute('aria-label');
      else btn.setAttribute('aria-label', name);
      copyJobs.delete(btn);
    };
    copyJobs.set(btn, reset);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      if (copyJobs.get(btn) !== reset) return;
      fallback = d.createElement('label');
      const message = d.createElement('span');
      message.setAttribute('role', 'alert');
      message.textContent = 'Copy failed. Select the text and copy it manually. ';
      const field = d.createElement('input');
      field.readOnly = true;
      field.value = text;
      field.addEventListener('focus', () => field.select());
      fallback.append(message, field);
      btn.parentElement.after(fallback);
      if (d.activeElement === btn) field.focus();
      return;
    }
    if (copyJobs.get(btn) !== reset) return;
    btn.dataset.done = '';
    if (label) label.textContent = 'Copied';
    btn.setAttribute('aria-label', 'Copied');
    timer = setTimeout(reset, 1600);
  };
  d.querySelectorAll('[data-copy]').forEach((b) => {
    b.hidden = false;
    b.addEventListener('click', () => copy(b, b.dataset.copy));
  });
  d.querySelectorAll('[data-copy-email]').forEach((b) => {
    b.hidden = false;
    b.addEventListener('click', () => copy(b, 'ray@rootsnolimits.com'));
  });

  d.querySelectorAll('[data-copy-sha]').forEach((b) => {
    const code = d.querySelector(`[data-sha="${b.dataset.copySha}"]`);
    if (!code || !code.textContent.trim()) return;
    b.hidden = false;
    b.addEventListener('click', () => copy(b, code.textContent.trim()));
  });

  // A link to a FAQ answer opens it.
  const openTarget = () => {
    const t = location.hash && d.getElementById(location.hash.slice(1));
    if (t && t.tagName === 'DETAILS') t.open = true;
  };
  addEventListener('hashchange', openTarget);
  openTarget();

  // Reveal once. With reduced motion everything is shown at once.
  const reveals = d.querySelectorAll('.reveal');
  if (still || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('in'));
  } else {
    const watch = (threshold) => {
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      }, { rootMargin: '0px 0px -8% 0px', threshold });
      return io;
    };
    // A share of an element taller than the window can fill most of the screen before it shows, so
    // that one shows as soon as its edge is on screen.
    const some = watch(0.12);
    const edge = watch(0);
    reveals.forEach((el) => (el.offsetHeight > innerHeight ? edge : some).observe(el));
  }

  // Stream a paragraph in word by word. Every word is laid out from the start and only its opacity
  // changes, so the text never reflows while it types.
  const prep = (el) => {
    if (el.dataset.prepped) return [...el.querySelectorAll('.w')];
    el.dataset.prepped = '1';
    const parts = el.textContent.split(/(\s+)/);
    el.textContent = '';
    for (const part of parts) {
      if (/^\s+$/.test(part)) el.append(part);
      else if (part) {
        const w = d.createElement('span');
        w.className = 'w off';
        w.textContent = part;
        el.append(w);
      }
    }
    return [...el.querySelectorAll('.w')];
  };
  const type = async (el, speed, live) => {
    const words = prep(el);
    words.forEach((w) => w.classList.add('off'));
    for (const w of words) {
      if (!live()) break;
      w.classList.remove('off');
      await sleep(speed * Math.max(1, w.textContent.length / 4));
    }
    words.forEach((w) => w.classList.remove('off'));
  };

  // Hero replay. It plays once on its own, then offers Replay. With reduced motion it starts on the
  // finished frame and plays only when the visitor presses Replay.
  const rp = d.querySelector('[data-replay]');
  if (rp) {
    const items = [...rp.querySelectorAll('[data-at]')];
    const subs = [...rp.querySelectorAll('[data-sub]')];
    const subCount = rp.querySelector('[data-sub-count]');
    const cap = rp.querySelector('[data-caption]');
    const cur = rp.querySelector('[data-cur]');
    const toggle = rp.querySelector('[data-replay-toggle]');
    const again = rp.querySelector('[data-replay-again]');
    const thread = rp.querySelector('.thread');
    const inner = rp.querySelector('.thread-inner');
    let run = 0;
    let paused = false;
    let visible = true;

    const setCap = async (t) => {
      if (!cap || cap.textContent === t) return;
      cap.classList.add('swap');
      await sleep(220);
      cap.textContent = t;
      cap.classList.remove('swap');
    };
    // One gauge value can appear in the rail and in the narrow-screen strip.
    const setG = (key, v) => {
      rp.querySelectorAll(`[data-g="${key}"]`).forEach((el) => el.style.setProperty('--v', v));
      rp.querySelectorAll(`[data-gt="${key}"]`).forEach((el) => { el.textContent = v; });
    };
    // Marks the running account on the rail, the role above the window and the light behind it.
    const roles = [...d.querySelectorAll('.crewbar [data-role]')];
    const live = (fam, role) => {
      rp.querySelectorAll('[data-row]').forEach((el) => el.classList.toggle('on', el.dataset.row === fam));
      roles.forEach((el) => el.classList.toggle('on', el.dataset.role === role));
      if (hero) hero.dataset.live = fam || '';
      if (cur && fam) {
        cur.textContent = fam.toUpperCase();
        cur.className = `fam fam-${fam}`;
      }
    };
    const follow = (el) => {
      if (!thread || !inner || !el) return;
      const bottom = el.offsetTop + el.offsetHeight + 24;
      inner.style.transform = `translateY(${Math.min(0, thread.clientHeight - bottom)}px)`;
    };
    const show = (n) => {
      const els = items.filter((i) => +i.dataset.at === n);
      els.forEach((i) => i.classList.add('on'));
      const last = els[els.length - 1];
      follow(last?.classList.contains('acc-done') ? last.closest('.it') : last);
    };
    const wait = async (ms, id) => {
      const end = Date.now() + ms;
      while (Date.now() < end || paused || !visible) {
        if (id !== run) return false;
        await sleep(80);
      }
      return id === run;
    };
    const count = async (key, from, to, ms, id) => {
      const steps = Math.max(1, Math.abs(from - to));
      for (let k = 0; k <= steps; k++) {
        if (id !== run) return;
        setG(key, Math.round(from + ((to - from) * k) / steps));
        await sleep(ms / steps);
      }
    };
    const press = async (n, id) => {
      const b = rp.querySelector(`[data-press="${n}"]`);
      if (!b || id !== run) return;
      b.classList.add('pressed');
      await sleep(260);
      b.classList.remove('pressed');
    };
    const typeIn = (n, id) => {
      const el = items.find((i) => +i.dataset.at === n)?.querySelector('[data-type]');
      return el ? type(el, 26, () => id === run) : Promise.resolve();
    };
    const spawn = async (id) => {
      for (const [i, sub] of subs.entries()) {
        if (id !== run) return;
        if (subCount) subCount.textContent = i + 1;
        sub.classList.add('on', 'running');
        await sleep(520);
      }
      for (const sub of subs) {
        if (id !== run) return;
        sub.classList.remove('running');
        await sleep(340);
      }
    };

    const play = async () => {
      const id = ++run;
      items.forEach((i) => i.classList.remove('on'));
      subs.forEach((s) => s.classList.remove('on', 'running'));
      if (subCount) subCount.textContent = '0';
      if (inner) inner.style.transform = 'translateY(0)';
      rp.querySelectorAll('[data-type]').forEach((el) => prep(el).forEach((w) => w.classList.add('off')));
      setG('g', 88); setG('o', 81); setG('a', 12);
      live(null);
      if (cur) { cur.textContent = 'A'; cur.className = 'fam fam-a'; }
      const steps = [
        async () => { await setCap('You ask once.'); show(0); return 1300; },
        async () => { await setCap('The Anthropic orchestrator plans the change.'); rp.classList.add('running'); live('a', 'orchestrator'); show(1); await typeIn(1, id); return 400; },
        async () => { await setCap('Anthropic starts subagents. Each one shows under its step.'); show(2); count('a', 12, 6, 1400, id); await spawn(id); return 500; },
        async () => { await setCap('Anthropic reaches its limit.'); await count('a', 6, 0, 1100, id); return 400; },
        async () => { await setCap('The thread moves to the OpenAI builder with its messages and files.'); live('o', 'builder'); show(3); return 1500; },
        async () => { await setCap('OpenAI edits a scratch copy of the repository.'); show(4); await typeIn(4, id); return 300; },
        async () => { show(6); count('o', 81, 80, 900, id); return 1500; },
        async () => { await setCap('Commands wait for your approval.'); show(7); return 1400; },
        async () => { await press(8, id); return 600; },
        async () => { await setCap('A side question runs on the local model beside the builder.'); live('l', 'ask'); show(9); await typeIn(9, id); return 700; },
        async () => { await setCap('The OpenAI reviewer finds a gap.'); live('o', 'reviewer'); show(10); await typeIn(10, id); return 600; },
        async () => { await setCap('The Google fixer closes it.'); live('g', 'fixer'); show(13); count('g', 88, 85, 1400, id); await typeIn(13, id); return 800; },
        async () => { await setCap('Accept makes a new local branch.'); live(null); show(11); return 1300; },
        async () => { await press(12, id); show(12); rp.classList.remove('running'); return 4200; },
      ];
      for (const s of steps) {
        if (!(await wait(0, id))) return;
        const pause = await s();
        if (!(await wait(pause, id))) return;
      }
      if (id === run && again) {
        again.hidden = false;
        if (toggle) { toggle.setAttribute('data-off', ''); toggle.tabIndex = -1; }
      }
    };
    const start = () => {
      if (again) again.hidden = true;
      rp.classList.add('stepped');
      if (toggle) {
        toggle.removeAttribute('data-off');
        toggle.removeAttribute('tabindex');
        paused = false;
        rp.classList.remove('paused');
        toggle.setAttribute('aria-label', 'Pause replay');
      }
      play();
    };
    again?.addEventListener('click', start);

    if (toggle) {
      toggle.addEventListener('click', () => {
        paused = !paused;
        rp.classList.toggle('paused', paused);
        toggle.setAttribute('aria-label', paused ? 'Play replay' : 'Pause replay');
      });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(rp);
    }
    d.addEventListener('visibilitychange', () => { visible = !d.hidden; });
    if (still) { if (again) again.hidden = false; } else start();
  }

  // Terminal replay, once, when it scrolls into view.
  const term = d.querySelector('[data-term]');
  if (term && !still && 'IntersectionObserver' in window) {
    const lines = [...term.querySelectorAll('[data-t]')];
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const groups = [...new Set(lines.map((l) => +l.dataset.t))];
      for (const g of groups) {
        const ls = lines.filter((l) => +l.dataset.t === g);
        ls.forEach((l) => l.classList.add('on'));
        const t = ls.map((l) => l.querySelector('[data-type]')).find(Boolean);
        if (t) await type(t, 55, () => true);
        await sleep(g === 1 ? 700 : 900);
      }
    }, { threshold: 0.35 });
    io.observe(term);
  }
})();
