# AtzarMD — Premium WYSIWYG Markdown Editor 📝

AtzarMD adalah aplikasi editor Markdown berbasis web yang modern, premium, dan kaya fitur dengan dukungan **Visual WYSIWYG Editing**, **Raw Code Editor**, serta **Split View Live Preview** yang saling terintegrasi secara dinamis. Proyek ini dibangun sepenuhnya menggunakan teknologi web statis native (HTML, CSS, dan JavaScript) tanpa memerlukan dependensi backend, sehingga sangat ringan, cepat, dan sepenuhnya aman untuk data lokal Anda.

---

## 🚀 Fitur Utama

Aplikasi AtzarMD dirancang untuk mengoptimalkan alur kerja penulisan dokumen Markdown Anda dengan fitur-fitur canggih berikut:

### 1. Tiga Mode Editor Fleksibel
*   **Visual Editor (WYSIWYG)**: Tulis dan format dokumen Anda secara langsung (seperti di Google Docs atau Microsoft Word) tanpa perlu menghafal sintaksis Markdown.
*   **Markdown Code**: Editor kode terfokus dengan font monospace yang cocok bagi Anda yang terbiasa menulis sintaksis Markdown mentah secara manual.
*   **Split View**: Mode layar terbagi (*side-by-side*) yang menampilkan editor kode Markdown di sisi kiri dan hasil render HTML langsung di sisi kanan dengan sinkronisasi scroll bergulir (*Sync Scroll*).

### 2. Toolbar Pemformatan yang Sangat Lengkap
AtzarMD dilengkapi dengan tombol editor lengkap yang terbagi secara logis:
*   **Navigasi**: Tombol *Undo* (Batal) dan *Redo* (Ulangi).
*   **Dropdown Heading**: Memilih format paragraf dari teks biasa hingga Heading 1 sampai Heading 6.
*   **Gaya Teks**: Bold (Tebal), Italic (Miring), Underline (Garis Bawah), Strikethrough (Coret Tengah), dan Inline Code (Kode sebaris).
*   **Daftar & Penulisan Blok**: Bullet List, Numbered List, Checklist (Daftar Tugas / Task List), Blockquote, Code Block, dan Horizontal Line (Pembatas).
*   **Penyisipan Objek (Interaktif)**:
    *   **Insert Link**: Membuka modal pop-up untuk memasukkan teks tampilan dan URL tujuan.
    *   **Insert Image**: Memasukkan deskripsi gambar dan tautan URL sumber gambar.
    *   **Insert Table (Grid Picker)**: Membuat tabel Markdown dinamis secara visual dengan mengarahkan kursor pada grid berukuran hingga 10x10.
    *   **Insert Icon/Emoji**: Memilih dari ratusan emoji/ikon unicode yang terbagi dalam kategori: *Smileys*, *Gestures*, *Tech & Work*, *Symbols*, dan *Shapes & Arrows*.
*   **Perataan Paragraf**: Rata Kiri (*Align Left*), Rata Tengah (*Align Center*), dan Rata Kanan (*Align Right*) (didukung penuh pada Visual Editor).
*   **Pembersih Format**: Tombol *Clear Formatting* untuk menghapus gaya teks yang disorot dengan satu klik.

### 3. Sistem Cadangan & Draf Otomatis (LocalStorage)
*   **Auto-Save Instan**: Aplikasi mendeteksi aktivitas ketikan dan melakukan penyimpanan draf secara berkala (*debounced auto-save*).
*   **Sidebar Pengelola Draf**: Menampilkan daftar seluruh draf dokumen lengkap dengan judul dan stempel waktu (*timestamp*) saat draf terakhir diubah.
*   **Manajemen Dokumen**: Beralih antar draf secara instan, membuat dokumen draf baru, serta menghapus draf lama.

### 4. Ekspor, Unduh, dan Impor File
*   **Download sebagai Markdown (.md)**: Menyimpan dokumen langsung ke format file Markdown bersih.
*   **Download sebagai HTML (.html)**: Mengunduh file HTML yang sudah dibundel dengan CSS modern sehingga siap dibuka secara mandiri di perangkat apa pun dengan tampilan yang rapi.
*   **Copy to Clipboard**: Salin langsung struktur Markdown mentah atau kode HTML yang sudah dirender dengan satu klik melalui dropdown ekspor.
*   **Import File Lokal**: Unggah file `.md` atau `.txt` dari komputer Anda untuk langsung disunting di editor.

### 5. Estetika Desain Modern & Tema Global
*   Dukungan **Dark Mode** (Default) dan **Light Mode** yang menyesuaikan dengan kenyamanan mata Anda.
*   Animasi mikro-interaksi, tombol bercahaya, efek *glassmorphism*, dan transisi halus di setiap elemen UI.
*   Tipografi berkualitas menggunakan Google Fonts (*Outfit* untuk UI dan *JetBrains Mono* untuk editor kode).
*   Dilengkapi dengan **Favicon AtzarMD** kustom (vektor SVG bergradasi ungu-biru yang elegan) yang memperindah tab browser Anda.

