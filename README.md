# 🤖 RoboLogic Academy

**RoboLogic Academy** adalah platform edukasi interaktif berbasis web yang dirancang untuk mengajarkan logika dasar pemrograman dan robotika kepada siswa (SMP/SMK) atau pemula.

Aplikasi ini menggabungkan simulasi visual robot penjelajah Mars ("Rover") dengan konsep pemrograman blok (seperti Scratch) dan kode teks (Python-style), didukung oleh **Google Gemini AI** untuk menghasilkan level dan umpan balik cerdas.

![RoboLogic Screenshot](https://via.placeholder.com/800x400?text=RoboLogic+Academy+Preview)

## ✨ Fitur Utama

### 1. 🎮 Mode Kampanye & AI
- **30+ Level Terstruktur**: Mulai dari gerakan dasar, parameter, hingga konsep Loop dan logika bersarang.
- **Level Generator (AI)**: Jika level habis, AI (Gemini) akan membuatkan level baru secara otomatis sesuai tingkat keahlian pengguna.
- **Sistem Kuis**: Setiap level dilengkapi materi edukasi dan kuis interaktif untuk menguji pemahaman konsep.

### 2. 🧩 Dua Mode Pemrograman
- **Visual Block**: Susun blok perintah (`MAJU`, `BELOK`, `ULANGI`) secara *drag-and-drop*. Cocok untuk pemula.
- **CLI / Text Editor**: Ketik kode sintaks ala Python (`rover.move(3)`) untuk pengguna tingkat lanjut. Kedua mode ini tersinkronisasi!

### 3. 🛠️ Level Builder (Sandbox)
- Buat tantanganmu sendiri menggunakan Editor Level.
- Letakkan rintangan, item energi, posisi start, dan finish.
- Simpan level buatanmu di browser (Local Storage) dan mainkan kapan saja.

### 4. 📟 Telemetri & Edukasi
- **Sensor Panel**: Visualisasi data sensor robot (koordinat, arah hadap, deteksi jarak).
- **Konsep CS**: Belajar tentang *Sequence*, *Loops*, *Debugging*, *Algorithms*, dan *Pattern Recognition*.

---

## 🛠️ Teknologi yang Digunakan

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **AI Integration**: Google Gemini API (`@google/genai`)
- **Containerization**: Docker & Nginx

---

## 🚀 Cara Instalasi (Menggunakan Docker)

Cara termudah untuk menjalankan aplikasi ini adalah menggunakan Docker. Pastikan [Docker Desktop](https://www.docker.com/products/docker-desktop/) sudah terinstall di komputer Anda.

### 1. Clone Repository
Unduh kode sumber proyek ini:
```bash
git clone https://github.com/username-anda/robologic-academy.git
cd robologic-academy
```

### 2. Dapatkan API Key Gemini
Aplikasi ini membutuhkan API Key dari Google Gemini untuk fitur AI (membuat level & feedback).
1. Kunjungi [Google AI Studio](https://aistudio.google.com/).
2. Buat API Key baru (Gratis).

### 3. Konfigurasi Environment
Buat file `.env` dari contoh yang disediakan:
```bash
cp .env.example .env
```
Buka file `.env` dan masukkan API Key Anda:
```env
GEMINI_API_KEY=masukkan_api_key_anda_disini
```

### 4. Jalankan dengan Docker Compose
Jalankan perintah berikut di terminal:
```bash
docker-compose up -d --build
```

### 5. Buka Aplikasi
Buka browser dan akses:
👉 **http://localhost:8080**

---

## 💻 Cara Instalasi Manual (Node.js)

Jika Anda ingin mengembangkan (develop) aplikasi ini tanpa Docker:

1. Pastikan **Node.js** (v18+) terinstall.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set API Key (Linux/Mac):
   ```bash
   export API_KEY=kunci_rahasia_anda
   ```
   *(Atau buat file `.env.local` dan isi `VITE_API_KEY=...` lalu sesuaikan `vite.config.ts`)*
4. Jalankan mode development:
   ```bash
   npm run dev
   ```
5. Akses di `http://localhost:5173`.

---

## 📚 Panduan Bermain

1. **Pilih Misi**: Mulai dari Level 1 di mode Campaign.
2. **Analisa**: Lihat posisi Robot (🤖), Target (🏁), dan Energi (⚡).
3. **Susun Kode**:
   - Gunakan panel kiri untuk menyusun blok perintah.
   - Atau ketik perintah di tab "Mode Ketik".
4. **Eksekusi**: Tekan tombol `▶ EKSEKUSI`.
5. **Menang**: Robot harus mengambil semua Energi dan berhenti tepat di Target.

---

## 🤝 Kontribusi

Proyek ini bersifat Open Source untuk tujuan edukasi. Silakan Fork dan buat Pull Request jika ingin menambahkan fitur baru!

License: MIT
