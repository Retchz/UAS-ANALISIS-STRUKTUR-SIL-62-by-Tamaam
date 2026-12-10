/* engine.js — pemecah balok (metode kekakuan) + penggambar SVG
   Konvensi: x ke kanan, beban P & w positif = ke bawah, momen luar positif = searah jarum jam.
   Gaya dalam: V positif = memutar segmen searah jarum jam, M positif = cekung ke atas (sagging). */
(function (G) {
  'use strict';
  const EPS = 1e-9;
  const uniq = a => { a.sort((p, q) => p - q); const o = []; for (const v of a) if (!o.length || Math.abs(v - o[o.length - 1]) > 1e-7) o.push(v); return o; };

  /* ---------- Pemecah balok ---------- */
  function solveBeam(s) {
    const L = s.L, sup = s.supports || [], hin = s.hinges || [], P = s.P || [], W = s.W || [], MM = s.M || [];
    const maxh = s.h || L / 60;
    let key = [0, L]; sup.forEach(o => key.push(o.x)); hin.forEach(x => key.push(x)); P.forEach(o => key.push(o.x)); MM.forEach(o => key.push(o.x));
    W.forEach(o => { key.push(o.x1, o.x2); }); (s.extra || []).forEach(x => key.push(x));
    key = uniq(key.filter(x => x >= -EPS && x <= L + EPS));
    let xs = [];
    for (let i = 0; i < key.length - 1; i++) { const a = key[i], b = key[i + 1], n = Math.max(1, Math.ceil((b - a) / maxh)); for (let k = 0; k < n; k++) xs.push(a + (b - a) * k / n); }
    xs.push(L); xs = uniq(xs);
    const N = xs.length, isH = xs.map(x => hin.some(h => Math.abs(h - x) < 1e-7));
    // DOF: v_i, thetaL_i, thetaR_i (sama jika bukan sendi)
    let nd = 0; const dv = [], dL = [], dR = [];
    for (let i = 0; i < N; i++) { dv[i] = nd++; dL[i] = nd++; dR[i] = isH[i] ? nd++ : dL[i]; }
    const K = Array.from({ length: nd }, () => new Float64Array(nd)), F = new Float64Array(nd);
    const EIat = x => typeof s.EI === 'function' ? s.EI(x) : (s.EI || 1);
    const els = [];
    for (let e = 0; e < N - 1; e++) {
      const h = xs[e + 1] - xs[e], EI = EIat((xs[e] + xs[e + 1]) / 2), c = EI / h ** 3;
      const k = [[12, 6 * h, -12, 6 * h], [6 * h, 4 * h * h, -6 * h, 2 * h * h], [-12, -6 * h, 12, -6 * h], [6 * h, 2 * h * h, -6 * h, 4 * h * h]].map(r => r.map(v => v * c));
      const d = [dv[e], dR[e], dv[e + 1], dL[e + 1]];
      // beban terbagi linier pada elemen (ke bawah positif) -> gaya nodal ekuivalen (ke atas positif)
      const xm = (xs[e] + xs[e + 1]) / 2; let qa = 0, qb = 0;
      W.forEach(o => { if (xm > o.x1 && xm < o.x2) { const f = x => o.w1 + (o.w2 - o.w1) * (x - o.x1) / (o.x2 - o.x1); qa += f(xs[e]); qb += f(xs[e + 1]); } });
      qa = -qa; qb = -qb;
      const fe = [h * (7 * qa + 3 * qb) / 20, h * h * (3 * qa + 2 * qb) / 60, h * (3 * qa + 7 * qb) / 20, -h * h * (2 * qa + 3 * qb) / 60];
      for (let i = 0; i < 4; i++) { F[d[i]] += fe[i]; for (let j = 0; j < 4; j++) K[d[i]][d[j]] += k[i][j]; }
      els.push({ d, k, fe });
    }
    const near = x => { let b = 0; for (let i = 1; i < N; i++) if (Math.abs(xs[i] - x) < Math.abs(xs[b] - x)) b = i; return b; };
    P.forEach(o => { F[dv[near(o.x)]] -= o.v; });
    MM.forEach(o => { F[dL[near(o.x)]] -= o.v; });
    const fixed = new Set(), rx = [];
    sup.forEach(o => { const i = near(o.x); fixed.add(dv[i]); rx.push({ x: o.x, t: o.t, i }); if (o.t === 'fixed') { fixed.add(dL[i]); fixed.add(dR[i]); } });
    const free = []; for (let i = 0; i < nd; i++) if (!fixed.has(i)) free.push(i);
    const n = free.length, A = free.map(r => free.map(c => K[r][c])), b = free.map(r => F[r]);
    // eliminasi Gauss dengan pivot parsial
    let scale = 0; A.forEach(r => r.forEach(v => { scale = Math.max(scale, Math.abs(v)); }));
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      if (Math.abs(A[p][c]) < scale * 1e-11) return { unstable: true };
      [A[c], A[p]] = [A[p], A[c]];[b[c], b[p]] = [b[p], b[c]];
      for (let r = c + 1; r < n; r++) { const f = A[r][c] / A[c][c]; if (f) { for (let k = c; k < n; k++) A[r][k] -= f * A[c][k]; b[r] -= f * b[c]; } }
    }
    const u = new Float64Array(nd);
    for (let c = n - 1; c >= 0; c--) { let t = b[c]; for (let k = c + 1; k < n; k++) t -= A[c][k] * u[free[k]]; u[free[c]] = t / A[c][c]; }
    // reaksi = K u - F pada DOF terkekang
    const KuF = i => { let t = -F[i]; for (let j = 0; j < nd; j++) t += K[i][j] * u[j]; return t; };
    const R = rx.map(o => { const r = { x: o.x, t: o.t, Ry: KuF(dv[o.i]) }; if (o.t === 'fixed') r.M = KuF(dL[o.i]) + (dR[o.i] !== dL[o.i] ? KuF(dR[o.i]) : 0); return r; });
    // gaya dalam eksak dengan statika dari kiri
    const VM = x => {
      let V = 0, M = 0;
      R.forEach(r => { if (r.x < x - 1e-9 || (r.x <= x + 1e-9 && r.x === 0 && x === 0)) { V += r.Ry; M += r.Ry * (x - r.x); if (r.M) M += -r.M; } });
      P.forEach(o => { if (o.x < x - 1e-9) { V -= o.v; M -= o.v * (x - o.x); } });
      MM.forEach(o => { if (o.x < x - 1e-9) M += o.v; });
      W.forEach(o => {
        const a = o.x1, bb = Math.min(o.x2, x); if (bb <= a) return;
        const f = t => o.w1 + (o.w2 - o.w1) * (t - a) / (o.x2 - o.x1), fa = f(a), fb = f(bb), len = bb - a;
        const Rr = (fa + fb) / 2 * len, xc = len * (fa + 2 * fb) / (3 * (fa + fb) || 1); // xc dari a
        V -= Rr; M -= Rr * (x - (a + (fa + fb ? xc : len / 2)));
      });
      return { V, M };
    };
    const vdef = xs.map((x, i) => u[dv[i]]);
    return { xs, v: vdef, R, VM, u };
  }

  /* ---------- Penggambar SVG ---------- */
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const f2 = (v, d = 2) => { const r = Math.abs(v) < 5e-10 ? 0 : v; const s = (+r.toFixed(d)).toString(); return s.replace('.', ','); };

  function view(st, W, opt) {
    opt = opt || {};
    const P = Object.values(st.nodes);
    let x0 = Math.min(...P.map(p => p[0])), x1 = Math.max(...P.map(p => p[0])), y0 = Math.min(...P.map(p => p[1])), y1 = Math.max(...P.map(p => p[1]));
    const padL = opt.padL ?? 46, padR = opt.padR ?? 46, padT = opt.padT ?? (st.loadsTop === false ? 30 : 74), padB = opt.padB ?? 70;
    const sx = (W - padL - padR) / ((x1 - x0) || 1);
    let sc = sx; const maxH = opt.maxH || 420;
    if ((y1 - y0) * sc > maxH) sc = maxH / (y1 - y0);
    const offX = padL + ((W - padL - padR) - (x1 - x0) * sc) / 2;
    const H = (y1 - y0) * sc + padT + padB;
    const T = (x, y) => [offX + (x - x0) * sc, padT + (y1 - y) * sc];
    return { T, sc, H, W, x0, x1, y0, y1, padL, padR, offX };
  }

  function arrow(x1, y1, x2, y2, col, w) {
    const a = Math.atan2(y2 - y1, x2 - x1), s = 9;
    const hx = x2 - s * Math.cos(a - 0.4), hy = y2 - s * Math.sin(a - 0.4), kx = x2 - s * Math.cos(a + 0.4), ky = y2 - s * Math.sin(a + 0.4);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w || 2.2}"/><path d="M${x2},${y2}L${hx},${hy}L${kx},${ky}Z" fill="${col}"/>`;
  }
  function txt(x, y, t, o) {
    o = o || {};
    return `<text x="${x}" y="${y}" font-size="${o.fs || 14}" text-anchor="${o.a || 'middle'}" fill="${o.c || 'var(--ink)'}" font-weight="${o.fw || 600}" class="st">${esc(t)}</text>`;
  }
  function supportSVG(x, y, t, ang) {
    const c = 'var(--ink)';
    if (t === 'pin') return `<path d="M${x},${y}l-11,18h22z" fill="var(--sup)" stroke="${c}" stroke-width="1.6"/><line x1="${x - 17}" y1="${y + 18}" x2="${x + 17}" y2="${y + 18}" stroke="${c}" stroke-width="1.6"/>` + hatch(x - 17, y + 18, 34);
    if (t === 'roller') return `<circle cx="${x}" cy="${y + 8}" r="7.5" fill="var(--sup)" stroke="${c}" stroke-width="1.6"/><line x1="${x - 17}" y1="${y + 16}" x2="${x + 17}" y2="${y + 16}" stroke="${c}" stroke-width="1.6"/>` + hatch(x - 17, y + 16, 34);
    if (t === 'fixedL' || t === 'fixedR') {
      const d = t === 'fixedL' ? -1 : 1; let h = `<line x1="${x}" y1="${y - 26}" x2="${x}" y2="${y + 26}" stroke="${c}" stroke-width="3"/>`;
      for (let k = -24; k <= 22; k += 8) h += `<line x1="${x}" y1="${y + k}" x2="${x + 9 * d}" y2="${y + k + 8}" stroke="${c}" stroke-width="1.2"/>`;
      return h;
    }
    if (t === 'fixed') { let h = `<line x1="${x - 24}" y1="${y}" x2="${x + 24}" y2="${y}" stroke="${c}" stroke-width="3"/>`; return h + hatch(x - 24, y, 48); }
    if (t === 'rollerL' || t === 'rollerR') { const d = t === 'rollerL' ? -1 : 1; return `<circle cx="${x + 8 * d}" cy="${y}" r="7.5" fill="var(--sup)" stroke="${c}" stroke-width="1.6"/><line x1="${x + 16 * d}" y1="${y - 17}" x2="${x + 16 * d}" y2="${y + 17}" stroke="${c}" stroke-width="1.6"/>`; }
    return '';
  }
  function hatch(x, y, w) { let h = ''; for (let k = 0; k < w; k += 6) h += `<line x1="${x + k}" y1="${y + 7}" x2="${x + k + 6}" y2="${y}" stroke="var(--ink)" stroke-width="1" opacity=".6"/>`; return h; }

  /* struktur umum: nodes {A:[x,y]}, members [[a,b,opts]], supports [{n,t}], hinges [n], loads [{n,fx,fy,label}], dloads [{a,b,w1,w2,label}], moments [{n,cw,label}], dims [{a,b,label,off}], marks [{p:[x,y],label}] */
  function structSVG(st, W, opt) {
    opt = opt || {};
    const vw = view(st, W, opt), T = vw.T, N = st.nodes; let g = '';
    const loadCol = 'var(--load)';
    // beban terbagi
    (st.dloads || []).forEach(d => {
      const [ax, ay] = T(...N[d.a]), [bx, by] = T(...N[d.b]);
      const sc = 34 / Math.max(Math.abs(d.w1), Math.abs(d.w2), 1e-9);
      const n = Math.max(4, Math.round(Math.hypot(bx - ax, by - ay) / 26));
      let top = [];
      for (let i = 0; i <= n; i++) { const t = i / n, x = ax + (bx - ax) * t, y = ay + (by - ay) * t, w = d.w1 + (d.w2 - d.w1) * t, hh = Math.abs(w) * sc + 6; top.push([x, y - hh]); if (Math.abs(w) > 1e-9 || i === 0 || i === n) g += Math.abs(w) > 1e-9 ? arrow(x, y - hh, x, y - 3, loadCol, 1.5) : ''; }
      g += `<polyline points="${top.map(p => p.join(',')).join(' ')}" fill="none" stroke="${loadCol}" stroke-width="1.8"/>`;
      g += `<path d="M${top.map(p => p.join(',')).join('L')}L${bx},${by - 3}L${ax},${ay - 3}Z" fill="${loadCol}" opacity=".10"/>`;
      if (d.label) { const tp = d.w2 >= d.w1 ? top[top.length - 1] : top[0], left = d.w2 < d.w1; g += txt(tp[0] + (left ? 4 : -4), tp[1] - 7, d.label, { c: loadCol, a: left ? 'start' : 'end' }); }
    });
    // batang
    (st.members || []).forEach(m => {
      const [ax, ay] = T(...N[m[0]]), [bx, by] = T(...N[m[1]]), o = m[2] || {};
      g += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${o.col || 'var(--beam)'}" stroke-width="${o.w || (st.truss ? 4 : 6)}" stroke-linecap="round"/>`;
      if (o.label) { const mx = (ax + bx) / 2, my = (ay + by) / 2; const nx = -(by - ay), ny = bx - ax, l = Math.hypot(nx, ny) || 1, off = o.off ?? 14; g += txt(mx + nx / l * off, my + ny / l * off + 5, o.label, { fs: 13, c: o.col || 'var(--ink)', fw: 700 }); }
    });
    if (st.truss) Object.keys(N).forEach(k => { const [x, y] = T(...N[k]); g += `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/>`; });
    (st.hinges || []).forEach(h => { const [x, y] = T(...N[h]); g += `<circle cx="${x}" cy="${y}" r="5.5" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`; });
    (st.supports || []).forEach(s => { const [x, y] = T(...N[s.n]); g += supportSVG(x, y, s.t); });
    // beban titik
    (st.loads || []).forEach(l => {
      const [x, y] = T(...N[l.n]), len = l.len || 46; const fx = l.fx || 0, fy = l.fy || 0, m = Math.hypot(fx, fy) || 1;
      const ux = fx / m, uy = -fy / m; // layar
      const tail = l.from === 'tail' ? [x, y] : null;
      const col = l.col || loadCol;
      if (tail) g += arrow(x, y, x + ux * len, y + uy * len, col, 2.6) + (l.label ? txt(x + ux * (len + 14), y + uy * (len + 14) + 5, l.label, { c: col }) : '');
      else { const sx = x - ux * len, sy = y - uy * len - (uy > 0.5 ? 3 : 0); g += arrow(sx, sy, x - ux * 3, y - uy * 3, col, 2.6); if (l.label) g += txt(sx - ux * 6 + (Math.abs(ux) > 0.5 ? -ux * 18 : 0), sy - (uy > 0.5 ? 7 : -16) + (Math.abs(ux) > 0.5 ? 18 : 0), l.label, { c: col }); }
    });
    (st.moments || []).forEach(mo => {
      const [x, y] = T(...N[mo.n]), r = 17, cw = mo.cw;
      const a0 = cw ? -150 : -30, a1 = cw ? 60 : 240, p = a => [x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)];
      const [sx, sy] = p(a0), [ex, ey] = p(a1);
      const col = mo.col || loadCol;
      g += `<path d="M${sx},${sy}A${r},${r} 0 1 ${cw ? 1 : 0} ${ex},${ey}" fill="none" stroke="${col}" stroke-width="2.2"/>`;
      const t = cw ? (a1 + 90) : (a1 - 90), ang = t * Math.PI / 180; g += `<path d="M${ex},${ey}l${8 * Math.cos(ang + 2.6)},${8 * Math.sin(ang + 2.6)}l${8 * Math.cos(ang - 2.6) - 8 * Math.cos(ang + 2.6)},${8 * Math.sin(ang - 2.6) - 8 * Math.sin(ang + 2.6)}z" fill="${col}"/>`;
      if (mo.label) g += txt(x + (mo.dx ?? 0), y - r - 8, mo.label, { c: col });
    });
    (st.dims || []).forEach(d => {
      const [ax, ay] = T(...d.a), [bx, by] = T(...d.b); const off = d.off ?? 44;
      const horiz = Math.abs(ay - by) < 1;
      if (horiz) { const y = Math.max(ay, by) + off; g += `<line x1="${ax}" y1="${y}" x2="${bx}" y2="${y}" stroke="var(--dim)" stroke-width="1.2"/><line x1="${ax}" y1="${y - 6}" x2="${ax}" y2="${y + 6}" stroke="var(--dim)"/><line x1="${bx}" y1="${y - 6}" x2="${bx}" y2="${y + 6}" stroke="var(--dim)"/>` + txt((ax + bx) / 2, y - 6, d.label, { fs: 13, c: 'var(--dim)' }); }
      else { const x = Math.max(ax, bx) + off; g += `<line x1="${x}" y1="${ay}" x2="${x}" y2="${by}" stroke="var(--dim)" stroke-width="1.2"/><line x1="${x - 6}" y1="${ay}" x2="${x + 6}" y2="${ay}" stroke="var(--dim)"/><line x1="${x - 6}" y1="${by}" x2="${x + 6}" y2="${by}" stroke="var(--dim)"/>` + txt(x + 6, (ay + by) / 2 + 5, d.label, { fs: 13, c: 'var(--dim)', a: 'start' }); }
    });
    (st.labels || []).forEach(l => { const [x, y] = l.p ? T(...l.p) : T(...N[l.n]); const d = l.d || [0, -14]; g += txt(x + d[0], y + d[1], l.t, { fs: l.fs || 15, fw: 700, c: l.c }); });
    (st.marks || []).forEach(m => { const [x, y] = T(...m.p); g += `<circle cx="${x}" cy="${y}" r="4" fill="var(--accent)"/>` + (m.label ? txt(x, y + 22, m.label, { c: 'var(--accent)', fw: 700 }) : ''); });
    return { svg: `<svg viewBox="0 0 ${W} ${vw.H}" width="${W}" height="${vw.H}" role="img" aria-label="${esc(opt.aria || 'diagram struktur')}">${g}</svg>`, H: vw.H, vw };
  }

  /* plot: series y(x) sejajar dengan struktur di atasnya. pts: [[x,y],...] boleh lompatan (x sama dua kali) */
  function plotSVG(pts, W, o) {
    o = o || {};
    const xsAll = pts.map(p => p[0]), x0 = o.x0 ?? Math.min(...xsAll), x1 = o.x1 ?? Math.max(...xsAll);
    const ys = pts.map(p => p[1]); let ymax = Math.max(0, ...ys), ymin = Math.min(0, ...ys); if (ymax - ymin < 1e-9) ymax = 1;
    const H = (o.H || 170) + (o.title ? 16 : 0), padT = o.title ? 44 : 26, padB = 26, padL = o.padL ?? 46, padR = o.padR ?? 46;
    const sx = (W - padL - padR) / ((x1 - x0) || 1), sy = (H - padT - padB) / (ymax - ymin);
    const X = x => padL + (x - x0) * sx, Y = y => padT + (ymax - y) * sy;
    const up = o.flip ? -1 : 1; // flip untuk BMD gaya teknik (positif di bawah) — default positif di atas
    const pos = o.pos || 'var(--pos)', neg = o.neg || 'var(--neg)';
    let g = '';
    // isian per tanda
    let path = `M${X(pts[0][0])},${Y(0)}`; pts.forEach(p => { path += `L${X(p[0])},${Y(p[1])}`; }); path += `L${X(pts[pts.length - 1][0])},${Y(0)}Z`;
    g += `<clipPath id="cp${o.id}a"><rect x="0" y="0" width="${W}" height="${Y(0)}"/></clipPath><clipPath id="cp${o.id}b"><rect x="0" y="${Y(0)}" width="${W}" height="${H}"/></clipPath>`;
    g += `<path d="${path}" fill="${pos}" opacity=".28" clip-path="url(#cp${o.id}a)"/><path d="${path}" fill="${neg}" opacity=".28" clip-path="url(#cp${o.id}b)"/>`;
    g += `<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}" stroke="var(--ink)" stroke-width="1.4"/>`;
    g += `<polyline points="${pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="none" stroke="${o.col || 'var(--accent)'}" stroke-width="2.6" stroke-linejoin="round"/>`;
    (o.vlines || []).forEach(x => { g += `<line x1="${X(x)}" y1="${padT - 10}" x2="${X(x)}" y2="${H - 6}" stroke="var(--dim)" stroke-dasharray="3 4" stroke-width="1"/>`; });
    const used = [];
    (o.marks || []).forEach(m => {
      const x = X(m.x), y = Y(m.y), above = m.y >= 0;
      let ty = above ? y - 9 : y + 19; if (m.below) ty = y + 19; if (m.above) ty = y - 9;
      ty = Math.max(14, Math.min(H - 4, ty));
      g += `<circle cx="${x}" cy="${y}" r="3.6" fill="${o.col || 'var(--accent)'}"/>`;
      const label = m.t ?? f2(m.y, o.dec ?? 2);
      g += txt(x + (m.dx || 0), ty, label, { fs: 13, fw: 700, a: m.a || 'middle' });
    });
    if (o.title) g += txt(4, 16, o.title, { fs: 13, a: 'start', fw: 700, c: 'var(--dim)' });
    return { svg: `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(o.title || 'grafik')}">${g}</svg>`, H };
  }

  // sampel V dan M dari hasil solveBeam, dengan lompatan pada titik beban
  function sampleVM(res, s, n) {
    n = n || 240; const L = s.L; let xs = []; for (let i = 0; i <= n; i++) xs.push(L * i / n);
    const jumps = []; (s.P || []).forEach(o => jumps.push(o.x)); (s.supports || []).forEach(o => jumps.push(o.x)); (s.M || []).forEach(o => jumps.push(o.x));
    jumps.forEach(x => { xs.push(x - 1e-7, x + 1e-7); }); xs = xs.filter(x => x >= 0 && x <= L).sort((a, b) => a - b);
    const V = [], M = [];
    xs.forEach(x => { const r = res.VM(x); V.push([x, Math.abs(r.V) < 1e-9 ? 0 : r.V]); M.push([x, Math.abs(r.M) < 1e-9 ? 0 : r.M]); });
    V.unshift([0, 0]); V.push([L, 0]); M.unshift([0, 0]); M.push([L, 0]);
    return { V, M };
  }

  // garis pengaruh numerik: Q(x) untuk beban satuan bergerak. q={type:'R'|'Rm'|'V'|'M', at}
  function influence(s, q, n) {
    n = n || 120; const out = [];
    let pos = []; for (let i = 0; i <= n; i++) pos.push(s.L * i / n);
    if (q.at !== undefined) pos.push(q.at);
    (s.hinges || []).forEach(x => pos.push(x)); (s.supports || []).forEach(o => pos.push(o.x));
    pos = uniq(pos.filter(x => x >= 0 && x <= s.L));
    pos.forEach(x => {
      const r = solveBeam(Object.assign({}, s, { P: [{ x, v: 1 }], W: [], M: [], h: s.L / 40, extra: [q.at ?? 0] }));
      if (r.unstable) return;
      const cl = y => Math.abs(y) < 1e-9 ? 0 : y;
      if (q.type === 'R' || q.type === 'Rm') { const rr = r.R.find(o => Math.abs(o.x - q.at) < 1e-6); out.push([x, cl(rr ? (q.type === 'R' ? rr.Ry : rr.M) : 0)]); }
      else if (q.type === 'M') out.push([x, cl(r.VM(q.at).M)]);
      else if (Math.abs(x - q.at) < 1e-9) { out.push([x, cl(r.VM(q.at + 1e-7).V)]); out.push([x, cl(r.VM(q.at - 1e-7).V)]); }
      else out.push([x, cl(r.VM(q.at + 1e-7).V)]);
    });
    return out;
  }

  G.ENG = { solveBeam, structSVG, plotSVG, sampleVM, influence, f2, esc, arrow, txt };
})(typeof window !== 'undefined' ? window : globalThis);
