/* content.js — materi per topik. Rumus memakai KaTeX: \( \) dan \[ \]. */
(function (G) {
  const H = String.raw;
  const fig = (id, arg) => `<div class="fig" data-fig="${id}"${arg ? ` data-arg="${arg}"` : ''}></div>`;
  const baby = t => `<div class="baby"><b>Bahasa bayi</b><p>${t}</p></div>`;
  const trap = t => `<div class="trap"><b>Jebakan ujian</b>${t}</div>`;
  const key = t => `<div class="keybox">${t}</div>`;
  const soal = ids => `<p class="golink">Soal PPT topik ini: ${ids.map(i => `<a href="#soal" data-goto="${i}">${i}</a>`).join(' · ')}</p>`;

  G.TOPICS = [
    /* =================== UAS 1: CREMONA =================== */
    { id: 'cremona', nm: 'Rangka batang & Metode Cremona', uas: true, col: 't1', src: 'hlm. 138–178', html: H`
<h3>1. Review: statis tertentu vs statis tak tentu</h3>
${baby('Bayangkan meja dengan kaki. Kalau kakinya pas (3 kaki untuk 3 persamaan), kita bisa menebak berat yang dipikul tiap kaki hanya dengan hitung-hitungan keseimbangan. Kalau kakinya kebanyakan (4, 5…), hitungan keseimbangan saja tidak cukup untuk tahu kaki mana memikul berapa — perlu info tambahan tentang "kelenturan" struktur.')}
<p><b>Konstruksi statis tertentu</b> = gaya dalam & reaksinya bisa diselesaikan hanya dengan persamaan statika \(\Sigma V=0,\ \Sigma H=0,\ \Sigma M=0\).</p>
<p><b>Konstruksi statis tak tentu</b> = reaksi & gaya dalamnya <u>tidak</u> bisa diselesaikan hanya dengan tiga persamaan itu karena ada <b>reaksi kelebihan (redundant reaction)</b>. Derajat ketidaktentuan = jumlah redundant.</p>
\[ \text{derajat ketidaktentuan (balok/portal bidang)} = r - 3 \quad(r=\text{jumlah komponen reaksi}) \]
${fig('stt')}${fig('stt1')}${fig('portalD')}
<h3>2. Rangka batang (truss)</h3>
${baby('Rangka batang itu seperti mainan sedotan yang disambung pakai peniti di ujung-ujungnya, disusun jadi segitiga-segitiga. Segitiga tidak bisa "penyok" bentuknya (kotak bisa jadi jajaran genjang), makanya segitiga = stabil. Karena sambungannya seperti engsel, tiap batang cuma bisa ditarik atau ditekan, tidak dibengkokkan.')}
<ul>
<li>Sistem struktur dari elemen batang yang terhubung di ujung-ujungnya melalui <b>titik buhul</b> (joint), membentuk satu kesatuan yang menahan & menyalurkan beban.</li>
<li>Bentuk paling sederhana: susunan <b>segitiga</b> → memberi kestabilan geometris.</li>
<li>Contoh: jembatan rangka baja, rangka atap, menara transmisi, struktur penyangga & bentang panjang.</li>
</ul>
<h4>Tiga metode menghitung gaya batang</h4>
<table class="tbl stack"><thead><tr><th>Metode</th><th>Jenis</th><th>Cara kerja</th></tr></thead><tbody>
<tr><td>Keseimbangan titik buhul (method of joints)</td><td>Analitis</td><td>Di tiap titik buhul \(\Sigma F_x=0,\ \Sigma F_y=0\).</td></tr>
<tr><td>Cremona</td><td>Grafis</td><td>Menyusun diagram (poligon) gaya; panjang garis × skala = besar gaya.</td></tr>
<tr><td>Ritter (method of sections)</td><td>Analitis</td><td>Potong struktur, pakai keseimbangan bagian yang dipotong untuk batang yang dicari.</td></tr>
</tbody></table>
<h3>3. Metode Cremona</h3>
<p>Metode grafis dari <b>Luigi Cremona</b> (matematikawan & insinyur Italia). Ketelitian menggambar sangat penting karena <b>panjang garis = besar gaya</b>:</p>
\[ \text{Besar gaya} = \text{panjang garis} \times \text{skala}\qquad\text{contoh: } 1\ \text{cm}=10\ \text{kN} \Rightarrow 3\ \text{cm}=30\ \text{kN} \]
<p>Skala wajib dipakai <b>konsisten</b> pada seluruh diagram.</p>
<ol class="steps">
<li><b>Gambar geometri</b> rangka dengan teliti (panjang batang, posisi buhul, tumpuan, arah batang) memakai skala.</li>
<li><b>Periksa kestabilan & sifat statis</b>: \(m + r = 2j\) (m = jumlah batang, r = komponen reaksi, j = titik buhul). Ini hanya cek awal: memenuhi persamaan belum menjamin stabil.</li>
<li><b>Beri notasi</b> titik buhul (A, B, C…) dan batang (AB, BC… atau S1, S2…).</li>
<li><b>Identifikasi beban & gaya luar</b> termasuk arah reaksi.</li>
<li><b>Hitung reaksi tumpuan</b> dengan \(\Sigma V = 0,\ \Sigma H=0,\ \Sigma M=0\).</li>
<li><b>Susun diagram gaya</b> berskala: tiap garis sejajar gaya yang diwakili, disambung ujung-ke-pangkal sampai <b>poligon tertutup</b>.</li>
<li><b>Mulai dari buhul yang punya paling banyak 2 gaya batang tak diketahui</b>, lalu lanjut ke buhul berikutnya yang memenuhi syarat sama.</li>
<li><b>Tentukan jenis gaya</b>: tarik (+) = batang <b>menarik</b> buhul (panah menjauhi buhul); tekan (−) = batang <b>mendorong</b> buhul (panah menuju buhul).</li>
</ol>
${fig('tc')}
${key(H`<b>Cara membaca poligon</b>: saat poligon gaya suatu buhul ditutup, baca arah panah tiap batang. Pindahkan panah itu ke gambar buhulnya: kalau menjauhi buhul → tarik; kalau menuju buhul → tekan. Urutan menyusun gaya harus satu arah putaran (mis. searah jarum jam) di semua buhul.`)}
<h3>4. Soal PPT: kuda-kuda 6 m (dibahas lengkap)</h3>
${fig('kuda')}
<p>Urutan buhul di slide: A → C → D → F → E → B. Coba gerakkan pemutar poligon di bawah untuk melihat poligon gaya tiap buhul (skala 1 cm = 1000 kg).</p>
<div class="poly-player" id="polyPlayer"></div>
${fig('cremona')}
${fig('kudaF')}
<table class="tbl"><thead><tr><th>Batang</th><th>Nomor</th><th class="num">Gaya (kg)</th><th>Jenis</th></tr></thead><tbody>
<tr><td>AC = BE</td><td>S1 = S4</td><td class="num">−3000</td><td>tekan</td></tr>
<tr><td>CD = ED</td><td>S2 = S3</td><td class="num">−2000</td><td>tekan</td></tr>
<tr><td>AF = BF</td><td>S5 = S6</td><td class="num">+2598 ≈ 2600</td><td>tarik</td></tr>
<tr><td>FC = FE</td><td>S8 = S9</td><td class="num">−1000</td><td>tekan</td></tr>
<tr><td>FD</td><td>S7</td><td class="num">+1000</td><td>tarik</td></tr>
</tbody></table>
${trap(H`<ul><li>Slide hlm. 155 menulis S8 = 1000 kg <b>(+)</b>, padahal tabel akhir (hlm. 157) dan hitungan analitis memberi <b>−1000 (tekan)</b>. Pakai −1000.</li><li>Slide hlm. 156 menulis "S9 = 1 cm × 1000 kg = 2000 kg"; yang benar 1 cm × 1000 = <b>1000 kg tekan</b>.</li><li>Slide 159–178 adalah salinan materi Cremona yang sama (judulnya saja "Gaya Dalam"), dengan label buhul berbeda (A, B, C, D, B′, E).</li></ul>`)}
${soal(['CR-1', 'CR-2', 'CR-3'])}` },

    /* =================== UAS 2: DEFLEKSI =================== */
    { id: 'defleksi', nm: 'Defleksi (lendutan)', uas: true, col: 't2', src: 'hlm. 179–185', html: H`
${baby('Penggaris plastik yang ditaruh di atas dua buku lalu ditekan di tengah akan melengkung turun. Turunnya itulah lendutan (defleksi, Δ), dan kemiringan ujungnya itulah sudut putar (slope, θ). Kalau lendutannya terlalu besar, lantai terasa "membal", plafon retak, pintu macet — walaupun belum patah.')}
<h3>1. Definisi & penyebab</h3>
<ul>
<li>Defleksi/lendutan bisa disebabkan oleh <b>beban, suhu, kesalahan pembuatan, atau penurunan tumpuan</b>.</li>
<li>Harus dibatasi demi <b>keamanan, kenyamanan, dan integritas</b> struktur.</li>
<li>Perhitungan defleksi sangat penting untuk <b>menganalisis struktur statis tak tentu</b> (dipakai di metode slope-deflection).</li>
<li>Penyebab utama berbeda per jenis struktur: <b>momen lentur</b> untuk balok/portal, <b>gaya aksial</b> untuk rangka batang (truss).</li>
</ul>
<h3>2. Syarat batas tiap tumpuan & sambungan</h3>
<table class="tbl stack"><thead><tr><th>Tumpuan / sambungan</th><th>Lendutan Δ</th><th>Sudut θ</th><th>Bahasa bayi</th></tr></thead><tbody>
<tr><td>(1) Rol / rocker</td><td>0</td><td>boleh ≠ 0</td><td>tidak boleh turun, boleh "mengangguk"</td></tr>
<tr><td>(2) Sendi (pin)</td><td>0</td><td>boleh ≠ 0</td><td>sama seperti rol untuk lendutan</td></tr>
<tr><td>(3) Jepit (fixed)</td><td>0</td><td>0</td><td>dicor mati: tidak turun, tidak miring</td></tr>
<tr><td>(4) Sambungan kaku (fixed-connected joint)</td><td>—</td><td>semua batang berputar dengan sudut θ yang <b>sama</b></td><td>sudut siku 90° tetap 90°</td></tr>
<tr><td>(5) Sambungan sendi (pin-connected joint)</td><td>—</td><td>tiap batang punya sudut sendiri \(\theta_1\neq\theta_2\)</td><td>sudut antarbatang boleh berubah</td></tr>
</tbody></table>
<h3>3. Membaca bentuk lendutan dari diagram momen</h3>
${key(H`<b>Momen positif (+M) → cekung ke atas</b> (seperti senyum, "menampung air"). <b>Momen negatif (−M) → cekung ke bawah</b> (cemberut). Titik tempat M berganti tanda (M = 0) disebut <b>titik belok (inflection point)</b>: lengkungan berganti arah di situ.`)}
${fig('def_m1')}${fig('def_m2')}
<p>Cara sketsa: (1) gambar diagram momen, (2) beri tanda senyum/cemberut per daerah, (3) pasang syarat batas tumpuan (Δ = 0, θ = 0 di jepit), (4) sambung dengan kurva halus; ganti lengkung di titik belok. Pada sendi dalam, kurva boleh "patah" (sudutnya tidak harus sama).</p>
<h3>4. Mengapa penting: letak tulangan beton</h3>
<ul><li>Beton lemah terhadap tarik, kuat terhadap tekan → <b>baja tulangan diletakkan di daerah tarik</b>.</li>
<li>Daerah tarik ditentukan dari <b>arah lengkungan (cekung)</b> balok: cekung ke atas → tarik di bawah; cekung ke bawah → tarik di atas.</li>
<li><b>Memahami bentuk defleksi = memahami di mana harus pasang tulangan.</b></li></ul>
${fig('rebar1')}${fig('rebar2')}${fig('rebar3')}
<h3>5. Latihan sketsa lendutan (slide hlm. 184)</h3>
<p>Diagram di bawah dihitung otomatis (EI konstan, angka beban ilustratif). Lihat bagaimana jepit membuat kurva datar di tumpuan, sendi dalam membuat kurva bertekuk, dan titik belok (TB) muncul di M = 0.</p>
<div class="grid2">${['a', 'b', 'c', 'd', 'e', 'f'].map(k => `<div><h4>(${k})</h4>${fig('def_' + k)}</div>`).join('')}</div>
<h4>Portal (slide hlm. 185)</h4>
<ul>
<li><b>Portal satu bentang + beban lateral P</b> (A sendi, D jepit): portal bergoyang ke kanan; sudut siku B dan C tetap 90° (sambungan kaku) → muncul titik belok di balok BC dan di kolom CD.</li>
<li><b>Portal dua bentang + beban lateral</b>: seluruh kolom miring searah beban; titik belok muncul di tengah balok-balok dan di kolom yang ujung bawahnya jepit.</li>
<li><b>Portal tiga bentang + beban merata di bentang tengah</b>: balok tengah melendut ke bawah, balok tepi terangkat sedikit; kolom melengkung dan titik belok muncul di kolom.</li>
</ul>
${trap(H`<ul><li>Sendi & rol sama-sama Δ = 0, bedanya hanya pada gaya horizontal. Jepit satu-satunya yang θ = 0.</li><li>Titik belok ≠ titik lendutan maksimum. Lendutan maksimum terjadi di θ = 0 (garis singgung datar), titik belok terjadi di M = 0.</li></ul>`)}
${soal(['DF-1', 'DF-2'])}` },

    /* =================== UAS 3: SLOPE-DEFLECTION =================== */
    { id: 'slope', nm: 'Metode Slope-Deflection', uas: true, col: 't3', src: 'hlm. 186–195', html: H`
${baby('Balok menerus itu seperti rangkaian anak bergandengan tangan. Kalau satu anak memutar badannya (θ), anak di sebelahnya ikut tertarik setengahnya. Metode slope-deflection menulis "momen di tiap ujung batang" sebagai jumlah: momen dari putaran ujung sendiri, setengah dari putaran ujung seberang, akibat turun-naiknya tumpuan, ditambah momen bawaan dari beban (FEM). Lalu kita cari putaran-putaran itu dengan syarat: di tiap sambungan, momennya harus seimbang.')}
<h3>1. Definisi</h3>
<ul>
<li><b>Metode slope-deflection</b> menghubungkan kemiringan (slope) dan lendutan (deflection) yang tidak diketahui dengan beban pada struktur.</li>
<li><b>Slope θ</b>: sudut kemiringan akibat beban (ujung balok yang tadinya datar menjadi miring).</li>
<li><b>Deflection Δ</b>: seberapa jauh balok turun/bergeser dari posisi asal; biasanya muncul kalau fondasi ambles (penurunan tumpuan).</li>
<li><b>Tujuan</b>: lebih efisien & praktis untuk struktur <b>statis tak tentu</b>, termasuk yang derajat ketidaktentuannya tinggi.</li>
</ul>
<h3>2. Dari mana rumusnya? (tiga "sumbangan" momen)</h3>
<p><b>(a) Putaran di A saja (\(\theta_A\))</b>, ujung B jepit. Dengan balok konjugasi (luas M/EI), dua persamaan momen memberi:</p>
\[ \Big[\tfrac12\tfrac{M_{AB}}{EI}L\Big]\tfrac L3-\Big[\tfrac12\tfrac{M_{BA}}{EI}L\Big]\tfrac{2L}3=0,\qquad \Big[\tfrac12\tfrac{M_{BA}}{EI}L\Big]\tfrac L3-\Big[\tfrac12\tfrac{M_{AB}}{EI}L\Big]\tfrac{2L}3+\theta_AL=0 \]
\[ \boxed{M_{AB}=\frac{4EI}{L}\theta_A}\qquad \boxed{M_{BA}=\frac{2EI}{L}\theta_A}\quad(\text{"dioper" setengah ke ujung jauh}) \]
<p><b>(b) Putaran di B saja</b>: kebalikannya, \(M_{BA}=\frac{4EI}{L}\theta_B,\ M_{AB}=\frac{2EI}{L}\theta_B\).</p>
<p><b>(c) Perpindahan relatif Δ</b> (satu ujung turun, kedua ujung tak berputar): \(\Big[\tfrac12\tfrac{M}{EI}L\tfrac{2L}3\Big]-\Big[\tfrac12\tfrac{M}{EI}L\tfrac L3\Big]-\Delta=0\Rightarrow \boxed{M_{AB}=M_{BA}=-\frac{6EI}{L^2}\Delta}\)</p>
<p><b>(d) Beban pada bentang</b> dengan kedua ujung terkunci → <b>Fixed-End Moment (FEM)</b>. Contoh beban titik di tengah: \(\big[\tfrac12\tfrac{PL}{4EI}L\big]-2\big[\tfrac12\tfrac{M}{EI}L\big]=0\Rightarrow M=\frac{PL}{8}\).</p>
${key(H`<b>Konvensi tanda (wajib hafal)</b>: momen ujung batang <b>searah jarum jam = positif</b>, berlawanan jarum jam = negatif. Karena itu \((FEM)_{AB}\) biasanya negatif dan \((FEM)_{BA}\) positif untuk beban ke bawah.`)}
<h3>3. Persamaan slope-deflection</h3>
\[ M_{AB}=2E\Big(\frac IL\Big)\Big[2\theta_A+\theta_B-3\Big(\frac{\Delta}{L}\Big)\Big]+(FEM)_{AB} \]
\[ M_{BA}=2E\Big(\frac IL\Big)\Big[2\theta_B+\theta_A-3\Big(\frac{\Delta}{L}\Big)\Big]+(FEM)_{BA} \]
<p>Bentuk ringkas, dengan N = ujung dekat (near), F = ujung jauh (far), \(k=I/L\), \(\psi=\Delta/L\):</p>
\[ M_N=2Ek(2\theta_N+\theta_F-3\psi)+(FEM)_N\quad\text{(bentang dalam / ujung jauh jepit)} \]
\[ M_N=3Ek(\theta_N-\psi)+(FEM)_N\quad\text{(hanya bentang ujung dengan ujung jauh sendi/rol)} \]
<p>Rumus kedua muncul dari menghilangkan \(\theta_F\): ujung jauh sendi berarti \(0=2Ek(2\theta_F+\theta_N-3\psi)+0\). Saat memakainya, FEM yang dipakai adalah FEM "sendi–jepit" (kolom kanan tabel: \(3PL/16,\ wL^2/8,\dots\)).</p>
<h3>4. Tabel Fixed-End Moment</h3>
<div class="femgrid" id="femTable"></div>
<h3>5. Prosedur (review slide hlm. 195)</h3>
<ol class="steps">
<li><b>Hitung FEM</b> tiap bentang dari tabel. Jika ada penurunan tumpuan, hitung \(\Delta\) dan \(\psi=\Delta/L\).</li>
<li><b>Tulis persamaan slope-deflection</b> di kedua ujung tiap bentang (2 persamaan per bentang). Jika ujung bentang berupa sendi/rol di ujung luar, boleh pakai 1 persamaan termodifikasi saja.</li>
<li><b>Persamaan keseimbangan</b> untuk tiap derajat kebebasan yang tidak diketahui: balok → jumlah momen di tiap tumpuan dalam = 0 (mis. \(M_{BA}+M_{BC}=0\)); ujung sendi luar → \(M=0\). Portal → keseimbangan momen di sambungan; jika portal bergoyang, gaya geser kolom harus dikaitkan dengan momen ujung kolom.</li>
<li><b>Substitusi</b> persamaan slope-deflection ke persamaan keseimbangan, selesaikan perpindahan (θ).</li>
<li><b>Masukkan kembali</b> untuk mendapat momen ujung. <b>Hasil negatif = berlawanan jarum jam, positif = searah jarum jam.</b></li>
<li>(Lanjutan) hitung gaya geser tiap bentang dari keseimbangan bentang, reaksi, lalu gambar SFD/BMD.</li>
</ol>
<h3>6. Latihan slide hlm. 193 & soal hlm. 194</h3>
${fig('sd193')}${fig('sd194')}
${trap(H`<ul><li>Di slide hlm. 193, baris \(M_{12}\) tertulis "\(2\theta_2+0-0\)". Untuk ujung 1 (jepit, \(\theta_1=0\)) yang benar \(M_{12}=2E(I/L)[2\theta_1+\theta_2]=2E(I/L)\theta_2\). Hanya \(M_{21}\) yang memakai \(2\theta_2\).</li><li>Slide menulis \(-(FEM)_{12}\) dengan FEM sebagai angka positif; itu sama dengan menulis \(+(FEM)_{12}\) dengan FEM bertanda negatif.</li><li>Bentang 2–3 memakai \(3I\): kekakuannya \(E(3I)/7{,}5\), bukan \(EI/7{,}5\). Di slide tertulis "6E(I/L)" = \(2E(3I/L)\).</li><li>Pada soal hlm. 194, BC adalah <b>kantilever (ujung C bebas)</b>: momennya diperoleh dari statika (−72 kN·m), bukan dari rumus FEM jepit–jepit.</li></ul>`)}
${soal(['SD-1', 'SD-2', 'SD-3'])}` },

    /* =================== UAS 4: GARIS PENGARUH (Müller-Breslau, girder, truss) =================== */
    { id: 'gp1', nm: 'Garis pengaruh: Müller-Breslau, floor girder, truss', uas: true, col: 't4', src: 'hlm. 197–211', html: H`
${baby('Garis pengaruh menjawab: "Kalau satu kardus 1 kg digeser di atas jembatan, berapa reaksi/geser/momen di SATU titik tertentu untuk tiap posisi kardus?" Hasilnya grafik. Prinsip Müller-Breslau adalah jalan pintas: copot "pegangan" yang menahan besaran itu, dorong sejauh 1, lalu lihat bentuk balok — bentuk itulah garis pengaruhnya.')}
<h3>1. Jenis tumpuan & yang ditahan</h3>
<table class="tbl"><thead><tr><th>Tumpuan</th><th>Gaya horizontal</th><th>Gaya vertikal</th><th>Momen</th></tr></thead><tbody>
<tr><td>Sendi (pin)</td><td>tahan</td><td>tahan</td><td>lepas</td></tr>
<tr><td>Rol biasa</td><td>lepas</td><td>tahan</td><td>lepas</td></tr>
<tr><td>Rol pemandu vertikal (roller guide)</td><td>tahan</td><td>lepas</td><td>lepas</td></tr>
<tr><td>Jepit (fixed)</td><td>tahan</td><td>tahan</td><td>tahan</td></tr>
</tbody></table>
<h3>2. Prinsip Müller-Breslau (1886)</h3>
<blockquote>"Garis pengaruh untuk suatu fungsi struktur (reaksi tumpuan, gaya geser, atau momen) memiliki bentuk yang sama dengan bentuk deformasi (deflected shape) balok ketika balok tersebut dikenai fungsi atau gaya yang bersangkutan."</blockquote>
<p>Agar balok bisa berdeformasi, <b>kemampuan balok menahan fungsi itu harus dihilangkan dulu</b>:</p>
<table class="tbl stack"><thead><tr><th>Respons</th><th>Kendala yang dilepas</th><th>Perpindahan satuan</th><th>Ciri GP</th></tr></thead><tbody>
<tr><td>Reaksi \(R\)</td><td>tumpuan vertikal dicopot</td><td>angkat tumpuan sejauh 1</td><td>bernilai 1 di tumpuan itu</td></tr>
<tr><td>Gaya lintang \(V_C\)</td><td>pasang "penggeser" (dua pelat sejajar) di C</td><td>geser relatif 1, kedua sisi tetap sejajar</td><td>loncat sebesar 1 di C</td></tr>
<tr><td>Momen \(M_C\)</td><td>pasang engsel di C</td><td>putar relatif 1 radian</td><td>kontinu, puncak (patahan) di C</td></tr>
</tbody></table>
${fig('mb')}
<h3>3. Latihan bentuk (slide hlm. 206–208)</h3>
<p>Angka panjang tidak ada di slide; diagram di bawah memakai jarak ilustratif untuk menunjukkan <b>bentuk</b> yang benar.</p>
<div class="grid2"><div><h4>Reaksi A — balok overhang</h4>${fig('q206a')}</div><div><h4>Reaksi A — balok bersendi dalam</h4>${fig('q206b')}</div><div><h4>Reaksi A — kantilever</h4>${fig('q206c')}</div><div><h4>Geser B — overhang kiri</h4>${fig('q207a')}</div><div><h4>Geser B — balok bersendi dalam</h4>${fig('q207b')}</div><div><h4>Geser B — kantilever</h4>${fig('q207c')}</div><div><h4>Momen B — overhang kanan</h4>${fig('q208a')}</div><div><h4>Momen B — balok bersendi dalam</h4>${fig('q208b')}</div><div><h4>Momen B — kantilever</h4>${fig('q208c')}</div></div>
<h3>4. Floor girders (gelagar lantai)</h3>
${baby('Di jembatan/gedung, mobil tidak langsung menginjak balok induk (girder). Mobil menginjak pelat → pelat ditopang balok memanjang (stringer) → stringer menumpu di balok lantai (floor beam) → floor beam menitipkan bebannya ke girder hanya di titik-titik panel. Jadi girder hanya "merasakan" beban di titik panel.')}
<ul><li>GP girder ditentukan dengan keseimbangan statika & metode penampang.</li><li>Beban satuan ditempatkan di berbagai posisi di atas pelat lantai.</li><li>Beban pelat diteruskan lewat <b>floor beam</b> ke <b>girder</b>.</li><li>Gaya geser & momen dihitung di titik P pada girder; nilainya diplot terhadap posisi beban.</li></ul>
\[ M_P=F_1d-F_B(d-s)\qquad V_P=F_1-F_B \]
<p>\(F_1\) = reaksi girder di ujung pertama, \(F_B\) = gaya dari floor beam B ke girder, \(d\) = jarak ujung ke titik P, \(s\) = jarak ujung ke floor beam B.</p>
${fig('girder')}
<h3>5. Rangka batang (truss) jembatan</h3>
<ul><li>Truss sering jadi elemen utama pemikul beban jembatan. Beban kendaraan → lantai jembatan (deck) → <b>stringers</b> → <b>floor beams</b> → <b>titik buhul</b> rangka.</li>
<li>Bagian jembatan rangka: top chord (batang atas), bottom chord (batang bawah), portal & portal end post, sway bracing, lateral bracing, stringers, floor beam, deck, panel.</li>
<li>Model ideal: sambungan = sendi; beban bekerja di titik buhul, bukan di tengah batang; tiap batang hanya gaya aksial (tarik/tekan); tidak ada momen lentur.</li>
<li>GP dipakai untuk melihat perubahan gaya tiap batang akibat beban bergerak.</li></ul>
<table class="tbl stack"><thead><tr><th>Aspek</th><th>Girder</th><th>Truss</th></tr></thead><tbody>
<tr><td>Beban diterima melalui</td><td>floor beams</td><td>floor beams dan titik buhul</td></tr>
<tr><td>Respons yang dihitung</td><td>gaya geser dan momen</td><td>gaya aksial batang</td></tr>
<tr><td>Metode</td><td>metode penampang</td><td>titik buhul / penampang</td></tr>
<tr><td>Hasil</td><td>GP momen dan geser</td><td>GP gaya tiap batang</td></tr>
<tr><td>Tanda</td><td>sesuai konvensi geser/momen</td><td>tarik (+), tekan (−)</td></tr>
</tbody></table>
<h3>6. Soal slide hlm. 209–211</h3>
${fig('p209')}${fig('p210')}${fig('p211')}
${soal(['GP-1', 'GP-2', 'GP-3', 'GP-4'])}` },

    /* =================== UAS 5: GP tabulasi =================== */
    { id: 'gp2', nm: 'Garis pengaruh: definisi, aplikasi, tabulasi', uas: true, col: 't5', src: 'hlm. 213–231', html: H`
${baby('Truk lewat jembatan dari kiri ke kanan. Saat truk dekat A, tumpuan A paling capek. Di tengah, momen tengah bentang paling besar. Dekat B, gantian B yang capek. Setelah truk keluar, semua kembali nol. Garis pengaruh adalah "rekaman" capeknya SATU titik selama truk lewat.')}
<h3>1. Definisi</h3>
<ul><li>Alat analisis untuk mengetahui <b>pengaruh perubahan posisi beban bergerak</b> terhadap reaksi tumpuan, gaya geser, atau momen lentur pada <b>titik tertentu</b>.</li>
<li>Dibuat dengan <b>metode tabulasi</b> atau <b>persamaan matematis</b>; keduanya memakai <b>beban satuan</b> yang dipindahkan sepanjang struktur.</li>
<li><b>Garis pengaruh: beban bergerak, titik yang dianalisis tetap.</b> Diagram SFD/BMD: beban tetap, menggambarkan distribusi respons di sepanjang struktur.</li></ul>
<table class="tbl stack"><thead><tr><th>No</th><th>Jenis GP</th><th>Yang dianalisis</th></tr></thead><tbody>
<tr><td>1</td><td>Reaksi tumpuan</td><td>perubahan reaksi vertikal/horizontal pada tumpuan</td></tr>
<tr><td>2</td><td>Gaya geser</td><td>perubahan gaya geser pada titik tertentu</td></tr>
<tr><td>3</td><td>Momen lentur</td><td>perubahan momen lentur pada titik tertentu</td></tr>
<tr><td>4</td><td>Gaya aksial</td><td>perubahan gaya tarik/tekan pada suatu elemen (batang rangka)</td></tr>
</tbody></table>
<h3>2. Aplikasi</h3>
<table class="tbl stack"><thead><tr><th>Struktur</th><th>Beban bergerak</th><th>Analisis</th><th>Tujuan</th></tr></thead><tbody>
<tr><td>Jembatan jalan raya</td><td>mobil, bus, truk</td><td>reaksi, geser, momen</td><td>posisi kendaraan yang memberi gaya maksimum</td></tr>
<tr><td>Jembatan kereta api</td><td>rangkaian kereta</td><td>geser, momen, gaya elemen rangka</td><td>pengaruh posisi lokomotif & gerbong</td></tr>
<tr><td>Rel derek industri (overhead crane)</td><td>roda & muatan crane</td><td>reaksi, geser, momen balok rel</td><td>posisi crane yang memberi gaya terbesar</td></tr>
</tbody></table>
<h3>3. Metode tabulasi nilai</h3>
<ol class="steps"><li>Taruh beban satuan 1 di beberapa posisi x yang ditentukan.</li><li>Untuk tiap posisi, hitung respons (mis. \(A_y\)) dengan keseimbangan (momen terhadap B).</li><li>Catat dalam tabel x vs respons.</li><li>Plot titik-titiknya → garis pengaruh.</li></ol>
${fig('p224')}
<h3>4. Metode persamaan</h3>
<p>Alih-alih titik demi titik, taruh beban satuan pada jarak umum x dari A, lalu tulis respons sebagai fungsi x:</p>
\[ \Sigma M_B=0:\ -A_y(10)+(10-x)(1)=0\ \Rightarrow\ A_y=1-\frac{1}{10}x \]
${fig('p226')}
<h3>5. Review yang muncul di slide (hlm. 214–215)</h3>
<table class="tbl stack"><thead><tr><th>Jenis gaya</th><th>Perilaku batang</th><th>Arah gaya pada titik buhul</th></tr></thead><tbody><tr><td>Tarik</td><td>cenderung memanjang</td><td>menjauhi titik buhul</td></tr><tr><td>Tekan</td><td>cenderung memendek</td><td>menuju titik buhul</td></tr></tbody></table>
<p>Reaksi tumpuan: sendi → \(F_x, F_y\); rol → \(F_y\); jepit → \(F_x, F_y, M_z\).</p>
<h3>6. Tugas kelompok & homework</h3>
${fig('p230')}${fig('p231')}
${trap(H`<ul><li>Soal hlm. 226 menggambar bentang <b>10 m</b>, tetapi solusi hlm. 227–229 memakai <b>10 ft</b> (dari Hibbeler). Bentuknya sama: \(A_y=1-x/10\); hanya satuan panjangnya yang beda.</li><li>Ordinat GP reaksi tidak bersatuan (kN per kN); ordinat GP momen bersatuan panjang (m).</li></ul>`)}
${soal(['GP-5', 'GP-6', 'GP-7', 'GP-8'])}` },

    /* =================== UAS 6: GAYA DALAM BALOK =================== */
    { id: 'gayadalam', nm: 'Gaya dalam pada balok', uas: true, col: 't6', src: 'hlm. 233–249', html: H`
${baby('Gaya dalam adalah "rasa" yang dialami serat di dalam balok. Kalau balok dipotong khayal, potongan kiri dan kanan saling memegang dengan tiga cara: saling tarik/dorong sepanjang batang (N), saling geser naik-turun (V), dan saling memuntir supaya tidak melipat (M).')}
<h3>1. Tujuan</h3>
<ul><li>Menentukan gaya-gaya dalam memakai <b>metode potongan</b> (method of sections).</li><li>Merumuskan persamaan gaya geser dan momen sepanjang elemen.</li></ul>
<h3>2. Klasifikasi balok</h3>${fig('klas')}
<h3>3. Apa itu gaya dalam?</h3>
<p>Gaya yang bekerja di dalam struktur, atau gaya yang <b>merambat dari muatan ke reaksi perletakan</b>:</p>
<ol><li><b>Gaya normal (N)</b> — sejajar sumbu memanjang batang.</li><li><b>Gaya lintang (L/V)</b> — tegak lurus sumbu memanjang batang.</li><li><b>Momen (M)</b> — yang hendak membengkokkan batang.</li></ol>
<p>Pada <b>balok</b>, gaya aksial sering diabaikan (beban tegak lurus sumbu); pada <b>portal (frame)</b>, N, V, M muncul bersamaan di balok maupun kolom. Ketiganya sebenarnya <b>resultan dari distribusi tegangan</b> di penampang.</p>
<h3>4. Mengapa bentuk elemen mengikuti gaya dalam</h3>
<ul><li><b>Balok meruncing (tapered)</b>: tumpuan menahan reaksi besar & momen besar (terutama jika bukan sendi) → di tumpuan M besar → penampang besar; di tengah M lebih kecil → cukup tipis.</li>
<li><b>Kolom jepit papan reklame</b>: kolom dijepit di dasar (tidak boleh berotasi), semua beban (angin) diteruskan ke bawah → <b>momen terbesar di dasar kolom</b> → kolom dibuat lebih lebar di bawah.</li>
<li><b>Keuntungan desain</b>: (a) efisiensi material — tidak boros bahan, material hanya di tempat yang dibutuhkan (sisi lingkungan); (b) berat lebih ringan — mengurangi beban sendiri; (c) kinerja optimal — kekuatan tetap aman, deformasi lebih terkontrol.</li></ul>
${fig('fixfix')}
<h3>5. Konvensi tanda</h3>${fig('sign')}
<table class="tbl"><thead><tr><th>Besaran</th><th>Positif berarti</th><th>Negatif berarti</th></tr></thead><tbody><tr><td>N</td><td>tarik</td><td>tekan</td></tr><tr><td>V</td><td>memutar segmen searah jarum jam</td><td>berlawanan jarum jam</td></tr><tr><td>M</td><td>cekung ke atas</td><td>cekung ke bawah</td></tr></tbody></table>
<h3>6. Cara analisis</h3>
<ol class="steps"><li>Tentukan <b>reaksi tumpuan</b>.</li><li>Buat <b>diagram benda bebas</b> seluruh struktur, lalu potong di titik yang ditanya; pilih segmen yang bebannya lebih sedikit.</li><li>Tampilkan N, V, M <b>positif</b> di bidang potong, lalu terapkan <b>persamaan keseimbangan</b>: \(\Sigma F_x=0\to N\), \(\Sigma F_y=0\to V\), \(\Sigma M_{\text{potong}}=0\to M\).</li></ol>
${key(H`Hubungan diferensial: \(\dfrac{dV}{dx}=w(x)\) (w ke atas positif), \(\dfrac{dM}{dx}=V\). Jadi momen ekstrem terjadi di V = 0. Beban titik → SFD meloncat; momen kopel → BMD meloncat.`)}
<h3>7. Soal slide hlm. 248–249</h3>${fig('p248')}${fig('p249')}
${soal(['GD-1', 'GD-2', 'GD-3'])}` },

    /* =================== FONDASI P1–P7 =================== */
    { id: 'p1', nm: 'P1 Konsep gaya bidang & ruang', col: 't0', src: 'hlm. 1–20', html: H`
${baby('Gaya itu dorongan/tarikan yang punya besar dan arah, seperti panah. Kita bisa memecah panah miring jadi "bagian ke kanan" dan "bagian ke atas", menjumlahkannya, lalu menyatukannya lagi.')}
<ul><li><b>Mekanika</b>: ilmu tentang keadaan diam/gerak benda akibat interaksi gaya. Cabang: statika (a = 0), dinamika (a ≠ 0), mekanika bahan (tegangan–regangan, deformasi).</li>
<li>Siklus rekayasa: fungsi & kriteria → idealisasi model → analisis → verifikasi respons → revisi desain (iterasi); memperhatikan keselamatan, kelayanan, estetika, ekonomi, lingkungan.</li>
<li><b>Model = idealisasi</b>: benda tegar, partikel, batang 1D (garis pusat), tumpuan ideal, gaya terpusat/terdistribusi.</li>
<li>Satuan SI: \(1\ \text{N}=1\ \text{kg·m/s}^2\); momen N·m (bukan N/m). Jangan menjumlah besaran beda dimensi.</li>
<li><b>Anatomi gaya</b>: besar, arah & orientasi, titik tangkap, garis kerja.</li></ul>
\[ \mathbf F=(F\cos\theta)\mathbf i+(F\sin\theta)\mathbf j,\quad F=\sqrt{F_x^2+F_y^2},\quad \theta=\operatorname{atan2}(F_y,F_x) \]
\[ \mathbf R=\textstyle\sum\mathbf F_i,\qquad M_O=\mathbf r\times\mathbf F,\ |M_O|=Fd_\perp=xF_y-yF_x \]
<p><b>Kopel</b>: dua gaya sejajar, sama besar, berlawanan arah, berjarak d → momen murni \(M=Fd\), resultan gaya nol. <b>Keseimbangan bidang</b>: \(\Sigma F_x=\Sigma F_y=\Sigma M_O=0\).</p>
<p><b>3D</b>: \(\mathbf F=F(\cos\alpha\,\mathbf i+\cos\beta\,\mathbf j+\cos\gamma\,\mathbf k)\), \(\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1\); gaya kabel A→B: \(\mathbf u_{AB}=\mathbf r_{AB}/\|\mathbf r_{AB}\|\), \(\mathbf F=F\mathbf u_{AB}\). Keseimbangan ruang: 6 persamaan skalar.</p>
<p><b>Lintasan beban</b>: atap/pelat → balok/rangka → kolom/dinding → fondasi → tanah. Batang tarik: tarik aksial; balok: lentur & geser; kolom: tekan (+ lentur).</p>
${soal(['F1-1', 'F1-2'])}` },
    { id: 'p2', nm: 'P2 Keseimbangan & perletakan', col: 't0', src: 'hlm. 21–45', html: H`
${baby('Tumpuan itu "satpam" yang melarang gerakan tertentu. Setiap gerakan yang dilarang dibayar dengan satu gaya reaksi (atau momen kalau yang dilarang adalah memutar).')}
<p>Benda tegar 2D punya 3 derajat kebebasan: \(u_x, u_y, \theta_z\). <b>Translasi dicegah ⇒ gaya reaksi; rotasi dicegah ⇒ momen reaksi.</b></p>
<table class="tbl stack"><thead><tr><th>Perletakan</th><th>Gerak dicegah</th><th>Reaksi</th><th>Jumlah</th></tr></thead><tbody>
<tr><td>Rol / bidang licin</td><td>translasi normal bidang</td><td>\(R_n\) (tegak lurus bidang kontak)</td><td>1</td></tr>
<tr><td>Kabel / batang pendek</td><td>translasi sepanjang sumbu</td><td>T atau F segaris</td><td>1</td></tr>
<tr><td>Sendi / pasak</td><td>translasi x dan y</td><td>\(A_x, A_y\)</td><td>2</td></tr>
<tr><td>Jepit</td><td>translasi x, y dan rotasi</td><td>\(A_x, A_y, M_A\)</td><td>3</td></tr></tbody></table>
<p>Rol mengizinkan pemuaian termal. Pada bidang miring, reaksi rol <b>tegak lurus bidang</b>, bukan otomatis vertikal. Sendi internal meneruskan gaya, tidak meneruskan momen.</p>
<p><b>DBB 7 langkah</b> + cek B-A-T-A-S (Benda terisolasi? Aksi luar lengkap? Tumpuan sudah diganti reaksi? Arah/acuan/ukuran jelas? Satuan konsisten?). Beban terdistribusi: resultan = luas diagram, bekerja di sentroid (seragam \(wL\) di \(L/2\); segitiga \(\tfrac12w_0L\) di \(L/3\) dari sisi besar).</p>
<p><b>Kestatis-tentuan</b>: satu benda: \(r<3\) tidak terkekang, \(r=3\) berpotensi statis tertentu, \(r>3\) tak tentu; \(n\) benda: \(r=3n\) tertentu, \(r>3n\) tak tentu. <b>Stabilitas</b>: hindari kendala parsial (\(r<3n\)), reaksi konkuren (garis kerja bertemu satu titik), atau reaksi semuanya sejajar.</p>
<p><b>Kasus Hyatt Regency 1981</b>: perubahan detail batang gantung menggandakan gaya sambungan balok atas (90 kN → 180 kN). Pelajaran: perubahan detail = perubahan lintasan beban, wajib dicek ulang dengan DBB.</p>
${fig('p2ex1')}${fig('p2ex2')}
${soal(['F2-1', 'F2-2', 'F2-3'])}` },
    { id: 'p3', nm: 'P3 Gaya pada balok (N, V, M)', col: 't0', src: 'hlm. 46–62', html: H`
<p>Beban titik P → loncatan di SFD; beban terbagi w → kemiringan SFD; momen \(M_0\) → loncatan di BMD. Metode potongan 5 langkah: reaksi → potong → pilih segmen → tampilkan N, V, M positif → keseimbangan (ambil momen di titik potong).</p>
<p>Konvensi (muka kiri potongan): N > 0 keluar (tarik); V > 0 ke bawah (rotasi lokal searah jarum jam); M > 0 berlawanan jarum jam (sagging, "menampung air").</p>
\[ \frac{dV}{dx}=w(x),\quad \frac{dM}{dx}=V,\quad \Delta V=\int w\,dx,\quad \Delta M=\int V\,dx \]
<table class="tbl stack"><thead><tr><th>Aksi</th><th>SFD</th><th>BMD</th></tr></thead><tbody><tr><td>w = 0</td><td>konstan</td><td>linear</td></tr><tr><td>w konstan</td><td>linear</td><td>parabola</td></tr><tr><td>w linear</td><td>parabola</td><td>kubik</td></tr><tr><td>gaya titik</td><td>loncat sebesar F</td><td>kontinu, gradien berubah</td></tr><tr><td>momen titik</td><td>tetap</td><td>loncat sebesar M0</td></tr></tbody></table>
<p>Kondisi batas: M = 0 di ujung sendi/rol; di ujung bebas tanpa aksi, V = M = 0. V = 0 ⇒ kandidat M ekstrem.</p>
${fig('p3ex')}${soal(['F3-1'])}` },
    { id: 'p4', nm: 'P4 Gaya dalam portal', col: 't0', src: 'hlm. 63–87', html: H`
<p>Portal = balok + kolom dengan sambungan kaku dan/atau sendi; batangnya memikul N, V, M bersamaan. Sambungan kaku meneruskan momen; sendi ideal tidak. Momen lentur pada portal <b>tidak boleh diabaikan</b>.</p>
<p>Sumbu lokal: \(e_s\) dari pangkal ke ujung batang; untuk balok ke kanan +V ke bawah; untuk kolom ke atas +V ke kanan. Prosedur: model → FBD global → reaksi → pisahkan batang → potong di s → verifikasi simpul & turunan. \(\frac{dN}{ds}=-p_s,\ \frac{dV}{ds}=p_n,\ \frac{dM}{ds}=V\).</p>
${fig('pt1')}${fig('pt2')}${fig('pt3')}
<table class="tbl stack"><thead><tr><th>Aspek</th><th>I Kantilever L</th><th>II Sendi–rol</th><th>III Tiga sendi</th></tr></thead><tbody><tr><td>Reaksi horizontal</td><td>−6 kN</td><td>−8 kN</td><td>±6,75 kN</td></tr><tr><td>Momen dasar</td><td>66 kN·m</td><td>0</td><td>0</td></tr><tr><td>N balok</td><td>tarik 6 kN</td><td>0</td><td>tekan 6,75 kN</td></tr><tr><td>|M|maks</td><td>66, pangkal A</td><td>32, balok x = 2 m</td><td>27, siku B & C</td></tr></tbody></table>
${soal(['F4-1', 'F4-2', 'F4-3', 'F4-4'])}` },
    { id: 'p5', nm: 'P5–6 Rangka batang (metode simpul & potongan)', col: 't0', src: 'hlm. 88–112', html: H`
<p>Asumsi ideal: sambungan sendi tanpa gesekan; beban & reaksi di simpul; batang lurus; garis pusat bertemu di simpul ⇒ batang dua-gaya, hanya N. \(b+r=2j\): syarat hitung statis tertentu (\(<\) labil, \(>\) tak tentu bila stabil). Batang gaya nol: dua batang kolinear tanpa beban di simpul → batang ketiga nol.</p>
<p><b>Metode simpul</b>: reaksi → simpul dengan ≤ 2 tak diketahui → asumsikan tarik → \(\Sigma F_x=\Sigma F_y=0\). <b>Metode potongan</b>: potong ≤ 3 batang, ambil momen di titik potong dua gaya tak diketahui.</p>
${fig('tr1')}${fig('tr2')}${fig('tr3')}
${soal(['F5-1', 'F5-2', 'F5-3', 'F5-4'])}` },
    { id: 'p7', nm: 'P7 Garis pengaruh (statik)', col: 't0', src: 'hlm. 113–137', html: H`
<p>GP = grafik respons di lokasi tetap akibat beban satuan bergerak: \(\eta_Q(x)\). Untuk struktur statis tertentu GP linear per segmen. Konversi ke respons:</p>
\[ Q=\sum P_i\,\eta_Q(x_i),\qquad Q=\int w(x)\eta_Q(x)\,dx=qA_\eta\ (\text{luas bertanda}) \]
<p>Penempatan kritis: P di ordinat positif terbesar; UDL hanya menutup daerah bertanda sama; rangkaian roda digeser dan setiap posisi kandidat dicek. GP V meloncat 1 di penampang; GP M kontinu dengan puncak \(ab/L\).</p>
${fig('gp1')}${fig('gp2')}${fig('gp3')}
${soal(['F7-1', 'F7-2', 'F7-3', 'F7-4'])}` }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
