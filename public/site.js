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

  // Providers. Pointing at a row, focusing it or opening it lights its slice of the kite and dims the
  // rest. On first view the slices light once in order: Google, Grok, OpenAI, Anthropic, Local.
  const prov = d.querySelector('[data-prov]');
  if (prov) {
    const rows = [...prov.querySelectorAll('[data-prov-row]')];
    const slices = [...prov.querySelectorAll('[data-slice]')];
    const light = (key) => {
      slices.forEach((p) => p.classList.toggle('lit', !key || p.dataset.slice === key));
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
    if (!still) {
      once(prov.querySelector('.klive'), async () => {
        await sleep(1500);
        for (const r of rows) {
          if (touched) return;
          light(r.dataset.provRow);
          await sleep(320);
        }
        if (!touched) light('');
      }, 0.5);
    }
  }

  // Account sets. On first view set 1 runs down and the thread pauses on the app's own card. Continue
  // on set 2 is a real button; it is the only thing that moves the work, as in the app.
  const sets = d.querySelector('[data-sets]');
  if (sets) {
    const go = sets.querySelector('[data-sets-go]');
    const again = sets.querySelector('[data-sets-again]');
    const line = sets.querySelector('[data-sets-line]');
    const bars = [...sets.querySelectorAll('[data-k]')].filter((b) => b.dataset.k.startsWith('s1'));
    const set = (b, v) => {
      b.style.setProperty('--v', v);
      sets.querySelector(`[data-kt="${b.dataset.k}"]`).textContent = Math.round(v);
    };
    sets.querySelector('[data-sets-static]').hidden = true;
    go.hidden = false;
    const paused = () => { bars.forEach((b) => set(b, 0)); sets.dataset.step = 'paused'; };
    const run = async () => {
      sets.dataset.step = 'run';
      bars.forEach((b) => set(b, +b.dataset.from));
      await sleep(500);
      const t0 = performance.now();
      const ms = 2200;
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / ms);
        bars.forEach((b, i) => set(b, +b.dataset.from * (1 - Math.min(1, p * (i ? 1 : 1.35)))));
        if (p < 1) requestAnimationFrame(tick); else setTimeout(paused, 350);
      };
      requestAnimationFrame(tick);
    };
    go.addEventListener('click', () => {
      line.textContent = 'You chose set 2 after set 1 reached its limits.';
      sets.dataset.step = 'two';
      again.hidden = false;
      again.focus({ preventScroll: true });
    });
    again.addEventListener('click', () => { line.textContent = ''; if (still) paused(); else run(); go.focus({ preventScroll: true }); });
    if (!still) { sets.dataset.step = 'run'; bars.forEach((b) => set(b, +b.dataset.from)); once(sets, run, 0.6); }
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
      if (e.isIntersecting && shown(v)) { if (!held.has(v)) { v.preload = 'auto'; v.play().catch(() => {}); } } else v.pause();
    }), { threshold: 0.5 });
    // The markup carries controls for no-script and reduced motion; a clip that plays itself drops them
    // for the buttons under it, and gets them back in full screen.
    clips.forEach((v) => {
      v.controls = false;
      v.addEventListener('fullscreenchange', () => { v.controls = d.fullscreenElement === v; });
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
  const copy = async (btn, text) => {
    try {
      await navigator.clipboard.writeText(text);
      btn.dataset.done = '';
      const label = btn.querySelector('[data-label]');
      const was = label?.textContent;
      if (label) label.textContent = 'Copied';
      btn.setAttribute('aria-label', 'Copied');
      setTimeout(() => {
        delete btn.dataset.done;
        if (label) label.textContent = was;
        btn.removeAttribute('aria-label');
      }, 1600);
    } catch (e) {}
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
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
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
