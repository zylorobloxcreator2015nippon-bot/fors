/* FORS official site — menu, scroll effects, the live demo, and the agent finder. */
(() => {
  document.documentElement.classList.add('js');
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // header
  const hd = $('.hd');
  const onScroll = () => hd && hd.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const mb = $('.menu-b'), mn = $('.mnav');
  if (mb && mn) {
    const set = (on) => { mn.classList.toggle('on', on); mb.setAttribute('aria-expanded', String(on)); mb.setAttribute('aria-label', on ? 'メニューを閉じる' : 'メニューを開く'); };
    mb.addEventListener('click', () => set(!mn.classList.contains('on')));
    mn.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  }

  // reveal on scroll
  const items = $$('.rise, .reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add('in'));

  // live demo in the hero
  const demo = $('#demo');
  const dataEl = $('#demo-data');
  if (demo && dataEl) {
    const D = JSON.parse(dataEl.textContent);
    const bubble = $('.bubble', demo), status = $('.status', demo), board = $('.board', demo), chips = $('.chips', demo), answer = $('.answer', demo), pager = $('.demo-dots', demo);
    board.innerHTML = D.board.map((c) => `<i style="--c:${c}"></i>`).join('');
    const cells = $$('i', board);
    pager.innerHTML = D.runs.map((r, i) => `<button type="button" aria-label="デモ${i + 1}：${r.ask}"></button>`).join('');
    const dots = $$('button', pager);
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    let run = 0, token = 0;
    const sleep = (ms, t) => new Promise((ok, no) => setTimeout(() => (t === token ? ok() : no('skip')), ms));
    const say = (txt, sub, done) => { status.innerHTML = `<span class="spin${done ? ' done' : ''}"></span>${esc(txt)}${sub ? `<small>${esc(sub)}</small>` : ''}`; };
    const ansHTML = (r, n) => {
      let left = n, out = `<h4>${esc(r.title.slice(0, left))}</h4>`;
      left -= r.title.length;
      if (left > 0) out += '<ul>' + r.lines.map((l) => { if (left <= 0) return ''; const s = l.slice(0, left); left -= l.length; return `<li>${esc(s)}</li>`; }).join('') + '</ul>';
      return out;
    };
    const total = (r) => r.title.length + r.lines.reduce((a, l) => a + l.length, 0);
    function still(r) {
      bubble.textContent = r.ask;
      say('できあがり', `${r.team.length}人のチームで作業しました`, true);
      cells.forEach((c, i) => c.classList.toggle('on', r.team.some((m) => m.i === i)));
      chips.innerHTML = r.team.map((m) => `<span class="chip ok" style="--c:${m.c}"><span class="av">${m.svg}</span>${esc(m.name)}<i class="ck"></i></span>`).join('');
      answer.innerHTML = ansHTML(r, 1e9);
    }
    async function play(i) {
      const t = ++token;
      run = i;
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      const r = D.runs[i];
      if (reduce) { still(r); return; }
      try {
        cells.forEach((c) => c.classList.remove('on'));
        chips.innerHTML = ''; answer.innerHTML = ''; status.innerHTML = '';
        for (let k = 0; k <= r.ask.length; k++) { bubble.innerHTML = esc(r.ask.slice(0, k)) + '<span class="caret"></span>'; await sleep(45, t); }
        bubble.textContent = r.ask;
        demo.classList.add('busy');
        say('司令塔がチームを組んでいます', '100人の中から選んでいます');
        await sleep(700, t);
        for (const m of r.team) {
          cells[m.i].classList.add('on');
          chips.insertAdjacentHTML('beforeend', `<span class="chip work" style="--c:${m.c}"><span class="av">${m.svg}</span>${esc(m.name)}<i class="ck"></i></span>`);
          await sleep(380, t);
        }
        say('チームが手分けして作業しています', r.goal);
        await sleep(1600, t);
        $$('.chip', chips).forEach((c) => { c.classList.remove('work'); c.classList.add('ok'); });
        say('チェック役が確かめています');
        await sleep(1000, t);
        say('まとめ役が答えを書いています');
        const n = total(r);
        for (let k = 0; k <= n; k += 3) { answer.innerHTML = ansHTML(r, k) + '<span class="cur"></span>'; await sleep(28, t); }
        answer.innerHTML = ansHTML(r, n);
        demo.classList.remove('busy');
        say('できあがり', `${r.team.length}人のチームで作業しました`, true);
        await sleep(4200, t);
        play((i + 1) % D.runs.length);
      } catch (e) { /* another run started */ }
    }
    dots.forEach((d, k) => d.addEventListener('click', () => play(k)));
    // start when it comes into view
    let started = false;
    const go = () => { if (!started) { started = true; play(0); } };
    if ('IntersectionObserver' in window) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { go(); o.disconnect(); } }).observe(demo);
    else go();
  }

  // agent finder
  const roster = $('#roster');
  if (roster) {
    const cards = $$('.ag', roster), cells = $$('.bigboard i'), q = $('#q'), empty = $('#empty'), btns = $$('.filters button');
    let team = '';
    const apply = () => {
      const s = (q.value || '').trim().toLowerCase();
      let n = 0;
      const shown = new Set();
      cards.forEach((c) => { const ok = (!team || c.dataset.team === team) && (!s || c.dataset.q.includes(s)); c.hidden = !ok; if (ok) { n++; shown.add(c.dataset.id); } });
      cells.forEach((c) => c.classList.toggle('off', !shown.has(c.dataset.id)));
      empty.hidden = n > 0;
      $('#count').textContent = `${n}人`;
    };
    btns.forEach((b) => b.addEventListener('click', () => { team = b.dataset.team; btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); apply(); }));
    q.addEventListener('input', apply);
    const fromHash = () => { const h = decodeURIComponent(location.hash.slice(1)); const pre = btns.find((b) => b.dataset.team && b.dataset.team === h); if (pre) { q.value = ''; pre.click(); } else apply(); };
    addEventListener('hashchange', fromHash);
    fromHash();
  }

  // icon style switch on the agents page
  const seg = $$('[data-icons]');
  if (seg.length) {
    const use = (st) => {
      if (!window.F || !F.avatar) return;
      $$('.av[data-id]').forEach((el) => { el.innerHTML = F.avatar(el.dataset.id, st); });
      seg.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.icons === st)));
      try { localStorage.setItem('fors.site.icons', st); } catch (e) { /* storage may be off */ }
    };
    seg.forEach((b) => b.addEventListener('click', () => use(b.dataset.icons)));
    let saved = 'robot';
    try { saved = localStorage.getItem('fors.site.icons') || 'robot'; } catch (e) { /* ignore */ }
    if (saved !== 'robot') addEventListener('load', () => use(saved));
  }

  // Dots page: filter by kind
  const dbtn = $$('[data-dcat]');
  dbtn.forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.dcat;
    dbtn.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $$('.dcard').forEach((c) => { c.hidden = !!k && c.dataset.cat !== k; if (!c.hidden) c.classList.add('in'); });
  }));

  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
