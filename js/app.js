/* app.js — router, rendering, interaksi */
{
  'use strict';
  const G = window, E = G.ENG, FIG = G.FIG;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const H = String.raw;
  const fm = (v, d = 2) => { const r = Math.abs(v) < 5e-9 ? 0 : v; return (+r.toFixed(d)).toString().replace('.', ',').replace('-', '−'); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- penyimpanan ---------- */
  const KEY = 'anstruk-uas-v1';
  let ST = { done: {}, gen: { ok: 0, n: 0 }, quiz: { ok: 0, n: 0 }, known: {}, soal: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) ST = Object.assign(ST, s); } catch (e) { /* abaikan */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { /* abaikan */ } };

  /* ---------- tema ---------- */
  const setTheme = t => { document.documentElement.dataset.theme = t; try { localStorage.setItem(KEY + '-theme', t); } catch (e) { } };
  try { const t = localStorage.getItem(KEY + '-theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) { }

  /* ---------- KaTeX & figur ---------- */
  const math = root => { if (G.renderMathInElement) G.renderMathInElement(root, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false }); };
  const figW = new WeakMap();
  const ro = new ResizeObserver(ents => ents.forEach(en => { const el = en.target, w = Math.round(el.clientWidth); if (w > 0 && Math.abs((figW.get(el) || 0) - w) > 16) drawFig(el); }));
  function drawFig(el) {
    const id = el.dataset.fig, f = FIG[id]; const w = Math.max(280, Math.min(900, Math.round(el.clientWidth)));
    if (!f) { el.textContent = '[gambar ' + id + ' tidak ditemukan]'; return; }
    figW.set(el, w);
    try { el.innerHTML = f(w, el.dataset.arg); } catch (e) { el.textContent = 'Gagal menggambar ' + id; console.error(e); }
  }
  function figs(root) { $$('.fig', root).forEach(el => { drawFig(el); ro.observe(el); }); }
  const after = root => { figs(root); math(root); };

  /* ---------- data bantu ---------- */
  const TOP = {}; G.TOPICS.forEach(t => { TOP[t.id] = t; });
  const UAS = G.TOPICS.filter(t => t.uas), BASE = G.TOPICS.filter(t => !t.uas);
  const topName = id => (TOP[id] || {}).nm || id;
  const topCol = id => (TOP[id] || {}).col || 't0';
  const NAV = [['home', 'Beranda'], ['materi', 'Materi'], ['soal', 'Soal PPT'], ['latihan', 'Latihan'], ['cheatsheet', 'Cheatsheet'], ['hafalan', 'Hafalan'], ['glosarium', 'Glosarium'], ['aplikasi', 'Aplikasi'], ['lab', 'Lab interaktif']];

  /* ---------- kerangka ---------- */
  const app = $('#app');
  $('#nav').innerHTML = NAV.map(n => `<a href="#${n[0]}" data-v="${n[0]}">${n[1]}</a>`).join('');
  $('#themeBtn').addEventListener('click', () => { const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); setTheme(cur === 'dark' ? 'light' : 'dark'); });

  /* =========================================================
     HERO: simulator truk di atas jembatan (garis pengaruh)
     ========================================================= */
  function heroSim(box) {
    const L = 20, P1 = 100, P2 = 50, d = 4;
    box.innerHTML = H`<div class="sim-ctrl">
      <label>Posisi truk <input type="range" id="hx" min="-4" max="24" step="0.1" value="7"></label>
      <label>Titik C yang ditinjau <input type="range" id="hc" min="1" max="19" step="0.5" value="8"></label>
      <div class="seg" id="hq"><button data-q="M" class="on">Momen M<sub>C</sub></button><button data-q="V">Geser V<sub>C</sub></button><button data-q="R">Reaksi R<sub>A</sub></button></div>
    </div><div class="sim-svg" id="hsvg"></div><div class="sim-read" id="hread"></div>`;
    let q = 'M';
    const draw = () => {
      const W = Math.max(300, Math.min(980, box.clientWidth)), x = +$('#hx', box).value, c = +$('#hc', box).value, a = c, b = L - c;
      const f = q === 'R' ? (t => 1 - t / L) : q === 'V' ? (t => t < a ? -t / L : 1 - t / L) : (t => t <= a ? t * b / L : a * (L - t) / L);
      const pl = 36, pr = 36, sx = (W - pl - pr) / L, X = t => pl + t * sx;
      const deckY = 120, Hh = 330;
      const ilTop = 210, ilH = 90;
      const ys = [0, a - 1e-9, a + 1e-9, L].map(f); const ymax = Math.max(...ys, 0), ymin = Math.min(...ys, 0); const sc = ilH / ((ymax - ymin) || 1);
      const Y = y => ilTop + (ymax - y) * sc;
      const axles = [[x, P2], [x + d, P1]];
      let g = '';
      // langit & sungai
      g += `<rect x="0" y="0" width="${W}" height="${deckY + 60}" fill="var(--sky)"/><path d="M0 ${deckY + 40} Q ${W / 4} ${deckY + 28} ${W / 2} ${deckY + 40} T ${W} ${deckY + 40} V ${deckY + 60} H 0 Z" fill="var(--water)"/>`;
      // pilar & tumpuan
      g += `<path d="M${X(0) - 14} ${deckY + 60} L${X(0) - 6} ${deckY + 8} H${X(0) + 6} L${X(0) + 14} ${deckY + 60} Z" fill="var(--concrete)"/><path d="M${X(L) - 14} ${deckY + 60} L${X(L) - 6} ${deckY + 8} H${X(L) + 6} L${X(L) + 14} ${deckY + 60} Z" fill="var(--concrete)"/>`;
      // dek (melendut sedikit sesuai posisi beban)
      let defl = ''; for (let i = 0; i <= 60; i++) { const t = L * i / 60; let v = 0; axles.forEach(([p, P]) => { if (p < 0 || p > L) return; const aa = p, bb = L - p; v += P * (t <= aa ? bb * t * (L * L - bb * bb - t * t) : aa * (L - t) * (L * L - aa * aa - (L - t) * (L - t))) / (6 * L); }); defl += (i ? 'L' : 'M') + X(t) + ' ' + (deckY + v / 2600) ; }
      g += `<path d="${defl}" stroke="var(--beam)" stroke-width="10" fill="none" stroke-linecap="round"/>`;
      g += `<path d="M${X(0)} ${deckY + 5} l-9 14 h18 z" fill="var(--sup)"/><circle cx="${X(L)}" cy="${deckY + 12}" r="6" fill="var(--sup)"/>`;
      // titik C
      g += `<line x1="${X(c)}" y1="${deckY - 70}" x2="${X(c)}" y2="${ilTop + ilH + 14}" stroke="var(--c4)" stroke-dasharray="5 5" stroke-width="1.6"/><text x="${X(c)}" y="${deckY - 76}" text-anchor="middle" font-weight="800" fill="var(--c4)" font-size="14">C</text>`;
      // truk (ke kanan; kabin di depan = P1)
      const tx = X(x), tw = d * sx;
      g += `<g transform="translate(${tx},${deckY - 6})"><rect x="${-0.12 * tw}" y="-44" width="${tw * 0.78}" height="34" rx="5" fill="var(--c1)"/><rect x="${tw * 0.7}" y="-38" width="${tw * 0.42}" height="28" rx="6" fill="var(--c3)"/><rect x="${tw * 0.86}" y="-34" width="${tw * 0.18}" height="11" rx="2" fill="var(--sky)"/><circle cx="0" cy="-6" r="8" fill="var(--ink)"/><circle cx="${tw}" cy="-6" r="8" fill="var(--ink)"/><circle cx="0" cy="-6" r="3" fill="var(--bg)"/><circle cx="${tw}" cy="-6" r="3" fill="var(--bg)"/>
        <text x="0" y="-52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${P2} kN</text><text x="${tw}" y="-52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${P1} kN</text></g>`;
      // GP
      const pts = [[0, f(0)], [a, f(a - 1e-9)], [a, f(a + 1e-9)], [L, f(L)]];
      const path = pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1])).join('');
      g += `<text x="6" y="${ilTop - 22}" font-size="13" font-weight="700" fill="var(--dim)">Garis pengaruh ${q === 'M' ? 'M_C (m)' : q === 'V' ? 'V_C' : 'R_A'} — beban 1 kN berjalan</text>`;
      g += `<path d="${path} L${X(L)} ${Y(0)} L${X(0)} ${Y(0)} Z" fill="var(--c2)" opacity=".22"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(L)}" y2="${Y(0)}" stroke="var(--ink)"/><path d="${path}" fill="none" stroke="var(--c2)" stroke-width="3"/>`;
      let tot = 0;
      axles.forEach(([p, P]) => { if (p < 0 || p > L) return; const y = f(p); tot += P * y; g += `<line x1="${X(p)}" y1="${deckY + 20}" x2="${X(p)}" y2="${Y(y)}" stroke="var(--c1)" stroke-dasharray="2 4"/><circle cx="${X(p)}" cy="${Y(y)}" r="6" fill="var(--c1)" stroke="var(--bg)" stroke-width="2"/><text x="${X(p) + 8}" y="${Y(y) + (y >= 0 ? -8 : 18)}" font-size="12" font-weight="700" fill="var(--ink)">${fm(y, 3)}</text>`; });
      $('#hsvg', box).innerHTML = `<svg viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" role="img" aria-label="Simulasi truk di atas jembatan dan garis pengaruh">${g}</svg>`;
      const unit = q === 'M' ? 'kN·m' : 'kN', nm = q === 'M' ? 'M<sub>C</sub>' : q === 'V' ? 'V<sub>C</sub>' : 'R<sub>A</sub>';
      $('#hread', box).innerHTML = `<div><span>Rumus</span><b>${nm} = Σ P·y</b></div><div><span>Gandar belakang</span><b>${P2} × ${fm(x >= 0 && x <= L ? f(x) : 0, 3)}</b></div><div><span>Gandar depan</span><b>${P1} × ${fm(x + d >= 0 && x + d <= L ? f(x + d) : 0, 3)}</b></div><div class="big"><span>${nm} sekarang</span><b>${fm(tot)} ${unit}</b></div>`;
    };
    $$('#hq button', box).forEach(bt => bt.addEventListener('click', () => { q = bt.dataset.q; $$('#hq button', box).forEach(b => b.classList.toggle('on', b === bt)); draw(); }));
    $('#hx', box).addEventListener('input', draw); $('#hc', box).addEventListener('input', draw);
    draw(); new ResizeObserver(draw).observe(box);
  }

  /* ---------- kartu topik ---------- */
  const topicCard = t => `<a class="tcard ${t.col}" href="#${t.id}"><span class="tc-src">${esc(t.src)}</span><b>${esc(t.nm)}</b><span class="tc-n">${G.SOAL.filter(s => s.t === t.id).length} soal PPT</span>${ST.done[t.id] ? '<span class="tick">Selesai</span>' : ''}</a>`;

  /* =========================================================
     VIEWS
     ========================================================= */
  const V = {};
  V.home = () => {
    const nDone = UAS.filter(t => ST.done[t.id]).length;
    app.innerHTML = H`
<section class="hero">
  <div class="hero-txt"><p class="kicker">Analisis Struktur I · Teknik Sipil & Lingkungan</p>
  <h1>Belajar Anstruk buat <span class="hl">UAS</span>, dari nol sampai bisa.</h1>
  <p class="lead">Semua materi pertemuan 8 ke atas (Cremona, defleksi, slope-deflection, garis pengaruh, gaya dalam) dijelaskan pakai bahasa bayi, lengkap dengan ${G.SOAL.length} soal dari PPT yang dibahas langkah demi langkah, ${G.MCQ.length} kuis teori, dan generator soal hitungan tanpa batas.</p>
  <div class="cta"><a class="btn b1" href="#${UAS[0].id}">Mulai belajar</a><a class="btn b2" href="#soal">Soal PPT + pembahasan</a><a class="btn b3" href="#latihan">Latihan</a></div></div>
  <div class="hero-sim card"><p class="sim-title">Coba geser truknya. Inilah inti <b>garis pengaruh</b>: nilai di titik C = jumlah (beban × tinggi grafik di bawah roda).</p><div id="hero"></div></div>
</section>
<section><div class="sec-h"><h2>Peta jalan UAS</h2><span class="pill">${nDone}/${UAS.length} topik ditandai selesai</span></div>
<div class="bar"><i style="width:${100 * nDone / UAS.length}%"></i></div>
<div class="tgrid">${UAS.map(topicCard).join('')}</div></section>
<section><div class="sec-h"><h2>Fondasi (materi sebelum UTS)</h2><span class="pill soft">bekal wajib</span></div><div class="tgrid small">${BASE.map(topicCard).join('')}</div></section>
<section><div class="sec-h"><h2>Alat belajar</h2></div><div class="tools">
${[['soal', 'Soal PPT', 'Semua contoh, latihan, tugas & homework di slide, dengan diagram dan langkah lengkap.', 'c1'], ['latihan', 'Latihan', `${G.MCQ.length} kuis teori + ${G.GEN.length} generator soal hitungan yang langsung dinilai.`, 'c2'], ['cheatsheet', 'Cheatsheet', 'Semua rumus & aturan dalam satu halaman.', 'c3'], ['hafalan', 'Hafalan', `${G.FLASH.length} kartu bolak-balik + jembatan keledai.`, 'c4'], ['glosarium', 'Glosarium', `${G.GLOS.length} istilah Indonesia–Inggris.`, 'c5'], ['aplikasi', 'Aplikasi', 'Dipakai di mana di dunia sipil & lingkungan?', 'c6'], ['lab', 'Lab interaktif', 'Main-main dengan balok: SFD, BMD, lendutan, garis pengaruh.', 'c1']].map(x => `<a class="tool ${x[3]}" href="#${x[0]}"><b>${x[1]}</b><span>${x[2]}</span></a>`).join('')}
</div></section>
<section class="card note"><h3>Cara pakai situs ini supaya nilai UAS aman</h3><ol><li>Baca materi tiap topik UAS berurutan, mainkan gambarnya.</li><li>Kerjakan soal PPT topik itu <b>sendiri dulu</b>, baru buka langkah satu per satu.</li><li>Ulangi pakai generator sampai 3× benar berturut-turut.</li><li>H-1: baca cheatsheet + kartu hafalan.</li></ol><p class="dim">Catatan koreksi slide: hlm. 155 menulis S8 = +1000, yang benar −1000 (tekan); hlm. 156 tertulis "1 cm = 2000", seharusnya 1000 kg tekan; hlm. 193 rumus M12 seharusnya memakai θ2 (bukan 2θ2); hlm. 226 gambar bertuliskan 10 m tetapi penyelesaian memakai 10 ft.</p></section>`;
    heroSim($('#hero'));
  };

  V.materi = () => {
    app.innerHTML = H`<section><div class="sec-h"><h2>Materi UAS (pertemuan 8 ke atas)</h2></div><div class="tgrid">${UAS.map(topicCard).join('')}</div></section>
<section><div class="sec-h"><h2>Fondasi pra-UTS</h2></div><div class="tgrid small">${BASE.map(topicCard).join('')}</div></section>`;
  };

  function soalCard(s, open) {
    return H`<article class="soal ${topCol(s.t)}" id="s-${s.id}" data-id="${s.id}">
<header><span class="sid">${s.id}</span>${s.uas ? '<span class="uas">UAS</span>' : ''}<span class="src">${esc(s.src)}</span>${ST.soal[s.id] ? '<span class="tick">Sudah dicoba</span>' : ''}</header>
<h3>${s.title}</h3><div class="q">${s.q}</div>
<div class="stepbox"><ol class="sol">${s.steps.map((x, i) => `<li${open ? '' : ' hidden'}>${x}</li>`).join('')}</ol>
<div class="ans"${open ? '' : ' hidden'}><b>Jawaban akhir</b><div>${s.ans}</div></div>
<div class="row"><button class="btn sm b1 nx">${open ? 'Selesai' : 'Langkah berikutnya'}</button><button class="btn sm ghost all">Tampilkan semua</button><button class="btn sm ghost hide">Tutup</button></div></div></article>`;
  }
  function bindSoal(root) {
    $$('.soal', root).forEach(card => {
      const lis = $$('.sol > li', card), ans = $('.ans', card), nx = $('.nx', card);
      const upd = () => { const n = lis.filter(l => !l.hidden).length; nx.textContent = n < lis.length ? `Langkah berikutnya (${n}/${lis.length})` : ans.hidden ? 'Lihat jawaban akhir' : 'Selesai'; };
      const mark = () => { const id = card.dataset.id; if (!ST.soal[id]) { ST.soal[id] = 1; save(); } };
      nx.addEventListener('click', () => { const h = lis.find(l => l.hidden); if (h) { h.hidden = false; math(h); figs(h); } else { ans.hidden = false; mark(); } upd(); });
      $('.all', card).addEventListener('click', () => { lis.forEach(l => { l.hidden = false; }); ans.hidden = false; mark(); math(card); figs(card); upd(); });
      $('.hide', card).addEventListener('click', () => { lis.forEach(l => { l.hidden = true; }); ans.hidden = true; upd(); });
      upd();
    });
  }

  function topicView(id) {
    const t = TOP[id], all = G.TOPICS, i = all.indexOf(t), prev = all[i - 1], next = all[i + 1];
    const rel = G.SOAL.filter(s => s.t === id);
    app.innerHTML = H`<article class="topic ${t.col}">
<div class="tband ${t.col}"><p class="kicker">${t.uas ? 'Materi UAS' : 'Fondasi'} · slide ${esc(t.src)}</p><h1>${t.nm}</h1>
<button class="btn sm ${ST.done[id] ? 'b2' : 'light'}" id="doneBtn">${ST.done[id] ? 'Sudah ditandai selesai' : 'Tandai selesai'}</button></div>
<div class="prose">${t.html}</div>
${rel.length ? H`<section class="relsoal"><h2>Soal PPT topik ini (${rel.length})</h2><p class="dim">Coba kerjakan dulu di kertas, lalu buka langkahnya satu per satu.</p>${rel.map(s => soalCard(s)).join('')}</section>` : ''}
<nav class="pn">${prev ? `<a class="btn ghost" href="#${prev.id}">← ${esc(prev.nm)}</a>` : '<span></span>'}${next ? `<a class="btn ghost" href="#${next.id}">${esc(next.nm)} →</a>` : ''}</nav></article>`;
    $('#doneBtn').addEventListener('click', () => { ST.done[id] = !ST.done[id]; save(); topicView(id); after(app); });
    const pp = $('#polyPlayer'); if (pp) polyPlayer(pp);
    const ft = $('#femTable'); if (ft) femTable(ft);
    bindSoal(app);
  }

  /* ---------- pemutar poligon gaya Cremona ---------- */
  function polyPlayer(box) {
    const order = ['A', 'C', 'D', 'F', 'E', 'B'];
    const note = {
      A: H`Buhul A: gaya luar \(R_A=2000\) ↑ dan \(P_1=500\) ↓ digambar dulu, lalu dua garis sejajar S1 dan S5 menutup poligon. S1 mengarah ke A → tekan 3000; S5 menjauhi A → tarik 2598.`,
      C: H`Buhul C: mulai dari S1 yang sudah diketahui (sekarang mendorong C), tambah \(P_2=1000\), lalu tutup dengan S2 dan S8 → keduanya tekan (2000 dan 1000).`,
      D: H`Buhul D (puncak): S2 → \(P_3\) → S3 → S7. Karena simetris S3 = S2 = −2000, dan S7 = +1000 (tarik, menggantung F).`,
      F: H`Buhul F (bawah tengah): tidak ada beban luar. S5, S8, S7 sudah diketahui → tutup dengan S9 dan S6: S9 = −1000, S6 = +2598.`,
      E: H`Buhul E: cek simetri. S9, S3, \(P_4\), S4 → S4 = −3000 (tekan).`,
      B: H`Buhul B: kontrol terakhir. S6, S4, \(P_5\), \(R_B\) harus menutup tepat. Kalau menutup, semua hitungan benar.`
    };
    box.innerHTML = `<div class="pp-head"><b>Putar Cremona buhul demi buhul</b><div class="seg">${order.map((j, i) => `<button data-j="${j}"${i ? '' : ' class="on"'}>${j}</button>`).join('')}</div></div><div class="pp-body"><div class="fig" data-fig="poly" data-arg="A"></div><p class="pp-note"></p></div>`;
    const show = j => { const f = $('.fig', box); f.dataset.arg = j; drawFig(f); $('.pp-note', box).innerHTML = note[j]; math($('.pp-note', box)); $$('button', box).forEach(b => b.classList.toggle('on', b.dataset.j === j)); };
    $$('button', box).forEach(b => b.addEventListener('click', () => show(b.dataset.j)));
    setTimeout(() => show('A'));
  }

  /* ---------- tabel FEM bergambar ---------- */
  function femTable(box) {
    const rows = [
      ['p', 'Beban P di tengah', H`\(-\dfrac{PL}{8}\)`, H`\(+\dfrac{PL}{8}\)`, H`\(-\dfrac{3PL}{16}\)`],
      ['pab', 'Beban P sejarak a dari A', H`\(-\dfrac{Pab^2}{L^2}\)`, H`\(+\dfrac{Pa^2b}{L^2}\)`, H`\(-\dfrac{Pb(L^2-b^2)}{2L^2}\)`],
      ['p2', 'Dua P di sepertiga bentang', H`\(-\dfrac{2PL}{9}\)`, H`\(+\dfrac{2PL}{9}\)`, H`\(-\dfrac{PL}{3}\)`],
      ['p3', 'Tiga P di seperempat bentang', H`\(-\dfrac{15PL}{48}\)`, H`\(+\dfrac{15PL}{48}\)`, H`\(-\dfrac{15PL}{32}\)`],
      ['w', 'Beban merata penuh', H`\(-\dfrac{wL^2}{12}\)`, H`\(+\dfrac{wL^2}{12}\)`, H`\(-\dfrac{wL^2}{8}\)`],
      ['wh', 'Merata setengah bentang kiri', H`\(-\dfrac{11wL^2}{192}\)`, H`\(+\dfrac{5wL^2}{192}\)`, H`\(-\dfrac{9wL^2}{128}\)`],
      ['tri', 'Segitiga, maksimum di A', H`\(-\dfrac{wL^2}{20}\)`, H`\(+\dfrac{wL^2}{30}\)`, H`\(-\dfrac{wL^2}{15}\)`],
      ['tri2', 'Segitiga simetris (puncak di tengah)', H`\(-\dfrac{5wL^2}{96}\)`, H`\(+\dfrac{5wL^2}{96}\)`, H`\(-\dfrac{5wL^2}{64}\)`]
    ];
    box.innerHTML = rows.map(r => `<div class="femc"><div class="fig" data-fig="femglyph" data-arg="${r[0]}"></div><b>${r[1]}</b><div class="femv"><span>FEM<sub>AB</sub></span>${r[2]}<span>FEM<sub>BA</sub></span>${r[3]}<span>B sendi: M<sub>AB</sub></span>${r[4]}</div></div>`).join('') + '<p class="figcap">Perjanjian: searah jarum jam positif. Kolom terakhir = momen ujung A bila ujung B sendi/rol (FEM<sub>AB</sub> − ½ FEM<sub>BA</sub>). Semua rumus dicek ulang dengan analisis numerik.</p>';
  }

  /* ---------- Soal PPT ---------- */
  let soalFilter = 'uas';
  V.soal = (goto) => {
    const tops = [...new Set(G.SOAL.map(s => s.t))];
    const list = G.SOAL.filter(s => soalFilter === 'all' ? true : soalFilter === 'uas' ? s.uas : s.t === soalFilter);
    app.innerHTML = H`<section><div class="sec-h"><h2>Soal dari PPT + pembahasan lengkap</h2><span class="pill">${Object.keys(ST.soal).length}/${G.SOAL.length} sudah dicoba</span></div>
<p class="dim">Semua contoh, latihan, tugas, dan homework dari slide. Klik "Langkah berikutnya" untuk membuka penyelesaian sedikit demi sedikit.</p>
<div class="chips" id="sf"><button data-f="uas">Materi UAS</button><button data-f="all">Semua</button>${tops.map(t => `<button data-f="${t}" class="${topCol(t)}">${esc(topName(t))}</button>`).join('')}</div>
<div id="slist">${list.map(s => soalCard(s, goto === s.id)).join('')}</div></section>`;
    $$('#sf button').forEach(b => { b.classList.toggle('on', b.dataset.f === soalFilter); b.addEventListener('click', () => { soalFilter = b.dataset.f; V.soal(); after(app); }); });
    bindSoal(app);
  };

  /* ---------- Latihan ---------- */
  let latTab = 'gen', quizTop = 'uas', quizSet = null;
  V.latihan = () => {
    app.innerHTML = H`<section><div class="sec-h"><h2>Latihan</h2><span class="pill">Hitungan benar: ${ST.gen.ok}/${ST.gen.n} · Kuis benar: ${ST.quiz.ok}/${ST.quiz.n}</span></div>
<div class="tabs"><button data-t="gen">Generator soal hitungan</button><button data-t="quiz">Kuis teori (${G.MCQ.length})</button></div><div id="lat"></div></section>`;
    $$('.tabs button').forEach(b => { b.classList.toggle('on', b.dataset.t === latTab); b.addEventListener('click', () => { latTab = b.dataset.t; V.latihan(); after(app); }); });
    if (latTab === 'quiz') quizView($('#lat')); else genView($('#lat'));
  };

  function quizView(box) {
    const tops = [...new Set(G.MCQ.map(q => q[0]))];
    const pool = G.MCQ.map((q, i) => i).filter(i => quizTop === 'all' || (quizTop === 'uas' ? (TOP[G.MCQ[i][0]] || {}).uas : G.MCQ[i][0] === quizTop));
    if (!quizSet || quizSet.top !== quizTop) quizSet = { top: quizTop, ids: shuffle(pool).slice(0, 10) };
    box.innerHTML = H`<div class="chips" id="qf"><button data-f="uas">Materi UAS</button><button data-f="all">Semua</button>${tops.map(t => `<button data-f="${t}" class="${topCol(t)}">${esc(topName(t))}</button>`).join('')}</div>
<p class="dim">Ronde 10 soal acak dari ${pool.length} soal. Jawab, lalu baca penjelasannya, karena penjelasan itulah yang sering keluar di soal teori.</p>
<div id="qs">${quizSet.ids.map((i, k) => { const q = G.MCQ[i]; return `<div class="mcq ${topCol(q[0])}" data-i="${i}"><p><b>${k + 1}.</b> ${q[1]}</p><div class="opts">${q[2].map((o, j) => `<button data-j="${j}"><i>${'ABCD'[j]}</i>${o}</button>`).join('')}</div><div class="why" hidden></div></div>`; }).join('')}</div>
<div class="row"><span class="score" id="qscore"></span><button class="btn b1" id="qnew">Ronde baru</button></div>`;
    $$('#qf button').forEach(b => { b.classList.toggle('on', b.dataset.f === quizTop); b.addEventListener('click', () => { quizTop = b.dataset.f; quizSet = null; quizView(box); after(box); }); });
    let ok = 0, n = 0;
    $$('.mcq', box).forEach(m => {
      const q = G.MCQ[+m.dataset.i];
      $$('.opts button', m).forEach(b => b.addEventListener('click', () => {
        if (m.classList.contains('done')) return; m.classList.add('done');
        const j = +b.dataset.j, right = j === q[3]; n++; if (right) ok++;
        ST.quiz.n++; if (right) ST.quiz.ok++; save();
        $$('.opts button', m).forEach(x => { const k = +x.dataset.j; x.classList.toggle('right', k === q[3]); x.classList.toggle('wrong', k === j && !right); });
        const w = $('.why', m); w.hidden = false; w.innerHTML = `<b>${right ? 'Benar!' : 'Belum tepat.'}</b> ${q[4]}`; math(w);
        $('#qscore').textContent = `Skor ronde: ${ok}/${n}` + (n === quizSet.ids.length ? (ok >= 8 ? ' · mantap!' : ' · ulangi topik yang salah ya') : '');
      }));
    });
    $('#qnew').addEventListener('click', () => { quizSet = null; quizView(box); after(box); });
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  let genSel = 'G1', genInst = null;
  function genView(box) {
    const g = G.GEN.find(x => x.id === genSel);
    if (!genInst || genInst.id !== genSel) genInst = { id: genSel, o: g.make() };
    const o = genInst.o;
    FIG.__gen = o.fig; FIG.__genAfter = o.afterFig || (() => '');
    box.innerHTML = H`<div class="genlist">${G.GEN.map(x => `<button data-g="${x.id}" class="${topCol(x.t)}${x.id === genSel ? ' on' : ''}"><small>${esc(topName(x.t))}</small>${esc(x.nm)}</button>`).join('')}</div>
<article class="soal gen ${topCol(g.t)}"><header><span class="sid">${g.id}</span><span class="src">angka diacak setiap klik "Soal baru"</span></header>
<div class="q">${o.q}</div><div class="fig" data-fig="__gen"></div>
<form class="ansform" autocomplete="off">${o.asks.map((a, i) => `<label><span>${a[0]}</span><input inputmode="decimal" data-i="${i}" placeholder="angka"><em>${a[2]}</em><b class="mk"></b></label>`).join('')}
<div class="row"><button class="btn b1" type="submit">Periksa</button><button class="btn ghost" type="button" id="gsol">Lihat pembahasan</button><button class="btn b3" type="button" id="gnew">Soal baru</button></div></form>
<p class="dim">Pakai koma atau titik untuk desimal. Toleransi ±1% (pembulatan aman). Tanda (+/−) dinilai.</p>
<div class="gsteps" hidden><ol class="sol">${o.steps.map(s => `<li>${s}</li>`).join('')}</ol><div class="fig" data-fig="__genAfter"></div><div class="ans"><b>Jawaban</b><div>${o.asks.map(a => `${a[0]} = <b>${fm(a[1])}</b> ${a[2]}`).join(' · ')}</div></div></div></article>`;
    $$('.genlist button', box).forEach(b => b.addEventListener('click', () => { genSel = b.dataset.g; genInst = null; genView(box); after(box); }));
    $('#gnew', box).addEventListener('click', () => { genInst = null; genView(box); after(box); });
    $('#gsol', box).addEventListener('click', () => { const s = $('.gsteps', box); s.hidden = false; after(s); });
    $('.ansform', box).addEventListener('submit', ev => {
      ev.preventDefault(); let all = true;
      $$('input', box).forEach(inp => {
        const a = o.asks[+inp.dataset.i], v = parseFloat(inp.value.replace('−', '-').replace(/\s/g, '').replace(',', '.'));
        const tol = Math.max(Math.abs(a[1]) * (o.tol || 0.01), 0.02); const okk = isFinite(v) && Math.abs(v - a[1]) <= tol;
        const mk = inp.parentNode.querySelector('.mk'); mk.textContent = okk ? 'benar' : 'cek lagi'; mk.className = 'mk ' + (okk ? 'ok' : 'no'); if (!okk) all = false;
      });
      ST.gen.n++; if (all) ST.gen.ok++; save();
      if (all) { const s = $('.gsteps', box); s.hidden = false; after(s); }
    });
  }

  /* ---------- Cheatsheet ---------- */
  V.cheatsheet = () => {
    app.innerHTML = H`<section><div class="sec-h"><h2>Cheatsheet super lengkap</h2><span class="pill soft">baca H-1</span></div><div class="cheat">${G.CHEAT.map(c => `<div class="ccard ${c.col}"><h3>${c.nm}</h3>${c.html}</div>`).join('')}</div></section>`;
  };

  /* ---------- Hafalan ---------- */
  let flTop = 'all', flIdx = 0, flDeck = null;
  V.hafalan = () => {
    const tops = [...new Set(G.FLASH.map(f => f[0]))];
    if (!flDeck || flDeck.top !== flTop) { flDeck = { top: flTop, ids: G.FLASH.map((f, i) => i).filter(i => flTop === 'all' || G.FLASH[i][0] === flTop) }; flIdx = 0; }
    const nKnown = Object.keys(ST.known).length;
    app.innerHTML = H`<section><div class="sec-h"><h2>Kartu hafalan</h2><span class="pill">${nKnown}/${G.FLASH.length} sudah hafal</span></div>
<div class="chips" id="ff"><button data-f="all">Semua</button>${tops.map(t => `<button data-f="${t}" class="${topCol(t)}">${esc(topName(t))}</button>`).join('')}</div>
<div class="flash-wrap"><div class="flash" id="fc" tabindex="0" role="button" aria-label="Balik kartu"><div class="ff front"></div><div class="ff back"></div></div>
<div class="row center"><button class="btn ghost" id="fp">← Sebelumnya</button><span id="fn" class="dim"></span><button class="btn ghost" id="fx">Berikutnya →</button></div>
<div class="row center"><button class="btn b2" id="fk">Sudah hafal</button><button class="btn b3" id="fs">Acak</button></div></div></section>
<section><div class="sec-h"><h2>Jembatan keledai</h2></div><div class="mnemo">${G.MNEMO.map(m => `<div class="mn"><b>${m[0]}</b><p>${m[1]}</p></div>`).join('')}</div></section>`;
    const card = $('#fc');
    const show = () => { const f = G.FLASH[flDeck.ids[flIdx]]; card.classList.remove('flip'); card.className = 'flash ' + topCol(f[0]) + (ST.known[f[1]] ? ' known' : ''); $('.front', card).innerHTML = `<small>${esc(topName(f[0]))}</small><p>${f[1]}</p><em>klik untuk membalik</em>`; $('.back', card).innerHTML = `<p>${f[2]}</p>`; math(card); $('#fn').textContent = `${flIdx + 1} / ${flDeck.ids.length}`; $('#fk').textContent = ST.known[f[1]] ? 'Belum hafal' : 'Sudah hafal'; };
    card.addEventListener('click', () => card.classList.toggle('flip'));
    card.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); card.classList.toggle('flip'); } });
    $('#fp').addEventListener('click', () => { flIdx = (flIdx - 1 + flDeck.ids.length) % flDeck.ids.length; show(); });
    $('#fx').addEventListener('click', () => { flIdx = (flIdx + 1) % flDeck.ids.length; show(); });
    $('#fs').addEventListener('click', () => { flDeck.ids = shuffle(flDeck.ids); flIdx = 0; show(); });
    $('#fk').addEventListener('click', () => { const f = G.FLASH[flDeck.ids[flIdx]]; if (ST.known[f[1]]) delete ST.known[f[1]]; else ST.known[f[1]] = 1; save(); $('.pill').textContent = `${Object.keys(ST.known).length}/${G.FLASH.length} sudah hafal`; flIdx = (flIdx + 1) % flDeck.ids.length; show(); });
    $$('#ff button').forEach(b => { b.classList.toggle('on', b.dataset.f === flTop); b.addEventListener('click', () => { flTop = b.dataset.f; V.hafalan(); after(app); }); });
    show();
  };

  /* ---------- Glosarium ---------- */
  V.glosarium = () => {
    app.innerHTML = H`<section><div class="sec-h"><h2>Glosarium</h2><span class="pill">${G.GLOS.length} istilah</span></div>
<input class="search" id="gq" placeholder="Cari istilah, bahasa Inggris, atau arti…" aria-label="Cari istilah"><div class="glos" id="gl"></div></section>`;
    const draw = () => { const q = $('#gq').value.trim().toLowerCase(); const list = G.GLOS.filter(g => !q || (g[0] + ' ' + g[1] + ' ' + g[2]).toLowerCase().includes(q)).sort((a, b) => a[0].localeCompare(b[0], 'id'));
      $('#gl').innerHTML = list.length ? list.map(g => `<div class="gitem ${topCol(g[3])}"><b>${esc(g[0])}</b><i>${esc(g[1])}</i><p>${g[2]}</p><a href="#${g[3]}">${esc(topName(g[3]))}</a></div>`).join('') : '<p class="dim">Tidak ada yang cocok.</p>'; };
    $('#gq').addEventListener('input', draw); draw();
  };

  /* ---------- Aplikasi ---------- */
  V.aplikasi = () => {
    app.innerHTML = H`<section><div class="sec-h"><h2>Aplikasi di teknik sipil & lingkungan</h2></div><p class="dim">Kenapa harus belajar ini? Karena semuanya ada di sekitar kita: dari atap IPAL sampai jembatan pipa PDAM.</p>
${G.APLIK.map(a => `<div class="aplik ${topCol(a.t)}"><h3><a href="#${a.t}">${a.nm}</a></h3><div class="ap2"><div><h4 class="sip">Teknik Sipil</h4>${a.sipil.map(x => `<div class="apc"><b>${x[0]}</b><p>${x[1]}</p></div>`).join('')}</div><div><h4 class="lin">Teknik Lingkungan</h4>${a.ling.map(x => `<div class="apc"><b>${x[0]}</b><p>${x[1]}</p></div>`).join('')}</div></div></div>`).join('')}
<div class="fig" data-fig="rebar2"></div><div class="fig" data-fig="fixfix"></div></section>`;
  };

  /* ---------- Lab interaktif ---------- */
  const lab = { sys: 'ss', L: 10, P: 20, xp: 4, w: 4, il: 'M', c: 4, mv: 6 };
  V.lab = () => {
    app.innerHTML = H`<section><div class="sec-h"><h2>Lab balok</h2><span class="pill soft">ubah angka, lihat diagram berubah</span></div>
<div class="card lab"><div class="ctrls">
<label>Sistem<select id="ls"><option value="ss">Sederhana (sendi–rol)</option><option value="cant">Kantilever</option><option value="oh">Overhang (rol di 0,75L)</option><option value="fr">Jepit–rol (tak tentu 1)</option><option value="ff">Jepit–jepit (tak tentu 2)</option><option value="cont">Menerus 2 bentang</option></select></label>
<label><span>Bentang L = <b id="lLv"></b> m</span><input type="range" id="lL" min="4" max="20" step="1"></label>
<label><span>Beban P = <b id="lPv"></b> kN</span><input type="range" id="lP" min="0" max="100" step="5"></label>
<label><span>Posisi P = <b id="lxv"></b> m</span><input type="range" id="lx" min="0" max="1" step="0.01"></label>
<label><span>Beban merata w = <b id="lwv"></b> kN/m</span><input type="range" id="lw" min="0" max="20" step="1"></label></div>
<div class="lab-out"><div class="fig" data-fig="__lab"></div><div id="lres" class="tbl"></div></div></div></section>
<section><div class="sec-h"><h2>Lab garis pengaruh</h2></div><div class="card lab"><div class="ctrls">
<label>Besaran<select id="li"><option value="M">Momen M di C</option><option value="V">Geser V di C</option><option value="R">Reaksi tumpuan kiri</option></select></label>
<label>Sistem<select id="lis"><option value="ss">Sederhana</option><option value="oh">Overhang</option><option value="cont">Menerus 2 bentang (tak tentu → lengkung)</option></select></label>
<label><span>Titik C = <b id="lcv"></b> m</span><input type="range" id="lc" min="0.05" max="0.95" step="0.01"></label>
<label><span>Posisi beban 10 kN = <b id="lmv"></b> m</span><input type="range" id="lm" min="0" max="1" step="0.01"></label></div>
<div class="lab-out"><div class="fig" data-fig="__il"></div><p id="ilres" class="big"></p></div></div></section>`;
    $('#ls').value = lab.sys; $('#lL').value = lab.L; $('#lP').value = lab.P; $('#lx').value = lab.xp / lab.L; $('#lw').value = lab.w;
    $('#lis').value = lab.ils || 'ss'; $('#li').value = lab.il; $('#lc').value = lab.cf || 0.4; $('#lm').value = lab.mf || 0.6;
    const spec = (sys, L) => {
      if (sys === 'ss') return [[0, 'pin'], [L, 'roller']];
      if (sys === 'cant') return [[0, 'fixedL']];
      if (sys === 'oh') return [[0, 'pin'], [0.75 * L, 'roller']];
      if (sys === 'fr') return [[0, 'fixedL'], [L, 'roller']];
      if (sys === 'ff') return [[0, 'fixedL'], [L, 'fixedR']];
      return [[0, 'pin'], [L / 2, 'roller'], [L, 'roller']];
    };
    const drawBeam = () => {
      lab.sys = $('#ls').value; lab.L = +$('#lL').value; lab.P = +$('#lP').value; lab.xp = Math.round(+$('#lx').value * lab.L * 10) / 10; lab.w = +$('#lw').value;
      $('#lLv').textContent = lab.L; $('#lPv').textContent = lab.P; $('#lxv').textContent = fm(lab.xp, 1); $('#lwv').textContent = lab.w;
      const L = lab.L, sup = spec(lab.sys, L);
      const b = { L, sup, P: lab.P ? [[lab.xp, lab.P, lab.P + ' kN']] : [], W: lab.w ? [[0, L, lab.w, lab.w, lab.w + ' kN/m']] : [], dims: [[0, L, L + ' m']] };
      FIG.__lab = W => G.beamDiag(W, b, { def: true }).map(s => `<div class="svgbox">${s}</div>`).join('');
      drawFig($('[data-fig="__lab"]'));
      const s = { L, supports: sup.map(x => ({ x: x[0], t: /fixed/.test(x[1]) ? 'fixed' : x[1] })), P: lab.P ? [{ x: lab.xp, v: lab.P }] : [], W: lab.w ? [{ x1: 0, x2: L, w1: lab.w, w2: lab.w }] : [] };
      const r = E.solveBeam(s); if (r.unstable) { $('#lres').innerHTML = ''; return; }
      let mx = { M: 0, x: 0 }, mn = { M: 0, x: 0 }; for (let i = 0; i <= 400; i++) { const x = L * i / 400, m = r.VM(x).M; if (m > mx.M) mx = { M: m, x }; if (m < mn.M) mn = { M: m, x }; }
      const dmax = Math.max(...r.v.map(Math.abs));
      $('#lres').innerHTML = `<table><thead><tr><th>Tumpuan (x)</th><th class="num">R vertikal (kN)</th><th class="num">Momen jepit (kN·m)</th></tr></thead><tbody>${r.R.map(q => `<tr><td>${({ pin: 'sendi', roller: 'rol', fixed: 'jepit' })[q.t] || q.t} (${fm(q.x, 2)} m)</td><td class="num">${fm(q.Ry)}</td><td class="num">${q.t === 'fixed' ? fm(q.M) : '–'}</td></tr>`).join('')}</tbody></table><p>M<sub>maks</sub> (+) = <b>${fm(mx.M)}</b> kN·m di x = ${fm(mx.x)} m · M<sub>min</sub> (−) = <b>${fm(mn.M)}</b> kN·m di x = ${fm(mn.x)} m<br>Lendutan maks ≈ <b>${fm(dmax, 2)}/EI</b> (EI dalam kN·m²; misal EI = 20 000 kN·m² → ${fm(dmax / 20000 * 1000, 2)} mm)</p>`;
    };
    const drawIL = () => {
      lab.il = $('#li').value; lab.ils = $('#lis').value; lab.cf = +$('#lc').value; lab.mf = +$('#lm').value;
      const L = 12, sys = lab.ils, Lt = L, c = Math.round(lab.cf * L * 4) / 4, xm = Math.round(lab.mf * Lt * 10) / 10;
      $('#lcv').textContent = fm(c); $('#lmv').textContent = fm(xm, 1);
      const sup = sys === 'ss' ? [[0, 'pin'], [L, 'roller']] : sys === 'oh' ? [[0, 'pin'], [9, 'roller']] : [[0, 'pin'], [6, 'roller'], [12, 'roller']];
      const b = { L, sup, mk: [[c, 'C']], P: [[xm, 10, '10 kN']] };
      const q = lab.il === 'R' ? { type: 'R', at: 0 } : { type: lab.il, at: c };
      const s = { L, supports: sup.map(x => ({ x: x[0], t: x[1] })), hinges: [] };
      const il = E.influence(s, q, 240); let y = 0, best = 1e9; il.forEach(p => { if (Math.abs(p[0] - xm) < best) { best = Math.abs(p[0] - xm); y = p[1]; } });
      FIG.__il = W => G.beamIL(W, b, q, [[c, 0, 'L'], [c, 0, 'R'], [xm, 0, 'L']], 'Garis pengaruh ' + (lab.il === 'R' ? 'reaksi kiri' : lab.il + ' di C')).map(s => `<div class="svgbox">${s}</div>`).join('');
      drawFig($('[data-fig="__il"]'));
      $('#ilres').innerHTML = `Ordinat di bawah beban = <b>${fm(y, 3)}</b> → nilai = 10 × ${fm(y, 3)} = <b>${fm(10 * y)}</b> ${lab.il === 'M' ? 'kN·m' : 'kN'}${sys === 'cont' ? ' · struktur statis tak tentu → GP melengkung' : ''}`;
    };
    ['#ls', '#lL', '#lP', '#lx', '#lw'].forEach(s => $(s).addEventListener('input', drawBeam));
    ['#li', '#lis', '#lc', '#lm'].forEach(s => $(s).addEventListener('input', drawIL));
    setTimeout(() => { drawBeam(); drawIL(); });
  };

  /* =========================================================
     ROUTER
     ========================================================= */
  let pendingGoto = null;
  function route() {
    const h = (location.hash || '#home').slice(1) || 'home';
    const v = TOP[h] ? 'materi' : h;
    $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.v === v || (v === 'home' && a.dataset.v === 'home')));
    if (TOP[h]) topicView(h); else if (h === 'soal') V.soal(pendingGoto); else if (V[h]) V[h](); else V.home();
    after(app);
    if (pendingGoto && h === 'soal') { const el = document.getElementById('s-' + pendingGoto); if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); } else window.scrollTo(0, 0);
    pendingGoto = null;
    document.body.classList.remove('menu');
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-goto]'); if (!a) return;
    e.preventDefault(); const id = a.dataset.goto; const s = G.SOAL.find(x => x.id === id);
    if (s && !(soalFilter === 'all' || (soalFilter === 'uas' && s.uas) || soalFilter === s.t)) soalFilter = 'all';
    pendingGoto = id; if (location.hash === '#soal') route(); else location.hash = 'soal';
  });
  $('#menuBtn').addEventListener('click', () => document.body.classList.toggle('menu'));
  window.addEventListener('hashchange', route);
  route();
  // KaTeX dimuat dengan defer: render ulang saat siap
  window.addEventListener('load', () => math(app));
}
