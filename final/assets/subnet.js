/* IPv4 + subnetting engine and random question generators for the ISOM3180 final trainer.
   Exposes window.Subnet. Follows Dr. Dias's conventions (Module 6 slides + subnet question bank):
   - number of subnets = 2^n (n = bits borrowed; subnet 0 and the all-ones subnet are both usable)
   - usable hosts per subnet = 2^h − 2 (all-0s host = network address, all-1s host = broadcast address)
   - bits are always borrowed from the LEFT of the host portion; N + S + H = 32 */
(function () {
  'use strict';

  // ---------------------------------------------------------------- basic IPv4 helpers
  const toInt = (ip) => ip.split('.').reduce((a, o) => a * 256 + Number(o), 0);
  const toStr = (n) => [Math.floor(n / 16777216) % 256, Math.floor(n / 65536) % 256, Math.floor(n / 256) % 256, n % 256].join('.');
  const maskInt = (p) => (p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0);
  const maskStr = (p) => toStr(maskInt(p));
  const netOf = (ip, p) => (ip & maskInt(p)) >>> 0;
  const bcastOf = (ip, p) => (netOf(ip, p) | (~maskInt(p) >>> 0)) >>> 0;
  const hostsOf = (p) => (p >= 31 ? 0 : 2 ** (32 - p) - 2);
  const fmt = (n) => n.toLocaleString('en-US');
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[rnd(a.length)];
  const between = (lo, hi) => lo + rnd(hi - lo + 1);
  const log2ceil = (x) => { let n = 0; while (2 ** n < x) n++; return n; };

  function parseIp(s) {
    const t = String(s || '').trim().replace(/\s+/g, '').replace(/^\//, '');
    if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(t)) return null;
    const parts = t.split('.').map(Number);
    if (parts.some((x) => x > 255)) return null;
    return toInt(t);
  }
  // mask answers may be typed as 255.255.255.224 or /27
  function parseMask(s) {
    const t = String(s || '').trim().replace(/\s+/g, '');
    const m = /^\/?(\d{1,2})$/.exec(t);
    if (m && Number(m[1]) <= 32) return Number(m[1]);
    const v = parseIp(t);
    if (v == null) return null;
    for (let p = 0; p <= 32; p++) if (maskInt(p) === v) return p;
    return null;
  }
  const num = (s) => { const t = String(s || '').replace(/[,\s]/g, ''); return /^\d+$/.test(t) ? Number(t) : null; };

  // Classful information. Class A shown as 1–126 (0 reserved, 127 = loopback, still "Class A range").
  function classOf(ipInt) {
    const o = Math.floor(ipInt / 16777216);
    if (o === 0) return { cls: 'A', prefix: 8, note: '0.x.x.x 保留（reserved）' };
    if (o === 127) return { cls: 'A', prefix: 8, note: '127.x.x.x = loopback（Class A range，但保留做 loopback testing）' };
    if (o < 128) return { cls: 'A', prefix: 8, bits: '0' };
    if (o < 192) return { cls: 'B', prefix: 16, bits: '10' };
    if (o < 224) return { cls: 'C', prefix: 24, bits: '110' };
    if (o < 240) return { cls: 'D', prefix: null, bits: '1110', note: 'Class D = multicast（冇 network / host 之分）' };
    return { cls: 'E', prefix: null, bits: '1111', note: 'Class E = experimental（保留）' };
  }
  function isPrivate(ipInt) {
    return (ipInt >= toInt('10.0.0.0') && ipInt <= toInt('10.255.255.255')) ||
      (ipInt >= toInt('172.16.0.0') && ipInt <= toInt('172.31.255.255')) ||
      (ipInt >= toInt('192.168.0.0') && ipInt <= toInt('192.168.255.255'));
  }
  const NH = (cls) => ({ A: 'N.H.H.H', B: 'N.N.H.H', C: 'N.N.N.H' }[cls] || '—');

  // 32-bit binary view coloured as N (classful network) / S (borrowed subnet bits) / H (host)
  function bitsHtml(ipInt, classPrefix, prefix) {
    let out = '<span class="bits">';
    for (let i = 0; i < 32; i++) {
      const b = Math.floor(ipInt / 2 ** (31 - i)) % 2;
      const kind = i < classPrefix ? 'n' : i < prefix ? 's' : 'h';
      out += `<b class="b${kind}">${b}</b>`;
      if (i % 8 === 7 && i < 31) out += '<i>.</i>';
    }
    return out + '</span>';
  }
  const LEGEND = '<span class="bits-legend"><b class="bn">N</b> network <b class="bs">S</b> subnet（borrowed）<b class="bh">H</b> host</span>';

  // Full description used by the free calculator
  function describe(ipInt, prefix) {
    const c = classOf(ipInt);
    const net = netOf(ipInt, prefix); const bc = bcastOf(ipInt, prefix);
    const borrowed = c.prefix != null ? prefix - c.prefix : null;
    return {
      cls: c, net, bc, first: prefix >= 31 ? null : net + 1, last: prefix >= 31 ? null : bc - 1,
      hosts: hostsOf(prefix), borrowed, subnets: borrowed != null && borrowed >= 0 ? 2 ** borrowed : null,
      block: 2 ** (32 - prefix), privateAddr: isPrivate(ipInt),
    };
  }

  // the octet in which the subnet/host boundary falls, and its "block size" (magic number)
  function interestingOctet(prefix) {
    const idx = Math.min(3, Math.floor((prefix - 1) / 8)); // 0-based octet containing the last network bit
    const bitsInOctet = prefix - idx * 8;
    const block = 2 ** (8 - bitsInOctet);
    return { idx, block, maskVal: 256 - block };
  }

  // ---------------------------------------------------------------- random network generators
  function randomClassNetwork(cls) {
    if (cls === 'A') { const o = pick([10, 10, 28, 44, 61, 100, 115]); return toInt(`${o}.0.0.0`); }
    if (cls === 'B') { const o = pick([130, 131, 150, 172, 172, 178, 160, 189]); const o2 = o === 172 ? between(16, 31) : between(0, 255); return toInt(`${o}.${o2}.0.0`); }
    const o = pick([192, 192, 192, 200, 201, 210, 220, 197]); const o2 = o === 192 ? 168 : between(1, 254); return toInt(`${o}.${o2}.${between(0, 255)}.0`);
  }
  const randomClass = (weights) => pick(weights || ['C', 'C', 'C', 'B', 'B', 'A']);
  const maxBorrow = { A: 22, B: 14, C: 6 };
  const classPrefix = { A: 8, B: 16, C: 24 };

  // ---------------------------------------------------------------- answer checkers
  const chk = {
    ip: (ans) => (input) => parseIp(input) === ans,
    mask: (p) => (input) => parseMask(input) === p,
    num: (ans) => (input) => num(input) === ans,
    text: (ans) => (input) => String(input || '').trim().toUpperCase() === String(ans).toUpperCase(),
  };
  const F = (key, label, answer, accept, opts) => Object.assign({ key, label, answer: String(answer), accept }, opts || {});

  // professor-style step header
  const step = (n, html) => `<div class="sstep"><span class="sn">${n}</span><div>${html}</div></div>`;

  // ---------------------------------------------------------------- question types
  const TYPES = {};

  // 1. classful basics: class, default mask, network, broadcast, usable hosts
  TYPES.classful = {
    title: 'Classful 基本：Class / default mask / network / broadcast',
    gen() {
      const cls = randomClass(['A', 'B', 'B', 'C', 'C', 'C']);
      const net = randomClassNetwork(cls);
      const p = classPrefix[cls];
      const ip = net + between(1, 2 ** (32 - p) - 2);
      const d = describe(ip, p);
      return {
        prompt: `Host IP address <code>${toStr(ip)}</code>，用 <b>default subnet mask</b>（classful，冇 subnetting）。`,
        fields: [
          F('cls', 'Class（A / B / C）', cls, chk.text(cls), { w: 'xs' }),
          F('mask', 'Default subnet mask', maskStr(p), chk.mask(p)),
          F('net', 'Network address', toStr(d.net), chk.ip(d.net)),
          F('bc', 'Broadcast address', toStr(d.bc), chk.ip(d.bc)),
          F('hosts', 'Usable hosts per network', fmt(d.hosts), chk.num(d.hosts)),
        ],
        solution: [
          step(1, `第一個 octet = <b>${toStr(ip).split('.')[0]}</b> → <b>Class ${cls}</b>（A: 1–126、B: 128–191、C: 192–223）→ <b>${NH(cls)}</b>`),
          step(2, `Default mask：N 部分全 1 → <code>${maskStr(p)}</code>（/${p}）`),
          step(3, `<b>Network address</b> = H 部分全部變 0 → <code>${toStr(d.net)}</code>`),
          step(4, `<b>Broadcast address</b> = H 部分全部變 1（255）→ <code>${toStr(d.bc)}</code>`),
          step(5, `Usable hosts = 2<sup>${32 - p}</sup> − 2 = <b>${fmt(d.hosts)}</b>（減 network + broadcast）`),
          `<div class="bitbox">${bitsHtml(ip, p, p)}${LEGEND}</div>`,
        ].join(''),
      };
    },
  };

  // 2. borrow n bits → mask, prefix, number of subnets, hosts per subnet
  TYPES.borrow = {
    title: 'Borrow n bits → 新 subnet mask、subnets 數、hosts 數',
    gen() {
      const cls = randomClass();
      const net = randomClassNetwork(cls);
      const cp = classPrefix[cls];
      const n = cls === 'C' ? between(1, 6) : cls === 'B' ? between(2, 12) : between(3, 20);
      const p = cp + n; const h = 32 - p;
      return {
        prompt: `Network <code>${toStr(net)}</code>，<b>borrow ${n} bits</b> 做 subnet。`,
        fields: [
          F('mask', 'New subnet mask', maskStr(p), chk.mask(p)),
          F('prefix', 'Slash format（/?）', '/' + p, chk.mask(p), { w: 'xs' }),
          F('subnets', 'Number of subnets', fmt(2 ** n), chk.num(2 ** n)),
          F('hosts', 'Usable hosts per subnet', fmt(hostsOf(p)), chk.num(hostsOf(p))),
        ],
        solution: [
          step(1, `${toStr(net).split('.')[0]} → Class ${cls} → <b>${NH(cls)}</b>，原本 H = ${32 - cp} bits`),
          step(2, `由<b>左邊</b> borrow ${n} 個 H bits 變 S：N + S = ${cp} + ${n} = <b>${p}</b> 個 1 → <code>${maskStr(p)}</code>（<b>/${p}</b>）`),
          step(3, `Subnets = 2<sup>n</sup> = 2<sup>${n}</sup> = <b>${fmt(2 ** n)}</b>`),
          step(4, `剩低 H = 32 − ${p} = ${h} bits → usable hosts = 2<sup>${h}</sup> − 2 = <b>${fmt(hostsOf(p))}</b>`),
          `<div class="bitbox">${bitsHtml(net, cp, p)}${LEGEND}</div>`,
        ].join(''),
      };
    },
  };

  // 3. which subnet does a host belong to (network / broadcast / host range)
  TYPES.which = {
    title: '個 host 屬於邊個 subnet？（network / broadcast / range）',
    gen() {
      const cls = randomClass(['C', 'C', 'C', 'B', 'B']);
      const cp = classPrefix[cls];
      const n = cls === 'C' ? between(2, 6) : between(2, 14);
      const p = cp + n;
      const base = randomClassNetwork(cls);
      let ip;
      do { ip = base + between(1, 2 ** (32 - cp) - 2); } while (ip === netOf(ip, p) || ip === bcastOf(ip, p));
      const d = describe(ip, p);
      const io = interestingOctet(p);
      const octets = toStr(ip).split('.').map(Number);
      const v = octets[io.idx];
      const blockStart = Math.floor(v / io.block) * io.block;
      return {
        prompt: `Host <code>${toStr(ip)}</code>，subnet mask <code>${maskStr(p)}</code>（/${p}）。`,
        fields: [
          F('net', 'Subnet（network）address', toStr(d.net), chk.ip(d.net)),
          F('bc', 'Broadcast address', toStr(d.bc), chk.ip(d.bc)),
          F('first', 'First usable host', toStr(d.first), chk.ip(d.first)),
          F('last', 'Last usable host', toStr(d.last), chk.ip(d.last)),
        ],
        solution: [
          step(1, `Mask /${p}：第 ${io.idx + 1} 個 octet = <b>${io.maskVal}</b> → block size（每個 subnet 跳幾多）= 256 − ${io.maskVal} = <b>${io.block}</b>`),
          step(2, `第 ${io.idx + 1} 個 octet 嘅值 = ${v}；${v} 落喺 <b>${blockStart}</b> 至 <b>${blockStart + io.block - 1}</b> 嗰格（${io.block} 嘅倍數）`),
          step(3, `<b>ANDing</b>（IP AND mask）→ subnet address <code>${toStr(d.net)}</code>`),
          step(4, `下一個 subnet − 1 = broadcast <code>${toStr(d.bc)}</code>；host range = <code>${toStr(d.first)}</code> – <code>${toStr(d.last)}</code>`),
          `<div class="bitbox"><div>IP&nbsp;&nbsp;&nbsp;: ${bitsHtml(ip, cp, p)}</div><div>Mask : ${bitsHtml(maskInt(p), cp, p)}</div><div>AND&nbsp;: ${bitsHtml(d.net, cp, p)}</div>${LEGEND}</div>`,
        ].join(''),
      };
    },
  };

  // 4. full subnet table like the M6 supplementary / subnet question bank Q5–Q7
  TYPES.table = {
    title: '寫 subnet table（S.N# / network / host range / broadcast）',
    gen() {
      const cls = randomClass(['C', 'C', 'B', 'B', 'B']);
      const cp = classPrefix[cls];
      const n = cls === 'C' ? between(2, 5) : pick([3, 4, 5, 6, 8, 9, 10, 11]);
      const p = cp + n;
      const net = randomClassNetwork(cls);
      const rows = Math.min(2 ** n, 6);
      const block = 2 ** (32 - p);
      const fields = [];
      const sol = [];
      for (let i = 0; i < rows; i++) {
        const sn = net + i * block; const bc = sn + block - 1;
        fields.push(F(`n${i}`, `#${i} network`, toStr(sn), chk.ip(sn), { row: i, col: 0 }));
        fields.push(F(`f${i}`, `#${i} first host`, toStr(sn + 1), chk.ip(sn + 1), { row: i, col: 1 }));
        fields.push(F(`l${i}`, `#${i} last host`, toStr(bc - 1), chk.ip(bc - 1), { row: i, col: 2 }));
        fields.push(F(`b${i}`, `#${i} broadcast`, toStr(bc), chk.ip(bc), { row: i, col: 3 }));
        sol.push(`<tr><td>${i}</td><td>${toStr(sn)}</td><td>${toStr(sn + 1)} – ${toStr(bc - 1)}</td><td>${toStr(bc)}</td></tr>`);
      }
      const io = interestingOctet(p);
      return {
        table: true, rows,
        prompt: `Network <code>${toStr(net)}</code>，<b>borrow ${n} bits</b>。寫出 subnet number 0 至 ${rows - 1}。`,
        fields,
        solution: [
          step(1, `Class ${cls}（${NH(cls)}）+ borrow ${n} → /${p}，mask <code>${maskStr(p)}</code>；subnets = 2<sup>${n}</sup> = ${fmt(2 ** n)}；hosts = 2<sup>${32 - p}</sup> − 2 = ${fmt(hostsOf(p))}`),
          step(2, `Block size：第 ${io.idx + 1} 個 octet 每次加 <b>${io.block}</b>${io.idx < 3 ? `（即每個 subnet 有 ${fmt(block)} 個 addresses，跨過第 4 個 octet）` : ''}`),
          step(3, '每行：<b>network</b> = S 位填號碼、H 全 0；<b>broadcast</b> = H 全 1 = 下一個 network − 1；host range = network + 1 至 broadcast − 1'),
          `<div class="table-wrap"><table class="mini"><tr><th>S.N#</th><th>Network address</th><th>Host range</th><th>Broadcast</th></tr>${sol.join('')}</table></div>`,
        ].join(''),
      };
    },
  };

  // 5. need X subnets, maximise hosts → borrow the minimum bits
  TYPES.needSubnets = {
    title: '要 X 個 subnets（maximize hosts）→ 揀 mask',
    gen() {
      const cls = randomClass(['C', 'C', 'B', 'B', 'A']);
      const cp = classPrefix[cls];
      const max = cls === 'C' ? 50 : cls === 'B' ? 1000 : 3000;
      let need; do { need = between(3, max); } while (2 ** log2ceil(need) === need && Math.random() < 0.6);
      const n = log2ceil(need);
      if (n > maxBorrow[cls]) return TYPES.needSubnets.gen();
      const p = cp + n; const net = randomClassNetwork(cls);
      return {
        prompt: `用 network <code>${toStr(net)}</code>，需要 <b>${fmt(need)} 個 subnets</b>，而每個 subnet 嘅 hosts 要<b>越多越好</b>（maximize the number of hosts per subnet）。`,
        fields: [
          F('bits', 'Bits to borrow', n, chk.num(n), { w: 'xs' }),
          F('mask', 'Subnet mask', maskStr(p), chk.mask(p)),
          F('subnets', 'Subnets created', fmt(2 ** n), chk.num(2 ** n)),
          F('hosts', 'Usable hosts per subnet', fmt(hostsOf(p)), chk.num(hostsOf(p))),
        ],
        solution: [
          step(1, `Maximize hosts ⇒ borrow <b>最少</b> bits：搵最細 n 令 2<sup>n</sup> ≥ ${fmt(need)} → 2<sup>${n - 1}</sup> = ${fmt(2 ** (n - 1))} 唔夠、2<sup>${n}</sup> = <b>${fmt(2 ** n)}</b> 夠 → <b>n = ${n}</b>`),
          step(2, `Class ${cls} default /${cp} + ${n} = <b>/${p}</b> → <code>${maskStr(p)}</code>`),
          step(3, `剩 H = ${32 - p} bits → 2<sup>${32 - p}</sup> − 2 = <b>${fmt(hostsOf(p))}</b> hosts / subnet`),
        ].join(''),
      };
    },
  };

  // 6. need Y hosts per subnet, fewest wasted addresses
  TYPES.needHosts = {
    title: '每個 subnet 要 Y 個 hosts（fewest unused）→ 揀 mask',
    gen() {
      const cls = randomClass(['C', 'C', 'C', 'B', 'B']);
      const cp = classPrefix[cls];
      const hb = cls === 'C' ? between(2, 7) : between(2, 14);
      const lo = 2 ** (hb - 1) - 2 + 1; const hi = 2 ** hb - 2;
      const need = hb === 2 ? 2 : between(Math.max(lo, 1), hi);
      const p = 32 - hb; const n = p - cp; const net = randomClassNetwork(cls);
      const p2p = need === 2;
      return {
        prompt: p2p
          ? `Network <code>${toStr(net)}</code>。要為兩部 router 之間嘅 <b>point-to-point（serial）link</b> 起一個 subnet，要<b>浪費最少 addresses</b>。`
          : `Network <code>${toStr(net)}</code>。每個 subnet 最多要 <b>${fmt(need)} 個 hosts</b>，揀一個 mask 令每個 subnet <b>浪費最少 addresses</b>（fewest unused addresses）。`,
        fields: [
          F('hbits', 'Host bits needed (h)', hb, chk.num(hb), { w: 'xs' }),
          F('mask', 'Subnet mask', maskStr(p), chk.mask(p)),
          F('hosts', 'Usable hosts per subnet', fmt(hostsOf(p)), chk.num(hostsOf(p))),
          F('subnets', `Subnets created（borrow ${'n'}）`, fmt(2 ** n), chk.num(2 ** n)),
        ],
        solution: [
          step(1, `搵最細 h 令 2<sup>h</sup> − 2 ≥ ${fmt(need)}${p2p ? '（point-to-point 只需要 2 個 addresses：兩邊 router interface）' : ''}：2<sup>${hb - 1}</sup> − 2 = ${fmt(Math.max(0, 2 ** (hb - 1) - 2))} 唔夠，2<sup>${hb}</sup> − 2 = <b>${fmt(hostsOf(p))}</b> 夠 → <b>h = ${hb}</b>`),
          step(2, `Mask = 32 − ${hb} = <b>/${p}</b> → <code>${maskStr(p)}</code>`),
          step(3, `Borrowed n = ${p} − ${cp} = ${n} → subnets = 2<sup>${n}</sup> = <b>${fmt(2 ** n)}</b>`),
          p2p ? step(4, '🗣️ Review Q41：point-to-point link → <b>255.255.255.252（/30）</b>，2 個 usable，最少浪費。') : '',
        ].join(''),
      };
    },
  };

  // 7. min and max bits to borrow for X subnets AND Y hosts (subnet bank Q2 / Q3)
  TYPES.minmax = {
    title: 'Minimum / maximum bits to borrow（X subnets + Y hosts）',
    gen() {
      for (;;) {
        const cls = pick(['B', 'B', 'C', 'A']);
        const cp = classPrefix[cls]; const H = 32 - cp;
        const subnets = cls === 'C' ? between(2, 20) : cls === 'B' ? between(10, 300) : between(100, 5000);
        const hosts = cls === 'C' ? between(2, 60) : cls === 'B' ? between(20, 1000) : between(100, 20000);
        const minB = log2ceil(subnets); const hBits = log2ceil(hosts + 2); const maxB = H - hBits;
        if (minB > maxB || maxB - minB > 4) continue;
        const net = randomClassNetwork(cls);
        return {
          prompt: `Network <code>${toStr(net)}</code>，要最多 <b>${fmt(subnets)} 個 subnets</b>，每個 subnet 最多 <b>${fmt(hosts)} 個 hosts</b>，全部用同一個 mask。最少同最多可以 borrow 幾多 bits？`,
          fields: [
            F('min', 'Minimum bits to borrow', minB, chk.num(minB), { w: 'xs' }),
            F('maskMin', 'Mask with minimum bits', maskStr(cp + minB), chk.mask(cp + minB)),
            F('max', 'Maximum bits to borrow', maxB, chk.num(maxB), { w: 'xs' }),
            F('maskMax', 'Mask with maximum bits', maskStr(cp + maxB), chk.mask(cp + maxB)),
          ],
          solution: [
            step(1, `Class ${cls}（${NH(cls)}）：可用 H bits = ${H}`),
            step(2, `<b>Minimum</b>（夠 subnets 就得）：2<sup>n</sup> ≥ ${fmt(subnets)} → n = <b>${minB}</b>（2<sup>${minB}</sup> = ${fmt(2 ** minB)}）→ /${cp + minB}，剩 ${H - minB} H bits → ${fmt(hostsOf(cp + minB))} hosts ✔`),
            step(3, `<b>Maximum</b>（要留夠 H bits 俾 hosts）：2<sup>h</sup> − 2 ≥ ${fmt(hosts)} → h = ${hBits}（${fmt(2 ** hBits - 2)} hosts）→ 最多 borrow ${H} − ${hBits} = <b>${maxB}</b> → /${cp + maxB}，subnets = 2<sup>${maxB}</sup> = ${fmt(2 ** maxB)} ✔`),
            step(4, `所以 ${minB} 至 ${maxB} bits 都 OK；borrow ${maxB + 1} bits 就只剩 ${hBits - 1} H bits = ${fmt(2 ** (hBits - 1) - 2)} hosts ✘ 唔夠。`),
          ].join(''),
        };
      }
    },
  };

  // 8. valid host configuration (MC) — professor: check default gateway first, then mask, then IP
  TYPES.validHost = {
    title: '邊個 host configuration 啱？（MC，教授次序：gateway → mask → IP）',
    mc: true,
    gen() {
      const p = pick([26, 27, 28, 29]);
      const base = randomClassNetwork('C');
      const block = 2 ** (32 - p);
      const k = between(1, 2 ** (p - 24) - 2);
      const net = base + k * block; const bc = net + block - 1;
      const gw = net + 1;
      const good = between(net + 2, bc - 1);
      const wrongMask = p === 26 ? 24 : p - 1;
      const outside = bc + between(2, 6);
      const opts = [
        { ip: good, p, gw, ok: true },
        { ip: between(net + 2, bc - 1), p: wrongMask, gw, why: 'subnet mask 錯' },
        { ip: between(net + 2, bc - 1), p, gw: gw + block, why: 'default gateway 唔係呢個 LAN 嘅 router interface' },
        { ip: bc, p, gw, why: `IP 係 broadcast address（${toStr(bc)}）` },
        { ip: outside, p, gw, why: `IP 唔喺 ${toStr(net)}/${p} 範圍入面` },
        { ip: net, p, gw, why: `IP 係 network address（${toStr(net)}）` },
      ];
      const chosen = [opts[0]].concat(opts.slice(1).sort(() => Math.random() - 0.5).slice(0, 3)).sort(() => Math.random() - 0.5);
      const answer = chosen.findIndex((o) => o.ok);
      return {
        mc: true,
        prompt: `Router 嘅 LAN interface（host 嘅 default gateway）係 <code>${toStr(gw)}/${p}</code>。邊個係 host 嘅 <b>valid configuration</b>？`,
        options: chosen.map((o) => `IP ${toStr(o.ip)} · Mask ${maskStr(o.p)} · Gateway ${toStr(o.gw)}`),
        answer,
        solution: [
          step(1, `<b>先睇 default gateway</b>（最易）：一定要係 <code>${toStr(gw)}</code>`),
          step(2, `<b>再睇 mask</b>：/${p} = <code>${maskStr(p)}</code>`),
          step(3, `<b>最後睇 IP</b>：subnet ${toStr(net)} → usable ${toStr(net + 1)} – ${toStr(bc - 1)}，唔可以係 network / broadcast / gateway 本身`),
          '<ul>' + chosen.map((o, i) => `<li>${'ABCD'[i]}. ${o.ok ? '✅ 全部啱' : '❌ ' + o.why}</li>`).join('') + '</ul>',
        ].join(''),
      };
    },
  };

  const ORDER = ['classful', 'borrow', 'which', 'needSubnets', 'needHosts', 'minmax', 'table', 'validHost'];

  window.Subnet = { toInt, toStr, maskInt, maskStr, netOf, bcastOf, hostsOf, parseIp, parseMask, classOf, isPrivate, describe,
    bitsHtml, LEGEND, NH, interestingOctet, TYPES, ORDER, fmt, rnd, pick, between, log2ceil };
})();