---

## 🛠️ Tech Stack & Dependensi

Proyek ini dibangun tanpa framework berat (seperti React, Vue, atau Angular) demi mempertahankan performa maksimal:
1.  **HTML5**: Struktur semantik yang ramah SEO dan aksesibilitas.
2.  **Vanilla CSS3**: Desain kustom menggunakan CSS Variables untuk manajemen tema instan.
3.  **Vanilla JavaScript (ES6+)**: Logika aplikasi, DOM Manipulation, konversi visual-ke-markdown, penanganan modal, pengatur waktu *auto-save*, dan fitur ekspor-impor.
4.  **LocalStorage API**: Database browser lokal untuk menyimpan draf dokumen dan preferensi tema.
5.  **Marked.js (CDN)**: Pustaka parser Markdown-ke-HTML standar industri yang cepat dan handal.

---

## 📂 Struktur File Proyek

Di dalam folder `C:\Users\imron\Downloads\markdown-editor\`, Anda akan menemukan file-file berikut:

```text
markdown-editor/
├── index.html       # Kerangka utama aplikasi, toolbar, modal, dan struktur tata letak
├── style.css        # Sistem CSS variabel tema, grid ikon, transisi, dan gaya markdown
├── app.js           # Mesin utama, auto-save, sinkronisasi editor, parser DOM-ke-MD, data emoji
├── favicon.svg      # Vektor ikon aplikasi bergradasi ungu-biru premium
└── README.md        # Panduan lengkap dokumentasi proyek (file ini)
```

---

## 🚦 Cara Menjalankan Aplikasi

Karena AtzarMD merupakan aplikasi web statis murni, Anda tidak memerlukan server khusus atau instalasi Node.js/Python untuk menjalankannya. Cukup ikuti langkah berikut:

1.  Buka folder lokasi penyimpanan proyek: `C:\Users\imron\Downloads\markdown-editor\`
2.  **Klik dua kali** pada file `index.html`.
3.  Aplikasi akan langsung terbuka di browser web default Anda (seperti Google Chrome, Microsoft Edge, Firefox, atau Opera).
4.  *(Opsional)* Anda dapat menandai halaman tersebut (*bookmark*) di browser agar dapat diakses kembali dengan cepat kapan saja.

---

## ⌨️ Shortcut Keyboard

Untuk meningkatkan produktivitas penulisan Anda, AtzarMD mendukung kombinasi tombol pintas berikut:

| Kombinasi Tombol | Fungsi |
| :--- | :--- |
| `Ctrl + S` atau `Cmd + S` | Menyimpan dokumen draf secara manual ke LocalStorage |
| `Ctrl + B` atau `Cmd + B` | Memformat teks menjadi **Tebal** (Bold) |
| `Ctrl + I` or `Cmd + I` | Memformat teks menjadi *Miring* (Italic) |
| `Ctrl + U` or `Cmd + U` | Memformat teks dengan <u>Garis Bawah</u> (Underline) |
| `Ctrl + Z` or `Cmd + Z` | Undo (Batal tindakan sebelumnya di editor aktif) |
| `Ctrl + Y` or `Cmd + Y` | Redo (Ulangi tindakan yang dibatalkan di editor aktif) |

---

## ⚙️ Logika Konversi & Penyimpanan

### 💾 Bagaimana Auto-Save Bekerja?
Setiap kali Anda mengetik karakter di editor aktif atau mengubah judul dokumen, status penyuntingan akan berubah menjadi `Draft editing...`. Aplikasi menggunakan teknik **Debounce** selama 1,2 detik; artinya, aplikasi akan menunggu hingga Anda berhenti mengetik selama 1,2 detik sebelum secara otomatis memperbarui database draf di LocalStorage. Ini mencegah operasi tulis (*write operations*) yang berlebihan ke disk sehingga performa browser tetap lancar.

### 🔄 Sinkronisasi Antar Mode
Saat Anda beralih mode (misalnya dari Visual Editor ke Split View), aplikasi akan mengambil HTML/teks aktif saat ini, menjalankannya melalui parser kustom `htmlToMarkdown()` di JavaScript (apabila dari mode visual) atau melalui parser `marked.parse()` (apabila dari mode teks), lalu memuat hasilnya secara instan ke editor tujuan. Struktur tabel, daftar tugas, kutipan, dan gaya penulisan lainnya dijamin tetap terjaga keutuhannya.

---

## 📄 Lisensi
Proyek ini dibuat untuk kenyamanan penggunaan penuh tanpa batasan. Anda bebas memodifikasi, mendistribusikan, atau menggunakannya untuk kebutuhan pribadi maupun komersial.

*Selamat menulis dan berkarya dengan **AtzarMD**!* 🚀
