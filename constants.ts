import { LevelConfig, Direction, Quiz } from './types';

const createQuiz = (
  question: string, 
  options: string[], 
  correctIndex: number, 
  explanation: string
): Quiz => ({ question, options, correctIndex, explanation });

export const LEVELS: LevelConfig[] = [
  // Tier 1: Basic Movement & Sequencing (Levels 1-5)
  {
    id: 1, name: "Langkah Pertama",
    description: "Gerakkan Rover ke titik tujuan. Pelajari urutan perintah dasar.",
    gridSize: 5, startPos: { x: 0, y: 2 }, startDir: Direction.EAST, goalPos: { x: 4, y: 2 },
    obstacles: [], items: [], maxCommands: 5, difficulty: 1,
    tutorial: "Selamat datang, Kadet! Gunakan perintah 'MAJU' untuk mencapai zona hijau.",
    learningTopic: { title: "Urutan (Sequence)", content: "Komputer menjalankan perintah dari atas ke bawah, satu per satu. Urutan sangatlah penting!" },
    quiz: createQuiz("Jika kamu ingin makan sereal, urutan yang benar adalah...", ["Menuang susu, lalu sereal", "Menuang sereal, lalu susu", "Makan mangkoknya", "Tidak sarapan"], 1, "Sama seperti coding, urutan yang logis akan memberikan hasil yang benar.")
  },
  {
    id: 2, name: "Belok Kanan",
    description: "Jalur lurus terblokir. Gunakan perintah 'KANAN' untuk berbelok.",
    gridSize: 5, startPos: { x: 1, y: 1 }, startDir: Direction.EAST, goalPos: { x: 3, y: 3 },
    obstacles: [{x: 2, y: 1}, {x: 3, y: 2}], items: [], maxCommands: 6, difficulty: 1,
    tutorial: "Gunakan 'KANAN' untuk memutar Rover 90 derajat searah jarum jam.",
    learningTopic: { title: "Rotasi", content: "Robot tidak bisa berjalan menyamping. Ia harus menghadap ke arah tujuan sebelum maju." },
    quiz: createQuiz("Jika kamu menghadap Utara, lalu berputar ke Kanan, kamu akan menghadap...", ["Barat", "Timur", "Selatan", "Tetap Utara"], 1, "Utara -> Timur -> Selatan -> Barat adalah siklus putaran Kanan.")
  },
  {
    id: 3, name: "Zig-Zag Kiri",
    description: "Sekarang gunakan perintah 'KIRI' untuk menavigasi rintangan.",
    gridSize: 5, startPos: { x: 3, y: 1 }, startDir: Direction.WEST, goalPos: { x: 1, y: 3 },
    obstacles: [{x: 2, y: 1}, {x: 1, y: 2}], items: [], maxCommands: 6, difficulty: 1,
    tutorial: "Gunakan 'KIRI' untuk memutar Rover 90 derajat berlawanan arah jarum jam.",
    learningTopic: { title: "Algoritma", content: "Serangkaian langkah atau aturan yang kamu buat untuk menyelesaikan masalah disebut Algoritma. Programmu adalah sebuah algoritma!" },
    quiz: createQuiz("Serangkaian langkah untuk menyelesaikan masalah disebut...", ["Resep", "Puisi", "Algoritma", "Peta"], 2, "Algoritma adalah istilah fundamental dalam pemrograman.")
  },
  {
    id: 4, name: "Manuver Sempit",
    description: "Gabungkan semua perintah gerak dasar untuk melewati jalur sempit.",
    gridSize: 6, startPos: { x: 0, y: 0 }, startDir: Direction.EAST, goalPos: { x: 5, y: 5 },
    obstacles: [ {x:1, y:0},{x:1, y:1},{x:1, y:2}, {x:3,y:2},{x:4,y:2},{x:5,y:2}, {x:3,y:3},{x:3,y:4} ],
    items: [], maxCommands: 12, difficulty: 2,
    tutorial: "Rencanakan jalurmu dengan hati-hati. Terkadang kamu perlu maju, belok, maju lagi, lalu belok ke arah lain.",
    learningTopic: { title: "Debugging", content: "Jika programmu tidak berjalan sesuai keinginan, jangan khawatir! Proses mencari dan memperbaiki kesalahan disebut 'Debugging'. Semua programmer melakukannya!" },
    quiz: createQuiz("Saat kodemu error, apa yang harus kamu lakukan?", ["Menyerah", "Memeriksa kode baris per baris untuk mencari kesalahan", "Menyalahkan komputer", "Memulai dari awal"], 1, "Debugging adalah skill penting untuk menemukan letak kesalahan logika.")
  },
  {
    id: 5, name: "Ambil Energi",
    description: "Pintu tujuan terkunci! Ambil Energi Core (⚡) untuk membukanya.",
    gridSize: 5, startPos: { x: 0, y: 0 }, startDir: Direction.SOUTH, goalPos: { x: 4, y: 4 },
    obstacles: [], items: [{x: 2, y: 2}], maxCommands: 10, difficulty: 2,
    tutorial: "Kamu harus berjalan di atas Energi Core untuk mengambilnya. Setelah semua energi terkumpul, pintu tujuan (🏁) akan terbuka.",
    learningTopic: { title: "Kondisi (Conditions)", content: "Programmu harus memenuhi sebuah 'kondisi' (mengambil semua item) sebelum bisa menang. Ini adalah dasar dari logika JIKA-MAKA (IF-THEN)." },
    quiz: createQuiz("Kapan pintu tujuan akan terbuka?", ["Saat program dimulai", "Setelah 10 detik", "Setelah semua Energi Core diambil", "Tidak akan pernah terbuka"], 2, "Ini adalah contoh kondisi: JIKA semua item diambil, MAKA pintu terbuka.")
  },
  // Tier 2: Parameters & Efficiency (Levels 6-10)
  {
    id: 6, name: "Jalan Lurus Panjang",
    description: "Jalur ini lurus, tapi menggunakan banyak 'MAJU' boros memori. Gunakan parameter!",
    gridSize: 7, startPos: { x: 0, y: 3 }, startDir: Direction.EAST, goalPos: { x: 6, y: 3 },
    obstacles: [], items: [], maxCommands: 3, difficulty: 2,
    tutorial: "Klik blok 'MAJU' dan ubah nilainya. 'MAJU(6)' jauh lebih efisien daripada 6 blok 'MAJU'.",
    learningTopic: { title: "Parameter", content: "Parameter adalah nilai yang bisa kamu berikan ke sebuah perintah untuk mengubah perilakunya. Seperti menyuruh seseorang lari 'sejauh 100 meter'." },
    quiz: createQuiz("Mana yang lebih efisien untuk maju 5 langkah?", ["5 blok MAJU", "1 blok MAJU(5)", "Sama saja", "Tidak ada yang benar"], 1, "Menggunakan parameter mengurangi jumlah baris kode dan lebih mudah dibaca.")
  },
  {
    id: 7, name: "Keliling Kotak",
    description: "Gunakan parameter untuk bergerak di setiap sisi kotak.",
    gridSize: 6, startPos: { x: 1, y: 1 }, startDir: Direction.EAST, goalPos: { x: 1, y: 1 },
    obstacles: [], items: [{x:4,y:1},{x:4,y:4},{x:1,y:4}], maxCommands: 10, difficulty: 3,
    tutorial: "Setiap sisi butuh 3 langkah. Gunakan 'MAJU(3)' dan 'KANAN' untuk berkeliling.",
    learningTopic: { title: "Efisiensi Kode", content: "Programmer yang baik selalu mencari cara terpintar dan terpendek untuk menyelesaikan masalah. Lebih sedikit kode berarti lebih sedikit peluang untuk bug!" },
    quiz: createQuiz("Untuk membuat persegi dengan sisi 4 langkah, kamu butuh...", ["MAJU(4), KANAN, MAJU(4), KANAN...", "MAJU, MAJU, MAJU...", "LOMPAT(4)", "KIRI(4)"], 0, "Pola berulang adalah kunci efisiensi.")
  },
  {
    id: 8, name: "Kolektor Cepat",
    description: "Ambil semua energi dengan efisien menggunakan parameter.",
    gridSize: 7, startPos: { x: 1, y: 1 }, startDir: Direction.EAST, goalPos: { x: 6, y: 6 },
    obstacles: [], items: [{x:5, y:1}, {x:5, y:5}, {x:1, y:5}], maxCommands: 12, difficulty: 3,
    tutorial: "Hitung jarak antar titik dan gunakan 'MAJU(x)' untuk bergerak cepat.",
    learningTopic: { title: " abstraksi", content: "Dengan 'MAJU(4)', kamu tidak peduli bagaimana robot melakukannya. Kamu hanya ingin hasil. Ini disebut abstraksi, menyembunyikan detail rumit di balik perintah sederhana." },
    quiz: createQuiz("Jika kamu di (0,0) dan ingin ke (0,5), perintah yang tepat adalah...", ["MAJU(4)", "KANAN, MAJU(5)", "MAJU(5) jika menghadap Selatan", "MAJU(5) jika menghadap Utara"], 2, "Arah sangat penting saat menggunakan parameter gerak.")
  },
  {
    id: 9, name: "Lompati Celah",
    description: "Ada celah di depan! Gunakan perintah baru: 'LOMPAT'.",
    gridSize: 7, startPos: { x: 1, y: 3 }, startDir: Direction.EAST, goalPos: { x: 5, y: 3 },
    obstacles: [{x:3, y:3}], items: [], maxCommands: 3, difficulty: 3,
    tutorial: "'LOMPAT' akan menggerakkan Rover 2 kotak ke depan, melewati 1 kotak di antaranya. Bisa untuk melewati rintangan atau celah!",
    learningTopic: { title: "Fungsi Spesial", content: "Terkadang kita butuh perintah khusus untuk situasi unik. 'LOMPAT' adalah contoh 'fungsi' yang melakukan tugas spesifik." },
    quiz: createQuiz("Perintah 'LOMPAT' menggerakkan robot...", ["1 kotak ke depan", "2 kotak ke depan", "Ke atas", "Ke samping"], 1, "Lompat efektif untuk melewati satu rintangan atau celah.")
  },
  {
    id: 10, name: "Jalan Berlubang",
    description: "Gunakan 'LOMPAT' berkali-kali untuk melewati area berbahaya.",
    gridSize: 8, startPos: { x: 0, y: 3 }, startDir: Direction.EAST, goalPos: { x: 7, y: 3 },
    obstacles: [{x:1,y:3}, {x:3,y:3}, {x:5,y:3}], items: [], maxCommands: 5, difficulty: 4,
    tutorial: "Gabungkan 'MAJU' dan 'LOMPAT' untuk menavigasi jalur ini.",
    learningTopic: { title: "Modularitas", content: "Setiap blok perintah (Maju, Lompat, Belok) adalah sebuah 'modul' kecil. Kamu menggabungkan modul-modul ini untuk membuat program yang lebih besar dan kompleks." },
    quiz: createQuiz("Untuk melewati 2 rintangan berturut-turut yang dipisahkan 1 kotak, kamu butuh...", ["LOMPAT, LOMPAT", "MAJU, LOMPAT, LOMPAT", "LOMPAT, MAJU, LOMPAT", "MAJU, MAJU"], 2, "Kamu harus mendarat dulu sebelum bisa melompat lagi.")
  },
  // Tier 3: Introduction to Loops (Levels 11-15)
  {
    id: 11, name: "Pola Berulang",
    description: "Maju, belok, maju, belok... Pola ini bisa disederhanakan dengan Loop!",
    gridSize: 6, startPos: { x: 2, y: 0 }, startDir: Direction.SOUTH, goalPos: { x: 0, y: 2 },
    obstacles: [], items: [], maxCommands: 5, difficulty: 4,
    tutorial: "Gunakan blok 'ULANGI(2)' dan letakkan 'MAJU(2)' dan 'KANAN' di dalamnya. Perintah di dalam loop akan diulang.",
    learningTopic: { title: "Pengulangan (Loop)", content: "Loop adalah salah satu konsep terkuat dalam pemrograman! Gunakan untuk menjalankan blok kode yang sama berulang kali tanpa harus menulis ulang." },
    quiz: createQuiz("Jika kamu punya 'ULANGI(3)' berisi 'MAJU(1)', berapa total langkah maju?", ["1", "3", "4", "Tergantung"], 1, "Perintah di dalam loop akan dieksekusi sebanyak nilai parameter loop.")
  },
  {
    id: 12, name: "Membuat Tangga",
    description: "Gunakan loop untuk membuat pola tangga naik.",
    gridSize: 7, startPos: { x: 0, y: 6 }, startDir: Direction.NORTH, goalPos: { x: 6, y: 0 },
    obstacles: [], items: [], maxCommands: 6, difficulty: 5,
    tutorial: "Pola dasarnya adalah: Maju, Kanan, Maju, Kiri. Ulangi pola ini 3 kali.",
    learningTopic: { title: "Loop 'For'", content: "Loop yang kamu gunakan disebut 'For Loop' karena berjalan 'untuk' (for) jumlah perulangan yang sudah ditentukan." },
    quiz: createQuiz("`for i in range(4):` di Python sama dengan blok...", ["ULANGI(3)", "ULANGI(4)", "MAJU(4)", "LOMPAT(4)"], 1, "`range(4)` berarti ulangi sebanyak 4 kali (dari 0 hingga 3).")
  },
  {
    id: 13, name: "Kolektor Berulang",
    description: "Ambil semua energi menggunakan satu loop yang efisien.",
    gridSize: 7, startPos: { x: 0, y: 1 }, startDir: Direction.EAST, goalPos: { x: 6, y: 1 },
    obstacles: [], items: [{x:1, y:1}, {x:3, y:1}, {x:5, y:1}], maxCommands: 4, difficulty: 5,
    tutorial: "Pola: Maju 2 langkah, ambil item. Ulangi 3 kali.",
    learningTopic: { title: "Mengoptimalkan dengan Loop", content: "Loop tidak hanya menghemat baris kode, tapi juga membuat logikamu lebih jelas. 'Ulangi 3 kali' lebih mudah dipahami daripada 6 baris kode terpisah." },
    quiz: createQuiz("Pekerjaan apa yang paling mirip dengan loop?", ["Memasak sekali", "Mencuci piring setiap hari", "Tidur", "Membaca buku"], 1, "Aktivitas yang dilakukan berulang kali adalah analogi yang bagus untuk loop.")
  },
  {
    id: 14, name: "Loop di Dalam Loop (Nesting)",
    description: "Tantangan berat! Kamu perlu meletakkan satu blok 'ULANGI' di dalam 'ULANGI' lainnya.",
    gridSize: 7, startPos: { x: 1, y: 1 }, startDir: Direction.EAST, goalPos: { x: 5, y: 5 },
    obstacles: [], items: [{x:2,y:2}, {x:4,y:2}, {x:2,y:4}, {x:4,y:4}], maxCommands: 10, difficulty: 6,
    tutorial: "Buat loop luar untuk bergerak ke bawah, dan loop dalam untuk bergerak menyamping mengumpulkan item.",
    learningTopic: { title: "Loop Bersarang (Nested Loop)", content: "Ya, kamu bisa menaruh loop di dalam loop! Ini berguna untuk memproses data 2D seperti grid atau gambar." },
    quiz: createQuiz("`ULANGI(2)` berisi `ULANGI(3)`. Berapa kali perintah di loop terdalam dijalankan?", ["5", "6", "9", "Tidak bisa dihitung"], 1, "Total eksekusi adalah hasil perkalian: 2 * 3 = 6 kali.")
  },
  {
    id: 15, name: "Ujian Akhir: Labirin Loop",
    description: "Gabungkan semua yang telah kamu pelajari: sequence, parameter, lompatan, dan loop.",
    gridSize: 8, startPos: { x: 0, y: 7 }, startDir: Direction.NORTH, goalPos: { x: 7, y: 0 },
    obstacles: [{x:1,y:7},{x:1,y:6},{x:1,y:5}, {x:3,y:5},{x:4,y:5}, {x:5,y:5},{x:5,y:4},{x:5,y:3},{x:5,y:2}],
    items: [{x:3, y:2}], maxCommands: 15, difficulty: 7,
    tutorial: "Tidak ada petunjuk. Analisis polanya dan buat algoritma terbaikmu. Kamu pasti bisa!",
    learningTopic: { title: "Computational Thinking", content: "Kamu baru saja menerapkan Computational Thinking: memecah masalah besar (labirin) menjadi bagian kecil (pola), mencari solusi (algoritma), dan mengoptimalkannya (loop). Selamat!" },
    quiz: createQuiz("Skill terpenting seorang programmer adalah...", ["Mengetik cepat", "Memecahkan masalah", "Memiliki komputer mahal", "Bekerja di malam hari"], 1, "Inti dari coding adalah problem solving.")
  },
  // Levels 16-30 continue the pattern, increasing complexity
  {
    id: 16, name: "Tembok Penghalang",
    description: "Tembok tinggi menghalangi jalan. Lompat adalah satu-satunya cara.",
    gridSize: 8, startPos: { x: 1, y: 7 }, startDir: Direction.NORTH, goalPos: { x: 1, y: 0 },
    obstacles: [{x:1,y:6},{x:1,y:5},{x:1,y:4},{x:1,y:3},{x:1,y:2},{x:1,y:1}],
    items: [], maxCommands: 5, difficulty: 5,
    tutorial: "Dinding ini panjangnya 6 kotak. Kamu perlu 3 lompatan untuk melewatinya. Gunakan loop!",
    learningTopic: { title: "Aplikasi Loop", content: "Loop sangat berguna untuk tugas-tugas yang repetitif, seperti melompati dinding yang panjang atau mengumpulkan item yang berbaris rapi." },
    quiz: createQuiz("Untuk melompati 6 rintangan berurutan, kamu perlu `ULANGI` berapa kali?", ["2", "3", "6", "Tidak perlu loop"], 1, "Setiap lompatan melewati 2 kotak (1 rintangan, 1 ruang kosong), jadi 6 rintangan butuh 3 lompatan.")
  },
  {
    id: 17, name: "Pembersihan Koridor",
    description: "Bersihkan koridor dari semua energi core.",
    gridSize: 9, startPos: { x: 1, y: 1 }, startDir: Direction.EAST, goalPos: { x: 7, y: 7 },
    obstacles: [{x:0,y:2},{x:1,y:2},{x:2,y:2},{x:3,y:2},{x:4,y:2},{x:5,y:2},{x:6,y:2},{x:7,y:2},{x:8,y:2}, {x:1,y:4},{x:2,y:4},{x:3,y:4},{x:4,y:4},{x:5,y:4},{x:6,y:4},{x:7,y:4},{x:8,y:4}, {x:0,y:6},{x:1,y:6},{x:2,y:6},{x:3,y:6},{x:4,y:6},{x:5,y:6},{x:6,y:6},{x:7,y:6}],
    items: [{x:2,y:1},{x:5,y:1}, {x:3,y:3},{x:6,y:3}, {x:1,y:5},{x:4,y:5}],
    maxCommands: 25, difficulty: 6,
    tutorial: "Setiap koridor memiliki pola. Gunakan loop untuk membersihkan satu koridor, lalu pindah ke koridor berikutnya.",
    learningTopic: { title: "Memecah Masalah", content: "Jangan coba selesaikan semuanya sekaligus. Fokus selesaikan satu koridor dulu. Lalu, pikirkan cara pindah ke koridor berikutnya dan ulangi prosesnya. Ini disebut 'Decomposition'." },
    quiz: createQuiz("Memecah masalah besar menjadi bagian-bagian kecil disebut...", ["Komplikasi", "Dekomposisi", "Delegasi", "Deduksi"], 1, "Dekomposisi adalah pilar dari Computational Thinking.")
  },
  {
    id: 18, name: "Balapan Irit",
    description: "Capai tujuan dengan jumlah perintah sesedikit mungkin. Setiap blok memakan energi!",
    gridSize: 8, startPos: { x: 0, y: 0 }, startDir: Direction.EAST, goalPos: { x: 7, y: 7 },
    obstacles: [{x:1,y:0},{x:1,y:1},{x:2,y:1},{x:3,y:1},{x:3,y:2},{x:3,y:3},{x:4,y:3},{x:5,y:3},{x:5,y:4},{x:5,y:5},{x:6,y:5},{x:7,y:5}],
    items: [], maxCommands: 10, difficulty: 7,
    tutorial: "Lihat polanya! Ada pengulangan langkah 'Maju, Kanan, Maju, Kiri'. Gunakan loop.",
    learningTopic: { title: "Pengenalan Pola", content: "Melihat dan memanfaatkan pola adalah kunci untuk menulis kode yang efisien. Semakin sering kamu berlatih, semakin mudah kamu menemukan pola." },
    quiz: createQuiz("Jika kamu melihat kode 'MAJU, KIRI, MAJU, KIRI, MAJU, KIRI', ini bisa disingkat menjadi...", ["ULANGI(3): MAJU, KIRI", "ULANGI(2): MAJU, KIRI", "MAJU(3), KIRI(3)", "Tidak bisa disingkat"], 0, "Pola 'MAJU, KIRI' diulang sebanyak 3 kali.")
  },
  {
    id: 19, name: "Pesan Tersembunyi",
    description: "Kumpulkan energi core secara berurutan untuk membentuk huruf 'L'.",
    gridSize: 7, startPos: { x: 1, y: 5 }, startDir: Direction.NORTH, goalPos: { x: 3, y: 5 },
    obstacles: [], items: [{x:1,y:4},{x:1,y:3},{x:1,y:2},{x:1,y:1},{x:2,y:1}],
    maxCommands: 8, difficulty: 6,
    tutorial: "Rencanakan pergerakanmu untuk membentuk huruf 'L' dari bawah ke atas, lalu ke kanan.",
    learningTopic: { title: "Visualisasi Data", content: "Terkadang, output dari sebuah program bisa berupa grafis atau visual. Dalam kasus ini, jalur robotmu membentuk sebuah gambar." },
    quiz: createQuiz("Untuk menggambar garis lurus 5 kotak, perintah terbaik adalah...", ["LOMPAT(5)", "MAJU(5)", "ULANGI(5): MAJU", "Tidak mungkin"], 1, "Maju dengan parameter adalah cara paling langsung.")
  },
  {
    id: 20, name: "Pulau Terisolasi",
    description: "Energi core ada di seberang. Kamu harus membangun jembatan logika untuk sampai ke sana.",
    gridSize: 9, startPos: { x: 1, y: 4 }, startDir: Direction.EAST, goalPos: { x: 7, y: 4 },
    obstacles: [{x:3,y:0},{x:3,y:1},{x:3,y:2},{x:3,y:3},{x:3,y:4},{x:3,y:5},{x:3,y:6},{x:3,y:7},{x:3,y:8}, {x:5,y:0},{x:5,y:1},{x:5,y:2},{x:5,y:3},{x:5,y:4},{x:5,y:5},{x:5,y:6},{x:5,y:7},{x:5,y:8}],
    items: [{x:4,y:1}, {x:4,y:7}], maxCommands: 15, difficulty: 7,
    tutorial: "Kamu tidak bisa melewati dinding. Kamu harus berkeliling untuk mengambil energi dan mencapai tujuan.",
    learningTopic: { title: "Pathfinding", content: "Mencari jalur terbaik dari titik A ke B adalah masalah klasik dalam ilmu komputer dan AI, sering digunakan di game dan GPS." },
    quiz: createQuiz("Algoritma pencarian jalur yang terkenal adalah...", ["Sortir Cepat", "Dijkstra", "Binary Search", "Hello World"], 1, "Algoritma Dijkstra adalah fondasi dari banyak sistem navigasi.")
  },
  // Final handcrafted levels 21-30
  {
    id: 21, name: "Spiral",
    description: "Navigasi ke tengah spiral.",
    gridSize: 7, startPos: { x: 0, y: 0 }, startDir: Direction.EAST, goalPos: { x: 3, y: 3 },
    obstacles: [
      {x:1,y:1},{x:2,y:1},{x:3,y:1},{x:4,y:1},{x:5,y:1},
      {x:5,y:2},{x:5,y:3},{x:5,y:4},{x:5,y:5},
      {x:1,y:5},{x:2,y:5},{x:3,y:5},{x:4,y:5},
      {x:1,y:2},{x:1,y:3},{x:1,y:4},
      {x:2,y:3},{x:3,y:3},{x:4,y:3},
      {x:3,y:2}
    ], items: [], maxCommands: 20, difficulty: 8,
    tutorial: "Panjang setiap sisi spiral berkurang. Perhatikan polanya.",
    learningTopic: { title: "Variabel (Mental)", content: "Bayangkan kamu punya 'variabel' di kepalamu untuk panjang sisi. Awalnya 6, lalu 5, 4, dst. Di coding sungguhan, kamu bisa menyimpan nilai ini." },
    quiz: createQuiz("Sesuatu yang bisa menyimpan nilai dan berubah-ubah disebut...", ["Konstanta", "Variabel", "Fungsi", "Tipe Data"], 1, "Variabel adalah konsep inti untuk menyimpan state atau data.")
  },
  {
    id: 22, name: "Debug Mode: Kode Rusak",
    description: "Misi ini sudah ada kodenya, tapi ada yang salah. Temukan dan perbaiki bugnya!",
    gridSize: 6, startPos: { x: 0, y: 2 }, startDir: Direction.EAST, goalPos: { x: 5, y: 2 },
    obstacles: [{x:3,y:1},{x:3,y:2},{x:3,y:3}], items: [], maxCommands: 5, difficulty: 8,
    tutorial: "Program awal akan membuat robot menabrak. Hapus atau ubah perintah yang salah.",
    learningTopic: { title: "Debugging Praktis", content: "Menganalisa kode yang sudah ada untuk mencari kesalahan adalah skill yang sangat penting. Perhatikan setiap baris dan bayangkan apa yang akan dilakukan robot." },
    quiz: createQuiz("Langkah pertama dalam debugging adalah...", ["Menulis ulang semua kode", "Memahami apa yang seharusnya dilakukan kode", "Meminta bantuan", "Beristirahat"], 1, "Kamu tidak bisa memperbaiki sesuatu jika tidak tahu bagaimana seharusnya ia bekerja.")
  },
  {
    id: 23, name: "Tarian Robot",
    description: "Buat robot 'menari' dengan membentuk pola plus (+) dari item.",
    gridSize: 7, startPos: { x: 3, y: 3 }, startDir: Direction.NORTH, goalPos: { x: 3, y: 3 },
    obstacles: [], items: [{x:3,y:1},{x:3,y:5},{x:1,y:3},{x:5,y:3}], maxCommands: 25, difficulty: 8,
    tutorial: "Mulai dari tengah, kunjungi setiap 'lengan' plus, dan kembali ke tengah. Gunakan loop untuk efisiensi.",
    learningTopic: { title: "Fungsi (Mental)", content: "Bayangkan kamu membuat fungsi 'kunjungiLengan'. Kamu menjalankannya 4 kali dengan arah berbeda. Ini menyederhanakan masalah." },
    quiz: createQuiz("Sebuah blok kode yang bisa diberi nama dan dipanggil berulang kali adalah...", ["Variabel", "Loop", "Kondisi", "Fungsi"], 3, "Fungsi membantu mengorganisir kode dan menghindari pengulangan.")
  },
  {
    id: 24, name: "Lorong Cermin",
    description: "Jalur di sisi kanan adalah cerminan dari sisi kiri. Buat satu set logika, lalu 'cerminkan'.",
    gridSize: 9, startPos: { x: 4, y: 8 }, startDir: Direction.NORTH, goalPos: { x: 4, y: 0 },
    obstacles: [
      {x:3,y:7},{x:3,y:6},{x:3,y:5}, {x:5,y:7},{x:5,y:6},{x:5,y:5},
      {x:2,y:3},{x:2,y:2},{x:2,y:1}, {x:6,y:3},{x:6,y:2},{x:6,y:1}
    ], items: [], maxCommands: 20, difficulty: 9,
    tutorial: "Selesaikan separuh jalan, lalu pikirkan bagaimana perintah 'KIRI' dan 'KANAN' bisa dibalik untuk menyelesaikan sisanya.",
    learningTopic: { title: "Simetri dalam Logika", content: "Terkadang, masalah memiliki simetri yang bisa dimanfaatkan. Mengenali ini bisa mengurangi separuh pekerjaanmu!" },
    quiz: createQuiz("Kebalikan dari 'KANAN, KANAN, MAJU' adalah...", ["KIRI, KIRI, MAJU", "MAJU, KIRI, KIRI", "MAJU, KANAN, KANAN", "Tidak ada kebalikannya"], 0, "Untuk membalik rotasi, ganti setiap Kanan dengan Kiri dan sebaliknya.")
  },
  {
    id: 25, name: "Misi Eskorta",
    description: "Ambil energi, lalu bawa ke tujuan. Jangan sampai menabrak.",
    gridSize: 7, startPos: { x: 0, y: 3 }, startDir: Direction.EAST, goalPos: { x: 6, y: 3 },
    obstacles: [{x:3,y:0},{x:3,y:1},{x:3,y:2},{x:3,y:4},{x:3,y:5},{x:3,y:6}], items: [{x:3,y:3}],
    maxCommands: 10, difficulty: 9,
    tutorial: "Jalur ke item dan jalur dari item ke tujuan adalah dua masalah terpisah. Selesaikan satu per satu.",
    learningTopic: { title: "Prosedural Thinking", content: "Berpikir secara prosedural berarti memecah tugas menjadi langkah-langkah yang berurutan. Langkah 1: Dapatkan item. Langkah 2: Pergi ke tujuan." },
    quiz: createQuiz("Pendekatan terbaik untuk masalah multi-tahap adalah...", ["Mengerjakan semuanya sekaligus", "Menyelesaikan tahap pertama, lalu tahap kedua, dst.", "Mengerjakan dari belakang", "Secara acak"], 1, "Pendekatan langkah-demi-langkah lebih terorganisir dan mudah di-debug.")
  },
  {
    id: 26, name: "Pabrik Pola",
    description: "Lantai pabrik ini punya pola berulang. Manfaatkan loop untuk menyeberang.",
    gridSize: 9, startPos: { x: 0, y: 4 }, startDir: Direction.EAST, goalPos: { x: 8, y: 4 },
    obstacles: [
      {x:1,y:3},{x:1,y:4},{x:1,y:5},
      {x:3,y:3},{x:3,y:4},{x:3,y:5},
      {x:5,y:3},{x:5,y:4},{x:5,y:5},
      {x:7,y:3},{x:7,y:4},{x:7,y:5}
    ], items: [], maxCommands: 10, difficulty: 9,
    tutorial: "Pola dasarnya: maju, manuver melewati pilar, luruskan. Ulangi.",
    learningTopic: { title: "Generalisasi", content: "Setelah kamu menemukan solusi untuk melewati satu pilar, kamu bisa menggeneralisasi solusi itu dan menaruhnya di dalam loop untuk semua pilar." },
    quiz: createQuiz("Membuat solusi yang bisa bekerja untuk banyak kasus serupa disebut...", ["Spesifikasi", "Generalisasi", "Memori", "Kalkulasi"], 1, "Generalisasi adalah kunci untuk kode yang dapat digunakan kembali (reusable).")
  },
  {
    id: 27, name: "Kode Morse",
    description: "Kumpulkan item dalam pola 'titik-titik-garis' (pendek, pendek, panjang).",
    gridSize: 9, startPos: { x: 1, y: 1 }, startDir: Direction.EAST, goalPos: { x: 7, y: 7 },
    obstacles: [], items: [{x:2,y:1},{x:4,y:1},{x:6,y:3},{x:6,y:4},{x:6,y:5}],
    maxCommands: 20, difficulty: 9,
    tutorial: "Pikirkan 'pendek' sebagai 2 langkah, dan 'panjang' sebagai beberapa langkah ke arah lain.",
    learningTopic: { title: "Representasi Data", content: "Kode ini merepresentasikan informasi ('S' dalam Morse) sebagai posisi di grid. Komputer melakukan ini sepanjang waktu, mengubah data menjadi format yang berbeda." },
    quiz: createQuiz("Bahasa yang hanya menggunakan 0 dan 1 disebut...", ["Inggris", "Morse", "Biner", "Python"], 2, "Biner adalah fondasi dari semua komputasi digital.")
  },
  {
    id: 28, name: "Efisiensi Maksimal",
    description: "Level ini bisa diselesaikan dengan SANGAT sedikit perintah jika kamu menggunakan loop bersarang dengan benar.",
    gridSize: 7, startPos: { x: 0, y: 0 }, startDir: Direction.SOUTH, goalPos: { x: 6, y: 6 },
    obstacles: [], items: [
      {x:1,y:1},{x:3,y:1},{x:5,y:1},
      {x:1,y:3},{x:3,y:3},{x:5,y:3},
      {x:1,y:5},{x:3,y:5},{x:5,y:5}
    ], maxCommands: 15, difficulty: 10,
    tutorial: "Buat loop luar untuk baris, dan loop dalam untuk mengumpulkan item di setiap baris.",
    learningTopic: { title: "Big O Notation (Intro)", content: "Dalam pemrograman, efisiensi diukur dengan 'Big O'. Solusi loop bersarang untuk grid NxN seringkali O(n²). Solusi yang lebih baik (lebih cepat) memiliki 'Big O' yang lebih rendah. Selalu cari solusi paling efisien!" },
    quiz: createQuiz("Mana yang paling efisien (paling cepat)?", ["O(n²)", "O(n)", "O(log n)", "O(1)"], 3, "O(1) berarti waktu konstan, tidak peduli seberapa besar inputnya. Ini adalah yang tercepat.")
  },
  {
    id: 29, name: "Jalur Terakhir",
    description: "Hanya ada satu jalur yang benar. Salah satu belokan akan menyebabkan kegagalan.",
    gridSize: 8, startPos: { x: 3, y: 7 }, startDir: Direction.NORTH, goalPos: { x: 3, y: 0 },
    obstacles: [
      {x:0,y:0},{x:1,y:0},{x:2,y:0},{x:4,y:0},{x:5,y:0},{x:6,y:0},{x:7,y:0},
      {x:3,y:1},{x:3,y:2},{x:4,y:2},
      {x:2,y:4},{x:3,y:4},{x:4,y:4},
      {x:3,y:5},{x:3,y:6}
    ], items: [{x:4,y:1}], maxCommands: 15, difficulty: 10,
    tutorial: "Lacak jalur di kepalamu atau di kertas sebelum menulis kode. Perencanaan adalah kunci.",
    learningTopic: { title: "Perencanaan & Eksekusi", content: "Programmer hebat menghabiskan lebih banyak waktu untuk berpikir dan merencanakan daripada mengetik. Rencana yang matang akan menghasilkan kode yang lebih baik dan lebih sedikit bug." },
    quiz: createQuiz("Tahapan dalam pengembangan software adalah...", ["Ketik -> Debug", "Rencana -> Ketik -> Uji -> Debug", "Uji -> Rencana", "Debug -> Ketik"], 1, "Siklus hidup pengembangan perangkat lunak (SDLC) selalu dimulai dengan perencanaan dan analisis.")
  },
  {
    id: 30, name: "Wisuda Akademi",
    description: "Tunjukkan semua keahlianmu. Level ini menggabungkan segalanya. Selamat, Kadet!",
    gridSize: 9, startPos: { x: 4, y: 8 }, startDir: Direction.NORTH, goalPos: { x: 4, y: 0 },
    obstacles: [
      {x:1,y:1},{x:2,y:1},{x:3,y:1},{x:4,y:1},{x:5,y:1},{x:6,y:1},{x:7,y:1},
      {x:1,y:3},{x:2,y:3},{x:3,y:3},{x:4,y:3},{x:5,y:3},{x:6,y:3},{x:7,y:3},
      {x:1,y:5},{x:2,y:5},{x:3,y:5},{x:4,y:5},{x:5,y:5},{x:6,y:5},{x:7,y:5},
      {x:1,y:7},{x:2,y:7},{x:3,y:7},{x:4,y:7},{x:5,y:7},{x:6,y:7},{x:7,y:7},
    ], items: [{x:0,y:2},{x:8,y:4},{x:0,y:6}], maxCommands: 35, difficulty: 10,
    tutorial: "Kamu harus menavigasi setiap lorong, mengambil item, dan mencapai akhir. Gunakan loop untuk menyeberangi lorong-lorong.",
    learningTopic: { title: "Langkah Selanjutnya", content: "Selamat! Kamu telah menguasai dasar-dasar logika. Sekarang kamu siap untuk belajar bahasa pemrograman sungguhan seperti Python, JavaScript, atau lainnya. Perjalananmu baru saja dimulai!" },
    quiz: createQuiz("Setelah lulus, apa yang kamu lakukan?", ["Berhenti belajar", "Terus berlatih dan membangun proyek sendiri", "Lupakan semuanya", "Hanya main game"], 1, "Belajar pemrograman adalah perjalanan seumur hidup. Teruslah penasaran!")
  }
];

export const ROBOT_MESSAGES = {
  CRASH: "PERINGATAN: Tabrakan terdeteksi! Sistem navigasi offline.",
  WIN: "MISI SUKSES: Target tercapai. Menunggu instruksi selanjutnya.",
  RUNNING: "MEMPROSES: Mengeksekusi instruksi...",
  IDLE: "STANDBY: Menunggu input kode..."
};
