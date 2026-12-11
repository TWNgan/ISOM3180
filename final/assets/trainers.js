/* Scenario generators + SVG renderers for the final-exam trainers:
   - Hop: which source/destination IP and MAC does a frame carry on each link (PC → routers → PC), plus ARP.
   - Assign: assign IP addresses everywhere in a router diagram (classful /24 per network, or subnetting).
   Exposes window.Trainers. Uses window.Diagrams (icons) and window.Subnet (address maths). */
(function () {
  'use strict';
  const G = window.Diagrams;
  const S = window.Subnet;
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[rnd(a.length)];
  const hex4 = () => rnd(65536).toString(16).toUpperCase().padStart(4, '0');
  const BCAST_MAC = 'FFFF.FFFF.FFFF';

  function uniqueMacs(n) {
    const set = new Set();
    while (set.size < n) set.add(`${pick(['00', '0A', '1C', '2B', '3D', '5E', '7F', '9A', 'AB', 'C4', 'D2', 'E8'])}${hex4().slice(0, 2)}.${hex4()}.${hex4()}`);
    return [...set];
  }
  const icon = (t, x, y, scale) => `<g transform="translate(${x},${y}) scale(${scale || 1})">${G.ICONS[t]()}</g>`;
  const txt = (x, y, s, cls, anchor) => `<text x="${x}" y="${y}" class="${cls || 'node-label'}" text-anchor="${anchor || 'middle'}">${s}</text>`;
  function serialPath(x1, y, x2, color) {
    const mx = (x1 + x2) / 2;
    return `<polyline points="${x1},${y} ${mx - 8},${y} ${mx + 4},${y - 10} ${mx - 4},${y + 10} ${mx + 8},${y} ${x2},${y}" fill="none" stroke="${color || '#c0392b'}" stroke-width="2.4"/>`;
  }

  // ======================================================================= HOP trainer
  // Chain: PC A — SW1 — R1 — R2 … — Rk — SW2 — PC B ; every router–router link is Ethernet (has MACs).
  function newHop() {
    const k = 1 + rnd(3); // routers
    const thirdBase = pick([1, 10, 16, 20, 30, 50]);
    const first = pick(['192.168', '10.1', '172.16']);
    const nets = []; // one network per link segment (k + 1 segments)
    for (let i = 0; i <= k; i++) nets.push(`${first}.${thirdBase + i * (pick([1, 1, 10]))}`);
    // normalise to strictly increasing distinct third octets
    for (let i = 1; i <= k; i++) { const prev = Number(nets[i - 1].split('.')[2]); let cur = Number(nets[i].split('.')[2]); if (cur <= prev) cur = prev + 1; nets[i] = `${first}.${Math.min(cur, 254)}`; }
    const macs = uniqueMacs(2 + 2 * k);
    let m = 0;
    const devices = [];
    const pcA = { id: 'A', name: 'PC A', t: 'pc', ifs: [{ seg: 0, ip: `${nets[0]}.10`, mac: macs[m++] }] };
    devices.push(pcA);
    const routers = [];
    for (let r = 1; r <= k; r++) {
      const left = { seg: r - 1, ip: `${nets[r - 1]}.${r === 1 ? 1 : 2}`, mac: macs[m++], name: 'G0/0' };
      const right = { seg: r, ip: `${nets[r]}.1`, mac: macs[m++], name: 'G0/1' };
      const R = { id: 'R' + r, name: 'R' + r, t: 'router', ifs: [left, right] };
      routers.push(R); devices.push(R);
    }
    const pcB = { id: 'B', name: 'PC B', t: 'pc', ifs: [{ seg: k, ip: `${nets[k]}.20`, mac: macs[m++] }] };
    devices.push(pcB);
    const gwA = routers[0].ifs[0]; const gwB = routers[k - 1].ifs[1];
    pcA.gw = gwA.ip; pcB.gw = gwB.ip;
    const scen = { k, nets: nets.map((n) => n + '.0/24'), devices, routers, pcA, pcB, gwA, gwB, q: null, answered: false };
    scen.q = newHopQuestion(scen);
    return scen;
  }

  // ends of segment s: [sender-side interface, receiver-side interface] for direction A→B
  function segEnds(sc, s) {
    const left = s === 0 ? sc.pcA.ifs[0] : sc.routers[s - 1].ifs[1];
    const right = s === sc.k ? sc.pcB.ifs[0] : sc.routers[s].ifs[0];
    return [left, right];
  }
  const ownerOf = (sc, ifc) => sc.devices.find((d) => d.ifs.includes(ifc));

  function newHopQuestion(sc) {
    const kind = pick(['frame', 'frame', 'frame', 'arp', 'reply']);
    if (kind === 'arp') {
      const far = sc.routers[0].ifs[1];
      const fields = { tip: sc.gwA.ip, dmac: BCAST_MAC, got: sc.gwA.mac };
      const tail = `ARP request 一定係 <b>broadcast</b>（destination MAC = <code>${BCAST_MAC}</code>，即 FF-FF-FF-FF-FF-FF），LAN 上全部 devices 都收到；只有擁有 ${sc.gwA.ip} 嘅 <b>R1 G0/0</b> 會用 <b>unicast ARP reply</b> 回覆佢嘅 MAC <code>${sc.gwA.mac}</code>，PC A 將佢存入 <b>ARP cache</b>。Router <b>唔會 forward broadcast</b>，所以 ARP 永遠過唔到 router。`;
      if (Math.random() < 0.4) {
        return { kind: 'arp', text: `（🎯 Review Q46 款）PC A（ARP cache 係空）ping <b>R1 嘅另一個 interface G0/1 <code>${far.ip}</code></b>。PC A 發出嘅 ARP request 同結果：`,
          fields,
          why: `${far.ip} 同 PC A <b>唔係同一個 network</b>（就算係同一部 router 都唔算 local！）→ PC A 要經 <b>default gateway</b> → ARP 問嘅係 <b>default gateway ${sc.gwA.ip}</b>，攞到嘅係 <b>R1 G0/0（近 PC A 嗰邊）</b> 嘅 MAC，唔係 G0/1 嘅 MAC。${tail}` };
      }
      return { kind: 'arp', text: `PC A（ARP cache 係空）想 ping <b>PC B <code>${sc.pcB.ifs[0].ip}</code></b>。PC A 第一步發出嘅 ARP request 同結果：`,
        fields,
        why: `PC A 用 subnet mask 比較：PC B 嘅 network 部分唔同 → 目的地喺<b>另一個 network</b> → frame 要交俾 <b>default gateway</b>，所以 ARP 搵嘅係 <b>default gateway ${sc.gwA.ip}</b> 嘅 MAC（唔係 PC B 嘅 MAC！）。${tail}` };
    }
    const reply = kind === 'reply';
    const seg = rnd(sc.k + 1);
    const [l, r] = segEnds(sc, seg);
    const src = reply ? r : l; const dst = reply ? l : r;
    const ans = reply
      ? { sip: sc.pcB.ifs[0].ip, dip: sc.pcA.ifs[0].ip, smac: src.mac, dmac: dst.mac }
      : { sip: sc.pcA.ifs[0].ip, dip: sc.pcB.ifs[0].ip, smac: src.mac, dmac: dst.mac };
    const srcDev = ownerOf(sc, src); const dstDev = ownerOf(sc, dst);
    const segName = `${ownerOf(sc, l).name} ↔ ${ownerOf(sc, r).name}`;
    return { kind: 'frame', reply, seg, text: `${reply ? 'PC B 回覆（echo reply）俾 PC A' : 'PC A ping PC B（echo request）'}。當個 frame 喺 <b>Link ${seg + 1}（${segName}）</b>上面傳送時：`,
      fields: ans,
      why: `• <b>IP（Layer 3）由頭到尾唔變</b>：source = ${reply ? 'PC B' : 'PC A'}，destination = ${reply ? 'PC A' : 'PC B'}。<br>• <b>MAC（Layer 2）每一個 hop 都換</b>：source MAC = 而家<b>送出</b>嗰個 interface（${srcDev.name} ${src.mac}），destination MAC = 呢條 link 另一邊<b>接收</b>嗰個 interface（${dstDev.name} ${dst.mac}）。<br>• Router 收到 frame → de-encapsulate → 睇 destination IP 查 routing table → 再 encapsulate 新 frame（換 source + destination MAC）。Switch 唔會改任何 address。` };
  }

  function hopOptions(sc) {
    const ips = []; const macs = [];
    sc.devices.forEach((d) => d.ifs.forEach((f) => { ips.push(f.ip); macs.push(f.mac); }));
    macs.push(BCAST_MAC);
    return { ips, macs };
  }

  // PC A ── SW ── R1 ── … ── Rk ── SW ── PC B ; interface IP/MAC printed next to each interface
  function renderHop(sc) {
    const step = 250; const y = 150; const x0 = 80;
    const xs = []; for (let i = 0; i <= sc.k + 1; i++) xs.push(x0 + step * i);
    const W = xs[sc.k + 1] + 80; const H = 300;
    let svg = `<svg class="topo hop" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${G.DEFS}`;
    for (let s = 0; s <= sc.k; s++) {
      const x1 = xs[s]; const x2 = xs[s + 1]; const mx = (x1 + x2) / 2;
      const hl = sc.q && sc.q.kind === 'frame' && sc.q.seg === s;
      svg += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${hl ? '#f59e0b' : '#8a1c1c'}" stroke-width="${hl ? 8 : 2.6}" stroke-linecap="round"/>`;
      if (s === 0 || s === sc.k) svg += icon('switch', mx, y + 4, 0.7);
      svg += `<rect x="${mx - 32}" y="${y + 28}" width="64" height="20" rx="10" fill="${hl ? '#fde68a' : '#eef2ff'}" stroke="${hl ? '#f59e0b' : '#c7d2fe'}"/>` + txt(mx, y + 43, `Link ${s + 1}`, 'seg-label');
      svg += txt(mx, y + 68, sc.nets[s], 'net-label');
    }
    sc.devices.forEach((d, i) => {
      const x = xs[i];
      if (d.t === 'pc') {
        svg += icon('pc', x, y, 1.15) + txt(x, y - 34, d.name, 'tag-label small');
        const f = d.ifs[0];
        svg += txt(x, y + 44, f.ip, 'ip-label') + txt(x, y + 60, f.mac, 'mac-label') + txt(x, y + 76, `GW ${d.gw}`, 'port-label');
      } else {
        svg += icon('router', x, y, 1) + txt(x, y + 44, d.name, 'tag-label small');
        d.ifs.forEach((f, j) => {
          const lx = j === 0 ? x - 10 : x + 10; const an = j === 0 ? 'end' : 'start';
          svg += txt(lx, y - 62, f.name, 'port-label', an) + txt(lx, y - 46, f.ip, 'ip-label', an) + txt(lx, y - 30, f.mac, 'mac-label', an);
        });
      }
    });
    return svg + '</svg>';
  }

  // ======================================================================= ASSIGN trainer
  // Topology: 1–3 routers in a chain joined by serial links; each router has 1–2 LANs (switch + 2 PCs).
  function newAssign(mode) {
    const k = 1 + rnd(3);
    const lanCounts = []; let lans = 0;
    for (let r = 0; r < k; r++) { const c = k === 1 ? 2 : (Math.random() < 0.45 ? 2 : 1); lanCounts.push(c); lans += c; }
    const segs = []; // {type:'lan'|'wan', router(s), name}
    const routers = [];
    for (let r = 0; r < k; r++) routers.push({ id: 'R' + (r + 1), name: 'R' + (r + 1), ifs: [] });
    let pcN = 1;
    // walk left→right: R1 LANs, R1–R2 link, R2 LANs, … (the professor assigns in the order he walks the diagram)
    for (let r = 0; r < k; r++) {
      for (let j = 0; j < lanCounts[r]; j++) {
        const seg = { type: 'lan', name: `LAN ${segs.filter((s) => s.type === 'lan').length + 1}`, router: r, port: `G0/${j}`, pcs: [`PC${pcN++}`, `PC${pcN++}`], side: j === 0 ? -1 : 1 };
        segs.push(seg);
      }
      if (r < k - 1) segs.push({ type: 'wan', name: `R${r + 1}–R${r + 2} link`, router: r, other: r + 1, port: 'S0/0/0', port2: 'S0/0/1' });
    }
    const need = segs.length;
    let plan;
    if (mode === 'classful') {
      const base = pick(['192.168.1', '192.168.10', '200.10.1', '192.168.100']);
      const [a, b, c] = base.split('.').map(Number);
      plan = { mode, start: `${a}.${b}.${c}.0`, prefix: 24, nets: segs.map((_, i) => `${a}.${b}.${c + i}.0`) };
    } else {
      const base = pick(['192.168.10.0', '200.1.1.0', '192.168.5.0', '210.15.22.0', '192.5.12.0']);
      const n = S.log2ceil(need);
      const prefix = 24 + n; const block = 2 ** (8 - n);
      const b = S.toInt(base);
      plan = { mode, start: base, prefix, bits: n, block, nets: segs.map((_, i) => S.toStr(b + i * block)) };
    }
    segs.forEach((s, i) => { s.net = plan.nets[i]; });
    return { k, segs, routers, lanCounts, plan, need };
  }

  // model answer: router interface = first usable; PCs next; WAN: left router first usable, right router second
  function assignModel(sc) {
    const p = sc.plan.prefix;
    const out = {};
    sc.segs.forEach((s, i) => {
      const net = S.toInt(s.net);
      out[`net${i}`] = s.net;
      if (s.type === 'lan') {
        out[`r${i}`] = S.toStr(net + 1);
        s.pcs.forEach((pc, j) => { out[`pc${i}_${j}`] = S.toStr(net + 2 + j); out[`gw${i}_${j}`] = S.toStr(net + 1); out[`m${i}_${j}`] = S.maskStr(p); });
      } else {
        out[`r${i}`] = S.toStr(net + 1); out[`r${i}b`] = S.toStr(net + 2);
      }
    });
    return out;
  }

  // flexible checker: any valid assignment is accepted (distinct subnets, addresses inside, not network/broadcast, unique, right gateway)
  function assignCheck(sc, vals) {
    const p = sc.plan.prefix;
    const res = {}; const used = new Map();
    const errs = [];
    const segNet = {};
    const allowedNets = new Set(sc.plan.mode === 'classful' ? null : (() => {
      const list = []; const b = S.toInt(sc.plan.start); for (let i = 0; i < 2 ** sc.plan.bits; i++) list.push(S.toStr(b + i * sc.plan.block)); return list;
    })());
    const seenNets = new Set();
    sc.segs.forEach((s, i) => {
      const key = `net${i}`; const v = S.parseIp(vals[key]);
      let ok = v != null && S.netOf(v, p) === v;
      if (ok && sc.plan.mode === 'classful') { const st = S.toInt(sc.plan.start); ok = Math.floor(v / 16777216) === Math.floor(st / 16777216) && Math.floor(v / 65536) % 256 === Math.floor(st / 65536) % 256; }
      if (ok && sc.plan.mode !== 'classful') ok = allowedNets.has(S.toStr(v));
      if (ok && seenNets.has(v)) { ok = false; errs.push(`${s.name}：network ${vals[key]} 重複用咗（每個 broadcast domain 要獨立 network）`); }
      if (ok) seenNets.add(v);
      res[key] = ok; segNet[i] = ok ? v : null;
    });
    const hostOk = (i, key, label) => {
      const v = S.parseIp(vals[key]); const net = segNet[i];
      let ok = v != null && net != null && S.netOf(v, p) === net && v !== net && v !== S.bcastOf(net, p);
      if (ok && used.has(v)) { ok = false; errs.push(`${label}：${vals[key]} 同 ${used.get(v)} 重複`); }
      if (ok) used.set(v, label);
      res[key] = ok; return ok ? v : null;
    };
    sc.segs.forEach((s, i) => {
      if (s.type === 'lan') {
        const rIp = hostOk(i, `r${i}`, `R${s.router + 1} ${s.port}`);
        s.pcs.forEach((pc, j) => {
          hostOk(i, `pc${i}_${j}`, pc);
          res[`m${i}_${j}`] = S.parseMask(vals[`m${i}_${j}`]) === p;
          const g = S.parseIp(vals[`gw${i}_${j}`]);
          res[`gw${i}_${j}`] = g != null && rIp != null && g === rIp;
        });
      } else {
        hostOk(i, `r${i}`, `R${s.router + 1} ${s.port}`);
        hostOk(i, `r${i}b`, `R${s.other + 1} ${s.port2}`);
      }
    });
    return { res, errs, all: Object.values(res).every(Boolean) };
  }

  function renderAssign(sc, model) {
    const step = 300; const W = 400 + step * (sc.k - 1); const H = 510; const yR = 250;
    let svg = `<svg class="topo assign" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${G.DEFS}`;
    const rx = (r) => 150 + r * step;
    sc.segs.forEach((s, i) => {
      if (s.type === 'wan') {
        const x1 = rx(s.router) + 34; const x2 = rx(s.other) - 34;
        svg += serialPath(x1, yR, x2);
        svg += txt((x1 + x2) / 2, yR + 34, model ? `${s.net}/${sc.plan.prefix}` : s.name, 'net-label');
        svg += txt(x1 + 4, yR - 10, s.port, 'port-label', 'start') + txt(x2 - 4, yR - 10, s.port2, 'port-label', 'end');
        if (model) svg += txt(x1 + 4, yR + 18, '.' + model[`r${i}`].split('.').pop(), 'ip-label', 'start') + txt(x2 - 4, yR + 18, '.' + model[`r${i}b`].split('.').pop(), 'ip-label', 'end');
      } else {
        const x = rx(s.router) + (sc.lanCounts[s.router] === 2 ? s.side * 60 : 0);
        const ySw = s.side < 0 || sc.lanCounts[s.router] === 1 ? yR - 110 : yR + 110;
        const up = ySw < yR;
        svg += `<line x1="${rx(s.router)}" y1="${yR}" x2="${x}" y2="${ySw}" stroke="#8a1c1c" stroke-width="2.4"/>`;
        svg += icon('switch', x, ySw, 0.8);
        const yPc = up ? ySw - 75 : ySw + 75;
        s.pcs.forEach((pc, j) => {
          const px = x + (j === 0 ? -55 : 55);
          svg += `<line x1="${x}" y1="${ySw}" x2="${px}" y2="${yPc}" stroke="#8a1c1c" stroke-width="2"/>`;
          svg += icon('pc', px, yPc, 0.9) + txt(px, yPc + (up ? -26 : 34), pc, 'node-label');
          if (model) svg += txt(px, yPc + (up ? -42 : 50), '.' + model[`pc${i}_${j}`].split('.').pop(), 'ip-label');
        });
        svg += txt(x + 48, ySw + (up ? 4 : 4), model ? `${s.net}/${sc.plan.prefix}` : s.name, 'net-label', 'start');
        const mx = (rx(s.router) + x) / 2; const my = (yR + ySw) / 2;
        svg += txt(mx + (s.side < 0 && sc.lanCounts[s.router] === 2 ? -8 : 8), my, s.port, 'port-label', s.side < 0 && sc.lanCounts[s.router] === 2 ? 'end' : 'start');
        if (model) svg += txt(mx + (s.side < 0 && sc.lanCounts[s.router] === 2 ? -8 : 8), my + 16, '.' + model[`r${i}`].split('.').pop(), 'ip-label', s.side < 0 && sc.lanCounts[s.router] === 2 ? 'end' : 'start');
      }
    });
    sc.routers.forEach((r, i) => { svg += icon('router', rx(i), yR, 1.05) + txt(rx(i), yR + 44, r.name, 'tag-label small'); });
    return svg + '</svg>';
  }

  window.Trainers = { newHop, newHopQuestion, hopOptions, renderHop, BCAST_MAC, newAssign, assignModel, assignCheck, renderAssign };
})();
