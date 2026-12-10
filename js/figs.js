/* figs.js — semua diagram. FIG[id] = W => html (satu/lebih <svg>) */
(function (G) {
  'use strict';
  const E = G.ENG, f2 = E.f2;
  const FIG = G.FIG = {};
  let uid = 0;

  // pembuat struktur balok cepat
  function beam(o) {
    const nodes = {}, key = x => 'x' + String(x).replace('.', '_').replace('-', 'm');
    const add = x => { nodes[key(x)] = [x, 0]; return key(x); };
    const pts = [0, o.L]; (o.sup || []).forEach(s => pts.push(s[0])); (o.P || []).forEach(p => pts.push(p[0])); (o.W || []).forEach(w => pts.push(w[0], w[1]));
    (o.M || []).forEach(m => pts.push(m[0])); (o.h || []).forEach(x => pts.push(x)); (o.lab || []).forEach(l => pts.push(l[0])); (o.dims || []).forEach(d => pts.push(d[0], d[1]));
    [...new Set(pts)].sort((a, b) => a - b).forEach(add);
    const ks = Object.keys(nodes).sort((a, b) => nodes[a][0] - nodes[b][0]);
    const st = { nodes, members: [], supports: [], loads: [], dloads: [], moments: [], dims: [], labels: [], hinges: [], marks: [] };
    for (let i = 0; i < ks.length - 1; i++) st.members.push([ks[i], ks[i + 1]]);
    (o.sup || []).forEach(s => st.supports.push({ n: key(s[0]), t: s[1] }));
    (o.h || []).forEach(x => st.hinges.push(key(x)));
    (o.P || []).forEach(p => st.loads.push({ n: key(p[0]), fy: p[1] >= 0 ? -1 : 1, label: p[2], col: p[3] }));
    (o.W || []).forEach(w => st.dloads.push({ a: key(w[0]), b: key(w[1]), w1: w[2], w2: w[3], label: w[4] }));
    (o.M || []).forEach(m => st.moments.push({ n: key(m[0]), cw: m[1], label: m[2] }));
    (o.lab || []).forEach(l => st.labels.push({ n: key(l[0]), t: l[1], d: l[2] || [0, (o.sup || []).some(s => s[0] === l[0]) ? -12 : -12] }));
    (o.dims || []).forEach(d => st.dims.push({ a: [d[0], 0], b: [d[1], 0], label: d[2], off: o.dimOff ?? 48 }));
    (o.mk || []).forEach(m => st.marks.push({ p: [m[0], 0], label: m[1] }));
    if (!(o.P || []).length && !(o.W || []).length && !(o.M || []).length) st.loadsTop = false;
    return st;
  }
  G.beamStruct = beam;

  const wrap = (svgs, cap) => svgs.map(s => `<div class="svgbox">${s}</div>`).join('') + (cap ? `<p class="figcap">${cap}</p>` : '');
  const S = (st, W, o) => E.structSVG(st, W, o).svg;
  const P = (pts, W, o) => E.plotSVG(pts, W, Object.assign({ id: ++uid }, o)).svg;

  // kunci: titik penting pada garis pengaruh/diagram
  const pick = (pts, xs, dec) => xs.map(x => { let best = null; pts.forEach(p => { if (Math.abs(p[0] - x) < 1e-6) best = p; }); return best ? { x, y: best[1] } : null; }).filter(Boolean);

  // ---------- Fig: balok + GP ----------
  function beamIL(W, b, q, marks, title, extra) {
    const s = { L: b.L, supports: b.sup.map(s => ({ x: s[0], t: s[1] === 'fixedL' || s[1] === 'fixedR' ? 'fixed' : s[1] })), hinges: b.h || [] };
    const il = E.influence(s, q, 240);
    const mk = (marks || []).map(m => { const hit = il.filter(p => Math.abs(p[0] - m[0]) < 1e-6); const y = m[2] === 'L' ? hit[0] : m[2] === 'R' ? hit[hit.length - 1] : hit[0]; return y ? Object.assign({ x: m[0], y: y[1] }, m[3] || {}) : null; }).filter(Boolean);
    return [S(beam(b), W), P(il, W, Object.assign({ title, marks: mk, vlines: (b.vl || []) }, extra || {}))];
  }
  G.beamIL = beamIL;

  // ---------- Fig: balok + SFD + BMD (+ lendutan) ----------
  function beamDiag(W, b, opts) {
    opts = opts || {};
    const s = { L: b.L, supports: b.sup.map(x => ({ x: x[0], t: /fixed/.test(x[1]) ? 'fixed' : x[1] })), hinges: b.h || [], P: (b.P || []).map(p => ({ x: p[0], v: p[1] })), W: (b.W || []).map(w => ({ x1: w[0], x2: w[1], w1: w[2], w2: w[3] })), M: (b.M || []).map(m => ({ x: m[0], v: m[1] ? m[3] : -m[3] })), EI: b.EI };
    const r = E.solveBeam(s); if (r.unstable) return ['<p>struktur labil</p>'];
    const d = E.sampleVM(r, s), out = [S(beam(b), W)];
    const mkV = (opts.mV || []).map(m => ({ x: m[0], y: r.VM(m[0] + (m[1] || 0)).V, below: m[2] === 'b', above: m[2] === 'a' }));
    const mkM = (opts.mM || []).map(m => ({ x: m[0], y: r.VM(m[0] + (m[1] || 0)).M, below: m[2] === 'b', above: m[2] === 'a' }));
    if (!opts.noV) out.push(P(d.V, W, { title: 'SFD — gaya lintang V ' + (opts.u || '(kN)'), marks: mkV, col: 'var(--c3)', dec: opts.dec }));
    if (!opts.noM) out.push(P(d.M, W, { title: 'BMD — momen M ' + (opts.um || '(kN·m)') + ', positif = cekung ke atas', marks: mkM, col: 'var(--c1)', dec: opts.dec }));
    if (opts.def) {
      const vmax = Math.max(...r.v.map(Math.abs)) || 1;
      const pts = r.xs.map((x, i) => [x, r.v[i] / vmax]);
      const infl = []; const xsM = []; for (let i = 1; i < 400; i++) xsM.push(b.L * i / 400);
      let prev = r.VM(xsM[0]).M; xsM.forEach(x => { const m = r.VM(x).M; if (Math.abs(m) > 1e-6 && Math.abs(prev) > 1e-6 && Math.sign(m) !== Math.sign(prev) && !(b.h || []).some(h => Math.abs(h - x) < b.L / 300)) infl.push(x); if (Math.abs(m) > 1e-6) prev = m; });
      out.push(P(pts, W, { title: 'Bentuk lendutan (diperbesar) • titik = titik belok (M = 0)', col: 'var(--c2)', pos: 'var(--c2)', neg: 'var(--c2)', marks: infl.map(x => { let best = pts[0]; pts.forEach(p => { if (Math.abs(p[0] - x) < Math.abs(best[0] - x)) best = p; }); return { x: best[0], y: best[1], t: 'TB' }; }), H: 130 }));
    }
    return out;
  }
  G.beamDiag = beamDiag;

  // ---------- Rangka kuda-kuda PPT (Cremona) ----------
  const c30 = Math.cos(Math.PI / 6), s30 = 0.5, hD = 3 * Math.tan(Math.PI / 6);
  const kudaNodes = { A: [0, 0], C: [1.5, hD / 2], D: [3, hD], E: [4.5, hD / 2], B: [6, 0], F: [3, 0] };
  const kudaMem = [['A', 'C', '1'], ['C', 'D', '2'], ['D', 'E', '3'], ['E', 'B', '4'], ['A', 'F', '5'], ['F', 'B', '6'], ['D', 'F', '7'], ['C', 'F', '8'], ['E', 'F', '9']];
  const kudaN = { 1: -3000, 2: -2000, 3: -2000, 4: -3000, 5: 2598, 6: 2598, 7: 1000, 8: -1000, 9: -1000 };
  G.KUDA = { nodes: kudaNodes, mem: kudaMem, N: kudaN };
  function kuda(W, withForces, sel) {
    const st = { truss: true, nodes: kudaNodes, members: kudaMem.map(m => { const n = kudaN[m[2]]; const col = withForces ? (n > 0 ? 'var(--ten)' : 'var(--com)') : (sel && sel.includes(m[2]) ? 'var(--accent)' : undefined); return [m[0], m[1], { label: withForces ? 'S' + m[2] + ' = ' + (n > 0 ? '+' : '−') + Math.abs(n) : 'S' + m[2], col, w: withForces ? 5 : 4, off: m[2] === '7' ? 30 : 14 }]; }),
      supports: [{ n: 'A', t: 'pin' }, { n: 'B', t: 'roller' }],
      loads: [['A', 'P1'], ['C', 'P2'], ['D', 'P3'], ['E', 'P4'], ['B', 'P5']].map(l => ({ n: l[0], fy: -1, label: l[1] + (withForces ? '' : '') , len: 40 })),
      labels: Object.keys(kudaNodes).map(k => ({ n: k, t: k, d: k === 'F' ? [0, 22] : k === 'A' ? [-16, 6] : k === 'B' ? [16, 6] : k === 'D' ? [16, 2] : [k === 'C' ? -14 : 14, 14] , c: 'var(--c1)'})),
      dims: [{ a: [0, 0], b: [3, 0], label: '3 m', off: 46 }, { a: [3, 0], b: [6, 0], label: '3 m', off: 46 }] };
    return S(st, W, { maxH: 260 });
  }
  FIG.kuda = W => wrap([kuda(W, false)], 'Rangka kuda-kuda dari PPT (hlm. 153): bentang 6 m, sudut 30°, P1 = P5 = 500 kg, P2 = P3 = P4 = 1000 kg. Nomor batang mengikuti slide penyelesaian.');
  FIG.kudaF = W => wrap([kuda(W, true)], 'Hasil akhir (kg). Biru = tarik (+), merah = tekan (−).');

  // poligon gaya per titik buhul
  function jointForces(j) {
    const ext = { A: [['RA', 0, 2000], ['P1', 0, -500]], C: [['P2', 0, -1000]], D: [['P3', 0, -1000]], F: [], E: [['P4', 0, -1000]], B: [['P5', 0, -500], ['RB', 0, 2000]] };
    const order = { A: ['RA', 'P1', 'S1', 'S5'], C: ['S1', 'P2', 'S2', 'S8'], D: ['S2', 'P3', 'S3', 'S7'], F: ['S5', 'S8', 'S7', 'S9', 'S6'], E: ['S9', 'S3', 'P4', 'S4'], B: ['S6', 'S4', 'P5', 'RB'] };
    const vec = {};
    ext[j].forEach(e => { vec[e[0]] = [e[1], e[2]]; });
    kudaMem.forEach(m => { if (m[0] !== j && m[1] !== j) return; const o = m[0] === j ? m[1] : m[0]; const a = kudaNodes[j], b = kudaNodes[o], L = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = kudaN[m[2]]; vec['S' + m[2]] = [n * (b[0] - a[0]) / L, n * (b[1] - a[1]) / L]; });
    return order[j].map(k => ({ k, v: vec[k] }));
  }
  G.jointForces = jointForces;
  FIG.poly = (W, j) => {
    const fs = jointForces(j); let p = [0, 0]; const pts = [[0, 0]];
    fs.forEach(f => { p = [p[0] + f.v[0], p[1] + f.v[1]]; pts.push(p); });
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const H = 300, pad = 46, sc = Math.min((W - 2 * pad) / ((x1 - x0) || 1), (H - 2 * pad) / ((y1 - y0) || 1));
    const ox = (W - (x1 - x0) * sc) / 2, T = q => [ox + (q[0] - x0) * sc, pad + (y1 - q[1]) * sc];
    let g = '';
    fs.forEach((f, i) => {
      const a = T(pts[i]), b = T(pts[i + 1]); const isS = f.k[0] === 'S'; const n = isS ? kudaN[f.k.slice(1)] : 0;
      const col = !isS ? 'var(--load)' : n > 0 ? 'var(--ten)' : 'var(--com)';
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 2) return;
      g += E.arrow(a[0], a[1], b[0], b[1], col, 3);
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = -(b[1] - a[1]), ny = b[0] - a[0], l = Math.hypot(nx, ny) || 1;
      g += E.txt(mx + nx / l * 16, my + ny / l * 16 + 5, f.k + (isS ? ' = ' + Math.abs(n) : ''), { fs: 13, c: col });
    });
    g += `<circle cx="${T([0, 0])[0]}" cy="${T([0, 0])[1]}" r="4" fill="var(--ink)"/>`;
    return `<div class="svgbox"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${g}</svg></div>`;
  };

  // diagram Cremona gabungan (notasi Bow)
  FIG.cremona = W => {
    const pt = { s0: [0, 0], s1: [0, 2000], s2: [0, 1500], s3: [0, 500], s4: [0, -500], s5: [0, -1500], s6: [0, -2000], g: [-2598, 0], h: [-1732, -500], i: [-1732, 500], j: [-2598, 0] };
    const lines = [['s2', 'g', 'S1', -1], ['s0', 'g', 'S5', 1], ['g', 'h', 'S8', -1], ['s3', 'h', 'S2', -1], ['h', 'i', 'S7', 1], ['s4', 'i', 'S3', -1], ['i', 'j', 'S9', -1], ['s5', 'j', 'S4', -1], ['j', 's0', 'S6', 1]];
    const H = 380, pad = 40, x0 = -2598, x1 = 0, y0 = -2000, y1 = 2000;
    const sc = Math.min((W - 2 * pad - 90) / (x1 - x0), (H - 2 * pad) / (y1 - y0)), ox = (W - (x1 - x0) * sc) / 2 - 30;
    const T = q => [ox + (q[0] - x0) * sc, pad + (y1 - q[1]) * sc];
    let g = '';
    lines.forEach(l => { const a = T(pt[l[0]]), b = T(pt[l[1]]); const col = l[3] > 0 ? 'var(--ten)' : 'var(--com)'; g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${col}" stroke-width="2.6"/>`; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; g += E.txt(mx, my - 6, l[2], { fs: 12, c: col }); });
    const lt = T([0, 2000]), lb = T([0, -2000]); g += `<line x1="${lt[0]}" y1="${lt[1]}" x2="${lb[0]}" y2="${lb[1]}" stroke="var(--load)" stroke-width="3"/>`;
    [['s1', 's2', 'P1'], ['s2', 's3', 'P2'], ['s3', 's4', 'P3'], ['s4', 's5', 'P4'], ['s5', 's6', 'P5']].forEach(p => { const a = T(pt[p[0]]), b = T(pt[p[1]]); g += E.arrow(a[0] + 0, a[1], b[0], b[1] - 2, 'var(--load)', 3) + E.txt(a[0] + 24, (a[1] + b[1]) / 2 + 5, p[2], { fs: 13, c: 'var(--load)', a: 'start' }); });
    const r0 = T([0, 0]), r1 = T([0, 2000]), r2 = T([0, -2000]);
    g += E.txt(r0[0] + 62, (r0[1] + r1[1]) / 2 + 5, 'RA', { fs: 13, a: 'start' }) + E.txt(r0[0] + 62, (r0[1] + r2[1]) / 2 + 5, 'RB', { fs: 13, a: 'start' });
    g += `<line x1="${r0[0] + 56}" y1="${r1[1]}" x2="${r0[0] + 56}" y2="${r0[1]}" stroke="var(--dim)"/><line x1="${r0[0] + 56}" y1="${r0[1]}" x2="${r0[0] + 56}" y2="${r2[1]}" stroke="var(--dim)"/>`;
    Object.keys(pt).forEach(k => { if (k === 'j') return; const p = T(pt[k]); g += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="var(--ink)"/>`; });
    return `<div class="svgbox"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${g}</svg></div><p class="figcap">Diagram Cremona gabungan (skala 1 cm = 1000 kg). Garis beban P1…P5 vertikal di kanan; tiap batang muncul satu kali, sejajar batang aslinya. Titik ruang g (segitiga ACF) dan j (segitiga EBF) jatuh di titik yang sama karena simetri.</p>`;
  };

  // ---------- review statis tertentu / tak tentu ----------
  FIG.stt = W => wrap([S(beam({ L: 8, sup: [[0, 'pin'], [8, 'roller']], P: [[3, 10, 'P']], lab: [[0, 'A', [-14, -10]], [8, 'B', [14, -10]]] }), W), S(beam({ L: 6, sup: [[0, 'fixedL']], P: [[6, 10, 'P']], lab: [[0, 'A', [-14, -24]]] }), W)], '(a) Sendi + rol: 3 reaksi (HA, VA, VB) = 3 persamaan → statis tertentu. (b) Jepit: 3 reaksi (HA, VA, MA) → statis tertentu.');
  FIG.stt1 = W => wrap([S(beam({ L: 8, sup: [[0, 'fixedL'], [8, 'roller']], P: [[4, 10, 'P']], lab: [[0, 'A', [-14, -24]], [8, 'B', [14, -10]]] }), W)], 'Jepit + rol: 4 reaksi (VA, HA, MA, VB) − 3 persamaan = 1 kelebihan → statis tak tentu tingkat 1.');
  FIG.portalD = W => {
    const st = { nodes: { A: [0, 0], B: [0, 4], C: [6, 4], D: [6, 0] }, members: [['A', 'B'], ['B', 'C'], ['C', 'D']], supports: [{ n: 'A', t: 'fixed' }, { n: 'D', t: 'fixed' }], loads: [{ n: 'C', fy: -1, label: 'P', len: 40 }].map(l => Object.assign(l, { n: 'B' })), dloads: [], labels: [{ n: 'A', t: 'A', d: [-16, 0] }, { n: 'B', t: 'B', d: [-14, -8] }, { n: 'C', t: 'C', d: [14, -8] }, { n: 'D', t: 'D', d: [16, 0] }] };
    st.nodes.M = [3, 4]; st.members = [['A', 'B'], ['B', 'M'], ['M', 'C'], ['C', 'D']]; st.loads = [{ n: 'M', fy: -1, label: 'P', len: 40 }];
    return wrap([S(st, W, { maxH: 200 })], 'Portal jepit–jepit (slide hlm. 143, gambar d): reaksi VA, MA, VD, MD; dengan ΣV = 0 dan ΣM = 0 tersisa 2 reaksi kelebihan → statis tak tentu tingkat 2.');
  };

  // tarik / tekan
  FIG.tc = W => {
    const H = 150, m = W / 2; let g = '';
    const bar = (y, t) => { g += `<rect x="${m - 110}" y="${y - 14}" width="220" height="28" rx="4" fill="${t ? 'var(--ten)' : 'var(--com)'}" opacity=".18" stroke="${t ? 'var(--ten)' : 'var(--com)'}"/>`; g += t ? E.arrow(m - 112, y, m - 165, y, 'var(--ten)', 3) + E.arrow(m + 112, y, m + 165, y, 'var(--ten)', 3) : E.arrow(m - 170, y, m - 114, y, 'var(--com)', 3) + E.arrow(m + 170, y, m + 114, y, 'var(--com)', 3); g += E.txt(m, y + 5, t ? 'TARIK (+): batang menarik buhul' : 'TEKAN (−): batang mendorong buhul', { fs: 13 }); };
    bar(40, true); bar(110, false);
    return `<div class="svgbox"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${g}</svg></div>`;
  };

  // ---------- Defleksi ----------
  const defCases = {
    a: { L: 8, sup: [[0, 'roller'], [8, 'fixedR']], P: [[4, 10, 'P']], lab: [[0, 'A', [-12, -12]], [8, 'B', [14, -30]]] },
    b: { L: 8, sup: [[0, 'fixedL'], [8, 'fixedR']], W: [[0, 8, 4, 4, 'w']], lab: [[0, 'A', [-14, -30]], [8, 'B', [14, -30]]] },
    c: { L: 10, sup: [[2, 'roller'], [8, 'pin']], M: [[0, false, 'M', 10]], lab: [[0, 'A', [0, 22]], [2, 'B', [0, 44]], [8, 'C', [0, 44]], [10, 'D', [0, 22]]] },
    d: { L: 10, sup: [[0, 'pin'], [6, 'roller'], [10, 'fixedR']], h: [2], P: [[4, 10, 'P']], lab: [[0, 'A', [-14, -10]], [2, 'B', [0, -12]], [6, 'C', [0, 44]], [10, 'D', [14, -30]]] },
    e: { L: 9, sup: [[0, 'fixedL'], [9, 'roller']], h: [2.5], P: [[5.5, 10, 'P']], lab: [[0, 'A', [-14, -30]], [2.5, 'B', [0, -12]], [9, 'C', [14, -10]]] },
    f: { L: 12, sup: [[0, 'pin'], [4, 'roller'], [8, 'roller'], [12, 'roller']], W: [[4, 8, 4, 4, 'w']], lab: [[0, 'A', [-14, -10]], [4, 'B', [0, 44]], [8, 'C', [0, 44]], [12, 'D', [14, -10]]] }
  };
  Object.keys(defCases).forEach(k => { FIG['def_' + k] = W => wrap(beamDiag(W, defCases[k], { noV: true, def: true, dec: 1, um: '(skala relatif)' })); });
  FIG.def_m1 = W => wrap(beamDiag(W, { L: 10, sup: [[0, 'pin'], [10, 'roller']], P: [[2.5, -10, 'P2 ↑'], [7.5, 10, 'P1']], lab: [[0, 'A', [-14, -10]], [2.5, 'B', [0, 44]], [7.5, 'C', [0, -60]], [10, 'D', [14, -10]]] }, { noV: true, def: true, mM: [[2.5], [7.5]] }), 'Contoh slide hlm. 182 (angka contoh: P1 = P2 = 10 kN, bentang 10 m). Momen negatif → cekung ke bawah, momen positif → cekung ke atas, titik belok di M = 0.');
  FIG.def_m2 = W => wrap(beamDiag(W, { L: 10, sup: [[0, 'fixedL']], P: [[5, -25, 'P1 ↑'], [10, 10, 'P2']], lab: [[0, 'A', [-14, -30]]] }, { noV: true, def: true, mM: [[0, 1e-6], [5]] }), 'Kantilever slide hlm. 182 (angka contoh: P1 = 25 kN ke atas di tengah, P2 = 10 kN di ujung).');

  // tulangan: daerah tarik
  function rebar(W, b, cap) {
    const s = { L: b.L, supports: b.sup.map(x => ({ x: x[0], t: /fixed/.test(x[1]) ? 'fixed' : x[1] })), P: (b.P || []).map(p => ({ x: p[0], v: p[1] })), W: (b.W || []).map(w => ({ x1: w[0], x2: w[1], w1: w[2], w2: w[3] })) };
    const r = E.solveBeam(s), H = 150, pad = 46, sc = (W - 2 * pad) / b.L, X = x => pad + x * sc;
    let g = `<rect x="${pad}" y="55" width="${W - 2 * pad}" height="40" fill="var(--concrete)" stroke="var(--ink)" stroke-width="1.4"/>`;
    const n = 200; let top = '', bot = '';
    for (let i = 0; i < n; i++) { const x = b.L * (i + .5) / n, m = r.VM(x).M; const x1 = X(b.L * i / n), w = sc * b.L / n + .6; if (m > 1e-6) bot += `<rect x="${x1}" y="81" width="${w}" height="14" fill="var(--ten)" opacity=".35"/>`; if (m < -1e-6) top += `<rect x="${x1}" y="55" width="${w}" height="14" fill="var(--ten)" opacity=".35"/>`; }
    g += top + bot;
    // tulangan mengikuti tanda M
    let path = ''; for (let i = 0; i <= n; i++) { const x = b.L * i / n, m = r.VM(Math.min(Math.max(x, 1e-6), b.L - 1e-6)).M; const y = m < -1e-6 ? 62 : 88; path += (i ? 'L' : 'M') + X(x) + ',' + y; }
    g += `<path d="${path}" fill="none" stroke="var(--c1)" stroke-width="3.2" stroke-dasharray="10 5"/>`;
    b.sup.forEach(sp => { g += E.structSVG ? '' : ''; });
    b.sup.forEach(sp => { const x = X(sp[0]); if (/fixed/.test(sp[1])) { const d = sp[1] === 'fixedL' ? -1 : 1; g += `<rect x="${d < 0 ? x - 14 : x}" y="30" width="14" height="90" fill="var(--concrete)" stroke="var(--ink)"/>`; } else g += `<path d="M${x},95l-11,18h22z" fill="var(--sup)" stroke="var(--ink)"/>`; });
    g += E.txt(W - pad, 22, 'biru = daerah tarik • garis putus = tulangan utama', { fs: 13, a: 'end', c: 'var(--dim)' });
    return `<div class="svgbox"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${g}</svg></div>` + (cap ? `<p class="figcap">${cap}</p>` : '');
  }
  FIG.rebar1 = W => rebar(W, { L: 8, sup: [[0, 'pin'], [8, 'roller']], W: [[0, 8, 4, 4]] }, 'Balok sederhana: melengkung cekung ke atas, tarik di bawah → tulangan di bawah.');
  FIG.rebar2 = W => rebar(W, { L: 6, sup: [[0, 'fixedL']], W: [[0, 6, 4, 4]] }, 'Kantilever (kanopi, balkon): cekung ke bawah, tarik di atas → tulangan di atas. Memasang di bawah = SALAH (retak di atas).');
  FIG.rebar3 = W => rebar(W, { L: 11, sup: [[0, 'fixedL'], [8, 'roller']], W: [[0, 11, 4, 4]], P: [[11, 6]] }, 'Balok jepit dengan overhang (slide hlm. 183): tarik berpindah atas–bawah–atas; tulangan ikut berpindah di titik belok.');

  // ---------- Slope-deflection ----------
  FIG.sd193 = W => wrap(beamDiag(W, { L: 12.5, sup: [[0, 'fixedL'], [5, 'roller'], [12.5, 'roller']], P: [[2.5, 100, '100 kN']], W: [[5, 12.5, 20, 20, '20 kN/m']], EI: x => x < 5 ? 1 : 3, lab: [[0, '1', [-14, -30]], [5, '2', [0, 44]], [12.5, '3', [12, -12]]], dims: [[0, 5, '2 × 2,5 m (I)'], [5, 12.5, '7,5 m (3I)']] }, { def: true, mV: [[0, 1e-6, 'a'], [5, -1e-6, 'b'], [5, 1e-6, 'a'], [12.5, -1e-6, 'b']], mM: [[0, 1e-6, 'b'], [2.5], [5, 0, 'b'], [9.375]] }), 'Latihan slide hlm. 193 — hasil: M12 = −46,88 kN·m (jepit), M21 = −M23 = 93,75 kN·m, M32 = 0. Diagram digambar dengan konvensi balok (momen tumpuan negatif = hogging).');
  FIG.sd194 = W => wrap(beamDiag(W, { L: 14, sup: [[0, 'fixedL'], [8, 'roller']], W: [[8, 14, 0, 6, '6 kN/m']], lab: [[0, 'A', [-14, -30]], [8, 'B', [0, 44]], [14, 'C', [12, -12]]], dims: [[0, 8, '8 m'], [8, 14, '6 m']] }, { def: true, mV: [[0, 1e-6], [8, -1e-6, 'b'], [8, 1e-6]], mM: [[0, 1e-6], [8, 0, 'b']] }), 'Soal slide hlm. 194 — hasil: MAB = +36 kN·m, MBA = +72 kN·m, MBC = −72 kN·m, MCB = 0.');

  // tabel FEM: glyph kecil
  FIG.femglyph = (W, k) => {
    const L = 6, cases = {
      p: { P: [[3, 1, 'P']] }, pab: { P: [[2, 1, 'P']] }, p2: { P: [[2, 1, 'P'], [4, 1, 'P']] }, p3: { P: [[1.5, 1, 'P'], [3, 1, 'P'], [4.5, 1, 'P']] },
      w: { W: [[0, 6, 1, 1, 'w']] }, wh: { W: [[0, 3, 1, 1, 'w']] }, tri: { W: [[0, 6, 1, 0, 'w']] }, tri2: { W: [[0, 3, 0, 1], [3, 6, 1, 0, 'w']] }
    };
    const kk = k.replace('_pin', ''), c = cases[kk] || {};
    const b = Object.assign({ L, sup: [[0, 'fixedL'], [6, k.endsWith('_pin') ? 'roller' : 'fixedR']], lab: [[0, 'A', [-14, -30]], [6, 'B', [14, k.endsWith('_pin') ? -10 : -30]]] }, c);
    return S(beam(b), W, { padT: 84, padB: 34 });
  };

  // ---------- Garis pengaruh ----------
  FIG.mb = W => wrap([...beamIL(W, { L: 10, sup: [[2, 'pin'], [8, 'roller']], lab: [[5, 'C', [0, -14]]], mk: [[5, '']] }, { type: 'V', at: 5 }, [[0, 0, 'L'], [5, 0, 'L'], [5, 0, 'R'], [10, 0]], 'GP gaya lintang VC (= bentuk lendutan saat C "digeser")'), beamIL(W, { L: 10, sup: [[2, 'pin'], [8, 'roller']] }, { type: 'M', at: 5 }, [[0], [5], [10]], 'GP momen MC (= bentuk lendutan saat C diberi "engsel" lalu diputar)')[1]], 'Prinsip Müller-Breslau (slide hlm. 200). Angka contoh: tumpuan di x = 2 m dan 8 m, C di tengah, ujung 0 dan 10 m.');
  const q3 = (id, b, q, mk, title, cap) => { FIG[id] = W => wrap(beamIL(W, b, q, mk, title), cap); };
  q3('q206a', { L: 10, sup: [[2, 'roller'], [7.5, 'pin']], lab: [[7.5, 'A', [0, -12]]] }, { type: 'R', at: 7.5 }, [[0], [2], [7.5], [10]], 'GP reaksi di A', 'Angkat A sejauh 1 → balok berputar terhadap rol kiri; garis lurus menembus nol di rol dan berlanjut ke kedua overhang.');
  q3('q206b', { L: 8, sup: [[0, 'roller'], [2, 'roller'], [6.5, 'pin']], h: [4], lab: [[2, 'A', [0, 44]]] }, { type: 'R', at: 2 }, [[2], [4], [6.5], [8]], 'GP reaksi di A', 'Segmen kiri berputar di rol ujung kiri; sendi dalam boleh "menekuk", segmen kanan berputar terhadap sendi (pin) kanan sehingga ujung kanan bernilai negatif.');
  q3('q206c', { L: 8, sup: [[0, 'fixedL']], lab: [[0, 'A', [-14, -30]]] }, { type: 'R', at: 0 }, [[0], [8]], 'GP reaksi vertikal di A', 'Jepit: geser A ke atas sejajar (tanpa rotasi) → seluruh balok naik 1. Ay = 1 di mana pun beban berada.');
  q3('q207a', { L: 10, sup: [[4, 'roller'], [10, 'pin']], lab: [[2, 'B', [0, -12]], [4, 'A', [0, 44]]], mk: [[2, '']] }, { type: 'V', at: 2 }, [[0], [2, 0, 'L'], [2, 0, 'R'], [10]], 'GP gaya lintang di B', 'B di overhang kiri: beban di kiri B memberi VB = −1, beban di kanan B tidak memengaruhi (bagian kanan tertumpu penuh).');
  q3('q207b', { L: 9, sup: [[0, 'pin'], [4.5, 'roller'], [9, 'roller']], h: [2], lab: [[7, 'B', [0, -12]]], mk: [[7, '']] }, { type: 'V', at: 7 }, [[2], [7, 0, 'L'], [7, 0, 'R'], [9]], 'GP gaya lintang di B', 'Potong di B, geser relatif 1 dengan kedua sisi tetap sejajar; segmen kiri (sendi–sendi dalam) ikut terangkat.');
  q3('q207c', { L: 8, sup: [[0, 'fixedL']], lab: [[4, 'B', [0, -12]]], mk: [[4, '']] }, { type: 'V', at: 4 }, [[4, 0, 'L'], [4, 0, 'R'], [8]], 'GP gaya lintang di B', 'Kantilever: beban di kanan B → VB = +1, beban di kiri B → 0.');
  q3('q208a', { L: 10, sup: [[0, 'roller'], [5, 'pin']], lab: [[8, 'B', [0, -12]]], mk: [[8, '']] }, { type: 'M', at: 8 }, [[8], [10]], 'GP momen di B', 'B di overhang kanan: hanya beban di kanan B yang bekerja, MB = −(x − xB) → negatif (hogging) menuju ujung.');
  q3('q208b', { L: 8, sup: [[0, 'pin'], [4, 'roller'], [8, 'roller']], h: [6], lab: [[2, 'B', [0, -12]]], mk: [[2, '']] }, { type: 'M', at: 2 }, [[2], [4], [6], [8]], 'GP momen di B', 'Engsel di B lalu putar: puncak positif di B, berbalik negatif melewati rol tengah sampai sendi dalam, lalu kembali nol di rol kanan.');
  q3('q208c', { L: 8, sup: [[0, 'fixedL']], lab: [[0, 'A', [-14, -30]], [4, 'B', [0, -12]]], mk: [[4, '']] }, { type: 'M', at: 4 }, [[4], [8]], 'GP momen di B', 'Kantilever: MB = −(x − 4) untuk beban di kanan B; nol untuk beban di kiri B.');

  FIG.p209 = W => { const b = { L: 10, sup: [[0, 'pin'], [5, 'roller']], lab: [[0, 'A', [-14, -10]], [5, 'B', [0, 44]], [10, 'C', [12, -10]]], dims: [[0, 5, '5 m'], [5, 10, '5 m']] }; return wrap([...beamIL(W, b, { type: 'R', at: 0 }, [[0], [5], [10]], 'GP RA = 1 − x/5'), beamIL(W, b, { type: 'R', at: 5 }, [[0], [5], [10]], 'GP RB = x/5')[1]]); };
  const p210b = { L: 12, sup: [[0, 'pin'], [8, 'roller']], lab: [[0, 'A', [-14, -10]], [4, 'B', [0, -12]], [8, 'C', [0, 44]], [12, 'D', [12, -10]]], dims: [[0, 4, '4 m'], [4, 8, '4 m'], [8, 12, '4 m']], mk: [[4, '']] };
  FIG.p210 = W => wrap(beamIL(W, p210b, { type: 'V', at: 4 }, [[4, 0, 'L'], [4, 0, 'R'], [8], [12]], 'GP gaya lintang VB'));
  FIG.p211 = W => wrap(beamIL(W, p210b, { type: 'M', at: 4 }, [[4], [8], [12]], 'GP momen MB (m)'));
  FIG.p224 = W => wrap(beamIL(W, { L: 10, sup: [[0, 'pin'], [10, 'roller']], lab: [[0, 'A', [-14, -10]], [7.5, 'C', [0, -12]], [10, 'B', [14, -10]]], dims: [[0, 7.5, '7,5 ft'], [7.5, 10, '2,5 ft']], mk: [[7.5, '']], vl: [] }, { type: 'R', at: 0 }, [[0], [5], [7.5], [10]], 'GP Ay (k per k)'), 'Contoh slide hlm. 224–225: ordinat GP Ay di x = 0; 5; 7,5; 10 ft = 1; 0,5; 0,25; 0.');
  FIG.p226 = W => wrap(beamIL(W, { L: 10, sup: [[0, 'pin'], [10, 'roller']], lab: [[0, 'A', [-14, -10]], [10, 'B', [14, -10]]], dims: [[0, 10, '10 m']] }, { type: 'R', at: 0 }, [[0], [2.5], [5], [7.5], [10]], 'GP Ay = 1 − x/10'));
  FIG.p230 = W => wrap(beamIL(W, { L: 10, sup: [[0, 'pin'], [5, 'roller']], lab: [[0, 'A', [-14, -10]], [5, 'B', [0, 44]]], dims: [[0, 5, '5 m'], [5, 10, '5 m']] }, { type: 'R', at: 5 }, [[0], [5], [10]], 'GP By = x/5'));
  const hw = { L: 10, sup: [[0, 'pin'], [10, 'roller']], lab: [[0, 'A', [-14, -10]], [2.5, 'C', [0, -12]], [10, 'B', [14, -10]]], dims: [[0, 2.5, '2,5 ft'], [2.5, 10, '7,5 ft']], mk: [[2.5, '']] };
  FIG.p231 = W => wrap([...beamIL(W, hw, { type: 'R', at: 10 }, [[0], [2.5], [10]], 'GP By = x/10'), beamIL(W, hw, { type: 'V', at: 2.5 }, [[2.5, 0, 'L'], [2.5, 0, 'R']], 'Bonus: GP VC')[1], beamIL(W, hw, { type: 'M', at: 2.5 }, [[2.5]], 'Bonus: GP MC (ft)')[1]]);

  // floor girder
  function girderIL(type, s, n, d) { // n panel, panjang s, titik P di d
    const L = n * s, out = [];
    const ilBeam = xp => { const RA = 1 - xp / L; if (type === 'V') return RA - (xp < d ? 1 : 0); return RA * d - (xp < d ? (d - xp) : 0); };
    for (let i = 0; i <= n; i++) out.push([i * s, ilBeam(i * s)]);
    return out;
  }
  FIG.girder = W => {
    const s = 3, n = 3, d = 4.5, L = 9;
    const nodes = { A: [0, 0], D: [9, 0], B: [3, 0], C: [6, 0], a1: [0, .9], d1: [9, .9], b1: [3, .9], c1: [6, .9], P: [4.5, 0] };
    const st = { nodes, members: [['A', 'B'], ['B', 'P'], ['P', 'C'], ['C', 'D'], ['a1', 'b1', { col: 'var(--c2)', w: 4 }], ['b1', 'c1', { col: 'var(--c2)', w: 4 }], ['c1', 'd1', { col: 'var(--c2)', w: 4 }], ['B', 'b1', { col: 'var(--dim)', w: 2 }], ['C', 'c1', { col: 'var(--dim)', w: 2 }], ['A', 'a1', { col: 'var(--dim)', w: 2 }], ['D', 'd1', { col: 'var(--dim)', w: 2 }]], supports: [{ n: 'A', t: 'pin' }, { n: 'D', t: 'roller' }], labels: [{ n: 'A', t: 'A', d: [-16, 6] }, { n: 'B', t: 'B', d: [0, 22] }, { n: 'C', t: 'C', d: [0, 22] }, { n: 'D', t: 'D', d: [16, 6] }, { n: 'P', t: 'P', d: [0, 22], c: 'var(--accent)' }, { p: [1.5, .9], t: 'pelat/stringer', d: [0, -10], fs: 12 }], marks: [{ p: [4.5, 0] }], dims: [{ a: [0, 0], b: [3, 0], label: 's = 3 m', off: 44 }, { a: [3, 0], b: [6, 0], label: '3 m', off: 44 }, { a: [6, 0], b: [9, 0], label: '3 m', off: 44 }], loadsTop: false };
    const V = girderIL('V', s, n, d), M = girderIL('M', s, n, d);
    const mk = a => a.map(p => ({ x: p[0], y: p[1] }));
    return wrap([S(st, W, { maxH: 120 }), P(V, W, { title: 'GP VP (gaya lintang panel BC)', marks: mk(V).concat([{ x: 4.5, y: 0, t: '0' }]), x0: 0, x1: 9 }), P(M, W, { title: 'GP MP (m)', marks: mk(M), x0: 0, x1: 9 })], 'Contoh angka (bukan dari slide): girder 3 panel × 3 m, titik P di tengah panel BC. Beban sampai ke girder hanya lewat balok lantai di A, B, C, D, jadi GP lurus di antara titik panel.');
  };

  // ---------- Gaya dalam balok ----------
  FIG.klas = W => {
    const sm = (b, cap) => `<figure class="mini">${S(beam(b), Math.max(200, Math.min(W, 420) / (W > 700 ? 1 : 1)), { padT: 26, padB: 34 })}<figcaption>${cap}</figcaption></figure>`;
    const w = W > 700 ? Math.floor((W - 30) / 3) : W;
    const mk = (b, cap) => `<figure class="mini">${S(beam(b), w, { padT: 22, padB: 34 })}<figcaption>${cap}</figcaption></figure>`;
    return `<div class="minis">${mk({ L: 6, sup: [[0, 'pin'], [6, 'roller']] }, 'Simply supported (sederhana)')}${mk({ L: 8, sup: [[0, 'pin'], [4, 'roller'], [8, 'roller']] }, 'Two-span continuous (menerus 2 bentang)')}${mk({ L: 7, sup: [[0, 'pin'], [5, 'roller']] }, 'Beam with overhang (berkantilever)')}${mk({ L: 6, sup: [[0, 'fixedL'], [6, 'fixedR']] }, 'Fixed ended (jepit–jepit)')}${mk({ L: 6, sup: [[0, 'fixedL']] }, 'Cantilever (kantilever)')}</div>`;
  };
  FIG.sign = W => {
    const H = 170, m = W / 2; let g = '';
    g += `<rect x="${m - 130}" y="60" width="100" height="44" fill="var(--c4)" opacity=".25" stroke="var(--ink)"/><rect x="${m + 30}" y="60" width="100" height="44" fill="var(--c4)" opacity=".25" stroke="var(--ink)"/>`;
    g += E.arrow(m - 30, 82, m + 8, 82, 'var(--c2)', 2.6) + E.txt(m - 4, 74, 'N', { fs: 13, c: 'var(--c2)' });
    g += E.arrow(m - 30, 64, m - 30, 118, 'var(--c3)', 2.6) + E.txt(m - 40, 134, 'V', { fs: 13, c: 'var(--c3)' });
    g += E.arrow(m + 30, 82, m - 8, 82, 'var(--c2)', 2.6);
    g += E.arrow(m + 30, 120, m + 30, 66, 'var(--c3)', 2.6) + E.txt(m + 40, 134, 'V', { fs: 13, c: 'var(--c3)' });
    g += `<path d="M${m - 52},50 A26,26 0 0 1 ${m - 22},40" fill="none" stroke="var(--c1)" stroke-width="2.4"/>` + E.txt(m - 46, 34, 'M ↺', { fs: 13, c: 'var(--c1)' });
    g += `<path d="M${m + 52},50 A26,26 0 0 0 ${m + 22},40" fill="none" stroke="var(--c1)" stroke-width="2.4"/>` + E.txt(m + 46, 34, 'M ↻', { fs: 13, c: 'var(--c1)' });
    g += E.txt(m - 80, 156, 'segmen kiri', { fs: 13, c: 'var(--dim)' }) + E.txt(m + 80, 156, 'segmen kanan', { fs: 13, c: 'var(--dim)' });
    return `<div class="svgbox"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${g}</svg></div><p class="figcap">Arah POSITIF di permukaan potongan. Muka kanan segmen kiri: N keluar (→), V ke bawah, M berlawanan jarum jam. Muka kiri segmen kanan: semuanya kebalikannya (hukum III Newton).</p>`;
  };
  FIG.p248 = W => wrap(beamDiag(W, { L: 5, sup: [[0, 'fixedL']], P: [[1, 5, '5 kN'], [2, 5, '5'], [3, 5, '5'], [4, 5, '5'], [5, 5, '5 kN']], M: [[5, true, '20 kN·m', 20]], lab: [[0, 'A', [-14, -30]], [5, 'B', [14, 20]]], mk: [[2, 'D|C']], dims: [[0, 1, '1 m'], [1, 2, '1 m'], [2, 3, '1 m'], [3, 4, '1 m'], [4, 5, '1 m']] }, { mV: [[0, 1e-6], [2, -1e-6, 'a'], [2, 1e-6, 'a']], mM: [[0, 1e-6, 'b'], [2, 0, 'b'], [5, -1e-6, 'b']] }), 'Slide hlm. 248: D tepat di kiri dan C tepat di kanan beban 5 kN di x = 2 m.');
  FIG.p249 = W => wrap(beamDiag(W, { L: 18, sup: [[0, 'pin'], [18, 'roller']], W: [[0, 18, 0, 3, '3 k/ft']], lab: [[0, 'A', [-14, -10]], [6, 'C', [0, 44]], [18, 'B', [14, -10]]], mk: [[6, '']], dims: [[0, 6, '6 ft'], [6, 18, '12 ft']] }, { u: '(k)', um: '(k·ft)', mV: [[0, 1e-6], [6], [10.392]], mM: [[6], [10.392]] }), 'Slide hlm. 249: VC = 6 k, MC = 48 k·ft. Bonus: V = 0 di x = 10,39 ft → Mmaks = 62,35 k·ft.');
  FIG.fixfix = W => wrap(beamDiag(W, { L: 8, sup: [[0, 'fixedL'], [8, 'fixedR']], W: [[0, 8, 6, 6, 'w = 6 kN/m']] }, { noV: true, mM: [[0, 1e-6, 'b'], [4]] }), 'Balok jepit–jepit (angka contoh): momen tumpuan wL²/12 = 32 kN·m dua kali momen lapangan wL²/24 = 16 kN·m → balok dipertebal di tumpuan (tapered/haunched).');

  // ---------- Fondasi (pertemuan 1–7) ----------
  FIG.p3ex = W => wrap(beamDiag(W, { L: 8, sup: [[0, 'pin'], [8, 'roller']], P: [[2, 16, '16 kN']], W: [[0, 8, 4, 4, '4 kN/m']], lab: [[0, 'A', [-14, -10]], [8, 'B', [14, -10]]], dims: [[0, 2, '2 m'], [2, 8, '6 m']] }, { mV: [[0, 1e-6], [2, -1e-6, 'a'], [2, 1e-6], [8, -1e-6, 'b']], mM: [[2, 0, 'b'], [3]] }), 'P3 Contoh 1: Ay = 28 kN, By = 20 kN, Mmaks = 50 kN·m di x = 3 m.');
  FIG.p2ex1 = W => wrap(beamDiag(W, { L: 5, sup: [[0, 'pin'], [5, 'roller']], P: [[2, 30, '30 kN']], lab: [[0, 'A', [-14, -10]], [5, 'B', [14, -10]]], dims: [[0, 2, '2 m'], [2, 5, '3 m']] }, { mV: [[0, 1e-6], [5, -1e-6, 'b']], mM: [[2]] }), 'P2 Contoh 1: Ay = 18 kN, By = 12 kN.');
  FIG.p2ex2 = W => wrap(beamDiag(W, { L: 3, sup: [[0, 'fixedL']], P: [[3, 10, '10 kN']], W: [[0, 3, 4, 4, '4 kN/m']], lab: [[0, 'A', [-14, -30]]], dims: [[0, 3, '3 m']] }, { mV: [[0, 1e-6]], mM: [[0, 1e-6, 'b']] }), 'P2 Contoh 2: Ay = 22 kN, MA = 48 kN·m.');
  FIG.gp1 = W => { const b = { L: 10, sup: [[0, 'pin'], [10, 'roller']], lab: [[0, 'A', [-14, -10]], [4, 'C', [0, -12]], [10, 'B', [14, -10]]], dims: [[0, 4, 'a = 4 m'], [4, 10, 'b = 6 m']], mk: [[4, '']] }; return wrap([...beamIL(W, b, { type: 'R', at: 0 }, [[0], [10]], 'GP RA'), beamIL(W, b, { type: 'V', at: 4 }, [[4, 0, 'L'], [4, 0, 'R']], 'GP VC')[1], beamIL(W, b, { type: 'M', at: 4 }, [[4]], 'GP MC (m)')[1]], 'P7 Kasus I.'); };
  FIG.gp2 = W => { const b = { L: 12, sup: [[0, 'pin'], [8, 'roller']], lab: [[0, 'A', [-14, -10]], [4, 'C', [0, -12]], [8, 'B', [0, 44]], [12, 'D', [12, -10]]], dims: [[0, 4, '4 m'], [4, 8, '4 m'], [8, 12, '4 m']], mk: [[4, '']] }; return wrap([...beamIL(W, b, { type: 'R', at: 0 }, [[0], [8], [12]], 'GP RA'), beamIL(W, b, { type: 'M', at: 4 }, [[4], [8], [12]], 'GP MC (m)')[1]], 'P7 Kasus II (overhang).'); };
  FIG.gp3 = W => { const pts = [[0, 0], [6, 0], [12, 1], [18, 0], [24, 0]]; const st = { truss: true, nodes: { A: [0, 0], B: [6, 0], C: [12, 0], D: [18, 0], E: [24, 0], H: [6, 6], G: [12, 6], F: [18, 6] }, members: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'E'], ['A', 'H'], ['H', 'G'], ['G', 'F'], ['F', 'E'], ['B', 'H'], ['C', 'G', { col: 'var(--accent)', w: 5, label: 'CG' }], ['D', 'F'], ['H', 'C'], ['C', 'F']], supports: [{ n: 'A', t: 'pin' }, { n: 'E', t: 'roller' }], labels: ['A', 'B', 'C', 'D', 'E'].map(k => ({ n: k, t: k, d: [0, 24] })).concat(['H', 'G', 'F'].map(k => ({ n: k, t: k, d: [0, -10] }))), dims: [{ a: [0, 0], b: [6, 0], label: '6 m', off: 40 }], loadsTop: false }; return wrap([S(st, W, { maxH: 170 }), P(pts, W, { title: 'GP NCG (tarik +)', marks: [{ x: 12, y: 1 }, { x: 6, y: 0 }, { x: 18, y: 0 }] })], 'P7 Kasus III: hanya beban di panel B–D yang "dirasakan" batang CG (konfigurasi diagonal ilustratif).'); };

  // rangka P5
  function truss(W, nodes, mem, N, sup, loads, lab) {
    const st = { truss: true, nodes, members: mem.map(m => { const n = N[m[0] + m[1]] ?? N[m[1] + m[0]]; return [m[0], m[1], { col: n === undefined ? undefined : Math.abs(n) < 1e-6 ? 'var(--dim)' : n > 0 ? 'var(--ten)' : 'var(--com)', label: n === undefined ? '' : (Math.abs(n) < 1e-6 ? '0' : f2(Math.abs(n)) + (n > 0 ? ' T' : ' C')), w: 5 }]; }), supports: sup, loads, labels: Object.keys(nodes).map(k => ({ n: k, t: k, d: (lab && lab[k]) || [0, nodes[k][1] > 0 ? -12 : 24], c: 'var(--c1)' })) };
    return S(st, W, { maxH: 230 });
  }
  FIG.tr1 = W => wrap([truss(W, { A: [0, 0], B: [3, 4], C: [6, 0] }, [['A', 'B'], ['B', 'C'], ['A', 'C']], { AB: -18.75, BC: -18.75, AC: 11.25 }, [{ n: 'A', t: 'pin' }, { n: 'C', t: 'roller' }], [{ n: 'B', fy: -1, label: '30 kN' }], { B: [22, -6] })], 'P5 Kasus I (kN): batang miring tekan, batang bawah tarik.');
  FIG.tr2 = W => wrap([truss(W, { A: [0, 0], B: [0, 3], C: [3, 0], D: [3, 3], E: [6, 0] }, [['A', 'B'], ['A', 'C'], ['B', 'C'], ['B', 'D'], ['C', 'D'], ['C', 'E'], ['D', 'E']], { AB: -20, AC: -40, BC: 28.28, BD: 20, CD: -20, CE: -20, DE: 28.28 }, [{ n: 'A', t: 'pin' }, { n: 'B', t: 'rollerL' }], [{ n: 'E', fy: -1, label: '20 kN' }], { A: [-16, 6], B: [-26, -6] })], 'P5 Kasus II — rangka kantilever (kN).');
  FIG.tr3 = W => wrap([truss(W, { A: [0, 0], B: [3, 0], C: [6, 0], D: [1.5, 3], E: [4.5, 3] }, [['A', 'B'], ['B', 'C'], ['A', 'D'], ['D', 'B'], ['B', 'E'], ['E', 'C'], ['D', 'E']], { AB: 7.5, BC: 10.5, AD: -16.77, DB: 3.35, BE: -3.35, EC: -23.48, DE: -9 }, [{ n: 'A', t: 'pin' }, { n: 'C', t: 'roller' }], [{ n: 'D', fy: -1, label: '12 kN' }, { n: 'E', fy: -1, label: '24 kN' }])], 'P5 Kasus III — Warren dua panel (kN).');

  // portal P4
  function frame(W, o) { return S(o, W, { maxH: 210 }); }
  FIG.pt1 = W => wrap([frame(W, { nodes: { A: [0, 0], B: [0, 3], C: [4, 3] }, members: [['A', 'B'], ['B', 'C']], supports: [{ n: 'A', t: 'fixed' }], loads: [{ n: 'C', fy: -1, label: '12 kN' }, { n: 'C', fx: 1, label: '6 kN', from: 'tail', len: 40 }], labels: [{ n: 'A', t: 'A', d: [-16, 4] }, { n: 'B', t: 'B', d: [-14, -8] }, { n: 'C', t: 'C', d: [10, 20] }], dims: [{ a: [0, 3], b: [4, 3], label: '4 m', off: -190 }, { a: [4, 0], b: [4, 3], label: '3 m', off: 60 }] })], 'P4 Kasus I — portal kantilever L: Ax = −6 kN, Ay = 12 kN, MA = 66 kN·m.');
  FIG.pt2 = W => wrap([frame(W, { nodes: { A: [0, 0], B: [0, 3], C: [6, 3], D: [6, 0] }, members: [['A', 'B'], ['B', 'C'], ['C', 'D']], supports: [{ n: 'A', t: 'pin' }, { n: 'D', t: 'roller' }], dloads: [{ a: 'B', b: 'C', w1: 4, w2: 4, label: 'q = 4 kN/m' }], loads: [{ n: 'B', fx: 1, label: '8 kN', len: 50 }], labels: [{ n: 'A', t: 'A', d: [-16, 4] }, { n: 'B', t: 'B', d: [-14, 18] }, { n: 'C', t: 'C', d: [14, 18] }, { n: 'D', t: 'D', d: [16, 4] }] })], 'P4 Kasus II — portal sendi–rol: Ax = −8, Ay = 8, Dy = 16 kN; Mmaks balok 32 kN·m di x = 2 m.');
  FIG.pt3 = W => wrap([frame(W, { nodes: { A: [0, 0], B: [0, 4], E: [3, 4], C: [6, 4], D: [6, 0] }, members: [['A', 'B'], ['B', 'E'], ['E', 'C'], ['C', 'D']], hinges: ['E'], supports: [{ n: 'A', t: 'pin' }, { n: 'D', t: 'pin' }], dloads: [{ a: 'B', b: 'C', w1: 6, w2: 6, label: 'q = 6 kN/m' }], labels: [{ n: 'A', t: 'A', d: [-16, 4] }, { n: 'B', t: 'B', d: [-14, 18] }, { n: 'E', t: 'E', d: [0, 22] }, { n: 'C', t: 'C', d: [14, 18] }, { n: 'D', t: 'D', d: [16, 4] }] })], 'P4 Kasus III — portal tiga sendi: Ay = Dy = 18 kN, Ax = 6,75 kN (→), Dx = 6,75 kN (←), |M|maks = 27 kN·m di siku.');
})(typeof window !== 'undefined' ? window : globalThis);
