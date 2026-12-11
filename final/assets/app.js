/* ISOM3180 FINAL study site — single-page app (works from file:// with no server). */
(function () {
  'use strict';
  const D = window.SITE_DATA;
  const S = window.Subnet;
  const T = window.Trainers;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const main = $('#main');
  const LETTERS = 'ABCDEFGHIJ';
  const TOPIC = { M4: 'Module 4', M5: 'Module 5', M6: 'Module 6' };
  // 12 Nov lecture (audio re-checked): "Final exam will be 12th of December, 12.30 … at Arts Hall, next to the Starbucks"
  const EXAM = new Date('2026-12-12T12:30:00+08:00');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[rnd(a.length)];
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const store = { // separate prefix from the midterm site (same origin on GitHub Pages)
    get(k, d) { try { const v = localStorage.getItem('isom3180f.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('isom3180f.' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
  };
  const ALLQ = D.official.concat(D.extra);
  const qById = (id) => ALLQ.find((q) => q.id === id);
  const qLabel = (q) => (q.id.startsWith('R') ? `官方 Review Q${parseInt(q.id.slice(1), 10)}` : `練習 ${q.id}`);
  const exhibitHtml = (q) => (q.img ? `<div class="qimg"><img src="${q.img}" alt="exhibit" class="zoomable"><div class="kbd">撳圖放大</div></div>` : '');
  const inputAttrs = 'autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"';

  // ---------------------------------------------------------------- sidebar
  const NAV = [
    { h: '開始' },
    { href: '#/', icon: '🏠', text: '主頁 & 溫習路線', key: 'home' },
    { href: '#/page/sprint', icon: '⏱️', text: '2 小時 80 分衝刺（時間唔夠睇呢頁）', page: 'sprint' },
    { href: '#/page/strategy', icon: '🎯', text: '考試攻略（Final）', page: 'strategy' },
    { href: '#/page/cheatsheet', icon: '⚡', text: '考前 Cheat Sheet', page: 'cheatsheet' },
    { h: '筆記（繁中 + English keywords）' },
    { href: '#/page/m4a', icon: '📘', text: 'M4-A IPv4 · NAT · DHCP', page: 'm4a' },
    { href: '#/page/m4b', icon: '📗', text: 'M4-B DNS · ARP · Gateway · Routing', page: 'm4b' },
    { href: '#/page/m5', icon: '📙', text: 'M5 Transport（TCP / UDP）', page: 'm5' },
    { href: '#/page/m6', icon: '📕', text: 'M6 Subnetting', page: 'm6' },
    { href: '#/page/sa', icon: '✏️', text: 'Short Answer 必殺技', page: 'sa' },
    { href: '#/page/bank', icon: '🧮', text: 'Subnet 題庫詳解', page: 'bank' },
    { href: '#/page/review', icon: '📝', text: '官方 47 題詳解', page: 'review' },
    { href: '#/page/m7', icon: '💤', text: 'M7 IPv6（唔考）', page: 'm7' },
    { h: '互動練習' },
    { href: '#/quiz/official', icon: '✍️', text: `官方 Review Q（${D.official.length} 題）`, key: 'quiz/official' },
    { href: '#/quiz/extra', icon: '🧪', text: `額外練習題（${D.extra.length} 題）`, key: 'quiz/extra' },
    { href: '#/quiz/mixed', icon: '🎲', text: '模擬 MC（隨機 30 題）', key: 'quiz/mixed' },
    { href: '#/quiz/wrong', icon: '📕', text: '錯題本', key: 'quiz/wrong' },
    { href: '#/subnet', icon: '🧮', text: 'Subnetting 無限練習', key: 'subnet' },
    { href: '#/assign', icon: '🗺️', text: '幅圖填 IP（Short Answer）', key: 'assign' },
    { href: '#/hop', icon: '📦', text: 'IP / MAC 逐跳 + ARP', key: 'hop' },
    { href: '#/tcp', icon: '🔌', text: 'Port · TCP SEQ/ACK 練習', key: 'tcp' },
    { href: '#/calc', icon: '🖩', text: 'Subnet 計算機（對答案）', key: 'calc' },
    { href: '#/flash', icon: '🃏', text: 'Flashcards', key: 'flash' },
  ];

  function renderSidebar(activeKey) {
    const studied = store.get('studied', []);
    const notePages = D.pages.map((p) => p.id);
    const done = notePages.filter((id) => studied.includes(id)).length;
    const wrong = store.get('wrong', []).length;
    let html = `<div class="progress">筆記進度：${done} / ${notePages.length}<div class="bar"><span style="width:${(done / notePages.length) * 100}%"></span></div></div>`;
    NAV.forEach((n) => {
      if (n.h) { html += `<h4>${n.h}</h4>`; return; }
      const key = n.page ? 'page/' + n.page : n.key;
      const tick = n.page && studied.includes(n.page) ? '<span class="tick">✔</span>' : (n.key === 'quiz/wrong' && wrong ? `<span class="tick" style="color:#f87171">${wrong}</span>` : '');
      html += `<a href="${n.href}" class="${key === activeKey ? 'active' : ''}"><span>${n.icon}</span><span>${n.text}</span>${tick}</a>`;
    });
    $('#sidebar').innerHTML = html;
  }

  // ---------------------------------------------------------------- router
  function route() {
    const raw = location.hash.slice(1) || '/';
    const [pathPart, query] = raw.split('?');
    const parts = pathPart.split('/').filter(Boolean);
    const params = new URLSearchParams(query || '');
    setDrawer(false);
    let key = parts[0] || 'home';
    if (!parts.length) home();
    else if (parts[0] === 'page') { key = 'page/' + parts[1]; notePage(parts[1], params.get('hl')); }
    else if (parts[0] === 'quiz') { key = 'quiz/' + parts[1]; quizStart(parts[1], params.get('topic')); }
    else if (parts[0] === 'subnet') subnetTrainer(params.get('type'));
    else if (parts[0] === 'calc') calcPage(params.get('ip'), params.get('mask'));
    else if (parts[0] === 'assign') assignTrainer(params.get('mode'));
    else if (parts[0] === 'hop') hopTrainer();
    else if (parts[0] === 'tcp') tcpDrill(params.get('type'));
    else if (parts[0] === 'flash') flashcards();
    else if (parts[0] === 'search') searchPage(decodeURIComponent(parts.slice(1).join('/')));
    else { key = 'home'; home(); }
    renderSidebar(key);
    $$('#bottomnav a').forEach((a) => a.classList.toggle('active', key === a.dataset.key || (a.dataset.key === 'quiz' && key.startsWith('quiz'))));
    if (!params.get('hl')) window.scrollTo(0, 0);
  }

  function setDrawer(open) {
    $('#sidebar').classList.toggle('open', open);
    $('#backdrop').classList.toggle('show', open);
  }

  // ---------------------------------------------------------------- home
  function countdownText() {
    const ms = EXAM - new Date();
    if (ms <= 0) return 'Final 已開始 / 完成 —— 加油！';
    const d = Math.floor(ms / 864e5); const h = Math.floor((ms % 864e5) / 36e5); const m = Math.floor((ms % 36e5) / 6e4);
    return `⏳ 距離 Final：${d ? d + ' 日 ' : ''}${h} 小時 ${m} 分`;
  }

  function home() {
    const studied = store.get('studied', []);
    const best = store.get('best', {});
    const wrong = store.get('wrong', []);
    const known = store.get('flashKnown', []);
    const sst = store.get('subnetStats', {});
    const sTot = Object.values(sst).reduce((a, e) => [a[0] + e[0], a[1] + e[1]], [0, 0]);
    const bestTxt = (k) => (best[k] != null ? `${best[k]}%` : '未做');
    const steps = [
      { href: '#/page/strategy', t: '考試攻略：範圍、題型、教授親口講嘅提示', m: '5 分鐘', done: studied.includes('strategy') },
      { href: '#/page/m6', t: 'M6 Subnetting：N+S+H、borrow bits、2ⁿ / 2ʰ−2、block size、subnet table', m: '25 分鐘 ⭐⭐⭐（short answer 必考）', done: studied.includes('m6') },
      { href: '#/subnet', t: 'Subnetting 無限練習：8 種題型每種做 2 題', m: '30 分鐘 ⭐⭐⭐', done: sTot[1] >= 16 },
      { href: '#/page/sa', t: 'Short Answer 必殺技：幅圖填 IP、IP/MAC 逐跳', m: '15 分鐘 ⭐⭐⭐', done: studied.includes('sa') },
      { href: '#/assign', t: '幅圖填 IP 訓練（classful + subnetting 各 2 幅）', m: '15 分鐘 ⭐⭐⭐', done: false },
      { href: '#/page/m4a', t: 'M4-A：Classful A/B/C、reserved、private / NAT、static vs DHCP', m: '20 分鐘 ⭐⭐⭐', done: studied.includes('m4a') },
      { href: '#/page/m4b', t: 'M4-B：DNS、ARP、default gateway、routing vs switching、RIP / metrics', m: '20 分鐘 ⭐⭐⭐', done: studied.includes('m4b') },
      { href: '#/hop', t: 'IP / MAC 逐跳 + ARP 訓練（Review Q1、Q39、Q46 款）', m: '10 分鐘 ⭐⭐', done: false },
      { href: '#/page/m5', t: 'M5：TCP vs UDP、handshake、windowing、SEQ/ACK、ports', m: '20 分鐘 ⭐⭐', done: studied.includes('m5') },
      { href: '#/tcp', t: 'Port / TCP SEQ-ACK 練習', m: '10 分鐘 ⭐⭐', done: false },
      { href: '#/quiz/official', t: `官方 ${D.official.length} 題 Review Questions（互動）`, m: `40 分鐘 · 最佳 ${bestTxt('official')}`, done: best.official != null },
      { href: '#/quiz/mixed', t: '模擬 MC 30 題 → 錯題本', m: `20 分鐘 · 最佳 ${bestTxt('mixed')}`, done: best.mixed != null },
      { href: '#/page/cheatsheet', t: '考前睇 Cheat Sheet + 寫低 2ⁿ 表', m: '入場前 15 分鐘', done: studied.includes('cheatsheet') },
    ];
    main.innerHTML = `<div style="max-width:1050px">
      <section class="hero">
        <h1>ISOM3180 Final 溫習站</h1>
        <p>Telecommunications and Computer Networking Management · Module 4 · 5 · 6</p>
        <p><b class="cd-live">${countdownText()}</b></p>
        <span class="pill">📅 12 Dec（六）12:30</span><span class="pill">🏫 Art Hall（Starbucks 隔籬）</span><span class="pill">📝 MC（Quiz 22%）+ Short Answer（Final 28%）</span><span class="pill">📚 M4 · M5 · M6（M7 唔考）</span>
        <p class="hero-note">⚠️ 日期 / 時間 / 地點係教授 12 Nov 堂上口頭講（錄音，冇講考幾耐），入場前請喺 ARO / Canvas double-check。</p>
      </section>
      <a class="card sprint-card" href="#/page/sprint"><h3>⏱️ 時間唔夠？2 小時 80 分衝刺 ${studied.includes('sprint') ? '✅' : ''}</h3><p>一頁過：magic table → subnetting 6 招 → 幅圖填 IP → M4 十條 → M5 七條 → 官方 47 題。每個 block 有時間表同自測（撳開睇答案）。</p></a>
      <div class="grid">
        <div class="card"><h3>📖 筆記進度</h3><div class="stat">${studied.length} / ${D.pages.length}</div><p>每頁底部撳「標記為已溫習」</p></div>
        <div class="card"><h3>✍️ 官方 Review Q</h3><div class="stat">${bestTxt('official')}</div><p>額外練習：${bestTxt('extra')} · 模擬：${bestTxt('mixed')}</p></div>
        <a class="card" href="#/subnet"><h3>🧮 Subnetting 練習</h3><div class="stat">${sTot[0]} / ${sTot[1]}</div><p>啱 / 做咗（無限隨機題）</p></a>
        <a class="card" href="#/quiz/wrong"><h3>📕 錯題本</h3><div class="stat">${wrong.length}</div><p>答錯自動加入；答啱就移除</p></a>
        <a class="card" href="#/flash"><h3>🃏 Flashcards</h3><div class="stat">${known.length} / ${D.flash.length}</div><p>已識嘅 keywords</p></a>
      </div>
      <h2 style="margin-top:28px">🗺️ 最短時間攞最高分：建議溫習路線（約 4 小時）</h2>
      <p style="color:var(--muted);margin-top:0">按分數比重排：<b>Subnetting + 幅圖填 IP</b> 係 short answer 大分；M4 佔官方 review 題最多；M5 主要係 MC。時間唔夠就由上而下做。</p>
      <ol class="route">${steps.map((s) => `<li class="${s.done ? 'done' : ''}"><div><a href="${s.href}"><b>${s.t}</b></a><div class="meta">${s.m}</div></div></li>`).join('')}</ol>
      <div class="grid">
        <a class="card" href="#/subnet"><h3>🧮 Subnetting 無限練習</h3><p>8 種題型（classful、borrow、邊個 subnet、要 X subnets / Y hosts、min/max bits、subnet table、valid config），即時改卷 + 教授步驟。</p></a>
        <a class="card" href="#/assign"><h3>🗺️ 幅圖填 IP</h3><p>教授：「I give you a diagram, you have to assign addresses everywhere.」隨機 router 圖，任何正確答案都接受。</p></a>
        <a class="card" href="#/hop"><h3>📦 IP / MAC 逐跳</h3><p>IP 由頭到尾唔變、MAC 每個 hop 都變；ARP 永遠搵 default gateway。</p></a>
        <a class="card" href="#/calc"><h3>🖩 Subnet 計算機</h3><p>做 past paper / 題庫時用嚟對答案：network、broadcast、range、binary N/S/H。</p></a>
      </div>
    </div>`;
  }

  // ---------------------------------------------------------------- note pages
  function notePage(id, hl) {
    const p = D.pages.find((x) => x.id === id);
    if (!p) { home(); return; }
    const studied = store.get('studied', []);
    const idx = D.pages.indexOf(p);
    const prev = D.pages[idx - 1]; const next = D.pages[idx + 1];
    const isDone = studied.includes(id);
    const tocLinks = p.toc.map((t) => `<a class="l${t.level}" href="#/page/${id}" data-goto="${t.id}">${esc(t.text)}</a>`).join('');
    main.innerHTML = `<div class="page-wrap">
      <article class="content"><details class="mtoc"><summary>📑 本頁目錄（撳開跳去任何部分）</summary>${tocLinks}</details>${p.html}
        <div class="page-actions">
          <button class="btn ${isDone ? 'good' : ''}" id="studyBtn">${isDone ? '✅ 已溫習（撳一下取消）' : '☐ 標記為已溫習'}</button>
          <span>${prev ? `<a class="btn" href="#/page/${prev.id}">← ${esc(prev.title)}</a> ` : ''}${next ? `<a class="btn primary" href="#/page/${next.id}">${esc(next.title)} →</a>` : ''}</span>
        </div>
      </article>
      <aside class="toc"><b>本頁目錄</b>${tocLinks}</aside>
    </div>`;
    $('#studyBtn').onclick = () => {
      const s = store.get('studied', []);
      store.set('studied', s.includes(id) ? s.filter((x) => x !== id) : s.concat(id));
      notePage(id); renderSidebar('page/' + id);
    };
    $$('a[data-goto]', main).forEach((a) => {
      a.onclick = (e) => {
        e.preventDefault();
        const t = document.getElementById(a.dataset.goto);
        const box = a.closest('details'); if (box) box.open = false;
        if (t) t.scrollIntoView({ behavior: 'smooth' });
      };
    });
    const saved = store.get('check.' + id, []);
    $$('li.todo input', main).forEach((cb, i) => {
      cb.checked = saved.includes(i);
      cb.onchange = () => { const s = store.get('check.' + id, []).filter((x) => x !== i); if (cb.checked) s.push(i); store.set('check.' + id, s); };
    });
    if (hl) highlightIn($('.content', main), hl);
  }

  function highlightIn(root, term) {
    const needle = term.toLowerCase(); if (!needle) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = []; let n;
    while ((n = walker.nextNode())) if (n.nodeValue.toLowerCase().includes(needle)) nodes.push(n);
    nodes.forEach((node) => {
      const frag = document.createDocumentFragment(); const text = node.nodeValue; const low = text.toLowerCase();
      let pos = 0; let k;
      while ((k = low.indexOf(needle, pos)) >= 0) {
        frag.appendChild(document.createTextNode(text.slice(pos, k)));
        const m = document.createElement('mark'); m.textContent = text.slice(k, k + needle.length); frag.appendChild(m);
        pos = k + needle.length;
      }
      frag.appendChild(document.createTextNode(text.slice(pos)));
      node.parentNode.replaceChild(frag, node);
    });
    const first = $('mark', root); if (first) setTimeout(() => first.scrollIntoView({ block: 'center' }), 50);
  }

  // ---------------------------------------------------------------- search
  function searchPage(q) {
    const box = $('#searchBox'); if (box.value !== q) box.value = q;
    const needle = q.trim().toLowerCase();
    let html = `<div class="content" style="max-width:900px"><h1>🔍 搜尋：「${esc(q)}」</h1>`;
    if (!needle) { main.innerHTML = html + '<p>輸入關鍵字開始搜尋。</p></div>'; return; }
    let total = 0;
    D.pages.forEach((p) => {
      const low = p.text.toLowerCase(); const hits = []; let pos = 0; let k;
      while ((k = low.indexOf(needle, pos)) >= 0 && hits.length < 4) { hits.push(k); pos = k + needle.length + 60; }
      if (!hits.length) return;
      let count = 0; pos = 0; while ((k = low.indexOf(needle, pos)) >= 0) { count++; pos = k + needle.length; }
      total += count;
      const snips = hits.map((h) => {
        const s = Math.max(0, h - 50); const e = Math.min(p.text.length, h + needle.length + 70);
        const piece = esc(p.text.slice(s, e));
        const re = new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig');
        return '…' + piece.replace(re, (m) => `<mark>${m}</mark>`) + '…';
      });
      html += `<div class="result"><a href="#/page/${p.id}?hl=${encodeURIComponent(q.trim())}"><b>${p.icon} ${esc(p.title)}</b></a> <span class="kbd">（${count} 處）</span>${snips.map((s) => `<div class="snip">${s}</div>`).join('')}</div>`;
    });
    const fl = D.flash.filter((f) => (f.f + ' ' + f.b).toLowerCase().includes(needle));
    if (fl.length) html += `<h2>🃏 Flashcards（${fl.length}）</h2>` + fl.map((f) => `<div class="result"><b>${esc(f.f)}</b><div class="snip">${f.b}</div></div>`).join('');
    const qs = ALLQ.filter((x) => (x.q + ' ' + x.options.join(' ') + ' ' + x.explain).toLowerCase().includes(needle));
    if (qs.length) html += `<h2>✍️ 相關題目（${qs.length}）</h2>` + qs.map((x) => `<div class="result"><b>${qLabel(x)}</b>：${esc(x.q)}<div class="snip">答案：${x.answer.map((i) => LETTERS[i] + '. ' + esc(x.options[i])).join('；')}</div></div>`).join('');
    if (!total && !fl.length && !qs.length) html += '<p>搵唔到結果。試吓英文 keyword（例如 ARP、broadcast、port 53）。</p>';
    main.innerHTML = html + '</div>';
  }

  // ---------------------------------------------------------------- quiz engine
  let Q = null;
  const MODE_NAME = { official: '✍️ 官方 Review Questions', extra: '🧪 額外練習題', mixed: '🎲 模擬 MC（隨機 30 題）', wrong: '📕 錯題本', retry: '🔁 重做今次錯題' };

  function quizStart(mode, topic) {
    let list;
    if (mode === 'official') list = D.official.slice();
    else if (mode === 'extra') list = D.extra.slice();
    else if (mode === 'mixed') list = shuffle(ALLQ).slice(0, 30);
    else if (mode === 'wrong') { const w = store.get('wrong', []); list = w.map(qById).filter(Boolean); }
    else if (mode === 'retry' && Q && Q.lastWrong) list = Q.lastWrong.map(qById).filter(Boolean);
    else { mode = 'official'; list = D.official.slice(); }
    if (topic && topic !== 'all') list = list.filter((q) => q.topic === topic);
    Q = { mode, topic: topic || 'all', list, i: 0, answers: {}, selected: [], lastWrong: Q && Q.lastWrong };
    if (!list.length) {
      main.innerHTML = `<div class="qcard" style="max-width:820px"><h2>${MODE_NAME[mode] || '題目'}</h2><p>${mode === 'wrong' ? '🎉 錯題本係空嘅！做完其他練習，答錯嘅題目會自動加入呢度。' : '呢個分類冇題目。'}</p><a class="btn primary" href="#/quiz/mixed">去做模擬 MC</a></div>`;
      return;
    }
    renderQuestion();
  }

  function topicSelect() {
    if (Q.mode === 'retry') return '';
    const opts = [['all', '全部 Module'], ['M4', 'Module 4'], ['M5', 'Module 5'], ['M6', 'Module 6']];
    return `<select id="topicSel" class="iconbtn">${opts.map(([v, t]) => `<option value="${v}" ${Q.topic === v ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
  }

  function renderQuestion() {
    const q = Q.list[Q.i]; const n = Q.list.length;
    const multi = q.answer.length > 1;
    const a = Q.answers[q.id];
    const score = Object.values(Q.answers).filter((x) => x.ok).length;
    const answered = Object.keys(Q.answers).length;
    let opts = '';
    q.options.forEach((o, i) => {
      let cls = '';
      if (a) { if (q.answer.includes(i)) cls = 'correct'; else if (a.chosen.includes(i)) cls = 'wrong'; }
      else if (Q.selected.includes(i)) cls = 'selected';
      opts += `<button class="opt ${cls}" data-i="${i}" ${a ? 'disabled' : ''}><span class="letter">${LETTERS[i]}</span><span>${esc(o)}</span></button>`;
    });
    main.innerHTML = `<div style="max-width:880px">
      <div class="quiz-head"><h2 style="margin:0">${MODE_NAME[Q.mode] || ''}</h2><div class="toolbar">${topicSelect()}<span class="kbd">得分 ${score} / ${answered}</span></div></div>
      <div class="kbd">第 ${Q.i + 1} / ${n} 題</div>
      <div class="progressline"><span style="width:${((Q.i + (a ? 1 : 0)) / n) * 100}%"></span></div>
      <div class="qcard">
        <div class="qmeta">${qLabel(q)} · ${TOPIC[q.topic] || ''}${multi ? ` · <b style="color:var(--warn)">選 ${q.answer.length} 個答案</b>` : ''}</div>
        <div class="qtext">${esc(q.q)}</div>
        ${exhibitHtml(q)}
        <div class="opts">${opts}</div>
        ${a ? `<div class="explain ${a.ok ? 'ok' : 'no'}"><div class="verdict">${a.ok ? '✅ 答啱！' : '❌ 答錯'} · 正確答案：${q.answer.map((i) => LETTERS[i]).join(', ')}</div>${q.explain}</div>` : ''}
        <div class="qnav">
          <button class="btn" id="prevQ" ${Q.i === 0 ? 'disabled' : ''}>← 上一題</button>
          ${!a && multi ? `<button class="btn primary" id="submitQ" ${Q.selected.length ? '' : 'disabled'}>提交答案</button>` : ''}
          ${a ? `<button class="btn primary" id="nextQ">${Q.i === n - 1 ? '睇結果 🏁' : '下一題 →'}</button>` : ''}
        </div>
        <div class="kbd desk-only" style="margin-top:8px">快捷鍵：A–F 或 1–6 揀答案 · Enter 提交 / 下一題 · ← → 前後</div>
      </div></div>`;
    $$('.opt', main).forEach((b) => { b.onclick = () => chooseOption(parseInt(b.dataset.i, 10)); });
    if ($('#prevQ')) $('#prevQ').onclick = () => { if (Q.i > 0) { Q.i--; Q.selected = []; renderQuestion(); } };
    if ($('#nextQ')) $('#nextQ').onclick = nextQuestion;
    if ($('#submitQ')) $('#submitQ').onclick = () => grade(Q.selected.slice());
    if ($('#topicSel')) $('#topicSel').onchange = (e) => { location.hash = `#/quiz/${Q.mode}?topic=${e.target.value}`; };
  }

  function chooseOption(i) {
    const q = Q.list[Q.i]; if (Q.answers[q.id] || i >= q.options.length) return;
    if (q.answer.length > 1) {
      Q.selected = Q.selected.includes(i) ? Q.selected.filter((x) => x !== i) : Q.selected.concat(i);
      renderQuestion();
    } else grade([i]);
  }

  function grade(chosen) {
    const q = Q.list[Q.i];
    const ok = chosen.length === q.answer.length && chosen.every((c) => q.answer.includes(c));
    Q.answers[q.id] = { chosen, ok };
    Q.selected = [];
    const wrong = new Set(store.get('wrong', []));
    if (!ok) wrong.add(q.id); else if (Q.mode === 'wrong' || Q.mode === 'retry') wrong.delete(q.id);
    store.set('wrong', [...wrong]);
    renderQuestion();
    renderSidebar('quiz/' + Q.mode);
  }

  function nextQuestion() {
    if (Q.i < Q.list.length - 1) { Q.i++; Q.selected = []; renderQuestion(); window.scrollTo(0, 0); } else quizResult();
  }

  function quizResult() {
    const n = Q.list.length; const ok = Q.list.filter((q) => Q.answers[q.id] && Q.answers[q.id].ok).length;
    const pct = Math.round((ok / n) * 100);
    if (['official', 'extra', 'mixed'].includes(Q.mode) && Q.topic === 'all') {
      const best = store.get('best', {}); if (best[Q.mode] == null || pct > best[Q.mode]) best[Q.mode] = pct; store.set('best', best);
    }
    const wrongQs = Q.list.filter((q) => !(Q.answers[q.id] && Q.answers[q.id].ok));
    Q.lastWrong = wrongQs.map((q) => q.id);
    const msg = pct >= 90 ? '🏆 勁！考試穩陣' : pct >= 75 ? '👍 唔錯！再溫錯題就完美' : pct >= 50 ? '💪 有進步空間，睇解釋再做錯題' : '📖 建議先返去睇筆記再做';
    main.innerHTML = `<div style="max-width:880px"><div class="qcard" style="text-align:center">
        <h2>${MODE_NAME[Q.mode] || ''} —— 完成！</h2><div class="result-big">${ok} / ${n}</div><p style="font-size:20px">${pct}% · ${msg}</p>
        <div class="toolbar" style="justify-content:center">
          ${wrongQs.length ? '<button class="btn primary" id="retryWrong">🔁 重做今次錯咗嘅題目</button>' : ''}
          <a class="btn" href="#/quiz/${Q.mode === 'retry' ? 'wrong' : Q.mode}" id="again">再做一次</a>
          <a class="btn" href="#/quiz/mixed">🎲 隨機模擬</a><a class="btn" href="#/">返主頁</a>
        </div></div>
      <div class="wronglist">${wrongQs.length ? '<h2>❌ 錯咗嘅題目（附解釋）</h2>' : '<h2>🎉 全部答啱！</h2>'}
      ${wrongQs.map((q) => `<div class="qcard"><div class="qmeta">${qLabel(q)} · ${TOPIC[q.topic] || ''}</div><div class="qtext">${esc(q.q)}</div>
        ${exhibitHtml(q)}
        <div>你揀：${Q.answers[q.id] ? Q.answers[q.id].chosen.map((i) => LETTERS[i]).join(', ') || '—' : '—'} · 正確：<b>${q.answer.map((i) => LETTERS[i] + '. ' + esc(q.options[i])).join('；')}</b></div>
        <div class="explain no">${q.explain}</div></div>`).join('')}</div></div>`;
    if ($('#retryWrong')) $('#retryWrong').onclick = () => { if (location.hash !== '#/quiz/retry') location.hash = '#/quiz/retry'; else quizStart('retry'); };
    $('#again').onclick = (e) => { e.preventDefault(); quizStart(Q.mode === 'retry' ? 'wrong' : Q.mode, Q.topic); };
    window.scrollTo(0, 0);
  }

  // ---------------------------------------------------------------- shared helpers for typed-answer trainers
  // bind inputs/selects with data-k to a state object; Enter = primary action
  function bindInputs(state, onEnter) {
    $$('[data-k]', main).forEach((el) => {
      const evt = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, () => { state[el.dataset.k] = el.value; });
      if (onEnter) el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); state[el.dataset.k] = el.value; onEnter(); } });
    });
  }
  const statBump = (key, sub, ok) => { const st = store.get(key, {}); const e = st[sub] || [0, 0]; e[1]++; if (ok) e[0]++; st[sub] = e; store.set(key, st); };

  // ---------------------------------------------------------------- subnetting trainer
  const SB = { type: 'mix', q: null, qt: null, vals: {}, checked: false, revealed: false, mc: null, right: 0, total: 0 };
  function sbNew() {
    SB.qt = SB.type === 'mix' ? pick(S.ORDER) : SB.type;
    SB.q = S.TYPES[SB.qt].gen(); SB.vals = {}; SB.checked = false; SB.revealed = false; SB.mc = null;
  }
  function sbScore(ok) { SB.total++; if (ok) SB.right++; statBump('subnetStats', SB.qt, ok); }

  function subnetTrainer(type) {
    if (type && type !== SB.type && (type === 'mix' || S.TYPES[type])) { SB.type = type; SB.q = null; }
    if (!SB.q) sbNew();
    const q = SB.q;
    const st = store.get('subnetStats', {});
    const field = (f, bare) => {
      const v = SB.vals[f.key] || '';
      let cls = ''; let ans = '';
      if (SB.checked) { const ok = f.accept(v); cls = ok ? 'ok' : 'bad'; if (!ok) ans = `<span class="ans">✔ ${esc(f.answer)}</span>`; }
      const im = /^[\d.,]+$/.test(f.answer) ? 'decimal' : 'text';
      const input = `<input data-k="${f.key}" value="${esc(v)}" class="${cls}" inputmode="${im}" ${inputAttrs} ${SB.checked ? 'readonly' : ''} aria-label="${esc(f.label)}">`;
      return bare ? `${input}${ans}` : `<label class="fld ${f.w || ''}"><span>${f.label}</span>${input}${ans}</label>`;
    };
    let body;
    if (q.mc) {
      body = `<div class="opts">${q.options.map((o, i) => {
        let cls = ''; if (SB.mc != null) { if (i === q.answer) cls = 'correct'; else if (i === SB.mc) cls = 'wrong'; }
        return `<button class="opt ${cls}" data-i="${i}" ${SB.mc != null ? 'disabled' : ''}><span class="letter">${LETTERS[i]}</span><span>${esc(o)}</span></button>`;
      }).join('')}</div>`;
    } else if (q.table) {
      let rows = '';
      for (let r = 0; r < q.rows; r++) {
        const cells = q.fields.filter((f) => f.row === r).sort((a, b) => a.col - b.col);
        rows += `<tr><td><b>${r}</b></td>${cells.map((f) => `<td class="cell">${field(f, true)}</td>`).join('')}</tr>`;
      }
      body = `<div class="table-wrap"><table class="mini sub-table"><tr><th>S.N#</th><th>Network address</th><th>First usable host</th><th>Last usable host</th><th>Broadcast</th></tr>${rows}</table></div>`;
    } else body = `<div class="fields">${q.fields.map((f) => field(f)).join('')}</div>`;
    const allOk = SB.checked && (q.mc ? SB.mc === q.answer : q.fields.every((f) => f.accept(SB.vals[f.key])));
    const typeOpts = [['mix', '🎲 隨機混合（全部題型）']].concat(S.ORDER.map((k) => [k, S.TYPES[k].title]));
    const statRows = S.ORDER.map((k) => { const e = st[k] || [0, 0]; return `<tr><td><a href="#/subnet?type=${k}">${esc(S.TYPES[k].title)}</a></td><td>${e[1] ? Math.round((e[0] / e[1]) * 100) + '%' : '—'}</td><td>${e[0]} / ${e[1]}</td></tr>`; }).join('');
    main.innerHTML = `<div class="trainer" style="max-width:980px">
      <h1 style="margin:0">🧮 Subnetting 無限練習</h1>
      <p class="kbd" style="margin:0">Mask 可以打 <code>255.255.255.224</code> 或 <code>/27</code>；數字可以有逗號。Enter = 對答案 / 下一題。今次：<span class="streak">${SB.right} / ${SB.total}</span></p>
      <div class="toolbar"><select id="sbType">${typeOpts.map(([v, t]) => `<option value="${v}" ${SB.type === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
        <button class="btn" id="sbSkip">⏭️ 換一題</button></div>
      <div class="qcard">
        <div class="qmeta">${esc(S.TYPES[SB.qt].title)}</div>
        <div class="qtext">${q.prompt}</div>
        ${body}
        ${SB.checked ? `<div class="explain ${allOk ? 'ok' : 'no'}"><div class="verdict">${SB.revealed ? '👀 答案（今次當錯）' : (allOk ? '✅ 全啱！' : '❌ 有錯 —— 綠色 ✔ 係正確答案')}</div>${q.solution}</div>` : ''}
        <div class="qnav">
          ${!SB.checked && !q.mc ? '<button class="btn" id="sbReveal">👀 顯示答案</button><button class="btn primary" id="sbCheck">對答案 ✓</button>' : '<span></span>'}
          ${SB.checked ? '<button class="btn primary" id="sbNext">下一題 →</button>' : ''}
        </div>
      </div>
      <details class="card"><summary><b>📊 各題型準確度（撳開）</b> —— 邊種低就專門練嗰種</summary>
        <div class="table-wrap"><table class="mini"><tr><th>題型</th><th>準確度</th><th>啱 / 做</th></tr>${statRows}</table></div></details>
      <details class="card"><summary><b>📌 教授做法速記（撳開）</b></summary>
        <ol><li><b>N + S + H = 32</b>。Class A = N.H.H.H（/8）、B = N.N.H.H（/16）、C = N.N.N.H（/24）。</li>
        <li>Borrow bits 一定由 host 部分<b>最左邊</b>開始。Subnets = <b>2<sup>n</sup></b>；usable hosts = <b>2<sup>h</sup> − 2</b>。</li>
        <li>Block size = 256 − mask 嗰個 octet 嘅值（例如 .224 → 32）。Subnet 由 0 開始，每次加 block size。</li>
        <li>Broadcast = 下一個 subnet − 1；host range = network + 1 至 broadcast − 1。</li>
        <li>要 X subnets → <b>最少</b> bits（2<sup>n</sup> ≥ X）；要 Y hosts → 留夠 h（2<sup>h</sup> − 2 ≥ Y），即 <b>最多</b>可 borrow 嘅 bits。</li>
        <li>Max borrow：Class C 6、Class B 14、Class A 22 bits（最少要留 2 個 host bits）。</li></ol></details>
    </div>`;
    $('#sbType').onchange = (e) => { location.hash = '#/subnet?type=' + e.target.value; };
    $('#sbSkip').onclick = () => { sbNew(); subnetTrainer(); };
    const check = () => {
      if (SB.checked) { sbNew(); subnetTrainer(); return; }
      SB.checked = true; sbScore(q.fields.every((f) => f.accept(SB.vals[f.key]))); subnetTrainer();
    };
    if (!q.mc) bindInputs(SB.vals, check);
    if ($('#sbCheck')) $('#sbCheck').onclick = check;
    if ($('#sbReveal')) $('#sbReveal').onclick = () => { q.fields.forEach((f) => { SB.vals[f.key] = f.answer; }); SB.revealed = true; SB.checked = true; sbScore(false); subnetTrainer(); };
    if ($('#sbNext')) { $('#sbNext').onclick = () => { sbNew(); subnetTrainer(); window.scrollTo(0, 0); }; }
    $$('.opt', main).forEach((b) => { b.onclick = () => { if (SB.mc != null) return; SB.mc = parseInt(b.dataset.i, 10); SB.checked = true; sbScore(SB.mc === q.answer); subnetTrainer(); }; });
    const firstEmpty = $$('input[data-k]', main).find((el) => !el.value && !el.readOnly);
    if (firstEmpty && window.matchMedia && window.matchMedia('(min-width: 861px)').matches) firstEmpty.focus();
  }

  // ---------------------------------------------------------------- subnet calculator
  const CALC = { ip: '172.16.192.166', mask: '255.255.255.248' };
  function calcPage(ip, mask) {
    if (ip) CALC.ip = ip; if (mask) CALC.mask = mask;
    main.innerHTML = `<div class="trainer" style="max-width:980px">
      <h1 style="margin:0">🖩 Subnet 計算機</h1>
      <p class="kbd" style="margin:0">做題庫 / past paper 時用嚟對答案。考試唔准用 calculator —— 用嚟<b>檢查</b>你手計嘅步驟。</p>
      <div class="fields"><label class="fld"><span>IP address</span><input id="cIp" value="${esc(CALC.ip)}" inputmode="decimal" ${inputAttrs}></label>
        <label class="fld"><span>Subnet mask（255.255.255.224 或 /27）</span><input id="cMask" value="${esc(CALC.mask)}" ${inputAttrs}></label></div>
      <div id="calcOut"></div></div>`;
    const run = () => { CALC.ip = $('#cIp').value; CALC.mask = $('#cMask').value; $('#calcOut').innerHTML = calcOut(); };
    $('#cIp').oninput = run; $('#cMask').oninput = run; run();
  }
  function calcOut() {
    const ip = S.parseIp(CALC.ip); const p = S.parseMask(CALC.mask);
    if (ip == null) return '<p class="kbd">請輸入有效 IP（例如 172.16.192.166）。</p>';
    if (p == null) return '<p class="kbd">請輸入有效 mask（例如 255.255.255.248 或 /29）。Mask 一定係連續嘅 1，例如 255.255.255.250 唔係有效 mask。</p>';
    const d = S.describe(ip, p); const c = d.cls; const cp = c.prefix;
    const row = (k, v) => `<tr><th>${k}</th><td>${v}</td></tr>`;
    let html = `<div class="card"><div class="table-wrap"><table class="mini">
      ${row('Class', `<b>Class ${c.cls}</b>${cp ? `（${S.NH(c.cls)}，default mask ${S.maskStr(cp)} /${cp}）` : ''}${c.note ? ` · ${c.note}` : ''}`)}
      ${row('Private / Public', d.privateAddr ? '🔒 <b>Private</b>（10/8、172.16–31、192.168/16）→ 上 Internet 要 NAT' : '🌐 Public')}
      ${row('Subnet mask', `<code>${S.maskStr(p)}</code> = <b>/${p}</b>`)}
      ${cp != null ? row('Bits borrowed (n)', d.borrowed >= 0 ? `${d.borrowed} → subnets = 2<sup>${d.borrowed}</sup> = <b>${S.fmt(d.subnets)}</b>` : `mask 短過 default（supernet，課程唔考）`) : ''}
      ${row('Network (subnet) address', `<code>${S.toStr(d.net)}</code>`)}
      ${row('Usable host range', d.first != null ? `<code>${S.toStr(d.first)}</code> – <code>${S.toStr(d.last)}</code>` : '—（/31、/32 冇 usable hosts）')}
      ${row('Broadcast address', `<code>${S.toStr(d.bc)}</code>`)}
      ${row('Usable hosts per subnet', `2<sup>${32 - p}</sup> − 2 = <b>${S.fmt(d.hosts)}</b>`)}
      ${row('Block size', `${S.fmt(d.block)} addresses（第 ${S.interestingOctet(p).idx + 1} 個 octet 每次跳 ${S.interestingOctet(p).block}）`)}
      ${ip === d.net ? row('⚠️', '呢個係 <b>network address</b>，唔可以俾 host 用') : ''}${ip === d.bc ? row('⚠️', '呢個係 <b>broadcast address</b>，唔可以俾 host 用') : ''}
    </table></div>
    <div class="bitbox"><div>IP&nbsp;&nbsp;&nbsp;: ${S.bitsHtml(ip, cp || p, p)}</div><div>Mask : ${S.bitsHtml(S.maskInt(p), cp || p, p)}</div><div>AND&nbsp;: ${S.bitsHtml(d.net, cp || p, p)}</div>${S.LEGEND}</div></div>`;
    if (cp != null && d.borrowed > 0 && d.borrowed <= 22) {
      const base = S.netOf(ip, cp); const total = 2 ** d.borrowed; const mine = Math.round((d.net - base) / d.block);
      const show = new Set([...Array(Math.min(total, 8)).keys(), mine, total - 1]);
      let last = -1; let rows = '';
      [...show].sort((a, b) => a - b).forEach((i) => {
        if (i > last + 1) rows += '<tr><td colspan="4" style="text-align:center">⋮</td></tr>';
        const sn = base + i * d.block; const bc = sn + d.block - 1;
        rows += `<tr class="${i === mine ? 'hl' : ''}"><td>${i}</td><td>${S.toStr(sn)}</td><td>${S.toStr(sn + 1)} – ${S.toStr(bc - 1)}</td><td>${S.toStr(bc)}</td></tr>`;
        last = i;
      });
      html += `<div class="card"><h3>Subnet table（${S.toStr(base)} borrow ${d.borrowed} bits，共 ${S.fmt(total)} 個；黃色 = 你個 IP）</h3><div class="table-wrap"><table class="mini"><tr><th>S.N#</th><th>Network</th><th>Host range</th><th>Broadcast</th></tr>${rows}</table></div></div>`;
    }
    return html;
  }

  // ---------------------------------------------------------------- assign addresses on a diagram
  let AS = null;
  function asNew(mode) { AS = { mode, sc: T.newAssign(mode), vals: {}, res: null, model: false, filled: false }; }
  function assignTrainer(mode) {
    if (mode && (!AS || AS.mode !== mode) && ['classful', 'subnet'].includes(mode)) asNew(mode);
    if (!AS) asNew('classful');
    const sc = AS.sc; const p = sc.plan.prefix; const model = T.assignModel(sc);
    const r = AS.res;
    const inp = (key, ph) => {
      const v = AS.vals[key] || ''; const st = r ? (r.res[key] ? 'ok' : 'bad') : '';
      const ans = r && !r.res[key] && AS.model && model[key] ? `<span class="ans">例：${model[key]}</span>` : '';
      return `<input data-k="${key}" value="${esc(v)}" class="${st}" placeholder="${ph || ''}" inputmode="decimal" ${inputAttrs}>${ans}`;
    };
    const s1 = sc.plan.mode === 'classful'
      ? `<div class="fields"><label class="fld xs"><span>要幾多個 networks？</span>${inp('need')}</label></div>`
      : `<div class="fields"><label class="fld xs"><span>要幾多個 subnets？</span>${inp('need')}</label><label class="fld xs"><span>Borrow 幾多 bits？</span>${inp('bits')}</label><label class="fld"><span>新 subnet mask</span>${inp('mask', '255.255.255.x 或 /x')}</label></div>`;
    let rows = '';
    sc.segs.forEach((s, i) => {
      if (s.type === 'lan') {
        rows += `<tr class="seg-head"><td colspan="4"><b>${s.name}</b>（R${s.router + 1} ${s.port} 嗰邊）· Network address ${inp('net' + i, 'x.x.x.x')}</td></tr>`;
        rows += `<tr><td>R${s.router + 1} ${s.port}</td><td>${inp('r' + i)}</td><td class="muted">同 LAN 一樣</td><td class="muted">—</td></tr>`;
        s.pcs.forEach((pc, j) => { rows += `<tr><td>${pc}</td><td>${inp(`pc${i}_${j}`)}</td><td>${inp(`m${i}_${j}`)}</td><td>${inp(`gw${i}_${j}`)}</td></tr>`; });
      } else {
        rows += `<tr class="seg-head"><td colspan="4"><b>${s.name}</b>（serial）· Network address ${inp('net' + i, 'x.x.x.x')}</td></tr>`;
        rows += `<tr><td>R${s.router + 1} ${s.port}</td><td>${inp('r' + i)}</td><td class="muted">—</td><td class="muted">—</td></tr>`;
        rows += `<tr><td>R${s.other + 1} ${s.port2}</td><td>${inp('r' + i + 'b')}</td><td class="muted">—</td><td class="muted">—</td></tr>`;
      }
    });
    const prompt = sc.plan.mode === 'classful'
      ? `每個 network 用一個 <b>Class C（/24）</b>，由 <code>${sc.plan.start}</code> 開始（教授做法：${sc.plan.start.split('.').slice(0, 2).join('.')}.${sc.plan.start.split('.')[2]}.0、下一個 3rd octet +1…）。幫<b>每個 interface 同 PC</b> 分配 IP、subnet mask、default gateway。`
      : `你只有一個 Class C network <code>${sc.plan.start}</code>。Subnet 佢（用<b>最少 bits</b>，即每個 subnet hosts 最多），然後幫<b>每個 interface 同 PC</b> 分配 IP、subnet mask、default gateway。`;
    let verdict = '';
    if (r) {
      verdict = `<div class="explain ${r.all ? 'ok' : 'no'}"><div class="verdict">${r.all ? (AS.filled ? '👀 示範答案（今次當錯）' : '✅ 全部正確！') : `❌ 有 ${Object.values(r.res).filter((x) => !x).length} 格錯（紅色）`}</div>
        ${r.errs.length ? `<ul>${r.errs.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>` : ''}
        <ul><li>數 networks：<b>每個 router interface = 1 個 network（broadcast domain）</b>，router 之間嘅 serial link 都係 1 個 network → 呢幅圖 = <b>${sc.need}</b> 個。</li>
        ${sc.plan.mode === 'subnet' ? `<li>2<sup>n</sup> ≥ ${sc.need} → n = <b>${sc.plan.bits}</b> → /${p} = <code>${S.maskStr(p)}</code>，block size ${sc.plan.block}，每個 subnet ${S.hostsOf(p)} 個 hosts。</li>` : ''}
        <li>教授 good practice：<b>router LAN interface 用第一個 usable</b>（.1 / 第一個 host），PCs 跟住（.2、.3…）；serial link：左邊 router 第一個 usable、右邊第二個。</li>
        <li>PC 嘅 <b>default gateway = 同一個 LAN 嘅 router interface IP</b>；subnet mask 全部一樣（${S.maskStr(p)}）。</li>
        <li>永遠唔可以用 <b>network address</b>（host 全 0）或 <b>broadcast address</b>（host 全 1）。</li></ul></div>`;
    }
    const modelTable = AS.model ? `<div class="card"><h3>📗 示範答案（教授次序）</h3><div class="table-wrap"><table class="mini"><tr><th>Segment</th><th>Network</th><th>Interface / PC → IP</th><th>Mask</th><th>Gateway</th></tr>${sc.segs.map((s, i) => (s.type === 'lan'
      ? `<tr><td>${s.name}</td><td>${model['net' + i]}/${p}</td><td>R${s.router + 1} ${s.port} = ${model['r' + i]}<br>${s.pcs.map((pc, j) => `${pc} = ${model[`pc${i}_${j}`]}`).join('<br>')}</td><td>${S.maskStr(p)}</td><td>${model['r' + i]}</td></tr>`
      : `<tr><td>${s.name}</td><td>${model['net' + i]}/${p}</td><td>R${s.router + 1} ${s.port} = ${model['r' + i]}<br>R${s.other + 1} ${s.port2} = ${model['r' + i + 'b']}</td><td>${S.maskStr(p)}</td><td>—</td></tr>`)).join('')}</table></div></div>` : '';
    main.innerHTML = `<div class="trainer" style="max-width:1100px">
      <h1 style="margin:0">🗺️ 幅圖填 IP（Short Answer 必考款）</h1>
      <p class="kbd" style="margin:0">🗣️ 教授：「I give you a diagram, you have to assign addresses everywhere.」任何正確分配都當啱（唔一定要同示範一樣）。</p>
      <div class="toolbar">
        <select id="asMode"><option value="classful" ${AS.mode === 'classful' ? 'selected' : ''}>模式 1：Classful（每個 network 一個 /24）</option><option value="subnet" ${AS.mode === 'subnet' ? 'selected' : ''}>模式 2：Subnet 一個 Class C</option></select>
        <button class="btn" id="asNew">🎲 新一幅圖</button>
        <button class="btn" id="asModel">${AS.model ? '🙈 收埋示範答案' : '👀 顯示示範答案'}</button>
      </div>
      <div class="diagram">${T.renderAssign(sc, AS.model ? model : null)}</div><p class="swipe-hint">↔ 左右滑動睇全圖</p>
      <div class="qcard">
        <div class="qtext">${prompt}</div>
        <h3 style="margin:6px 0">Step 1 · 數 networks${sc.plan.mode === 'subnet' ? ' → 計 mask' : ''}</h3>${s1}
        <h3 style="margin:10px 0 6px">Step 2 · 逐個 segment 填</h3>
        <div class="table-wrap"><table class="mini assign-table"><tr><th>Device / interface</th><th>IP address</th><th>Subnet mask</th><th>Default gateway</th></tr>${rows}</table></div>
        ${verdict}
        <div class="qnav"><span><button class="btn" id="asClear">🧹 清空</button> <button class="btn" id="asFill">📝 填入示範答案</button></span><button class="btn primary" id="asCheck">對答案 ✓</button></div>
      </div>
      ${modelTable}
    </div>`;
    const check = () => {
      const res = T.assignCheck(sc, AS.vals);
      res.res.need = S.parseIp(AS.vals.need) == null && Number(String(AS.vals.need || '').trim()) === sc.need;
      if (sc.plan.mode === 'subnet') {
        res.res.bits = Number(String(AS.vals.bits || '').trim()) === sc.plan.bits;
        res.res.mask = S.parseMask(AS.vals.mask) === p;
      }
      res.all = Object.values(res.res).every(Boolean);
      AS.res = res; statBump('assignStats', AS.mode, res.all && !AS.filled); assignTrainer();
    };
    bindInputs(AS.vals, check);
    $('#asCheck').onclick = check;
    $('#asClear').onclick = () => { AS.vals = {}; AS.res = null; AS.filled = false; assignTrainer(); };
    $('#asFill').onclick = () => {
      AS.vals = Object.assign({}, model, { need: String(sc.need) }); AS.filled = true;
      if (sc.plan.mode === 'subnet') { AS.vals.bits = String(sc.plan.bits); AS.vals.mask = S.maskStr(p); }
      sc.segs.forEach((s, i) => { if (s.type === 'lan') s.pcs.forEach((pc, j) => { AS.vals[`m${i}_${j}`] = S.maskStr(p); AS.vals[`gw${i}_${j}`] = model['r' + i]; }); });
      AS.res = null; assignTrainer();
    };
    $('#asNew').onclick = () => { asNew(AS.mode); assignTrainer(); };
    $('#asModel').onclick = () => { AS.model = !AS.model; assignTrainer(); };
    $('#asMode').onchange = (e) => { location.hash = '#/assign?mode=' + e.target.value; };
  }

  // ---------------------------------------------------------------- IP / MAC per hop + ARP
  let HP = null;
  function hopTrainer() {
    if (!HP) HP = { sc: T.newHop(), vals: {}, checked: false, right: 0, total: 0 };
    const sc = HP.sc; const q = sc.q; const o = T.hopOptions(sc);
    const defs = q.kind === 'frame'
      ? [['sip', 'Source IP', o.ips], ['dip', 'Destination IP', o.ips], ['smac', 'Source MAC', o.macs], ['dmac', 'Destination MAC', o.macs]]
      : [['tip', 'ARP request 問緊邊個 IP 嘅 MAC？', o.ips], ['dmac', 'ARP request frame 嘅 destination MAC', o.macs], ['got', 'PC A 最後攞到（存入 ARP cache）嘅 MAC', o.macs]];
    const allOk = HP.checked && defs.every(([k]) => HP.vals[k] === q.fields[k]);
    const sel = ([k, label, list]) => {
      const v = HP.vals[k] || ''; const st = HP.checked ? (v === q.fields[k] ? 'ok' : 'bad') : '';
      return `<label class="fld"><span>${label}</span><select data-k="${k}" class="${st}" ${HP.checked ? 'disabled' : ''}><option value="">— 揀 —</option>${list.map((x) => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('')}</select>${HP.checked && v !== q.fields[k] ? `<span class="ans">✔ ${q.fields[k]}</span>` : ''}</label>`;
    };
    main.innerHTML = `<div class="trainer" style="max-width:1150px">
      <h1 style="margin:0">📦 IP / MAC 逐跳 + ARP</h1>
      <p class="kbd" style="margin:0">口訣：<b>IP（L3）由頭到尾唔變；MAC（L2）每個 hop 都換</b>（source = 送出嗰個 interface，destination = 呢條 link 對面接收嗰個 interface）。呢度 router 之間都用 Ethernet。今次：<span class="streak">${HP.right} / ${HP.total}</span></p>
      <div class="diagram">${T.renderHop(sc)}</div><p class="swipe-hint">↔ 左右滑動睇全圖</p>
      <div class="qcard">
        <div class="qtext">${q.text}</div>
        <div class="fields">${defs.map(sel).join('')}</div>
        ${HP.checked ? `<div class="explain ${allOk ? 'ok' : 'no'}"><div class="verdict">${allOk ? (HP.revealed ? '👀 答案（今次當錯）' : '✅ 全啱！') : '❌ 再睇吓'}</div>${q.why}</div>` : ''}
        <div class="qnav"><button class="btn" id="hpNewNet">🔄 新網絡</button>
          ${HP.checked ? '<button class="btn primary" id="hpNext">下一題（同一個網絡）→</button>' : '<span><button class="btn" id="hpReveal">👀 顯示答案</button> <button class="btn primary" id="hpCheck">對答案 ✓</button></span>'}</div>
      </div>
      <div class="card"><h3>🎯 考試款</h3><p>Review Q1：router 轉發時改咩？→ <b>Layer 2 source 同 destination address</b>。Q39：R5 送去 Host B → source MAC = R5 LAN interface、destination IP = Host B。Q46：Workstation ping router 另一邊 interface → ARP 攞到嘅係 <b>default gateway（近自己嗰邊）</b> 嘅 MAC。</p></div>
    </div>`;
    bindInputs(HP.vals);
    if ($('#hpCheck')) $('#hpCheck').onclick = () => { HP.checked = true; HP.total++; const ok = defs.every(([k]) => HP.vals[k] === q.fields[k]); if (ok) HP.right++; statBump('hopStats', q.kind, ok); hopTrainer(); };
    if ($('#hpReveal')) $('#hpReveal').onclick = () => { defs.forEach(([k]) => { HP.vals[k] = q.fields[k]; }); HP.checked = true; HP.revealed = true; HP.total++; statBump('hopStats', q.kind, false); hopTrainer(); };
    if ($('#hpNext')) $('#hpNext').onclick = () => { sc.q = T.newHopQuestion(sc); HP.vals = {}; HP.checked = false; HP.revealed = false; hopTrainer(); };
    $('#hpNewNet').onclick = () => { HP.sc = T.newHop(); HP.vals = {}; HP.checked = false; HP.revealed = false; hopTrainer(); };
  }

  // ---------------------------------------------------------------- ports + TCP drill
  const PORTS = [
    { app: 'FTP（data）', port: 20, proto: 'TCP' }, { app: 'FTP（control）', port: 21, proto: 'TCP' }, { app: 'Telnet', port: 23, proto: 'TCP' },
    { app: 'SMTP（send email）', port: 25, proto: 'TCP' }, { app: 'DNS', port: 53, proto: 'TCP / UDP' }, { app: 'DHCP server', port: 67, proto: 'UDP' },
    { app: 'DHCP client', port: 68, proto: 'UDP' }, { app: 'TFTP', port: 69, proto: 'UDP' }, { app: 'HTTP（web）', port: 80, proto: 'TCP' },
    { app: 'POP3（receive email）', port: 110, proto: 'TCP' }, { app: 'SNMP', port: 161, proto: 'UDP' },
  ];
  const FEATURES = [
    ['Connection-oriented（先 three-way handshake 建立 session）', 'TCP'], ['用 sequence numbers 將 segments 按次序 reassemble', 'TCP'],
    ['Acknowledgment + retransmission（reliable）', 'TCP'], ['Flow control（windowing / sliding window）', 'TCP'], ['Overhead 較大（header 20 bytes）', 'TCP'],
    ['Connectionless（唔使建立 session）', 'UDP'], ['Best-effort，冇 acknowledgment、冇 retransmission', 'UDP'], ['冇 flow control、唔會 reassemble', 'UDP'],
    ['Overhead 細、快（header 8 bytes）——VoIP、video streaming', 'UDP'], ['Reliability 要靠 application layer 自己做', 'UDP'],
    ['用 port numbers 分辨 application（multiplexing）', '兩者都係'], ['Transport layer（Layer 4）protocol', '兩者都係'], ['靠 IP 做 end-to-end delivery', '兩者都係'],
  ];
  const uniq = (arr) => [...new Set(arr)];
  function optsWith(correct, pool, n) { return shuffle(uniq([correct].concat(shuffle(pool.filter((x) => x !== correct)).slice(0, (n || 4) - 1)))); }
  const TCPQ = {
    port() { const p = pick(PORTS); const options = optsWith(String(p.port), PORTS.map((x) => String(x.port))); return { q: `${p.app} 用邊個 well-known port？`, options, answer: options.indexOf(String(p.port)), explain: `${p.app} = <b>${p.proto} ${p.port}</b>。` + portTable() }; },
    app() { const p = pick(PORTS); const options = optsWith(p.app, PORTS.map((x) => x.app)); return { q: `Destination port ${p.port} 代表邊個 application？`, options, answer: options.indexOf(p.app), explain: `Port <b>${p.port}</b> = ${p.app}（${p.proto}）。` + portTable() }; },
    proto() { const p = pick(PORTS); const options = ['TCP', 'UDP', 'TCP / UDP']; return { q: `${p.app} 用 TCP 定 UDP？`, options, answer: options.indexOf(p.proto), explain: `${p.app}（port ${p.port}）用 <b>${p.proto}</b>。記：要可靠（web、email、file transfer、remote login）→ TCP；要快 / 細 overhead（DHCP、TFTP、SNMP、VoIP、video）→ UDP；DNS 兩樣都用（query 通常 UDP）。` }; },
    range() {
      const r = pick([[0, 1023, 'Well-known ports（0–1023）'], [1024, 49151, 'Registered ports（1024–49151）'], [49152, 65535, 'Dynamic / private ports（49152–65535）']]);
      const n = r[0] + rnd(r[1] - r[0] + 1); const options = ['Well-known ports（0–1023）', 'Registered ports（1024–49151）', 'Dynamic / private ports（49152–65535）'];
      return { q: `Port ${n} 屬於邊個範圍？`, options, answer: options.indexOf(r[2]), explain: '<b>Well-known 0–1023</b>：servers 用（HTTP 80…）；<b>Registered 1024–49151</b>：user 自己安裝嘅 applications，都可以俾 client 做 source port；<b>Dynamic / private 49152–65535</b>：client 隨機揀嚟做 <b>source port</b>。Servers 唔可以用 dynamic port，因為 client 要預先知道 server port。' };
    },
    handshake() {
      const x = 100 + rnd(900); const y = 1000 + rnd(4000);
      const ask = pick([['step 2（SYN-ACK）嘅 ACK number', x + 1], ['step 3（ACK）嘅 SEQ number', x + 1], ['step 3（ACK）嘅 ACK number', y + 1]]);
      const options = shuffle(uniq([x, x + 1, y, y + 1].map(String)));
      return { q: `Three-way handshake：Client 送 SYN，SEQ = ${x}；Server 回 SYN-ACK，SEQ = ${y}。${ask[0]} 係？`, options, answer: options.indexOf(String(ask[1])),
        explain: `① Client → Server：<b>SYN, SEQ=${x}</b>（e.g. SPORT 49152 → DPORT 80）<br>② Server → Client：<b>SYN-ACK, SEQ=${y}, ACK=${x + 1}</b><br>③ Client → Server：<b>ACK, SEQ=${x + 1}, ACK=${y + 1}</b><br>ACK = 對方 SEQ + 1 =「我下一個想收嘅 byte」（expectational acknowledgment）。教授例子：SEQ=200 → ACK=201；SEQ=1450 → ACK=1451。` };
    },
    ack() {
      const s = (1 + rnd(40)) * 100; const len = pick([10, 100, 500, 1000, 1460]);
      const options = shuffle(uniq([s + len, s + 1, s + len + 1, s + len - 1].map(String)));
      return { q: `Host A 送一個 segment：SEQ = ${s}，data 長 ${len} bytes。Host B 收妥之後回覆嘅 ACK number 係？`, options, answer: options.indexOf(String(s + len)),
        explain: `ACK = SEQ + bytes 收到 = ${s} + ${len} = <b>${s + len}</b>，即「下一個我期望收到嘅 byte number」（<b>expectational / forward acknowledgment</b>）。如果冇收到 ACK，sender 會 <b>retransmit</b>。` };
    },
    window() {
      const seg = pick([500, 1000, 1500]); const k = 2 + rnd(5); const W = seg * k;
      const options = shuffle(uniq([k, 1, k + 1, k * 2].map(String)));
      return { q: `Window size = ${W} bytes，每個 segment ${seg} bytes。Sender 喺要等 ACK 之前最多可以連續送幾多個 segments？`, options, answer: options.indexOf(String(k)),
        explain: `Window size = 未收到 ACK 之前可以送嘅 data 量：${W} ÷ ${seg} = <b>${k}</b> 個 segments。Receiver 可以喺 ACK 入面改 window size（<b>dynamic sliding window</b>）：buffer 唔夠（congestion）就縮細、順利就加大 → <b>flow control</b>。` };
    },
    reply() {
      const cp = 49152 + rnd(200); const p = pick(PORTS.filter((x) => x.proto === 'TCP'));
      const good = `Source port ${p.port}，Destination port ${cp}`;
      const options = shuffle([good, `Source port ${cp}，Destination port ${p.port}`, `Source port ${p.port}，Destination port ${p.port}`, `Source port ${cp}，Destination port ${cp}`]);
      return { q: `Client 用 source port ${cp} 連去 server 嘅 ${p.app}（port ${p.port}）。Server 回覆嘅 segment 嘅 ports 係？`, options, answer: options.indexOf(good),
        explain: `回覆時 source / destination <b>對調</b>：source = server 嘅 well-known port <b>${p.port}</b>，destination = client 嘅 dynamic port <b>${cp}</b>。Client 用唔同 source ports 分辨同時開住嘅唔同 conversations（例如開兩個 browser tabs）。` };
    },
    feature() { const f = pick(FEATURES); const options = ['TCP', 'UDP', '兩者都係']; return { q: `「${f[0]}」—— 係 TCP、UDP 定兩者都係？`, options, answer: options.indexOf(f[1]), explain: `答案：<b>${f[1]}</b>。🎯 Review Q44：TCP 同 UDP 共通 = <b>uses port numbers</b> + <b>transport layer protocol</b>；Q22：UDP = no guaranteed delivery、reliability by application layer、connectionless。` }; },
  };
  const TCP_NAMES = { mix: '🎲 隨機混合', port: 'Application → port', app: 'Port → application', proto: 'TCP 定 UDP？', range: 'Port 範圍', handshake: 'Three-way handshake SEQ/ACK', ack: 'Data ACK number', window: 'Window size', reply: 'Reply 嘅 source / destination port', feature: 'TCP / UDP 特徵' };
  function portTable() { return `<div class="table-wrap"><table class="mini"><tr><th>Port</th><th>Application</th><th>TCP/UDP</th></tr>${PORTS.map((p) => `<tr><td>${p.port}</td><td>${p.app}</td><td>${p.proto}</td></tr>`).join('')}</table></div>`; }
  const TC = { type: 'mix', q: null, ans: null, right: 0, total: 0 };
  function tcpDrill(type) {
    if (type && TCP_NAMES[type] && type !== TC.type) { TC.type = type; TC.q = null; }
    if (!TC.q) { const k = TC.type === 'mix' ? pick(Object.keys(TCPQ)) : TC.type; TC.q = TCPQ[k](); TC.ans = null; }
    const q = TC.q;
    main.innerHTML = `<div class="trainer" style="max-width:860px">
      <h1 style="margin:0">🔌 Port · TCP SEQ/ACK 練習</h1>
      <div class="toolbar"><select id="tcType">${Object.entries(TCP_NAMES).map(([k, v]) => `<option value="${k}" ${TC.type === k ? 'selected' : ''}>${v}</option>`).join('')}</select><span class="kbd">今次：<span class="streak">${TC.right} / ${TC.total}</span></span></div>
      <div class="qcard"><div class="qtext">${q.q}</div>
        <div class="opts">${q.options.map((o, i) => { let cls = ''; if (TC.ans != null) { if (i === q.answer) cls = 'correct'; else if (i === TC.ans) cls = 'wrong'; } return `<button class="opt ${cls}" data-i="${i}" ${TC.ans != null ? 'disabled' : ''}><span class="letter">${LETTERS[i]}</span><span>${esc(o)}</span></button>`; }).join('')}</div>
        ${TC.ans != null ? `<div class="explain ${TC.ans === q.answer ? 'ok' : 'no'}"><div class="verdict">${TC.ans === q.answer ? '✅ 啱！' : '❌ 錯'}</div>${q.explain}</div><div class="qnav"><span></span><button class="btn primary" id="tcNext">下一題 →</button></div>` : ''}
      </div>
      <details class="card"><summary><b>📋 Port 表（撳開）</b></summary>${portTable()}</details></div>`;
    $('#tcType').onchange = (e) => { location.hash = '#/tcp?type=' + e.target.value; };
    $$('.opt', main).forEach((b) => { b.onclick = () => { if (TC.ans != null) return; TC.ans = parseInt(b.dataset.i, 10); TC.total++; if (TC.ans === q.answer) TC.right++; tcpDrill(); }; });
    if ($('#tcNext')) $('#tcNext').onclick = () => { TC.q = null; tcpDrill(); };
  }

  // ---------------------------------------------------------------- flashcards
  const FC = { topic: 'all', onlyUnknown: false, order: null, i: 0, flipped: false };
  function fcList() {
    const known = store.get('flashKnown', []);
    let list = D.flash.map((c, idx) => Object.assign({ idx }, c));
    if (FC.topic !== 'all') list = list.filter((c) => c.t === FC.topic);
    if (FC.onlyUnknown) list = list.filter((c) => !known.includes(c.idx));
    if (FC.order) list = FC.order.map((i) => list.find((c) => c.idx === i)).filter(Boolean).concat(list.filter((c) => !FC.order.includes(c.idx)));
    return list;
  }
  function cardFace(c, n) {
    const tag = `<div class="tag">${TOPIC[c.t] || ''} · ${FC.i + 1} / ${n}</div>`;
    if (!FC.flipped) {
      return `<div class="flash-face front">${tag}<div class="term">${esc(c.f)}</div>
        <div class="hint"><span class="mobile-only">撳卡睇答案 · 左右掃轉卡</span><span class="desk-only">撳卡 / 空白鍵睇答案 · ← → 轉卡</span></div></div>`;
    }
    return `<div class="flash-face back">${tag}<div class="term">${esc(c.f)}</div><div class="answer">${c.b}</div></div>`;
  }

  function flashcards() {
    const list = fcList(); const known = store.get('flashKnown', []);
    if (FC.i >= list.length) FC.i = 0;
    const c = list[FC.i];
    main.innerHTML = `<div class="trainer" style="max-width:820px">
      <h1 style="margin:0">🃏 Flashcards</h1>
      <p class="kbd" style="margin:0">English keyword ↔ 中文解釋 · 已識 ${known.length} / ${D.flash.length}</p>
      <div class="toolbar">
        <select id="fcTopic">${[['all', '全部'], ['M4', 'Module 4'], ['M5', 'Module 5'], ['M6', 'Module 6']].map(([v, t]) => `<option value="${v}" ${FC.topic === v ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <label><input type="checkbox" id="fcUnknown" ${FC.onlyUnknown ? 'checked' : ''}> 只顯示未識</label>
        <button class="btn" id="fcShuffle">🔀 洗牌</button>
      </div>
      ${c ? `<div class="flash" id="fcCard" role="button" tabindex="0" aria-label="翻轉卡片">${cardFace(c, list.length)}</div>
        <div class="qnav"><button class="btn" id="fcPrev">← 上一張</button>
          <button class="btn ${known.includes(c.idx) ? 'good' : ''}" id="fcKnown">${known.includes(c.idx) ? '✅ 已識' : '我識 ✓'}<span class="desk-only">（K）</span></button>
          <button class="btn primary" id="fcNext">下一張 →</button></div>`
    : '<div class="card">🎉 呢個分類全部已識！取消「只顯示未識」再溫一次。</div>'}
    </div>`;
    $('#fcTopic').onchange = (e) => { FC.topic = e.target.value; FC.i = 0; FC.flipped = false; flashcards(); };
    $('#fcUnknown').onchange = (e) => { FC.onlyUnknown = e.target.checked; FC.i = 0; FC.flipped = false; flashcards(); };
    $('#fcShuffle').onclick = () => { FC.order = shuffle(D.flash.map((_, i) => i)); FC.i = 0; FC.flipped = false; flashcards(); };
    if (!c) return;
    const card = $('#fcCard');
    card.onclick = () => { FC.flipped = !FC.flipped; card.innerHTML = cardFace(c, list.length); };
    let sx = null; let sy = null;
    card.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    card.addEventListener('touchend', (e) => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx; const dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { e.preventDefault(); (dx < 0 ? $('#fcNext') : $('#fcPrev')).click(); }
    });
    $('#fcPrev').onclick = () => { FC.i = (FC.i - 1 + list.length) % list.length; FC.flipped = false; flashcards(); };
    $('#fcNext').onclick = () => { FC.i = (FC.i + 1) % list.length; FC.flipped = false; flashcards(); };
    $('#fcKnown').onclick = () => {
      const k = store.get('flashKnown', []);
      store.set('flashKnown', k.includes(c.idx) ? k.filter((x) => x !== c.idx) : k.concat(c.idx));
      if (FC.onlyUnknown) FC.flipped = false; flashcards();
    };
  }

  // ---------------------------------------------------------------- global UI
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, select, textarea')) return;
    const h = location.hash;
    const optKeys = (handler) => {
      const k = e.key.toLowerCase(); let idx = -1;
      if (/^[1-9]$/.test(k)) idx = parseInt(k, 10) - 1; else if (/^[a-j]$/.test(k)) idx = LETTERS.toLowerCase().indexOf(k);
      if (idx >= 0) { handler(idx); e.preventDefault(); return true; }
      return false;
    };
    if (h.startsWith('#/quiz') && Q && main.querySelector('.qcard .opts')) {
      if (optKeys(chooseOption)) return;
      if (e.key === 'Enter') { const s = $('#submitQ') || $('#nextQ'); if (s && !s.disabled) { s.click(); e.preventDefault(); } return; }
      if (e.key === 'ArrowRight' && $('#nextQ')) { $('#nextQ').click(); return; }
      if (e.key === 'ArrowLeft' && $('#prevQ') && !$('#prevQ').disabled) { $('#prevQ').click(); return; }
    }
    if ((h.startsWith('#/tcp') || h.startsWith('#/subnet')) && main.querySelector('.opts')) {
      if (optKeys((i) => { const b = $$('.opt', main)[i]; if (b && !b.disabled) b.click(); })) return;
      if (e.key === 'Enter') { const b = $('#tcNext') || $('#sbNext'); if (b) { b.click(); e.preventDefault(); } return; }
    }
    if (h.startsWith('#/subnet') && e.key === 'Enter' && $('#sbNext')) { $('#sbNext').click(); e.preventDefault(); return; }
    if (h.startsWith('#/flash') && $('#fcCard')) {
      if (e.key === ' ') { $('#fcCard').click(); e.preventDefault(); } else if (e.key === 'ArrowRight') $('#fcNext').click();
      else if (e.key === 'ArrowLeft') $('#fcPrev').click(); else if (e.key.toLowerCase() === 'k') $('#fcKnown').click();
    }
  });

  document.addEventListener('click', (e) => {
    const img = e.target.closest('img.zoomable');
    if (img) { const lb = $('#lightbox'); lb.querySelector('img').src = img.src; lb.classList.add('show'); return; }
    if (e.target.closest('#lightbox')) $('#lightbox').classList.remove('show');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('#lightbox').classList.remove('show'); });

  $('#menuBtn').onclick = () => setDrawer(!$('#sidebar').classList.contains('open'));
  $('#notesBtn').onclick = () => setDrawer(!$('#sidebar').classList.contains('open'));
  $('#backdrop').onclick = () => setDrawer(false);
  $('#toTop').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  window.addEventListener('scroll', () => $('#toTop').classList.toggle('show', window.scrollY > 700), { passive: true });
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { /* offline cache optional */ });
  $('#themeBtn').onclick = () => {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('isom3180.theme', dark ? 'dark' : 'light'); } catch (err) { /* storage unavailable */ }
  };
  let searchTimer = null;
  $('#searchBox').addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    const v = e.target.value;
    searchTimer = setTimeout(() => { if (v.trim()) location.hash = '#/search/' + encodeURIComponent(v); }, 300);
  });
  const tick = () => { const t = countdownText(); $('#countdown').textContent = t; $$('.cd-live').forEach((el) => { el.textContent = t; }); };
  tick(); setInterval(tick, 30000);

  window.addEventListener('hashchange', route);
  route();
})();
