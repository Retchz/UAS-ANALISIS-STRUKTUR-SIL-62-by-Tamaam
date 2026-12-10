/* latihan.js — kuis teori (pilihan ganda) + generator soal hitungan tak terbatas */
(function (G) {
  'use strict';
  const H = String.raw;
  const E = G.ENG;

  /* ================= KUIS TEORI =================
     [topik, pertanyaan, [opsi], indeksBenar, penjelasan] */
  G.MCQ = [
    /* ---- Cremona & rangka batang ---- */
    ['cremona', 'Metode Cremona termasuk metode penyelesaian rangka batang yang bersifat…', ['Analitis murni', 'Grafis', 'Numerik (komputer)', 'Eksperimental'], 1, 'Cremona = metode <b>grafis</b>: gaya digambar sebagai garis berskala, panjang garis = besar gaya. Pasangannya: keseimbangan titik buhul (analitis) dan Ritter/potongan (analitis).'],
    ['cremona', 'Syarat sebuah rangka batang bidang statis tertentu dan stabil (m = batang, r = reaksi, j = titik buhul) adalah…', ['m + r = 2j', 'm + r = 3j', 'm = 2j + 3', 'm + 3 = r + j'], 0, 'Tiap titik buhul memberi 2 persamaan (ΣH = 0, ΣV = 0), jadi total 2j persamaan. Bilangan tak diketahui = m gaya batang + r reaksi. Tertentu bila m + r = 2j (dan tersusun dari segitiga).'],
    ['cremona', 'Dalam Cremona, penggambaran dimulai dari titik buhul yang…', ['Paling banyak batangnya', 'Paling dekat tumpuan rol', 'Memiliki maksimal 2 batang yang belum diketahui gayanya', 'Paling tinggi'], 2, 'Di satu titik buhul kita hanya punya 2 persamaan keseimbangan, jadi paling banyak 2 gaya yang belum diketahui. Biasanya mulai dari tumpuan (A) karena reaksinya sudah dihitung.'],
    ['cremona', 'Arah urutan penggambaran gaya di setiap titik buhul pada Cremona harus…', ['Bebas, asal tertutup', 'Selalu searah jarum jam (atau selalu berlawanan) dan konsisten', 'Dari gaya terbesar ke terkecil', 'Dari batang horizontal ke vertikal'], 1, 'Urutan keliling harus <b>konsisten</b> (misal selalu searah jarum jam) di semua titik buhul. Kalau tidak, garis gaya yang sama tidak akan "dipakai ulang" dan diagram jadi kacau.'],
    ['cremona', 'Poligon gaya di setiap titik buhul pada diagram Cremona harus…', ['Terbuka', 'Tertutup', 'Berbentuk segitiga sama sisi', 'Sejajar sumbu x'], 1, 'Tertutup = resultan nol = titik buhul seimbang. Kalau poligon tidak menutup, ada gaya yang salah besar/arah atau skala tidak konsisten.'],
    ['cremona', 'Pada diagram Cremona, gaya batang dinyatakan TARIK bila panah gayanya…', ['Menuju titik buhul', 'Meninggalkan (menjauhi) titik buhul', 'Sejajar beban', 'Tegak lurus batang'], 1, 'Tarik: batang "menarik" titik buhul → panah menjauhi titik buhul (+). Tekan: batang "mendorong" titik buhul → panah menuju titik buhul (−).'],
    ['cremona', 'Skala gaya Cremona 1 cm = 1000 kg. Panjang garis S5 di diagram 2,6 cm. Besar gaya S5 adalah…', ['260 kg', '2600 kg', '26 000 kg', '1000 kg'], 1, '2,6 cm × 1000 kg/cm = 2600 kg (≈ hasil analitis 2598 kg).'],
    ['cremona', 'Pada kuda-kuda simetris di PPT (sudut 30°, P1 = P5 = 500, P2 = P3 = P4 = 1000 kg), gaya batang tegak tengah S7 adalah…', ['−1000 kg (tekan)', '+1000 kg (tarik)', '0', '+2000 kg (tarik)'], 1, 'Di buhul D: ΣV = 0 → 2000·0,5 + 2000·0,5 − 1000 − S7 = 0 → S7 = +1000 kg (tarik). Batang tegak ini "menggantung" titik puncak ke titik F.'],
    ['cremona', 'Kelebihan utama metode Cremona dibanding keseimbangan titik buhul adalah…', ['Hasilnya selalu lebih teliti', 'Semua gaya batang terlihat dalam satu gambar sehingga cepat dan mudah dicek visual', 'Bisa untuk struktur statis tak tentu', 'Tidak perlu menghitung reaksi'], 1, 'Cremona menggabungkan semua poligon gaya jadi satu diagram: cepat dan mudah dicek (harus menutup). Kekurangannya: ketelitian tergantung skala dan ketelitian menggambar; reaksi tetap harus dihitung dulu.'],
    ['cremona', 'Struktur dengan jumlah reaksi tumpuan melebihi jumlah persamaan keseimbangan disebut…', ['Statis tertentu', 'Labil', 'Statis tak tentu', 'Mekanisme'], 2, 'Ada reaksi kelebihan (redundant). Derajat ketidaktentuan = r − 3 untuk balok/portal bidang.'],
    ['cremona', 'Balok dengan tumpuan jepit di A dan rol di B memiliki derajat ketidaktentuan…', ['0', '1', '2', '3'], 1, 'Jepit = 3 reaksi (H, V, M), rol = 1 → r = 4. 4 − 3 = 1 → statis tak tentu tingkat 1.'],
    /* ---- Defleksi ---- */
    ['defleksi', 'Lendutan (defleksi) balok adalah…', ['Perubahan panjang batang akibat gaya aksial', 'Perpindahan vertikal suatu titik pada sumbu balok akibat beban', 'Putaran tumpuan', 'Retak pada beton'], 1, 'Defleksi = seberapa jauh sumbu balok "turun" (atau naik) dari posisi semula. Kemiringan garis lendutan = rotasi/slope θ.'],
    ['defleksi', 'Bagian balok yang mengalami momen POSITIF akan melengkung…', ['Cekung ke atas (seperti senyum) — serat bawah tarik', 'Cekung ke bawah (seperti cemberut) — serat atas tarik', 'Lurus', 'Memuntir'], 0, 'Momen positif (sagging) = senyum: serat bawah memanjang (tarik), serat atas memendek (tekan). Itulah kenapa tulangan utama balok sederhana dipasang di bawah.'],
    ['defleksi', 'Titik pada balok di mana bentuk lendutan berganti dari cekung ke atas menjadi cekung ke bawah disebut…', ['Titik berat', 'Titik belok (inflection point), di sana M = 0', 'Titik tumpuan', 'Titik puncak lendutan'], 1, 'Di titik belok, momen = 0 karena kelengkungan berganti tanda. Pada beton bertulang, di sinilah tulangan tarik "pindah" posisi (atas ↔ bawah).'],
    ['defleksi', 'Pada kantilever (balkon, kanopi) dengan beban ke bawah, tulangan utama beton harus dipasang di…', ['Bawah', 'Atas', 'Tengah tinggi', 'Tidak perlu tulangan'], 1, 'Kantilever melengkung cekung ke bawah → serat atas tarik. Beton lemah tarik, jadi baja tulangan ditaruh di atas. Salah pasang = retak di atas dan bisa runtuh.'],
    ['defleksi', 'Persamaan dasar garis elastis balok adalah…', ['EI·y″ = M(x)', 'EA·u′ = N', 'GJ·φ′ = T', 'y = PL/AE'], 0, 'Kelengkungan 1/ρ ≈ y″ = M/(EI). Integral sekali → kemiringan θ, integral dua kali → lendutan y.'],
    ['defleksi', 'Lendutan maksimum balok sederhana dengan beban merata w sepanjang bentang L adalah…', ['wL⁴/(8EI)', '5wL⁴/(384EI)', 'PL³/(48EI)', 'wL²/8'], 1, '5wL⁴/384EI di tengah bentang. wL⁴/8EI itu kantilever, PL³/48EI balok sederhana beban terpusat di tengah, wL²/8 itu momen (bukan lendutan).'],
    ['defleksi', 'Jika bentang balok dijadikan 2 kali lipat (beban merata, EI sama), lendutan maksimumnya menjadi…', ['2 kali', '4 kali', '8 kali', '16 kali'], 3, 'δ ∝ L⁴ → 2⁴ = 16 kali. Itulah kenapa bentang panjang sangat cepat menjadi masalah lendutan.'],
    ['defleksi', 'Cara paling efektif mengurangi lendutan balok tanpa mengubah bentang adalah…', ['Mengurangi lebar balok', 'Menambah tinggi balok (I naik dengan h³)', 'Mengganti tumpuan jepit dengan sendi', 'Mengurangi mutu beton'], 1, 'I = bh³/12: menambah tinggi 2× membuat I 8× → lendutan jadi 1/8. Mengganti jepit dengan sendi justru menambah lendutan.'],
    /* ---- Slope deflection ---- */
    ['slope', 'Metode slope-deflection menggunakan besaran tak diketahui utama berupa…', ['Gaya batang', 'Rotasi (θ) dan perpindahan (Δ) titik kumpul', 'Reaksi kelebihan', 'Tegangan'], 1, 'Slope-deflection = metode perpindahan: tak diketahuinya θ dan Δ di titik kumpul, lalu momen ujung dihitung dari θ dan Δ itu.'],
    ['slope', 'Persamaan slope-deflection untuk batang AB (perjanjian searah jarum jam +) adalah…', ['M_AB = (2EI/L)(2θA + θB − 3ψ) + FEM_AB', 'M_AB = (EI/L)(θA + θB) + FEM_AB', 'M_AB = (4EI/L)(θA − θB)', 'M_AB = FEM_AB saja'], 0, 'M_AB = 2EI/L (2θA + θB − 3Δ/L) + FEM_AB. Bentuk lain: 4EI/L·θA + 2EI/L·θB − 6EIΔ/L² + FEM_AB.'],
    ['slope', 'Angka 4EI/L pada persamaan slope-deflection disebut…', ['Faktor bawa (carry-over)', 'Kekakuan rotasi ujung dekat (near-end stiffness)', 'Momen primer', 'Faktor distribusi'], 1, 'Momen yang perlu untuk memutar ujung dekat sebesar 1 rad (ujung jauh jepit) = 4EI/L. Ujung jauh "kebagian" setengahnya = 2EI/L (faktor bawa ½).'],
    ['slope', 'Momen ujung jepit (FEM) balok jepit–jepit dengan beban terpusat P di tengah bentang adalah…', ['∓PL/4', '∓PL/8', '∓PL/12', '∓wL²/12'], 1, 'FEM_AB = −PL/8, FEM_BA = +PL/8 (searah jarum jam +). Hafalkan: "P tengah = per 8, merata = per 12".'],
    ['slope', 'FEM balok jepit–jepit dengan beban merata w sepanjang L adalah…', ['∓wL²/8', '∓wL²/12', '∓wL²/24', '∓5wL²/96'], 1, 'FEM = wL²/12 di kedua ujung (A negatif, B positif). wL²/8 adalah momen maksimum balok sederhana; wL²/24 adalah momen lapangan balok jepit–jepit.'],
    ['slope', 'Jika ujung jauh B sebuah batang berupa sendi/rol (M_BA = 0), persamaan modifikasi untuk M_AB menjadi…', ['M_AB = (3EI/L)(θA − ψ) + (FEM_AB − FEM_BA/2)', 'M_AB = (4EI/L)θA + FEM_AB', 'M_AB = 0', 'M_AB = (2EI/L)θA'], 0, 'Dengan eliminasi θB dari syarat M_BA = 0, kekakuan turun jadi 3EI/L dan FEM ikut dimodifikasi: FEM_AB − FEM_BA/2 (contoh P tengah → −3PL/16).'],
    ['slope', 'Persamaan tambahan (syarat keseimbangan) pada titik kumpul B yang menghubungkan batang BA dan BC adalah…', ['M_BA = M_BC', 'M_BA + M_BC = 0', 'θB = 0', 'M_AB + M_BA = 0'], 1, 'Titik kumpul tidak boleh berputar bebas karena momen tak seimbang: jumlah momen ujung batang di titik itu = 0 (kalau tidak ada momen luar).'],
    ['slope', 'Pada slope-deflection, tanda positif momen ujung batang adalah…', ['Berlawanan jarum jam', 'Searah jarum jam (bekerja pada ujung batang)', 'Momen yang membuat serat bawah tarik', 'Bebas'], 1, 'Konvensi slope-deflection: momen ujung dan rotasi searah jarum jam = positif. Jangan dicampur dengan tanda momen balok (sagging +) saat menggambar BMD.'],
    ['slope', 'Untuk tumpuan jepit, nilai rotasi θ di tumpuan tersebut adalah…', ['Tak diketahui', 'Nol', '1 rad', 'Sama dengan θ titik kumpul sebelahnya'], 1, 'Jepit menahan putaran → θ = 0. Inilah yang menyederhanakan persamaan (suku θ jepit hilang).'],
    ['slope', 'Nilai ψ = Δ/L pada persamaan slope-deflection mewakili…', ['Rotasi titik kumpul', 'Rotasi tali batang akibat penurunan relatif tumpuan / goyangan', 'Regangan aksial', 'Faktor distribusi'], 1, 'ψ = rotasi garis yang menghubungkan kedua ujung batang (chord), misalnya akibat penurunan tumpuan Δ. Ia menyumbang −6EIΔ/L² pada momen ujung.'],
    ['slope', 'Balok menerus dengan 2 bentang, A jepit, B dan C rol. Banyaknya rotasi yang tak diketahui adalah…', ['1 (θB)', '2 (θB dan θC)', '3 (θA, θB, θC)', '0'], 1, 'θA = 0 karena jepit. θB dan θC tak diketahui → butuh 2 persamaan: M_BA + M_BC = 0 dan M_CB = 0.'],
    /* ---- Garis pengaruh ---- */
    ['gp1', 'Garis pengaruh (GP) adalah grafik yang menunjukkan…', ['Bentuk lendutan akibat beban tetap', 'Variasi reaksi/gaya lintang/momen di SATU titik tertentu akibat beban satuan yang BERPINDAH', 'Diagram momen akibat semua beban', 'Distribusi tegangan penampang'], 1, 'GP: titiknya tetap, bebannya (1 satuan) yang jalan. BMD/SFD: bebannya tetap, kita lihat semua titik. Ini beda paling penting!'],
    ['gp1', 'Perbedaan utama GP dan diagram momen (BMD) adalah…', ['Tidak ada bedanya', 'GP: satu titik, beban berpindah; BMD: beban tetap, semua titik', 'GP hanya untuk rangka', 'BMD hanya untuk beban berjalan'], 1, 'Ordinat GP di x = nilai besaran di titik yang ditinjau kalau beban 1 diletakkan di x. Ordinat BMD di x = momen di x akibat beban yang sudah tetap.'],
    ['gp1', 'Prinsip Müller-Breslau menyatakan bahwa GP suatu gaya/reaksi sebanding dengan…', ['Diagram momen struktur', 'Bentuk lendutan struktur saat gaya itu "dilepas" dan diberi perpindahan satuan searah gayanya', 'Diagram gaya lintang', 'Garis lurus dari tumpuan ke tumpuan'], 1, 'Lepas kekangan yang memberi gaya itu (tumpuan → bebas naik, geser → potong geser, momen → engsel), beri perpindahan/putaran satuan, bentuk lendutannya = GP.'],
    ['gp1', 'Untuk mendapatkan GP momen di titik C dengan Müller-Breslau, di C dipasang…', ['Rol', 'Engsel (sendi dalam), lalu diberi putaran relatif satuan', 'Jepit', 'Pegas'], 1, 'Momen dilepas dengan engsel. Putaran relatif total 1 rad di engsel menghasilkan ordinat ab/L di C untuk balok sederhana.'],
    ['gp1', 'Untuk struktur statis tertentu, garis pengaruh reaksi, geser, dan momen selalu berbentuk…', ['Lengkung parabola', 'Segmen-segmen garis lurus', 'Lingkaran', 'Kurva kubik'], 1, 'Struktur statis tertentu yang dilepas satu kekangannya menjadi mekanisme benda kaku, jadi bentuknya patah-patah lurus. (Statis tak tentu → lengkung.)'],
    ['gp1', 'Ordinat maksimum GP momen di titik C (jarak a dari A, b dari B) pada balok sederhana bentang L adalah…', ['a/L', 'b/L', 'ab/L', 'L/4'], 2, 'GP MC berbentuk segitiga dengan puncak ab/L di C. Untuk C di tengah: (L/2)(L/2)/L = L/4.'],
    ['gp1', 'GP gaya lintang di titik C balok sederhana mengalami lompatan di C sebesar…', ['0,5', '1 (satu satuan)', 'a/L', 'ab/L'], 1, 'Tepat di kiri C ordinat −a/L, tepat di kanan C +b/L; selisihnya a/L + b/L = 1.'],
    ['gp1', 'Untuk mendapatkan nilai MAKSIMUM suatu besaran akibat beban merata berjalan (panjang bebas), beban diletakkan…', ['Di seluruh bentang', 'Hanya pada bagian di mana ordinat GP bertanda sama (mis. positif semua)', 'Hanya di tengah bentang', 'Di atas tumpuan'], 1, 'Nilai = q × luas GP di bawah beban. Maksimum positif → isi semua area positif saja; minimum → isi area negatif saja.'],
    ['gp1', 'Nilai suatu besaran akibat beban terpusat P yang berada di posisi x dihitung dengan…', ['P × luas GP', 'P × ordinat GP di x', 'P / ordinat GP', 'P × L'], 1, 'Terpusat: kali ordinat. Merata: kali luas. Kombinasi: jumlahkan.'],
    ['gp1', 'GP reaksi tumpuan A balok sederhana A–B (bentang L) pada posisi beban x adalah…', ['x/L', '1 − x/L', 'x(L − x)/L', '1'], 1, 'RA = (L − x)/L = 1 − x/L: bernilai 1 saat beban di A, 0 saat beban di B.'],
    ['gp2', 'Pada balok dengan sistem gelagar lantai (floor girder), beban dari lantai diteruskan ke gelagar utama melalui…', ['Langsung di setiap titik', 'Titik-titik panel (balok lantai/floor beam) saja', 'Tumpuan saja', 'Kabel'], 1, 'Beban di atas stringer disalurkan ke floor beam lalu ke gelagar di titik panel. Akibatnya GP di dalam satu panel selalu berupa garis lurus antar titik panel.'],
    ['gp2', 'Garis pengaruh gaya batang rangka (truss) dengan beban berjalan di batang bawah biasanya diperoleh dengan…', ['Cremona untuk setiap posisi beban', 'Metode potongan (Ritter) untuk beban 1 di kiri dan di kanan potongan, lalu dihubungkan di panel yang terpotong', 'Müller-Breslau dengan engsel', 'Hanya dengan coba-coba'], 1, 'Potong batang yang ditinjau. Saat beban di kanan potongan, tinjau bagian kiri (hanya RA); saat di kiri, tinjau bagian kanan (hanya RB). Di panel terpotong, ordinat dihubungkan garis lurus.'],
    ['gp2', 'Metode tabulasi pembuatan GP dilakukan dengan…', ['Menggambar lendutan', 'Meletakkan beban satuan di beberapa posisi x, menghitung besarannya dengan statika, lalu menabelkan dan memplot', 'Menggunakan tabel FEM', 'Menggunakan diagram Cremona'], 1, 'Tabulasi = brute force yang rapi: x = 0, x = titik penting, x = L… hitung nilainya, tabelkan, hubungkan titik-titiknya.'],
    ['gp2', 'Konsep "momen maksimum absolut" akibat rangkaian roda berjalan dipakai terutama untuk desain…', ['Kolom gedung', 'Jembatan dan rel crane', 'Pondasi', 'Dinding penahan'], 1, 'Jembatan, crane rel, dan conveyor dilewati beban yang berpindah, jadi harus dicari posisi beban yang memberi efek terbesar.'],
    ['gp2', 'Bila beban hidup berjalan hanya boleh berupa satu beban terpusat P, nilai maksimum suatu besaran diperoleh dengan menaruh P di…', ['Ujung bentang', 'Titik ordinat GP terbesar (puncak)', 'Tumpuan', 'Sembarang'], 1, 'Nilai = P × ordinat → terbesar di puncak GP (untuk tarik/positif) atau di lembah (untuk negatif).'],
    /* ---- Gaya dalam ---- */
    ['gayadalam', 'Tiga gaya dalam utama pada balok bidang adalah…', ['Tegangan, regangan, lendutan', 'Gaya normal (N), gaya lintang (V), momen lentur (M)', 'Reaksi, beban, momen', 'Torsi, geser, aksial'], 1, 'N searah sumbu, V tegak lurus sumbu, M yang membengkokkan. Torsi muncul di struktur ruang, bukan balok bidang biasa.'],
    ['gayadalam', 'Hubungan beban merata w, gaya lintang V, dan momen M adalah…', ['dV/dx = −w dan dM/dx = V', 'dM/dx = w', 'dV/dx = M', 'V = M·x'], 0, 'Kemiringan SFD = −w (beban ke bawah), kemiringan BMD = V. Akibatnya M maksimum di tempat V = 0.'],
    ['gayadalam', 'Momen lentur maksimum pada balok terjadi di titik di mana…', ['V maksimum', 'V = 0 (atau berganti tanda)', 'Tepat di tumpuan', 'w maksimum'], 1, 'Karena dM/dx = V, M mencapai puncak saat V = 0 atau saat SFD melompat melintasi nol (di bawah beban terpusat).'],
    ['gayadalam', 'Di bawah beban terpusat P, diagram gaya lintang (SFD)…', ['Melengkung', 'Melompat (turun) sebesar P', 'Bernilai nol', 'Tidak berubah'], 1, 'Beban terpusat = lompatan di SFD sebesar P. Di BMD, titik itu menjadi "patahan" (sudut tajam).'],
    ['gayadalam', 'Momen kopel (momen terpusat) yang bekerja pada balok menyebabkan…', ['Lompatan di SFD', 'Lompatan di BMD sebesar momen kopel tersebut', 'Tidak ada pengaruh', 'Lompatan di diagram N'], 1, 'Momen terpusat tidak mengubah V, tetapi membuat BMD melompat sebesar nilai momen tersebut.'],
    ['gayadalam', 'Pada balok dengan beban merata, bentuk SFD dan BMD berturut-turut adalah…', ['Konstan dan linear', 'Linear dan parabola (kuadrat)', 'Parabola dan kubik', 'Linear dan linear'], 1, 'w konstan → V linear (derajat 1) → M parabola (derajat 2). Beban segitiga → V parabola, M kubik.'],
    ['gayadalam', 'Perjanjian tanda gaya lintang positif (konvensi balok) adalah…', ['Gaya di potongan kiri mengarah ke bawah', 'Gaya pada bagian kiri potongan cenderung mendorong ke atas (bagian kiri naik relatif terhadap kanan)', 'Selalu ke kanan', 'Searah jarum jam pada batang'], 1, 'Konvensi umum: V positif jika resultan gaya di sebelah kiri potongan mengarah ke atas (memutar elemen searah jarum jam). M positif jika serat bawah tarik (senyum).'],
    ['gayadalam', 'Balok yang tingginya dibuat bervariasi (lebih tinggi di tempat momen besar) disebut balok…', ['Prismatis', 'Non-prismatis (tapered/haunched)', 'Komposit', 'Gerber'], 1, 'Mengikuti bentuk BMD → material lebih hemat. Contoh: jembatan balok menerus dengan haunch di atas pilar.'],
    /* ---- Fondasi (pra-UTS) ---- */
    ['p1', 'Gaya adalah besaran vektor, artinya memiliki…', ['Besar saja', 'Besar dan arah (serta titik tangkap)', 'Arah saja', 'Satuan saja'], 1, 'Gaya punya besar, arah, dan titik tangkap/garis kerja. Itu sebabnya gaya dijumlahkan per komponen (x dan y).'],
    ['p1', 'Momen gaya terhadap suatu titik dihitung dengan…', ['Gaya × jarak sejajar', 'Gaya × jarak tegak lurus garis kerja ke titik tersebut', 'Gaya / jarak', 'Gaya + jarak'], 1, 'M = F·d dengan d jarak tegak lurus (lengan momen). Satuan: kN·m atau kg·m.'],
    ['p2', 'Tumpuan sendi (pin) memberikan reaksi berupa…', ['1 gaya vertikal', '2 gaya (horizontal dan vertikal)', '2 gaya + 1 momen', 'Momen saja'], 1, 'Sendi menahan geser ke segala arah tetapi bebas berputar → 2 komponen gaya, tanpa momen.'],
    ['p2', 'Tumpuan rol memberikan reaksi berupa…', ['1 gaya tegak lurus bidang gelinding', '2 gaya', '1 momen', '3 reaksi'], 0, 'Rol bebas bergeser dan berputar → hanya 1 gaya tegak lurus permukaan.'],
    ['p2', 'Tumpuan jepit memberikan reaksi berupa…', ['1 gaya', '2 gaya', '2 gaya + 1 momen', 'Tidak ada'], 2, 'Jepit menahan geser ke dua arah dan putaran → H, V, M.'],
    ['p3', 'Momen maksimum balok sederhana bentang L dengan beban merata q adalah…', ['qL²/2', 'qL²/8', 'qL²/12', 'qL/4'], 1, 'M = qL²/8 di tengah bentang. Untuk beban terpusat P di tengah: PL/4.'],
    ['p3', 'Momen maksimum kantilever panjang L dengan beban terpusat P di ujung bebas terjadi di…', ['Ujung bebas, nilainya 0', 'Tumpuan jepit, nilainya PL', 'Tengah bentang, PL/2', 'Ujung bebas, PL'], 1, 'Lengan terbesar ada di jepit: M = P·L (hogging). Di ujung bebas M = 0.'],
    ['p4', 'Portal tiga sendi bersifat statis tertentu karena…', ['Ada 3 tumpuan', '4 reaksi (2 sendi) diselesaikan dengan 3 persamaan keseimbangan + 1 persamaan M = 0 di sendi dalam', 'Tidak ada momen', 'Bentuknya simetris'], 1, 'Sendi dalam (engsel) memberi persamaan tambahan ΣM_sendi = 0 untuk satu bagian, jadi 4 tak diketahui = 4 persamaan.'],
    ['p5', 'Batang rangka yang gayanya nol (zero-force member) dapat dikenali, misalnya pada titik buhul…', ['Dengan 3 batang yang semuanya miring', 'Dengan 2 batang tak segaris tanpa beban luar → keduanya nol', 'Yang ada tumpuannya', 'Yang dibebani'], 1, 'Aturan: (1) 2 batang tak segaris, tanpa beban → keduanya nol. (2) 3 batang, 2 segaris, tanpa beban → batang ketiga nol.'],
    ['p5', 'Metode potongan (Ritter) paling berguna ketika…', ['Ingin semua gaya batang', 'Hanya ingin beberapa gaya batang tertentu di tengah rangka', 'Rangkanya statis tak tentu', 'Tidak ada beban'], 1, 'Potong maksimal 3 batang tak diketahui, ambil ΣM terhadap titik potong dua batang lain → langsung dapat gaya batang yang dicari.'],
    ['p7', 'Pada GP balok dengan overhang (kantilever) di kanan tumpuan B, GP reaksi A di daerah overhang bernilai…', ['Positif', 'Negatif (beban di overhang mengangkat A)', 'Nol', 'Satu'], 1, 'RA = 1 − x/L tetap berlaku untuk x > L, jadi negatif: beban di ujung overhang "menjungkit" balok sehingga A tertarik ke atas.'],
  ];

  /* ================= GENERATOR SOAL HITUNGAN ================= */
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const fm = (v, d = 2) => { const r = Math.abs(v) < 5e-9 ? 0 : v; return (+r.toFixed(d)).toString().replace('.', ',').replace('-', '−'); };
  const wrap = (svgs, cap) => svgs.map(s => `<div class="svgbox">${s}</div>`).join('') + (cap ? `<p class="figcap">${cap}</p>` : '');
  let uid = 9000;
  const plot = (pts, W, o) => E.plotSVG(pts, W, Object.assign({ id: ++uid }, o)).svg;
  const S = (st, W, o) => E.structSVG(st, W, o).svg;

  // beban roda (2 gandar) maksimum pada GP piecewise-linear f, titik sudut vs
  function wheelMax(f, vs, L, P1, P2, d, sign) {
    let best = { v: -Infinity };
    const val = xs => xs.reduce((s, q) => s + (q[0] >= -1e-9 && q[0] <= L + 1e-9 ? q[1] * f(q[0]) : 0), 0);
    vs.forEach(v0 => [v0 - 1e-9, v0 + 1e-9].forEach(v => {
      [[P1, P2], [P2, P1]].forEach(([Pa, Pb]) => [-1, 1].forEach(o => {
        const conf = [[v, Pa], [v + o * d, Pb]];
        const r = sign * val(conf);
        if (r > best.v + 1e-9) best = { v: r, conf };
      }));
    }));
    best.v *= sign; return best;
  }

  G.GEN = [
    /* ---------- G1: GP balok sederhana ---------- */
    { id: 'G1', t: 'gp1', nm: 'GP balok sederhana: beban truk + beban merata', make() {
      const L = pick([8, 10, 12, 15, 16, 20]), a = ri(2, Math.floor(L / 2)), b = L - a;
      const P1 = pick([40, 50, 60, 80, 100]), P2 = pick([10, 20, 30, 40]), d = pick([2, 3, 4]), q = pick([5, 8, 10, 12, 15]);
      const fR = x => 1 - x / L, fV = x => x < a ? -x / L : 1 - x / L, fM = x => x <= a ? x * b / L : a * (L - x) / L;
      const vs = [0, a, L];
      const wR = wheelMax(fR, vs, L, P1, P2, d, 1), wV = wheelMax(fV, vs, L, P1, P2, d, 1), wM = wheelMax(fM, vs, L, P1, P2, d, 1);
      const qR = q * L / 2, qV = q * 0.5 * b * (b / L), qM = q * a * b / 2;
      const cf = (w, f) => w.conf.filter(c => c[0] >= -1e-9 && c[0] <= L + 1e-9).map(c => `${c[1]} kN di x = ${fm(c[0])} m (ordinat ${fm(f(c[0]), 3)})`).join(' dan ');
      const bb = { L, sup: [[0, 'pin'], [L, 'roller']], lab: [[0, 'A', [-14, -10]], [a, 'C', [0, -14]], [L, 'B', [14, -10]]], dims: [[0, a, a + ' m'], [a, L, b + ' m']], mk: [[a, '']] };
      return {
        q: H`Balok sederhana A–B bentang \(L=${L}\) m dilewati beban truk dua gandar \(P_1=${P1}\) kN dan \(P_2=${P2}\) kN berjarak \(${d}\) m (truk boleh datang dari kiri atau kanan), ditambah beban merata berjalan \(q=${q}\) kN/m dengan panjang bebas. Titik C berada \(${a}\) m dari A. Hitung nilai maksimum: (a) \(R_A\), (b) gaya lintang positif \(V_C\), (c) momen \(M_C\).`,
        fig: W => wrap([...G.beamIL(W, bb, { type: 'R', at: 0 }, [[0], [L]], 'GP RA'), G.beamIL(W, bb, { type: 'V', at: a }, [[a, 0, 'L'], [a, 0, 'R']], 'GP VC')[1], G.beamIL(W, bb, { type: 'M', at: a }, [[a]], 'GP MC (m)')[1]]),
        asks: [['R<sub>A,maks</sub>', wR.v + qR, 'kN'], ['V<sub>C,maks</sub> (+)', wV.v + qV, 'kN'], ['M<sub>C,maks</sub>', wM.v + qM, 'kN·m']],
        steps: [
          H`<b>Gambar GP</b> (beban satuan di x). \(R_A=1-x/L\). \(V_C=-x/L\) untuk \(x<a\) dan \(1-x/L\) untuk \(x>a\): tepat kiri C \(=-${fm(a / L, 3)}\), tepat kanan C \(=+${fm(b / L, 3)}\). \(M_C\): segitiga puncak \(ab/L=${a}\cdot${b}/${L}=${fm(a * b / L, 3)}\) m di C.`,
          H`<b>Aturan main.</b> Beban terpusat → kalikan ordinat; beban merata → kalikan luas GP yang bertanda sama. Untuk maksimum, roda yang berat diletakkan di puncak GP dan roda lainnya di sisi yang ordinatnya masih besar (coba dua arah).`,
          H`<b>(a) \(R_A\).</b> Roda: ${cf(wR, fR)} → \(${fm(wR.v)}\) kN. Merata di seluruh bentang (GP positif semua): \(q\cdot\tfrac12\cdot L\cdot1=${q}\cdot${fm(L / 2)}=${fm(qR)}\) kN. Total \(R_{A,maks}=${fm(wR.v + qR)}\) kN.`,
          H`<b>(b) \(V_C\) positif.</b> Roda di bagian positif (kanan C): ${cf(wV, fV)} → \(${fm(wV.v)}\) kN. Merata hanya di C–B: luas \(\tfrac12\cdot${b}\cdot${fm(b / L, 3)}=${fm(0.5 * b * b / L, 3)}\) → \(${fm(qV)}\) kN. Total \(${fm(wV.v + qV)}\) kN.`,
          H`<b>(c) \(M_C\).</b> Roda: ${cf(wM, fM)} → \(${fm(wM.v)}\) kN·m. Merata seluruh bentang: luas \(\tfrac12 L\cdot\tfrac{ab}{L}=\tfrac{ab}{2}=${fm(a * b / 2)}\) → \(${fm(qM)}\) kN·m. Total \(M_{C,maks}=${fm(wM.v + qM)}\) kN·m.`
        ]
      };
    } },
    /* ---------- G2: GP balok overhang ---------- */
    { id: 'G2', t: 'gp1', nm: 'GP balok overhang: M maks & min, reaksi maks', make() {
      const L1 = pick([6, 8, 10, 12]), c = pick([2, 3, 4]), a = ri(1, L1 - 1), b = L1 - a, Lt = L1 + c;
      const P = pick([20, 30, 40, 50]), q = pick([4, 5, 6, 8, 10]);
      const ord = a * b / L1, neg = -a * c / L1;
      const Mmax = P * ord + q * ord * L1 / 2, Mmin = P * neg + q * 0.5 * c * neg, RB = P * Lt / L1 + q * 0.5 * Lt * (Lt / L1);
      const bb = { L: Lt, sup: [[0, 'pin'], [L1, 'roller']], lab: [[0, 'A', [-14, -10]], [a, 'C', [0, -14]], [L1, 'B', [0, 44]], [Lt, 'D', [12, -10]]], dims: [[0, a, a + ' m'], [a, L1, b + ' m'], [L1, Lt, c + ' m']], mk: [[a, '']] };
      return {
        q: H`Balok A (sendi) – B (rol) bentang \(${L1}\) m dengan overhang B–D sepanjang \(${c}\) m. Beban hidup berjalan: satu beban terpusat \(P=${P}\) kN dan beban merata \(q=${q}\) kN/m (panjang bebas). Titik C berjarak \(${a}\) m dari A. Hitung (a) \(M_{C,maks}\), (b) \(M_{C,min}\), (c) \(R_{B,maks}\).`,
        fig: W => wrap([...G.beamIL(W, bb, { type: 'M', at: a }, [[a], [Lt]], 'GP MC (m)'), G.beamIL(W, bb, { type: 'R', at: L1 }, [[L1], [Lt]], 'GP RB')[1]]),
        asks: [['M<sub>C,maks</sub>', Mmax, 'kN·m'], ['M<sub>C,min</sub>', Mmin, 'kN·m'], ['R<sub>B,maks</sub>', RB, 'kN']],
        steps: [
          H`<b>GP \(M_C\)</b>: nol di A, puncak \(ab/L=${a}\cdot${b}/${L1}=${fm(ord, 3)}\) di C, nol di B, lalu garis yang sama diteruskan ke ujung D: ordinat \(-\tfrac{a}{L}\cdot c=-${a}\cdot${c}/${L1}=${fm(neg, 3)}\).`,
          H`<b>(a) Maks</b>: P di C, q hanya di A–B (daerah positif, luas \(\tfrac12\cdot${L1}\cdot${fm(ord, 3)}=${fm(ord * L1 / 2, 3)}\)). \(M=${P}(${fm(ord, 3)})+${q}(${fm(ord * L1 / 2, 3)})=${fm(Mmax)}\) kN·m.`,
          H`<b>(b) Min</b>: P di ujung D, q hanya di B–D (luas \(\tfrac12\cdot${c}\cdot(${fm(neg, 3)})=${fm(0.5 * c * neg, 3)}\)). \(M=${P}(${fm(neg, 3)})+${q}(${fm(0.5 * c * neg, 3)})=${fm(Mmin)}\) kN·m (hogging).`,
          H`<b>(c) \(R_B\)</b>: GP \(R_B=x/${L1}\), naik terus sampai D: ordinat di D \(=${Lt}/${L1}=${fm(Lt / L1, 3)}\). P di D, q di seluruh A–D (positif semua, luas \(\tfrac12\cdot${Lt}\cdot${fm(Lt / L1, 3)}=${fm(0.5 * Lt * Lt / L1, 3)}\)). \(R_B=${fm(RB)}\) kN.`
        ]
      };
    } },
    /* ---------- G3: gaya dalam balok sederhana ---------- */
    { id: 'G3', t: 'gayadalam', nm: 'Gaya dalam balok sederhana (P + beban merata)', make() {
      const L = pick([6, 8, 10, 12]), xp = ri(1, L - 1), w = pick([2, 3, 4, 5, 6]), P = pick([10, 12, 15, 20, 24, 30]);
      let x = ri(1, L - 1); if (x === xp) x = x + 0.5;
      const RA = P * (L - xp) / L + w * L / 2, RB = P + w * L - RA;
      const V = RA - w * x - (x > xp ? P : 0), M = RA * x - w * x * x / 2 - (x > xp ? P * (x - xp) : 0);
      const bb = { L, sup: [[0, 'pin'], [L, 'roller']], P: [[xp, P, P + ' kN']], W: [[0, L, w, w, 'w = ' + w + ' kN/m']], lab: [[0, 'A', [-14, -10]], [L, 'B', [14, -10]]], dims: [[0, xp, xp + ' m'], [xp, L, (L - xp) + ' m']], mk: [[x, 'X']] };
      return {
        q: H`Balok sederhana A (sendi) – B (rol) bentang \(${L}\) m memikul beban merata \(w=${w}\) kN/m di seluruh bentang dan beban terpusat \(P=${P}\) kN pada \(${xp}\) m dari A. Hitung \(R_A\), \(R_B\), serta gaya lintang \(V\) dan momen \(M\) di titik X yang berjarak \(${fm(x)}\) m dari A.`,
        fig: W => wrap(G.beamDiag(W, bb, { mV: [[0, 1e-6], [x]], mM: [[x]] })),
        asks: [['R<sub>A</sub>', RA, 'kN'], ['R<sub>B</sub>', RB, 'kN'], ['V<sub>X</sub>', V, 'kN'], ['M<sub>X</sub>', M, 'kN·m']],
        steps: [
          H`<b>\(\Sigma M_B=0\)</b>: \(R_A(${L})=${P}(${L - xp})+${w}(${L})(${L}/2)\Rightarrow R_A=${fm(RA)}\) kN.`,
          H`<b>\(\Sigma V=0\)</b>: \(R_B=${P}+${w}(${L})-${fm(RA)}=${fm(RB)}\) kN.`,
          H`<b>Potong di X</b> (tinjau kiri). Beban di kiri X: merata \(${w}\times${fm(x)}=${fm(w * x)}\) kN${x > xp ? H` dan P = ${P} kN` : ' (P belum terlewati)'}.<br>\(V_X=${fm(RA)}-${fm(w * x)}${x > xp ? '-' + P : ''}=${fm(V)}\) kN.`,
          H`\(M_X=R_A x-\tfrac{w x^2}{2}${x > xp ? '-P(x-' + xp + ')' : ''}=${fm(RA)}(${fm(x)})-\tfrac{${w}(${fm(x)})^2}{2}${x > xp ? `-${P}(${fm(x - xp)})` : ''}=${fm(M)}\) kN·m.`,
          H`<b>Cek cepat</b>: SFD turun miring (kemiringan \(-w\)) dan melompat turun \(${P}\) kN di bawah P; M maksimum di tempat V = 0.`
        ]
      };
    } },
    /* ---------- G4: kantilever ---------- */
    { id: 'G4', t: 'gayadalam', nm: 'Kantilever: reaksi jepit & momen di potongan', make() {
      const L = pick([2, 3, 4, 5, 6]), w = pick([2, 3, 4, 5]), P = pick([5, 8, 10, 12, 15]), x = ri(0, L - 1) + pick([0, 0.5]);
      const VA = P + w * L, MA = P * L + w * L * L / 2, Mx = -(P * (L - x) + w * (L - x) ** 2 / 2), Vx = P + w * (L - x);
      const bb = { L, sup: [[0, 'fixedL']], P: [[L, P, P + ' kN']], W: [[0, L, w, w, 'w = ' + w + ' kN/m']], lab: [[0, 'A', [-14, -30]], [L, 'B', [14, 20]]], dims: [[0, L, L + ' m']], mk: x > 0 ? [[x, 'X']] : [] };
      return {
        q: H`Kantilever (misal kanopi/balkon) jepit di A, panjang \(${L}\) m, memikul beban merata \(w=${w}\) kN/m dan beban terpusat \(P=${P}\) kN di ujung bebas B. Hitung reaksi vertikal \(V_A\), besar momen jepit \(|M_A|\), gaya lintang \(V_X\) dan momen \(M_X\) (pakai tanda: hogging negatif) di X yang berjarak \(${fm(x)}\) m dari A.`,
        fig: W => wrap(G.beamDiag(W, bb, { mV: [[0, 1e-6]], mM: [[0, 1e-6, 'b']].concat(x > 0 ? [[x, 0, 'b']] : []) })),
        asks: [['V<sub>A</sub>', VA, 'kN'], ['|M<sub>A</sub>|', MA, 'kN·m'], ['V<sub>X</sub>', Vx, 'kN'], ['M<sub>X</sub>', Mx, 'kN·m']],
        steps: [
          H`<b>\(\Sigma V=0\)</b>: \(V_A=P+wL=${P}+${w}(${L})=${fm(VA)}\) kN (ke atas).`,
          H`<b>\(\Sigma M_A=0\)</b>: \(M_A=PL+\tfrac{wL^2}{2}=${P}(${L})+\tfrac{${w}(${L})^2}{2}=${fm(MA)}\) kN·m (berlawanan jarum jam di jepit, menahan balok agar tidak "jatuh").`,
          H`<b>Potong di X, tinjau KANAN</b> (lebih mudah, tak perlu reaksi): panjang sisa \(${fm(L - x)}\) m. \(V_X=P+w(${fm(L - x)})=${fm(Vx)}\) kN.`,
          H`\(M_X=-\left[P(${fm(L - x)})+\tfrac{w(${fm(L - x)})^2}{2}\right]=${fm(Mx)}\) kN·m. Negatif = serat atas tarik → tulangan di atas.`
        ]
      };
    } },
    /* ---------- G5: slope-deflection 2 bentang ---------- */
    { id: 'G5', t: 'slope', nm: 'Slope-deflection balok menerus 2 bentang', make() {
      const L1 = pick([4, 5, 6, 8]), L2 = pick([4, 5, 6, 8, 10]), n = pick([1, 1, 2, 3]), farFix = Math.random() < 0.35;
      const ld = () => Math.random() < 0.5 ? { t: 'P', v: pick([20, 30, 40, 60, 80, 100]) } : { t: 'w', v: pick([5, 10, 12, 15, 20]) };
      const l1 = ld(), l2 = ld();
      const fem = (l, L) => l.t === 'P' ? l.v * L / 8 : l.v * L * L / 12;
      const F1 = fem(l1, L1), F2 = fem(l2, L2);
      const FAB = -F1, FBA = F1, FBC = -F2, FCB = F2;
      const k1 = 2 / L1, k2 = 2 * n / L2;
      let tB, tC = 0;
      if (farFix) tB = -(FBA + FBC) / (2 * k1 + 2 * k2);
      else { const a11 = 2 * k1 + 2 * k2, a12 = k2, a21 = k2, a22 = 2 * k2, b1 = -(FBA + FBC), b2 = -FCB, D = a11 * a22 - a12 * a21; tB = (b1 * a22 - a12 * b2) / D; tC = (a11 * b2 - a21 * b1) / D; }
      const MAB = k1 * tB + FAB, MBA = 2 * k1 * tB + FBA, MBC = k2 * (2 * tB + tC) + FBC, MCB = k2 * (2 * tC + tB) + FCB;
      const desc = (l, L) => l.t === 'P' ? H`beban terpusat \(${l.v}\) kN di tengah bentang` : H`beban merata \(${l.v}\) kN/m`;
      const femTx = (l, L, F) => l.t === 'P' ? H`\(\tfrac{PL}{8}=\tfrac{${l.v}(${L})}{8}=${fm(F)}\)` : H`\(\tfrac{wL^2}{12}=\tfrac{${l.v}(${L})^2}{12}=${fm(F)}\)`;
      const Lt = L1 + L2;
      const bb = { L: Lt, sup: [[0, 'fixedL'], [L1, 'roller'], [Lt, farFix ? 'fixedR' : 'roller']], P: [l1, l2].map((l, i) => l.t === 'P' ? [i ? L1 + L2 / 2 : L1 / 2, l.v, l.v + ' kN'] : null).filter(Boolean), W: [l1, l2].map((l, i) => l.t === 'w' ? [i ? L1 : 0, i ? Lt : L1, l.v, l.v, l.v + ' kN/m'] : null).filter(Boolean), EI: x => x < L1 ? 1 : n, lab: [[0, 'A', [-14, -30]], [L1, 'B', [0, 44]], [Lt, 'C', [14, farFix ? -30 : -10]]], dims: [[0, L1, L1 + ' m (I)'], [L1, Lt, L2 + ' m (' + (n === 1 ? '' : n) + 'I)']] };
      const asks = [['EIθ<sub>B</sub>', tB, 'kN·m²'], ['M<sub>AB</sub>', MAB, 'kN·m'], ['M<sub>BA</sub>', MBA, 'kN·m']];
      asks.push(farFix ? ['M<sub>CB</sub>', MCB, 'kN·m'] : ['EIθ<sub>C</sub>', tC, 'kN·m²']);
      return {
        q: H`Balok menerus A–B–C: A jepit, B rol, C ${farFix ? 'jepit' : 'rol'}. Bentang AB \(=${L1}\) m (momen inersia \(I\)) memikul ${desc(l1, L1)}; bentang BC \(=${L2}\) m (\(${n === 1 ? '' : n}I\)) memikul ${desc(l2, L2)}. EI konstan per bentang. Dengan metode slope-deflection (searah jarum jam +), hitung \(EI\theta_B\), \(M_{AB}\), \(M_{BA}\)${farFix ? H`, dan \(M_{CB}\)` : H`, dan \(EI\theta_C\)`}.`,
        fig: W => wrap(G.beamDiag(W, bb, { def: true, mM: [[L1, 0, 'b']] }), 'Diagram konvensi balok (hogging di tumpuan = negatif).'),
        asks,
        steps: [
          H`<b>FEM</b> (tabel): AB: ${femTx(l1, L1, F1)} → \(FEM_{AB}=${fm(FAB)}\), \(FEM_{BA}=+${fm(FBA)}\). BC: ${femTx(l2, L2, F2)} → \(FEM_{BC}=${fm(FBC)}\), \(FEM_{CB}=+${fm(FCB)}\) kN·m.`,
          H`<b>Kekakuan</b> \(2EI/L\): AB \(=2EI/${L1}=${fm(k1, 4)}EI\); BC \(=2(${n}EI)/${L2}=${fm(k2, 4)}EI\). \(\theta_A=0\) (jepit)${farFix ? ', \\(\\theta_C=0\\) (jepit)' : ''}.`,
          H`<b>Persamaan</b>: \(M_{AB}=${fm(k1, 4)}EI\theta_B${FAB < 0 ? '' : '+'}${fm(FAB)}\); \(M_{BA}=${fm(2 * k1, 4)}EI\theta_B+${fm(FBA)}\); \(M_{BC}=${fm(k2, 4)}EI(2\theta_B+\theta_C)${fm(FBC)}\); \(M_{CB}=${fm(k2, 4)}EI(2\theta_C+\theta_B)+${fm(FCB)}\).`,
          farFix
            ? H`<b>Keseimbangan B</b>: \(M_{BA}+M_{BC}=0\Rightarrow ${fm(2 * k1 + 2 * k2, 4)}EI\theta_B=${fm(-(FBA + FBC))}\Rightarrow EI\theta_B=${fm(tB, 3)}\).`
            : H`<b>Dua syarat</b>: (1) \(M_{BA}+M_{BC}=0\): \(${fm(2 * k1 + 2 * k2, 4)}EI\theta_B+${fm(k2, 4)}EI\theta_C=${fm(-(FBA + FBC))}\). (2) \(M_{CB}=0\) (rol ujung): \(${fm(k2, 4)}EI\theta_B+${fm(2 * k2, 4)}EI\theta_C=${fm(-FCB)}\). Selesaikan: \(EI\theta_B=${fm(tB, 3)}\), \(EI\theta_C=${fm(tC, 3)}\).`,
          H`<b>Substitusi balik</b>: \(M_{AB}=${fm(MAB)}\), \(M_{BA}=${fm(MBA)}\), \(M_{BC}=${fm(MBC)}\) (cek \(=-M_{BA}\) ✓), \(M_{CB}=${fm(MCB)}\) kN·m.`,
          H`<b>Arti tanda</b>: \(M_{AB}\) negatif = berlawanan jarum jam pada ujung A batang → di diagram balok menjadi momen tumpuan hogging \(${fm(-Math.abs(MAB))}\)… hati-hati mengubah konvensi saat menggambar BMD.`
        ]
      };
    } },
    /* ---------- G6: FEM dari tabel ---------- */
    { id: 'G6', t: 'slope', nm: 'Momen primer (FEM) dari tabel', make() {
      const L = pick([4, 5, 6, 8, 9, 10, 12]), P = pick([10, 20, 30, 40, 60]), w = pick([5, 6, 10, 12, 15, 20]);
      const cases = [
        { k: 'p', nm: H`beban terpusat \(P=${P}\) kN di tengah`, ab: -P * L / 8, ba: P * L / 8, f: H`\(\mp\tfrac{PL}{8}\)`, mod: -3 * P * L / 16, fm: H`\(-\tfrac{3PL}{16}\)` },
        { k: 'w', nm: H`beban merata \(w=${w}\) kN/m`, ab: -w * L * L / 12, ba: w * L * L / 12, f: H`\(\mp\tfrac{wL^2}{12}\)`, mod: -w * L * L / 8, fm: H`\(-\tfrac{wL^2}{8}\)` },
        { k: 'p2', nm: H`dua beban \(P=${P}\) kN di sepertiga bentang`, ab: -2 * P * L / 9, ba: 2 * P * L / 9, f: H`\(\mp\tfrac{2PL}{9}\)`, mod: -P * L / 3, fm: H`\(-\tfrac{PL}{3}\)` },
        { k: 'p3', nm: H`tiga beban \(P=${P}\) kN di seperempat bentang`, ab: -15 * P * L / 48, ba: 15 * P * L / 48, f: H`\(\mp\tfrac{15PL}{48}\)`, mod: -15 * P * L / 32, fm: H`\(-\tfrac{15PL}{32}\)` },
        { k: 'tri', nm: H`beban segitiga \(w=${w}\) kN/m di A turun ke 0 di B`, ab: -w * L * L / 20, ba: w * L * L / 30, f: H`\(-\tfrac{wL^2}{20},\ +\tfrac{wL^2}{30}\)`, mod: -w * L * L / 15, fm: H`\(-\tfrac{wL^2}{15}\)` },
        { k: 'tri2', nm: H`beban segitiga simetris puncak \(w=${w}\) kN/m di tengah`, ab: -5 * w * L * L / 96, ba: 5 * w * L * L / 96, f: H`\(\mp\tfrac{5wL^2}{96}\)`, mod: -5 * w * L * L / 64, fm: H`\(-\tfrac{5wL^2}{64}\)` },
        { k: 'wh', nm: H`beban merata \(w=${w}\) kN/m pada setengah bentang kiri`, ab: -11 * w * L * L / 192, ba: 5 * w * L * L / 192, f: H`\(-\tfrac{11wL^2}{192},\ +\tfrac{5wL^2}{192}\)`, mod: -9 * w * L * L / 128, fm: H`\(-\tfrac{9wL^2}{128}\)` }
      ];
      const c = pick(cases);
      return {
        q: H`Batang AB panjang \(L=${L}\) m, kedua ujung jepit, memikul ${c.nm}. Tentukan (a) \(FEM_{AB}\), (b) \(FEM_{BA}\) (perjanjian searah jarum jam +), dan (c) momen ujung A yang dimodifikasi bila ujung B ternyata sendi (\(FEM_{AB}-\tfrac12FEM_{BA}\)).`,
        fig: W => G.FIG.femglyph(W, c.k),
        asks: [['FEM<sub>AB</sub>', c.ab, 'kN·m'], ['FEM<sub>BA</sub>', c.ba, 'kN·m'], ['FEM<sup>mod</sup><sub>AB</sub>', c.mod, 'kN·m']],
        steps: [
          H`<b>Rumus tabel</b>: ${c.f}. Tanda: ujung A berlawanan jarum jam (−), ujung B searah jarum jam (+) untuk beban ke bawah.`,
          H`<b>Hitung</b>: \(FEM_{AB}=${fm(c.ab)}\) kN·m, \(FEM_{BA}=${fm(c.ba)}\) kN·m.`,
          H`<b>Modifikasi (B sendi)</b>: \(FEM_{AB}-\tfrac12FEM_{BA}=${fm(c.ab)}-\tfrac12(${fm(c.ba)})=${fm(c.mod)}\) kN·m, sama dengan rumus langsung ${c.fm}.`
        ]
      };
    } },
    /* ---------- G7: kuda-kuda simetris ---------- */
    { id: 'G7', t: 'cremona', nm: 'Gaya batang kuda-kuda simetris (cek Cremona)', make() {
      const al = pick([25, 30, 35, 40, 45]), L = pick([6, 8, 10, 12]), u = pick(['kg', 'kN']);
      const big = u === 'kg' ? [600, 800, 1000, 1200, 1500] : [6, 8, 10, 12, 15];
      const b = pick(big), c = pick(big), a = b / 2;
      const s = Math.sin(al * Math.PI / 180), co = Math.cos(al * Math.PI / 180), h = L / 2 * Math.tan(al * Math.PI / 180);
      const RA = a + b + c / 2, S1 = -(RA - a) / s, S5 = -S1 * co, S2 = S1 + b / (2 * s), S8 = -b / (2 * s), S7 = -2 * S2 * s - c;
      const N = { 1: S1, 2: S2, 3: S2, 4: S1, 5: S5, 6: S5, 7: S7, 8: S8, 9: S8 };
      const nodes = { A: [0, 0], C: [L / 4, h / 2], D: [L / 2, h], E: [3 * L / 4, h / 2], B: [L, 0], F: [L / 2, 0] };
      const mem = G.KUDA.mem;
      const fig = (W, res) => S({ truss: true, nodes, members: mem.map(m => [m[0], m[1], { label: 'S' + m[2] + (res ? ' = ' + fm(N[m[2]], 0) : ''), col: res ? (N[m[2]] > 0 ? 'var(--ten)' : 'var(--com)') : undefined, w: 4, off: m[2] === '7' ? 30 : 14 }]), supports: [{ n: 'A', t: 'pin' }, { n: 'B', t: 'roller' }], loads: [['A', a], ['C', b], ['D', c], ['E', b], ['B', a]].map(l => ({ n: l[0], fy: -1, label: l[1] + ' ' + u, len: 40 })), labels: Object.keys(nodes).map(k => ({ n: k, t: k, d: k === 'F' ? [0, 22] : k === 'A' ? [-16, 6] : k === 'B' ? [16, 6] : k === 'D' ? [16, 2] : [k === 'C' ? -14 : 14, 14], c: 'var(--c1)' })), dims: [{ a: [0, 0], b: [L / 2, 0], label: L / 2 + ' m', off: 46 }, { a: [L / 2, 0], b: [L, 0], label: L / 2 + ' m', off: 46 }] }, W, { maxH: 260 });
      return {
        q: H`Kuda-kuda simetris seperti di PPT (titik A, C, D, E, B di batang atas; F di tengah batang bawah), bentang \(${L}\) m, sudut kaki \(\alpha=${al}^\circ\). A sendi, B rol. Beban: \(P_1=P_5=${a}\) ${u} (di A, B), \(P_2=P_4=${b}\) ${u} (di C, E), \(P_3=${c}\) ${u} (puncak D). Hitung \(R_A\), \(S_1\), \(S_5\), \(S_2\), \(S_8\), \(S_7\) (tarik +, tekan −).`,
        fig: W => wrap([fig(W, false)]),
        asks: [['R<sub>A</sub>', RA, u], ['S<sub>1</sub>', S1, u], ['S<sub>5</sub>', S5, u], ['S<sub>2</sub>', S2, u], ['S<sub>8</sub>', S8, u], ['S<sub>7</sub>', S7, u]],
        afterFig: W => wrap([fig(W, true)], 'Hasil: biru = tarik, merah = tekan.'),
        steps: [
          H`<b>Geometri</b>: \(\sin${al}^\circ=${fm(s, 4)}\), \(\cos${al}^\circ=${fm(co, 4)}\). Batang S8 (C–F) juga bersudut \(\alpha\) karena C ada di tengah kaki (tinggi \(h/2\), jarak \(L/4\)).`,
          H`<b>Reaksi</b> (simetris): \(R_A=R_B=\tfrac{2(${a})+2(${b})+${c}}{2}=${fm(RA)}\) ${u}.`,
          H`<b>Buhul A</b>: \(\Sigma V:\ R_A-P_1+S_1\sin\alpha=0\Rightarrow S_1=-\tfrac{${fm(RA - a)}}{${fm(s, 4)}}=${fm(S1)}\) (tekan). \(\Sigma H:\ S_5=-S_1\cos\alpha=${fm(S5)}\) (tarik).`,
          H`<b>Buhul C</b> (sumbu sejajar kaki dan tegak lurus kaki). Tegak lurus kaki: \(P_2\cos\alpha\) diimbangi \(S_8\): \(S_8\sin2\alpha=-P_2\cos\alpha\Rightarrow S_8=-\tfrac{P_2}{2\sin\alpha}=${fm(S8)}\). Sejajar kaki: \(S_2=S_1+\tfrac{P_2}{2\sin\alpha}=${fm(S2)}\).`,
          H`<b>Buhul D</b>: simetri → \(S_3=S_2\). \(\Sigma V:\ -2S_2\sin\alpha-P_3-S_7=0\Rightarrow S_7=${fm(S7)}\) ${S7 >= 0 ? '(tarik)' : '(tekan)'}.`,
          H`<b>Cek buhul F</b>: \(\Sigma V=S_7+2S_8\sin\alpha=${fm(S7)}+2(${fm(S8)})(${fm(s, 4)})=${fm(S7 + 2 * S8 * s)}\) ✓. Di Cremona: semua garis ini harus membentuk poligon tertutup di tiap buhul.`
        ]
      };
    } },
    /* ---------- G8: lendutan rumus standar ---------- */
    { id: 'G8', t: 'defleksi', nm: 'Lendutan maksimum & cek batas izin', make() {
      const cs = pick(['sP', 'sw', 'cP', 'cw']);
      const L = cs[0] === 's' ? pick([4, 5, 6, 7, 8]) : pick([1.5, 2, 2.5, 3]);
      const mat = pick([{ nm: 'baja', E: 200 }, { nm: 'beton', E: 25 }]);
      const Iv = mat.nm === 'baja' ? pick([8, 12, 20, 30, 50]) : pick([300, 500, 800, 1200]);
      const P = pick([5, 10, 15, 20]), w = pick([2, 4, 5, 8, 10]);
      const Lmm = L * 1000, EI = mat.E * 1000 * Iv * 1e6; // N·mm²
      let d, f, desc, lim, limT;
      if (cs === 'sP') { d = P * 1000 * Lmm ** 3 / (48 * EI); f = H`\delta=\dfrac{PL^3}{48EI}`; desc = H`balok sederhana dengan beban terpusat \(P=${P}\) kN di tengah`; }
      if (cs === 'sw') { d = 5 * w * Lmm ** 4 / (384 * EI); f = H`\delta=\dfrac{5wL^4}{384EI}`; desc = H`balok sederhana dengan beban merata \(w=${w}\) kN/m`; }
      if (cs === 'cP') { d = P * 1000 * Lmm ** 3 / (3 * EI); f = H`\delta=\dfrac{PL^3}{3EI}`; desc = H`kantilever dengan beban terpusat \(P=${P}\) kN di ujung`; }
      if (cs === 'cw') { d = w * Lmm ** 4 / (8 * EI); f = H`\delta=\dfrac{wL^4}{8EI}`; desc = H`kantilever dengan beban merata \(w=${w}\) kN/m`; }
      if (cs[0] === 's') { lim = Lmm / 360; limT = 'L/360'; } else { lim = Lmm / 180; limT = 'L/180 (kantilever: panjang bentang dihitung 2L, jadi 2L/360)'; }
      const bb = cs[0] === 's' ? { L, sup: [[0, 'pin'], [L, 'roller']], P: cs === 'sP' ? [[L / 2, P, P + ' kN']] : [], W: cs === 'sw' ? [[0, L, w, w, w + ' kN/m']] : [], dims: [[0, L, L + ' m']] } : { L, sup: [[0, 'fixedL']], P: cs === 'cP' ? [[L, P, P + ' kN']] : [], W: cs === 'cw' ? [[0, L, w, w, w + ' kN/m']] : [], dims: [[0, L, L + ' m']] };
      return {
        q: H`Sebuah ${desc}, panjang \(L=${L}\) m, terbuat dari ${mat.nm} dengan \(E=${mat.E}\) GPa dan \(I=${Iv}\times10^6\) mm⁴. Hitung (a) lendutan maksimum \(\delta\) (mm), (b) batas lendutan izin ${limT} (mm). Abaikan berat sendiri.`,
        fig: W => wrap(G.beamDiag(W, bb, { noV: true, noM: true, def: true })),
        asks: [['δ<sub>maks</sub>', d, 'mm'], ['δ<sub>izin</sub>', lim, 'mm']],
        tol: 0.02,
        steps: [
          H`<b>Satuan seragam N & mm</b>: \(L=${Lmm}\) mm, \(E=${mat.E}\,000\) N/mm², \(I=${Iv}\times10^6\) mm⁴ → \(EI=${fm(EI / 1e12, 3)}\times10^{12}\) N·mm². ${cs[1] === 'P' ? H`\(P=${P * 1000}\) N.` : H`\(w=${w}\) kN/m \(=${w}\) N/mm (praktis: kN/m = N/mm).`}`,
          H`<b>Rumus</b>: \(${f}\) → \(\delta=${fm(d, 2)}\) mm.`,
          H`<b>Batas izin</b> (contoh acuan lantai beban hidup; cek SNI 2847 untuk kasus nyata): \(${limT.split(' ')[0]}=${fm(lim, 2)}\) mm. ${d <= lim ? '<b>Memenuhi</b> (δ ≤ batas).' : '<b>Tidak memenuhi</b> → perbesar tinggi balok (I ∝ h³) atau perpendek bentang.'}`
        ]
      };
    } },
  ];
})(window);
