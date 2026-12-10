/* extra.js — cheatsheet, kartu hafalan, jembatan keledai, glosarium, aplikasi */
(function (G) {
  'use strict';
  const H = String.raw;

  /* ===================== CHEATSHEET ===================== */
  G.CHEAT = [
    { t: 'cremona', col: 't1', nm: 'Cremona & rangka batang', html: H`
<ul>
<li><b>Statis tertentu (rangka)</b>: \(m+r=2j\). \(m+r<2j\) labil; \(m+r>2j\) tak tentu.</li>
<li><b>Balok/portal</b>: derajat tak tentu \(=r-3\) (tambah 1 persamaan tiap sendi dalam).</li>
<li><b>Reaksi dulu</b>: \(\Sigma M_A=0\to R_B\), \(\Sigma V=0\to R_A\), \(\Sigma H=0\to H_A\).</li>
<li><b>Mulai</b> di buhul dengan ≤ 2 batang tak diketahui (biasanya tumpuan).</li>
<li><b>Keliling konsisten</b> (searah jarum jam) di semua buhul; gaya luar digambar dulu, lalu batang.</li>
<li><b>Poligon harus tertutup</b> di setiap buhul. Diagram akhir juga harus menutup.</li>
<li><b>Tarik (+)</b>: panah menjauhi buhul. <b>Tekan (−)</b>: panah menuju buhul.</li>
<li><b>Skala</b>: gaya = panjang garis × skala (mis. 1 cm = 1000 kg).</li>
<li><b>Batang nol</b>: 2 batang tak segaris tanpa beban → 0; 3 batang (2 segaris) tanpa beban → batang ke-3 = 0.</li>
<li><b>Kuda-kuda PPT</b> (6 m, 30°, 500/1000/1000/1000/500 kg): \(R_A=R_B=2000\); \(S_1=S_4=-3000\); \(S_2=S_3=-2000\); \(S_5=S_6=+2598\); \(S_7=+1000\); \(S_8=S_9=-1000\) kg.</li>
<li><b>Pola</b>: batang atas (kaki) <span class="neg">tekan</span>, batang bawah <span class="pos">tarik</span>, tegak tengah tarik, diagonal ke kaki tekan.</li>
</ul>` },
    { t: 'defleksi', col: 't2', nm: 'Defleksi (lendutan)', html: H`
<ul>
<li>\(EI\,y''=M(x)\); \(\theta=y'\); integral 2× + syarat batas (tumpuan \(y=0\); jepit \(y=0,\theta=0\)).</li>
<li><b>M (+)</b> = cekung ke atas = serat bawah tarik. <b>M (−)</b> = cekung ke bawah = serat atas tarik.</li>
<li><b>Titik belok</b>: \(M=0\), kelengkungan ganti tanda, tulangan pindah atas↔bawah.</li>
<li><b>Tulangan</b> selalu di sisi TARIK: balok sederhana di bawah, kantilever di atas, balok menerus di atas pada tumpuan.</li>
</ul>
<div class="tbl stack"><table><thead><tr><th>Kasus</th><th>\(\delta_{maks}\)</th><th>\(\theta_{ujung}\)</th><th>\(M_{maks}\)</th></tr></thead><tbody>
<tr><td>Sederhana, P tengah</td><td>\(\dfrac{PL^3}{48EI}\)</td><td>\(\dfrac{PL^2}{16EI}\)</td><td>\(\dfrac{PL}{4}\)</td></tr>
<tr><td>Sederhana, w merata</td><td>\(\dfrac{5wL^4}{384EI}\)</td><td>\(\dfrac{wL^3}{24EI}\)</td><td>\(\dfrac{wL^2}{8}\)</td></tr>
<tr><td>Kantilever, P ujung</td><td>\(\dfrac{PL^3}{3EI}\)</td><td>\(\dfrac{PL^2}{2EI}\)</td><td>\(PL\)</td></tr>
<tr><td>Kantilever, w merata</td><td>\(\dfrac{wL^4}{8EI}\)</td><td>\(\dfrac{wL^3}{6EI}\)</td><td>\(\dfrac{wL^2}{2}\)</td></tr>
<tr><td>Jepit–jepit, w merata</td><td>\(\dfrac{wL^4}{384EI}\)</td><td>0</td><td>\(\dfrac{wL^2}{12}\) (tumpuan), \(\dfrac{wL^2}{24}\) (lapangan)</td></tr>
</tbody></table></div>
<ul><li>\(\delta\propto L^4\) (beban merata) dan \(\propto 1/I\); \(I=bh^3/12\) → tinggi 2× = lendutan 1/8.</li><li>Batas lazim: \(L/360\) (lantai, beban hidup), \(L/240\) (total jangka panjang) — cek SNI 2847 untuk detail.</li></ul>` },
    { t: 'slope', col: 't3', nm: 'Slope-deflection', html: H`
\[M_{AB}=\frac{2EI}{L}\left(2\theta_A+\theta_B-3\psi\right)+FEM_{AB},\qquad \psi=\frac{\Delta}{L}\]
\[M_{BA}=\frac{2EI}{L}\left(2\theta_B+\theta_A-3\psi\right)+FEM_{BA}\]
<ul>
<li>Tanda: momen ujung & rotasi <b>searah jarum jam = +</b>.</li>
<li>Bentuk lain: \(\tfrac{4EI}{L}\theta_{dekat}+\tfrac{2EI}{L}\theta_{jauh}-\tfrac{6EI\Delta}{L^2}+FEM\).</li>
<li><b>Ujung jauh sendi/rol</b> (modifikasi): \(M_{AB}=\tfrac{3EI}{L}(\theta_A-\psi)+\left(FEM_{AB}-\tfrac12FEM_{BA}\right)\), \(M_{BA}=0\).</li>
<li><b>Langkah</b>: (1) FEM tiap bentang (2) tulis persamaan tiap ujung (θ jepit = 0) (3) syarat buhul \(\Sigma M=0\) (+ M ujung rol = 0) (4) selesaikan θ (5) substitusi → momen ujung (6) reaksi per bentang (statika) (7) SFD/BMD.</li>
</ul>
<div class="tbl stack"><table><thead><tr><th>Beban (jepit–jepit)</th><th>\(FEM_{AB}\)</th><th>\(FEM_{BA}\)</th><th>Jika B sendi: \(M_{AB}\)</th></tr></thead><tbody>
<tr><td>P di tengah</td><td>\(-PL/8\)</td><td>\(+PL/8\)</td><td>\(-3PL/16\)</td></tr>
<tr><td>P di a dari A (b dari B)</td><td>\(-Pab^2/L^2\)</td><td>\(+Pa^2b/L^2\)</td><td>\(-\tfrac{Pb(L^2-b^2)}{2L^2}\)</td></tr>
<tr><td>2P di sepertiga</td><td>\(-2PL/9\)</td><td>\(+2PL/9\)</td><td>\(-PL/3\)</td></tr>
<tr><td>3P di seperempat</td><td>\(-15PL/48\)</td><td>\(+15PL/48\)</td><td>\(-15PL/32\)</td></tr>
<tr><td>w merata penuh</td><td>\(-wL^2/12\)</td><td>\(+wL^2/12\)</td><td>\(-wL^2/8\)</td></tr>
<tr><td>w setengah kiri</td><td>\(-11wL^2/192\)</td><td>\(+5wL^2/192\)</td><td>\(-9wL^2/128\)</td></tr>
<tr><td>Segitiga, maks di A</td><td>\(-wL^2/20\)</td><td>\(+wL^2/30\)</td><td>\(-wL^2/15\)</td></tr>
<tr><td>Segitiga, maks di B</td><td>\(-wL^2/30\)</td><td>\(+wL^2/20\)</td><td>\(-7wL^2/120\)</td></tr>
<tr><td>Segitiga simetris</td><td>\(-5wL^2/96\)</td><td>\(+5wL^2/96\)</td><td>\(-5wL^2/64\)</td></tr>
<tr><td>Penurunan Δ (tanpa beban)</td><td>\(-6EI\Delta/L^2\)</td><td>\(-6EI\Delta/L^2\)</td><td>\(-3EI\Delta/L^2\)</td></tr>
</tbody></table></div>` },
    { t: 'gp1', col: 't4', nm: 'Garis pengaruh (GP)', html: H`
<ul>
<li><b>GP</b> = nilai besaran di SATU titik saat beban satuan berjalan. <b>BMD</b> = beban tetap, semua titik.</li>
<li><b>Balok sederhana AB, titik C (a dari A, b dari B)</b>: \(R_A=1-\tfrac{x}{L}\); \(R_B=\tfrac{x}{L}\).</li>
<li>\(V_C\): \(-\tfrac{x}{L}\) (kiri C) dan \(1-\tfrac{x}{L}\) (kanan C) → lompatan 1 di C (\(-a/L\) ke \(+b/L\)).</li>
<li>\(M_C\): segitiga puncak \(\tfrac{ab}{L}\) di C. Di tengah: \(L/4\).</li>
<li><b>Overhang</b>: garis lurus diteruskan melewati tumpuan → ordinat berlawanan tanda di overhang.</li>
<li><b>Müller-Breslau</b>: lepas kekangan → beri perpindahan satuan → bentuk lendutan = GP. Reaksi: angkat tumpuan 1; geser: potong geser lompatan 1 (dua sisi sejajar); momen: engsel, putaran relatif 1.</li>
<li>Statis tertentu → GP garis lurus. Statis tak tentu → GP lengkung.</li>
<li><b>Nilai akibat beban</b>: terpusat \(=\sum P_i\,y_i\); merata \(=q\times\)luas GP di bawahnya.</li>
<li><b>Maks/min</b>: beban merata hanya di daerah bertanda sama; beban terpusat di puncak/lembah; rangkaian roda: roda berat di puncak, coba dua arah.</li>
<li><b>Floor girder</b>: beban masuk lewat titik panel → di dalam panel GP lurus menghubungkan ordinat titik panel.</li>
<li><b>Rangka</b>: potong (Ritter); beban di kanan potongan → pakai bagian kiri (R_A); di kiri → bagian kanan (R_B); panel terpotong: hubungkan lurus.</li>
<li><b>Tabulasi</b>: x = 0, titik penting, L → hitung statika → tabel → plot.</li>
</ul>` },
    { t: 'gayadalam', col: 't5', nm: 'Gaya dalam balok', html: H`
<ul>
<li>N (normal, sumbu), V (lintang, ⟂ sumbu), M (lentur).</li>
<li><b>Tanda (konvensi balok)</b>: V + bila gaya di kiri potongan ke atas; M + bila serat bawah tarik.</li>
<li>\(\dfrac{dV}{dx}=-w\), \(\dfrac{dM}{dx}=V\) → \(\Delta V=-\)(luas beban), \(\Delta M=\) luas SFD.</li>
<li>M maks/min di V = 0 atau di bawah beban terpusat (SFD melintasi nol).</li>
<li>Beban terpusat → lompatan SFD; momen kopel → lompatan BMD.</li>
<li>w = 0 → V konstan, M linear. w konstan → V linear, M parabola. w segitiga → V parabola, M kubik.</li>
<li><b>Cara potongan</b>: potong, tinjau sisi yang lebih sederhana (kantilever: sisi ujung bebas, tak perlu reaksi).</li>
<li><b>Contoh PPT</b>: kantilever 5 m (5×5 kN + 20 kN·m): \(A_y=25\) kN, \(M_A=95\) kN·m, \(V_D=20\), \(V_C=15\), \(M=-50\) kN·m. Balok segitiga 3 k/ft 18 ft: \(V_C=6\) k, \(M_C=48\) k·ft.</li>
</ul>` },
    { t: 'p1', col: 't0', nm: 'Fondasi pra-UTS (P1–P7)', html: H`
<ul>
<li><b>Gaya</b>: vektor; urai \(F_x=F\cos\alpha\), \(F_y=F\sin\alpha\); resultan \(R=\sqrt{(\Sigma F_x)^2+(\Sigma F_y)^2}\), \(\tan\theta=\Sigma F_y/\Sigma F_x\).</li>
<li><b>Momen</b> \(M=F\cdot d_\perp\). Varignon: momen resultan = jumlah momen komponen.</li>
<li><b>Keseimbangan</b>: \(\Sigma F_x=0,\ \Sigma F_y=0,\ \Sigma M=0\).</li>
<li><b>Tumpuan</b>: rol 1 (⟂ permukaan), sendi 2 (H, V), jepit 3 (H, V, M). Tali/kabel: 1 tarik.</li>
<li><b>Balok sederhana</b>: P tengah \(M=PL/4\); w merata \(M=wL^2/8\); P di a: \(M=Pab/L\).</li>
<li><b>Kantilever</b>: P ujung \(M_A=PL\); w \(M_A=wL^2/2\).</li>
<li><b>Portal tiga sendi</b>: 4 reaksi = 3 persamaan + \(M_{sendi}=0\).</li>
<li><b>Rangka</b>: titik buhul (ΣFx, ΣFy per buhul) atau potongan/Ritter (ΣM di titik potong dua batang lain).</li>
<li><b>Beban merata</b> → ganti resultan \(wL\) di tengahnya; segitiga \(wL/2\) di 1/3 dari sisi besar.</li>
</ul>` }
  ];

  /* ===================== KARTU HAFALAN ===================== */
  G.FLASH = [
    ['cremona', 'Syarat rangka statis tertentu', '\\(m + r = 2j\\) (m batang, r reaksi, j titik buhul), tersusun dari segitiga.'],
    ['cremona', 'Cremona termasuk metode…', 'Grafis. Panjang garis × skala = besar gaya.'],
    ['cremona', 'Arah panah TARIK di buhul', 'Menjauhi titik buhul (+). Tekan: menuju titik buhul (−).'],
    ['cremona', 'Mulai menggambar Cremona dari…', 'Buhul dengan maksimal 2 batang belum diketahui (biasanya tumpuan), setelah reaksi dihitung.'],
    ['cremona', 'Urutan keliling gaya di buhul', 'Selalu konsisten, misal searah jarum jam, di SEMUA buhul.'],
    ['cremona', 'Poligon gaya tiap buhul harus…', 'Tertutup (resultan nol).'],
    ['cremona', 'Gaya S1 (kaki dekat tumpuan) kuda-kuda PPT', '−3000 kg (tekan).'],
    ['cremona', 'Gaya S5 (batang bawah) kuda-kuda PPT', '+2598 ≈ 2600 kg (tarik).'],
    ['cremona', 'Gaya S7 (tegak tengah) kuda-kuda PPT', '+1000 kg (tarik). Slide hlm. 155 menulis S8 = +1000, yang benar S8 = −1000 (tekan).'],
    ['cremona', 'Derajat ketidaktentuan balok jepit–rol', 'r − 3 = 4 − 3 = 1.'],
    ['defleksi', 'Persamaan garis elastis', '\\(EI\\,y\'\' = M(x)\\)'],
    ['defleksi', 'δ balok sederhana, w merata', '\\(5wL^4/384EI\\)'],
    ['defleksi', 'δ balok sederhana, P tengah', '\\(PL^3/48EI\\)'],
    ['defleksi', 'δ kantilever, P ujung', '\\(PL^3/3EI\\)'],
    ['defleksi', 'δ kantilever, w merata', '\\(wL^4/8EI\\)'],
    ['defleksi', 'Momen positif melengkung…', 'Cekung ke atas (senyum), serat bawah tarik → tulangan bawah.'],
    ['defleksi', 'Titik belok', 'Tempat M = 0 dan kelengkungan berganti; tulangan pindah sisi.'],
    ['defleksi', 'Tulangan kantilever (kanopi) di…', 'ATAS (serat atas tarik).'],
    ['defleksi', 'Bentang 2× (w merata), lendutan jadi…', '16× (δ ∝ L⁴).'],
    ['slope', 'Rumus slope-deflection', '\\(M_{AB}=\\frac{2EI}{L}(2\\theta_A+\\theta_B-3\\psi)+FEM_{AB}\\)'],
    ['slope', 'Kekakuan ujung dekat / jauh', '4EI/L (dekat), 2EI/L (jauh), faktor bawa ½.'],
    ['slope', 'Kekakuan bila ujung jauh sendi', '3EI/L, FEM modifikasi = FEM_AB − ½ FEM_BA.'],
    ['slope', 'FEM P di tengah', '∓PL/8'],
    ['slope', 'FEM w merata', '∓wL²/12'],
    ['slope', 'FEM P di jarak a (b sisanya)', '\\(-Pab^2/L^2\\), \\(+Pa^2b/L^2\\)'],
    ['slope', 'FEM segitiga 0 → w (maks di B)', '\\(-wL^2/30\\), \\(+wL^2/20\\)'],
    ['slope', 'FEM akibat penurunan Δ', '\\(-6EI\\Delta/L^2\\) di kedua ujung.'],
    ['slope', 'Tanda positif slope-deflection', 'Searah jarum jam (momen ujung & rotasi).'],
    ['slope', 'Syarat titik kumpul dalam', '\\(\\Sigma M = 0\\): \\(M_{BA}+M_{BC}=0\\).'],
    ['slope', 'Rotasi di tumpuan jepit', 'θ = 0.'],
    ['gp1', 'Definisi garis pengaruh', 'Grafik nilai satu besaran di SATU titik akibat beban satuan yang berpindah.'],
    ['gp1', 'GP RA balok sederhana', '\\(1 - x/L\\)'],
    ['gp1', 'GP MC puncak', '\\(ab/L\\) di C (L/4 bila di tengah).'],
    ['gp1', 'GP VC di C', 'Lompat dari \\(-a/L\\) ke \\(+b/L\\) (lompatan = 1).'],
    ['gp1', 'Prinsip Müller-Breslau', 'GP = bentuk lendutan saat kekangan dilepas dan diberi perpindahan satuan.'],
    ['gp1', 'Engsel di Müller-Breslau untuk…', 'GP momen.'],
    ['gp1', 'Nilai dari beban terpusat & merata', 'Terpusat: P × ordinat. Merata: q × luas.'],
    ['gp1', 'Bentuk GP struktur statis tertentu', 'Garis lurus (patah-patah). Tak tentu: lengkung.'],
    ['gp2', 'Floor girder: GP dalam satu panel', 'Garis lurus antar ordinat titik panel.'],
    ['gp2', 'GP batang rangka', 'Metode potongan: beban kanan → tinjau kiri; beban kiri → tinjau kanan; panel terpotong dihubungkan lurus.'],
    ['gp2', 'Metode tabulasi', 'Taruh beban 1 di beberapa x, hitung dengan statika, tabelkan, plot.'],
    ['gayadalam', 'Hubungan w–V–M', '\\(dV/dx=-w\\), \\(dM/dx=V\\)'],
    ['gayadalam', 'M maksimum terjadi di…', 'V = 0 (atau SFD melintasi nol).'],
    ['gayadalam', 'Beban terpusat di SFD', 'Lompatan sebesar P.'],
    ['gayadalam', 'Momen kopel di BMD', 'Lompatan sebesar momen kopel.'],
    ['gayadalam', 'w konstan → bentuk V & M', 'V linear, M parabola.'],
    ['gayadalam', 'M maks balok sederhana w', '\\(wL^2/8\\)'],
    ['gayadalam', 'M maks balok sederhana P tengah', '\\(PL/4\\)'],
    ['p2', 'Reaksi sendi / rol / jepit', '2 / 1 / 3 komponen.'],
    ['p5', 'Aturan batang nol', '2 batang tak segaris tanpa beban → keduanya 0; 3 batang (2 segaris) → batang ke-3 = 0.'],
    ['p4', 'Portal tiga sendi', '4 reaksi; persamaan tambahan M = 0 di sendi dalam.'],
    ['p1', 'Momen gaya', 'M = F × jarak tegak lurus garis kerja.']
  ];

  G.MNEMO = [
    ['"Tarik Tinggal, Tekan Tamu"', 'Panah gaya TARIK <b>meninggalkan</b> buhul (pergi), gaya TEKAN <b>bertamu</b> ke buhul (datang).'],
    ['"Delapan Tengah, Dua Belas Rata"', 'FEM: P di tengah → PL/<b>8</b>; beban merata → wL²/<b>12</b>. Tanda: kiri minus, kanan plus.'],
    ['"Empat Dekat, Dua Jauh, Tiga kalau Sendi"', 'Kekakuan 4EI/L untuk ujung yang diputar, 2EI/L dibawa ke ujung jauh, 3EI/L kalau ujung jauh sendi.'],
    ['"Senyum = Positif = Besi di Bawah"', 'Momen positif melengkung seperti senyum, serat bawah tarik, tulangan di bawah. Cemberut (negatif) → tulangan di atas.'],
    ['"Lima per tiga-delapan-empat"', 'Lendutan balok sederhana beban merata: <b>5</b>wL⁴/<b>384</b>EI. Angka 384 = 8 × 48 (48 juga muncul di PL³/48EI).'],
    ['"48 tengah, 3 ujung, 8 kantil merata"', 'PL³/48EI (P tengah balok), PL³/3EI (P ujung kantilever), wL⁴/8EI (kantilever merata).'],
    ['"GP: Titik diam, beban jalan-jalan"', 'Beda GP vs BMD: GP titiknya tetap, beban satuan yang berjalan.'],
    ['"ab per L"', 'Puncak GP momen di C = a·b/L. Di tengah = L/4.'],
    ['"Terpusat kali tinggi, merata kali luas"', 'Pakai GP: beban terpusat × ordinat, beban merata × luas.'],
    ['"Lepas, Gerakkan, Gambar"', 'Müller-Breslau: lepas kekangan, beri gerak satuan, gambar lendutannya = GP.'],
    ['"Geser 0, Momen Puncak"', 'M maks ada di titik V = 0.'],
    ['"Dua Kali Buhul"', 'm + r = 2j (tiap buhul punya 2 persamaan).'],
    ['"Sendi Dua, Rol Satu, Jepit Tiga"', 'Jumlah komponen reaksi tumpuan.']
  ];

  /* ===================== GLOSARIUM ===================== */
  /* [istilah, english, definisi, topik] */
  G.GLOS = [
    ['Analisis struktur', 'Structural analysis', 'Menghitung reaksi, gaya dalam, dan perpindahan struktur akibat beban.', 'p1'],
    ['Gaya', 'Force', 'Besaran vektor (besar, arah, titik tangkap) yang menyebabkan benda bergerak atau berubah bentuk.', 'p1'],
    ['Resultan', 'Resultant', 'Satu gaya pengganti yang efeknya sama dengan sekumpulan gaya.', 'p1'],
    ['Momen', 'Moment', 'Efek putar gaya: gaya × jarak tegak lurus.', 'p1'],
    ['Kopel', 'Couple', 'Dua gaya sama besar, berlawanan arah, sejajar; hasilnya momen murni.', 'p1'],
    ['Lengan momen', 'Moment arm', 'Jarak tegak lurus dari titik ke garis kerja gaya.', 'p1'],
    ['Keseimbangan', 'Equilibrium', 'Keadaan ΣFx = ΣFy = ΣM = 0.', 'p2'],
    ['Diagram benda bebas', 'Free body diagram (FBD)', 'Gambar benda yang dipisahkan dari tumpuannya dengan semua gaya luar dan reaksi.', 'p2'],
    ['Tumpuan sendi', 'Pin support', 'Menahan gaya horizontal dan vertikal, bebas berputar.', 'p2'],
    ['Tumpuan rol', 'Roller support', 'Menahan satu gaya tegak lurus permukaan, bebas bergeser dan berputar.', 'p2'],
    ['Tumpuan jepit', 'Fixed support', 'Menahan H, V, dan momen.', 'p2'],
    ['Reaksi', 'Reaction', 'Gaya/momen yang diberikan tumpuan kepada struktur.', 'p2'],
    ['Statis tertentu', 'Statically determinate', 'Reaksi & gaya dalam bisa dicari hanya dengan persamaan keseimbangan.', 'cremona'],
    ['Statis tak tentu', 'Statically indeterminate', 'Ada reaksi/kekangan kelebihan; butuh persamaan kompatibilitas/perpindahan.', 'cremona'],
    ['Reaksi kelebihan', 'Redundant', 'Reaksi yang melebihi jumlah persamaan keseimbangan.', 'cremona'],
    ['Derajat ketidaktentuan', 'Degree of indeterminacy', 'Jumlah redundant (balok bidang: r − 3).', 'cremona'],
    ['Labil', 'Unstable', 'Struktur yang bisa bergerak sebagai mekanisme walau dibebani sedikit.', 'p2'],
    ['Balok', 'Beam', 'Elemen horizontal yang terutama memikul lentur dan geser.', 'p3'],
    ['Balok sederhana', 'Simply supported beam', 'Balok di atas sendi dan rol.', 'p3'],
    ['Kantilever', 'Cantilever', 'Balok yang dijepit di satu ujung dan bebas di ujung lain.', 'p3'],
    ['Overhang', 'Overhanging beam', 'Bagian balok yang menjulur melewati tumpuan.', 'p3'],
    ['Balok menerus', 'Continuous beam', 'Balok di atas lebih dari dua tumpuan (statis tak tentu).', 'slope'],
    ['Balok Gerber', 'Gerber / hinged beam', 'Balok menerus yang diberi sendi dalam sehingga statis tertentu.', 'p3'],
    ['Portal', 'Frame', 'Struktur balok dan kolom yang disambung kaku.', 'p4'],
    ['Portal tiga sendi', 'Three-hinged frame', 'Portal dengan 2 sendi tumpuan dan 1 sendi dalam; statis tertentu.', 'p4'],
    ['Sendi dalam / engsel', 'Internal hinge', 'Sambungan yang tidak meneruskan momen (M = 0).', 'p4'],
    ['Rangka batang', 'Truss', 'Batang-batang lurus dihubungkan sendi di titik buhul, biasanya pola segitiga; hanya gaya aksial.', 'cremona'],
    ['Titik buhul', 'Joint / node', 'Titik pertemuan batang-batang rangka.', 'cremona'],
    ['Batang tarik', 'Tension member', 'Batang yang ditarik (gaya +).', 'cremona'],
    ['Batang tekan', 'Compression member', 'Batang yang ditekan (gaya −); rawan tekuk.', 'cremona'],
    ['Batang nol', 'Zero-force member', 'Batang yang gayanya nol pada pembebanan tertentu.', 'p5'],
    ['Metode titik buhul', 'Method of joints', 'ΣFx = ΣFy = 0 di tiap buhul berurutan.', 'p5'],
    ['Metode potongan (Ritter)', 'Method of sections', 'Memotong rangka maksimal 3 batang dan memakai ΣM untuk gaya batang tertentu.', 'p5'],
    ['Metode Cremona', 'Cremona diagram / Maxwell diagram', 'Metode grafis: menggabungkan poligon gaya seluruh buhul dalam satu diagram berskala.', 'cremona'],
    ['Poligon gaya', 'Force polygon', 'Gaya-gaya digambar ujung ke pangkal; tertutup bila seimbang.', 'cremona'],
    ['Notasi Bow', "Bow's notation", 'Penamaan ruang di antara gaya dengan huruf agar garis di Cremona mudah dilacak.', 'cremona'],
    ['Skala gaya', 'Force scale', 'Perbandingan panjang garis dengan besar gaya (mis. 1 cm = 1000 kg).', 'cremona'],
    ['Kuda-kuda', 'Roof truss', 'Rangka batang atap.', 'cremona'],
    ['Gaya dalam', 'Internal forces', 'N, V, M yang bekerja di penampang sebuah elemen.', 'gayadalam'],
    ['Gaya normal', 'Axial / normal force (N)', 'Gaya searah sumbu batang (tarik/tekan).', 'gayadalam'],
    ['Gaya lintang', 'Shear force (V)', 'Gaya tegak lurus sumbu di penampang.', 'gayadalam'],
    ['Momen lentur', 'Bending moment (M)', 'Momen dalam yang membengkokkan balok.', 'gayadalam'],
    ['SFD', 'Shear force diagram', 'Diagram gaya lintang sepanjang balok.', 'gayadalam'],
    ['BMD', 'Bending moment diagram', 'Diagram momen sepanjang balok.', 'gayadalam'],
    ['Momen positif (sagging)', 'Sagging moment', 'Melengkung cekung ke atas, serat bawah tarik.', 'defleksi'],
    ['Momen negatif (hogging)', 'Hogging moment', 'Melengkung cekung ke bawah, serat atas tarik.', 'defleksi'],
    ['Beban terpusat', 'Point / concentrated load', 'Beban di satu titik (kN, kg).', 'p3'],
    ['Beban merata', 'Uniformly distributed load (UDL)', 'Beban per satuan panjang konstan (kN/m).', 'p3'],
    ['Beban segitiga', 'Triangular / linearly varying load', 'Beban per panjang naik linear dari 0.', 'gayadalam'],
    ['Beban mati', 'Dead load', 'Beban tetap: berat sendiri, finishing.', 'p1'],
    ['Beban hidup', 'Live load', 'Beban yang bisa berpindah/berubah: orang, kendaraan.', 'gp1'],
    ['Beban berjalan', 'Moving load', 'Beban yang posisinya berpindah (truk, crane).', 'gp1'],
    ['Defleksi / lendutan', 'Deflection', 'Perpindahan vertikal sumbu balok.', 'defleksi'],
    ['Rotasi / kemiringan', 'Slope / rotation (θ)', 'Sudut garis singgung kurva lendutan.', 'defleksi'],
    ['Garis elastis', 'Elastic curve', 'Kurva bentuk sumbu balok setelah melendut.', 'defleksi'],
    ['Kelengkungan', 'Curvature', '1/ρ = M/EI.', 'defleksi'],
    ['Titik belok', 'Inflection point', 'Titik M = 0 tempat kelengkungan berganti tanda.', 'defleksi'],
    ['Kekakuan lentur', 'Flexural rigidity (EI)', 'Modulus elastisitas × momen inersia; makin besar makin kaku.', 'defleksi'],
    ['Modulus elastisitas', "Young's modulus (E)", 'Kekakuan material (baja ≈ 200 GPa, beton ≈ 4700√fc′ MPa).', 'defleksi'],
    ['Momen inersia', 'Second moment of area (I)', 'Sifat penampang terhadap lentur; persegi bh³/12.', 'defleksi'],
    ['Tulangan', 'Reinforcement (rebar)', 'Baja dalam beton untuk memikul tarik.', 'defleksi'],
    ['Slope-deflection', 'Slope-deflection method', 'Metode perpindahan: momen ujung dinyatakan dengan θ dan Δ.', 'slope'],
    ['Momen ujung jepit / primer', 'Fixed-end moment (FEM)', 'Momen ujung batang bila kedua ujung dijepit.', 'slope'],
    ['Momen ujung', 'End moment', 'Momen di ujung batang hasil analisis (M_AB, M_BA).', 'slope'],
    ['Faktor bawa', 'Carry-over factor', 'Perbandingan momen di ujung jauh terhadap ujung dekat (½ untuk prismatis).', 'slope'],
    ['Kekakuan', 'Stiffness', 'Momen yang perlu untuk rotasi satuan (4EI/L, 3EI/L).', 'slope'],
    ['Rotasi tali batang', 'Chord rotation (ψ)', 'Δ/L, akibat penurunan relatif ujung batang.', 'slope'],
    ['Penurunan tumpuan', 'Support settlement', 'Turunnya tumpuan; menimbulkan momen tambahan pada struktur tak tentu.', 'slope'],
    ['Garis pengaruh', 'Influence line (IL)', 'Grafik nilai besaran di satu titik akibat beban satuan berjalan.', 'gp1'],
    ['Ordinat', 'Ordinate', 'Tinggi grafik GP di suatu posisi beban.', 'gp1'],
    ['Prinsip Müller-Breslau', 'Müller-Breslau principle', 'GP sebanding dengan bentuk lendutan saat kekangan dilepas dan diberi perpindahan satuan.', 'gp1'],
    ['Gelagar lantai', 'Floor girder system', 'Sistem lantai: pelat → stringer → floor beam → gelagar utama.', 'gp2'],
    ['Gelagar memanjang', 'Stringer', 'Balok sejajar arah lalu lintas yang memikul pelat.', 'gp2'],
    ['Balok lantai / gelagar melintang', 'Floor beam', 'Balok melintang yang meneruskan beban ke gelagar utama di titik panel.', 'gp2'],
    ['Titik panel', 'Panel point', 'Titik pertemuan floor beam dengan gelagar/rangka utama.', 'gp2'],
    ['Metode tabulasi', 'Tabulation method', 'Membuat GP dengan menghitung nilai di beberapa posisi beban dan menabelkannya.', 'gp2'],
    ['Momen maksimum absolut', 'Absolute maximum moment', 'Momen terbesar di mana pun pada balok akibat rangkaian beban berjalan.', 'gp2'],
    ['Amplop momen', 'Moment envelope', 'Kurva nilai maks/min di setiap titik akibat semua posisi beban.', 'gp2'],
    ['Balok non-prismatis', 'Non-prismatic / tapered beam', 'Balok dengan penampang berubah mengikuti kebutuhan momen.', 'gayadalam'],
    ['Haunch', 'Haunch', 'Penebalan balok di dekat tumpuan untuk momen negatif besar.', 'gayadalam'],
    ['Batas lendutan izin', 'Deflection limit', 'Batas layan, mis. L/360 lantai beban hidup.', 'defleksi'],
    ['Kemampuan layan', 'Serviceability', 'Syarat struktur nyaman dipakai: lendutan, getaran, retak.', 'defleksi']
  ];

  /* ===================== APLIKASI ===================== */
  /* {t, nm, sipil:[[judul, isi]], ling:[[judul, isi]]} */
  G.APLIK = [
    { t: 'cremona', nm: 'Rangka batang & Cremona', sipil: [
      ['Rangka atap gudang & pabrik', 'Kuda-kuda baja ringan/baja WF dibentang 10–30 m. Gaya batang menentukan profil: batang tarik bisa tipis, batang tekan harus dicek tekuk (λ = kL/r).'],
      ['Jembatan rangka (Warren, Pratt, Howe)', 'Jembatan rangka baja di sungai Indonesia (tipe Callender-Hamilton, Bailey). Gaya batang bawah tarik, atas tekan.'],
      ['Menara transmisi & telekomunikasi', 'Rangka ruang dari siku baja; gaya angin dan kabel diurai dengan prinsip yang sama per bidang.'],
      ['Crane & scaffolding', 'Lengan crane tower adalah rangka; perancah dicek batang tekannya.']
    ], ling: [
      ['Atap IPAL & rumah kompos', 'Bentang lebar tanpa kolom tengah supaya alat berat bisa masuk; kuda-kuda bentang besar dengan material tahan korosi (H₂S, NH₃).'],
      ['Menara air & tangki elevated', 'Struktur penyangga rangka baja untuk tangki air bersih desa (gravitasi distribusi).'],
      ['Struktur panel surya & greenhouse', 'Rangka ringan; efisiensi material = jejak karbon kecil.'],
      ['Menara pengamat banjir / AWLR', 'Menara rangka ringan di bantaran sungai untuk alat ukur tinggi muka air.']
    ] },
    { t: 'defleksi', nm: 'Defleksi', sipil: [
      ['Lantai gedung', 'Lendutan berlebih membuat keramik retak, pintu macet, lantai terasa "membal". Dicek terhadap L/360, L/240.'],
      ['Balkon & kanopi (kantilever)', 'Tulangan atas! Kesalahan klasik di lapangan: tulangan dipasang di bawah → retak di muka atas dan bisa runtuh.'],
      ['Balok jembatan', 'Lendutan dibatasi (mis. L/800 untuk beban kendaraan) supaya nyaman dan sambungan siar muai aman.'],
      ['Camber / lawan lendut', 'Balok prategang atau baja diberi lengkung awal ke atas supaya rata setelah dibebani.']
    ], ling: [
      ['Saluran & talang air', 'Talang/flume yang melendut membuat genangan (ponding) → beban bertambah → melendut lagi. Kemiringan aliran harus tetap.'],
      ['Pipa di atas tumpuan', 'Pipa air/limbah yang melendut di antara pipe support mengendapkan sedimen dan memicu kebocoran sambungan.'],
      ['Penutup tangki & bak pengendap', 'Pelat/balok penutup bak IPAL harus kaku agar tidak retak (rembesan limbah).'],
      ['Jembatan pipa', 'Pipa transmisi PDAM melintasi sungai dengan struktur balok/rangka; lendutan dicek agar aliran tidak terganggu.']
    ] },
    { t: 'slope', nm: 'Slope-deflection (struktur statis tak tentu)', sipil: [
      ['Balok menerus jembatan', 'Jembatan beton menerus di atas pilar: momen negatif besar di atas pilar → haunch dan tulangan atas.'],
      ['Balok lantai gedung multi-bentang', 'Balok menerus di atas kolom; momen tumpuan dihitung dengan slope-deflection / distribusi momen / software.'],
      ['Penurunan pondasi', 'Tumpuan yang turun menimbulkan momen tambahan (−6EIΔ/L²) → penting di tanah lunak (Jakarta utara, Semarang).'],
      ['Dasar metode komputer', 'SAP2000/ETABS memakai metode kekakuan, "kakak" dari slope-deflection.']
    ], ling: [
      ['Pelat & dinding reservoir', 'Dinding tangki beton bertemu pelat dasar secara monolit (jepit) → statis tak tentu.'],
      ['Box culvert & saluran tertutup', 'Gorong-gorong kotak = portal tertutup yang dianalisis sebagai statis tak tentu.'],
      ['Penurunan tanah TPA', 'Struktur di atas timbunan sampah lama mengalami penurunan besar & tak seragam → momen tambahan.'],
      ['Jaringan pipa menerus', 'Pipa panjang di atas banyak tumpuan berperilaku seperti balok menerus.']
    ] },
    { t: 'gp1', nm: 'Garis pengaruh', sipil: [
      ['Desain jembatan', 'Beban lajur "D" dan truk "T" (SNI 1725) diletakkan pada posisi terburuk menurut garis pengaruh.'],
      ['Rel crane pabrik (crane runway)', 'Roda crane berjalan → momen & geser maksimum balok crane dicari dengan GP.'],
      ['Jembatan rangka', 'GP gaya batang menentukan batang mana yang paling kritis saat truk lewat.'],
      ['Tribun & gedung parkir', 'Beban hidup ditempatkan "selang-seling" (pattern loading) sesuai tanda GP untuk momen maksimum.']
    ], ling: [
      ['Conveyor & jembatan timbang sampah', 'Truk sampah di jembatan timbang/TPST dan konveyor pemilah adalah beban berjalan.'],
      ['Crane di TPA / IPAL', 'Overhead crane pengangkat lumpur atau sampah; balok crane didesain dengan GP.'],
      ['Jembatan pipa + jalan inspeksi', 'Petugas/kendaraan inspeksi berjalan di atas jembatan pipa.'],
      ['Gerbang/pintu air & rel kereta lori', 'Lori pengangkut berjalan di atas struktur bendung atau saluran.']
    ] },
    { t: 'gayadalam', nm: 'Gaya dalam', sipil: [
      ['Desain penampang', 'M menentukan tulangan lentur, V menentukan sengkang, N menentukan kolom.'],
      ['Penulangan berpindah', 'Tulangan atas di tumpuan, bawah di lapangan, dipotong/dibengkokkan dekat titik M = 0.'],
      ['Balok tapered/haunched', 'Tinggi balok mengikuti BMD → hemat material.'],
      ['Papan reklame & tiang', 'Kantilever vertikal terhadap angin: momen maksimum di dasar → pondasi.']
    ], ling: [
      ['Efisiensi material = rendah karbon', 'Semen & baja menyumbang emisi CO₂ besar; mengikuti diagram gaya dalam mengurangi volume material.'],
      ['Dinding penahan & tanggul', 'Tekanan tanah/air segitiga → momen kubik di dasar dinding (mirip soal beban segitiga).'],
      ['Tangki & silo', 'Tekanan hidrostatik bertambah linear terhadap kedalaman → gaya dalam dinding.'],
      ['Saluran terbuka beton', 'Dinding saluran = kantilever yang dibebani tekanan air segitiga.']
    ] }
  ];
})(window);
