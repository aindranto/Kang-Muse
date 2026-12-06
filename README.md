# Kang-Muse · Manajer Akun AI

[![LINUX DO](https://img.shields.io/badge/Community-LINUX%20DO-0064e0?style=flat-square)](https://linux.do/)

**Kang-Muse** adalah aplikasi multi-akun AI untuk macOS, Windows, Android, dan iOS — kelola banyak akun asisten AI (Muse, Hark, Cue, Xiaodou/Doubao, ChatGPT Dot, dan lainnya) dalam satu aplikasi, dengan sesi tiap akun yang terisolasi dan bisa cepat berganti akun. Aplikasi ini dibangun dengan Tauri 2.

Kang-Muse adalah **fork** dari [ldjx7/multi-agent-account-manager](https://github.com/ldjx7/multi-agent-account-manager) (nama upstream: "叠号", lisensi Apache-2.0) yang diubah untuk pengguna Indonesia: antarmuka berbahasa Indonesia, approval gate yang menyala, dan tanpa relay sinkronisasi bawaan pihak ketiga. Detail perubahan ada di [`FORK.md`](FORK.md) dan [`CHANGELOG-FORK.md`](CHANGELOG-FORK.md).

## Gabung komunitas

<p>
  <img src="public/community-qr.jpg" alt="Kode QR grup QQ upstream" width="220" />
  <img src="public/community-wechat-qr.jpg" alt="Kode QR grup WeChat upstream" width="220" />
</p>

> Umpan balik · Usulan platform AI baru · Diskusi trik multi-akun｜Nomor grup QQ **`1134249277`** · Pindai kode WeChat untuk gabung · [Grup Telegram](https://t.me/+MvesIGdQFGxiODk9)

**Catatan:** grup QQ/WeChat di atas adalah komunitas **upstream (berbahasa Mandarin)** — dipertahankan di sini sebagai referensi. Pengguna Indonesia disarankan menyampaikan pertanyaan, laporan bug, dan usulan lewat [Issues Kang-Muse](https://github.com/aindranto/Kang-Muse/issues).

## Yang berbeda dari upstream (fork ini)

- **Bahasa antarmuka hanya Bahasa Indonesia.** Tidak ada lagi pilihan Mandarin/Inggris di pengaturan.
- **Persetujuan otomatis MATI.** Setiap permintaan izin tool/aplikasi harus disetujui manual lewat approval gate; operasi berbahaya (hapus, keluar akun, pembayaran, ganti kata sandi) tetap diblokir otomatis.
- **Tidak ada relay sinkronisasi bawaan.** Relay default upstream sudah dihapus — sinkronisasi antar-perangkat lewat Cloudflare Worker hanya jalan bila kamu mengisi alamat relay self-hosted sendiri (lihat [`relay-worker/`](relay-worker)).
- **Diskusi grup maksimal 3 ronde** (default; bisa diatur 1–5).
- **Preset "Tim Agung — One Piece"** bawaan: Luffy (Admin 1), Zorro, Nami, Usopp, Robin (Admin 2), Brook, Jinbei — dengan jobdesk Editor FB Pro / Editor Drama AI. Preset ini hanya template; tidak berisi akun atau kredensial sungguhan.
- **`accounts.json` disimpan dengan izin owner-only (0600, Unix)** dan ada peringatan saat startup bila izinnya longgar. **Keterbatasan yang perlu diketahui:** file ini **belum terenkripsi di disk (at-rest)** — cookie/token akun tersimpan apa adanya di berkas tersebut, jadi lindungi perangkat dan jangan bagikan berkasnya.
- Log audit approval tercatat di `approvals.log` (hanya tambah, tidak dihapus).

## Layanan yang didukung

| Layanan | Status | Keterangan |
| --- | --- | --- |
| **Muse · Meta** | Aktif | Isolasi sesi mandiri, kanal protokol native Noise/Protobuf (termasuk balasan media kaya), deteksi email, detail kuota & kuota tambahan, pratinjau Space |
| **Hark** | Aktif | Isolasi sesi mandiri, kirim-terima protokol native, login PKCE lewat browser sistem tanpa tempel manual, deteksi email, sinkronisasi kuota harian/bulanan |
| **Cue (`cue.im`)** | Aktif | RPC native + kanal streaming Socket.IO, login Google OAuth tanpa tempel manual, multi-peran (sinkronisasi Agent resmi + peran kustom dengan sesi & grup terpisah), sinkronisasi poin harian/tambahan |
| **Xiaodou (kanal native Doubao)** | Aktif | Obrolan & grup kolaborasi full-protokol streaming; login via kode OTP nomor HP, pindai kode dari aplikasi, atau Cookie — tanpa membuka web Doubao |
| **ChatGPT · Dot** | Aktif | OAuth PKCE resmi OpenAI (`localhost:1455` callback otomatis), protokol native `aeon` untuk obrolan/grup, sinkronisasi kuota 5 jam/mingguan & Credits secara real-time |
| **API eksternal / CLI / situs kustom** | Obrolan & grup tersedia | API yang kompatibel dengan OpenAI dan CLI lokal mendukung kolaborasi grup; bisa menambah situs kustom seperti ChatGPT / Claude / Gemini dengan isolasi masing-masing |

## Fitur utama

- **Tata letak tiga kolom gaya WeChat di desktop, dengan tampilan kuota ringkas**:
  - Bilah atas bisa melipat **"Navigasi"** dan **"Daftar"** secara terpisah; kolom kiri yang bisa diseret akan otomatis melipat saat sempit.
  - Daftar akun menampilkan **bar progres kuota ringkas + hitung mundur reset**; arahkan kursor untuk melihat kartu detail **kuota lengkap / kuota tambahan / Credits** tanpa menutupi layar.
  - Toolbar atas berisi **"Ganti Akun Cerdas"** (sekali klik pindah ke akun satu platform dengan sisa kuota terbanyak), **"Urutkan Kuota"**, **"Perbarui Kuota"**, **"Ringkasan"**, dan **"+ Situs Kustom"**.
- **Isolasi multi-akun tingkat native**: macOS & iOS (iOS 17+) memakai `WKWebsiteDataStore` UUID terpisah, Windows memakai `UserDataFolder` WebView2 terpisah, Android memakai `MULTI_PROFILE` WebView terpisah.
- **Obrolan ringan native & kanal protokol langsung (semua platform)**:
  - **Muse**: gateway GraphQL + WebSocket terenkripsi `Noise_XX_25519_AESGCM_SHA256` + Protobuf untuk percakapan dan balasan multimedia; otomatis kembali ke WebView bila kanal dibatasi atau error.
  - **Hark**: kirim-terima & ambil lampiran native via `/api/conversations/main`, `/api/sync/poll`, `/api/messages/send`; login PKCE + Loopback OAuth lewat browser sistem lalu cookie `.hark.com` ditulis otomatis.
  - **Cue (`cue.im`)**: obrolan, grup & sinkronisasi poin native via RPC `UserService` / `SessionService` dan streaming Socket.IO; ada **bilah peran** di atas (tombol **"Sinkronkan Agent"** untuk menarik Agent resmi dari cloud, atau **"+ Peran"** untuk membuat peran kustom lokal dengan riwayat terpisah agar tidak tercampur).
  - **Xiaodou / ChatGPT Dot**: kanal full-protokol native (Dot mendukung callback OAuth resmi `localhost:1455` dan sinkronisasi kuota real-time via `/backend-api/wham/usage`) — bisa kirim-terima dan ikut grup tanpa membuka halaman web terkait.
  - **Kartu obrolan ringan (Hark / Muse, sekali klik)**: aktifkan dari ikon ⚡ di baris akun atau "Pengaturan Akun" — percakapan langsung, kartu persetujuan & otorisasi interaktif, tautan Markdown terbuka ke luar, ekspor percakapan & pencarian teks penuh; membebaskan memori WebView di kanan/belakang. Sekali klik bisa kembali ke mode web untuk operasi halaman yang kompleks.
- **Font & zoom antarmuka**: ukuran font dan zoom antarmuka `70%–150%` (pilihan umum `80% / 90% / 100% / 110% / 125%`), pratinjau real-time dan otomatis kembali bila dibatalkan; antarmuka utama dan halaman web di kanan ikut membesar tanpa celah. Desktop juga mendukung `Cmd/Ctrl + +/-/0` dan `Ctrl + roda mouse` di halaman web kanan.
- **Notifikasi & nada pemberitahuan**:
  - Balasan AI di obrolan langsung & grup bisa memunculkan **notifikasi sistem**, **memutar nada**, mengatur **volume nada (10%–100%)**, dan hanya memberi tahu **saat jendela di latar belakang atau bukan percakapan aktif**.
  - Tersedia **4 set nada bawaan orisinal bebas lisensi**, plus unggah audio kustom `MP3 / WAV / M4A / OGG` (maksimal `2MB`) dan tombol coba dengar.
- **Tata letak mobile gaya WeChat / QQ (iOS / Android)**:
  - Navigasi bawah **"Pesan"**, **"Kontak"**, **"Saya"**; menu cepat `+` di kanan atas. "Kontak" memakai grup lipat gaya QQ (Grup Saya / Muse / Hark / Cue / Xiaodou / Dot / Anggota API·CLI / Situs Kustom) dengan pencarian instan. Obrolan & grup tampil fullscreen imersif, avatar simetris kiri-kanan, dan pemisah waktu tiap 5 menit / ganti hari. Sinkronisasi, pengaturan, tema, manajemen pool proxy, dan cek update dikumpulkan di halaman **"Saya"**.
- **Kolaborasi grup multi-akun (semua platform)**:
  - Desktop bisa mencampur anggota web & protokol; mobile (iOS / Android) ikut grup via protokol native & API OpenAI. Mendukung **binding peran Cue** dan `@anggota(kanal)` untuk membedakan akun senama lintas kanal, plus lampiran multimedia kanal protokol yang bisa langsung dilihat & diunduh.
  - Tiga mode kolaborasi: **diskusi paralel**, **aliran review**, dan **estafet A2A**; penyebutan `@anggota`, `@kanal`, dan `@semua`; pemilihan akun per kanal otomatis berdasarkan sisa kuota, dengan pendinginan & pergantian otomatis saat gagal. **Batas diskusi fork ini: maksimal 3 ronde.**
  - Fitur lanjutan: **konteks & Skills bersama**, **pengaturan peran anggota**, **simpulkan hasil ronde ini**, **topik baru**, **adapter pemilih situs kustom**, dan lain-lain; WebView2 Windows mendukung drag-and-drop file & pengambilalihan unduhan.
- **Sinkronisasi antar-perangkat terenkripsi ujung-ke-ujung (empat platform saling terhubung)**:
  - **Pilih akun yang disinkron/diekspor** per akun, plus sakelar **"Sertakan konfigurasi proxy akun"** (default mati; disarankan tetap mati saat lintas perangkat).
  - **Kirim langsung LAN via pindai kode**: otomatis menyaring TUN / kartu jaringan virtual dan memakai IP LAN fisik asli, enkripsi `AES-256-GCM`, otomatis tutup setelah 3 menit atau maksimal 3 kali pengambilan. iOS / Android bisa memindai langsung dengan kamera bawaan.
  - **Kanal relay Cloudflare enkripsi zero-knowledge (default mati, opsional)**: untuk lintas jaringan atau saat LAN tidak memungkinkan. **Fork ini tidak menyediakan relay default — wajib isi alamat relay self-hosted sendiri** (lihat [`relay-worker/`](relay-worker)). Kunci sekali pakai 256-bit dibuat lokal dan hanya ada di kode QR / string sinkronisasi; server hanya menyimpan ciphertext sementara, lalu dihapus setelah 3 menit atau setelah diambil.
  - **Sinkronisasi cloud otomatis multi-backend**: **WebDAV** (Jianguo Yun/Nextcloud/AList/NAS), **Gist privat GitHub** (otomatis dibuat bila dikosongkan), **slot persisten Cloudflare Worker self-hosted** (`relay-worker/` `/v1/cloud/:slot`), dan **endpoint HTTP kustom** (S3/R2 pre-signed atau `GET/PUT` sendiri). Mendukung **kirim otomatis 3 detik setelah login**, **tarik otomatis saat kembali ke foreground / saat akun gagal** (digabung per stempel waktu login tiap akun agar tidak menimpa yang baru), dan **kode QR konfigurasi (`maam-cloud-cfg://`)** untuk mengikat perangkat lain sekali pindai.
  - **Berkas backup terenkripsi `.maam`**: ekspor & impor konfigurasi akun, proxy, zona waktu, grup, dan cookie login container isolasi; saat disimpan di perangkat tujuan, data digabung dengan prinsip hanya tambah (tidak menghapus data lokal yang sudah ada).
- **Anti-batas laju satu proxy & keep-alive (desktop)**:
  - Opsi "satu proxy hanya menjaga akun aktif" dan interval kustom **"keep-alive diam-diam / cek kuota di latar"** (`0–120` menit; `0` = hanya manual).
- **Approval gate & pemulihan sesi login (semua platform)**:
  - Permintaan izin baca-tulis dari obrolan protokol & halaman keep-alive ditahan untuk persetujuan manual; operasi berbahaya (hapus, hapus akun, keluar, pembayaran) diblokir. **Di fork ini persetujuan otomatis dalam keadaan MATI secara default — jangan diaktifkan.** Bila sesi putus atau halaman dibatasi, tersedia tombol **bersihkan & login ulang** sekali klik.
- **Pool proxy lanjutan & jalur depan global dua lapis**:
  - Proxy HTTP / SOCKS5 per akun, plus **pool proxy router lintas kanal** (langganan Clash/Base64, parsing node `vmess / vless / ss / trojan / hysteria2 / tuic`, filter wilayah, tes kecepatan nyata per pintu masuk platform, **lewati TUN sistem untuk koneksi langsung ke node**, node tetap per akun, template Resin `{account}`, dan pindah otomatis saat node gagal).
  - Desktop punya **proxy jalur depan global (dua lapis)**: aktifkan di pool proxy atau per akun (`jalur depan → IP landing`) agar bisa memakai node landing lewat jalur transit tanpa menyalakan proxy sistem Clash / Shadowrocket.
- **Pintasan, tray & update**:
  - Pintasan ganti akun `⌘1~9` / `Ctrl+1~9` dan `⌘↑`/`⌘↓`/`⌘[`/`⌘]`, pintasan global tampil/sembunyikan, tutup jendela = minimalkan ke tray sistem, tampilkan masa berlaku cookie + salin sekali klik, dan update dalam aplikasi dengan verifikasi `SHA-256` dari GitHub Releases.

---

## Pengaturan aplikasi (desktop / mobile)

Desktop: klik **"Pengaturan"** di kiri bawah (mobile: **"Saya → Pengaturan Aplikasi"**) untuk mengatur antarmuka, protokol, notifikasi, dan strategi keep-alive:

| Pengaturan | Default / pilihan | Keterangan |
| --- | --- | --- |
| **Bahasa antarmuka** | `Bahasa Indonesia` | Satu-satunya bahasa di fork ini — tidak ada pilihan Mandarin/Inggris. |
| **Font & zoom antarmuka** | `70%–150%` (umum `80/90/100/110/125%`) | Pratinjau real-time untuk antarmuka utama & halaman web (ikut membesar tanpa celah); desktop mendukung `Cmd/Ctrl + +/-/0`, halaman web kanan mendukung `Ctrl + roda mouse`; klik "Batal" untuk kembali. |
| **Tutup jendela utama = minimalkan ke tray** (desktop) | Menyala | Menutup jendela tidak mematikan proses; ikon tray tetap ada dan pesan protokol latar tetap diterima; keluar total lewat menu tray. |
| **Persetujuan otomatis permintaan izin** | **Mati** | Berbeda dari upstream (dulu menyala). Setiap permintaan izin di obrolan protokol/grup & halaman keep-alive harus disetujui manual; operasi berbahaya tetap diblokir otomatis. |
| **Satu proxy hanya menjaga akun aktif** (desktop) | Menyala | Akun satu platform yang tidak punya proxy sendiri atau berbagi proxy yang sama hanya menjaga jendela aktif; ganti akun otomatis melepas jendela lama agar IP tidak kena batas. Bila tiap akun sudah punya proxy keluar sendiri, matikan untuk mengembalikan pemanasan latar penuh. |
| **Aktifkan akselerasi kanal protokol** | Menyala | Mencakup Hark / Muse / Cue / Xiaodou (Dot selalu kanal native); bila error atau dibatasi, otomatis kembali ke WebView kanan. |
| **Notifikasi pesan & nada** | Notifikasi + nada bawaan (volume `85%`) | Mencakup balasan AI di obrolan & grup; opsi "hanya saat jendela di latar / bukan percakapan aktif", 4 set nada bawaan, atur volume, unggah audio kustom (maks. `2MB`), dan tombol "Uji Notifikasi / Dengar". |
| **Interval keep-alive diam-diam / cek kuota** (desktop) | `15 menit` (`0–120`) | Pilihan cepat `5 menit / 15 menit / 30 menit / Hanya manual (0)`; membatasi frekuensi kembali ke jendela & polling terjadwal. |
| **Pintasan global tampil / sembunyikan** (desktop) | `CommandOrControl+Shift+M` | Panggil/sembunyikan jendela utama dari aplikasi mana pun; preset lain `Alt+Space`, `Cmd/Ctrl+Alt+A`, atau nonaktifkan. |
| **Pool proxy multi-akun** | Pintasan | Langsung lompat ke pengelolaan pool proxy router & jalur transit global. |
| **Diagnostik tangkap paket antarmuka protokol** (desktop) | Mati | Untuk debug popup izin & antarmuka unggah file; klik "Ekspor Tangkapan" otomatis menyamarkan Cookie & kunci. |

<p align="center">
  <img src="docs/screenshots/desktop-v05-settings-general.png" alt="Pengaturan desktop: bahasa, font & zoom, keep-alive, dan kanal protokol" width="49%" />
  <img src="docs/screenshots/desktop-v05-settings-notify.png" alt="Pengaturan desktop: notifikasi & nada, interval keep-alive, dan pintasan" width="49%" />
</p>

> **Catatan tangkapan layar:** semua gambar di `docs/screenshots/` berasal dari upstream v0.5 — antarmuka di gambar masih berbahasa Mandarin/Inggris. Antarmuka Kang-Muse sudah berbahasa Indonesia; gambar-gambar itu dipertahankan sebagai referensi tata letak saja.

### 1. ChatGPT Dot & Xiaodou via kanal protokol native

1. **ChatGPT · Dot**: klik `+ Tambah` di samping `ChatGPT · Dot`, pilih **Login OAuth Resmi** — browser sistem terbuka untuk otorisasi OpenAI, lalu callback otomatis ke `localhost:1455` dan kanal native `aeon` tersambung. Kolom akun otomatis menyinkronkan **kuota 5 jam, kuota mingguan & saldo Credits** (arahkan kursor ke baris akun untuk detail lengkap); bisa langsung mengobrol atau gabung grup multi-AI.
2. **Xiaodou (kanal native Doubao)**: klik `+ Tambah`, lalu pilih **kode OTP nomor HP (jendela autentikasi resmi)**, **pindai kode dari aplikasi Douyin / Doubao / Xiaodou**, atau **tempel Cookie**. Tersambung full-protokol tanpa memuat halaman web Doubao.

### 2. Cue multi-peran (Sinkronisasi Agent + peran kustom) & binding grup

1. **Agent resmi vs peran kustom**: buka sesi Cue apa pun, di atas ada **bilah peran**:
   - **"Sinkronkan Agent"**: menarik daftar Agent resmi yang dikonfigurasi di cloud akun Cue (tiap Agent resmi memakai percakapan cloud-nya sendiri).
   - **"+ Peran"**: membuat peran kustom lokal (beri nama & pengaturan sistem/kepribadian). Tiap peran kustom punya **riwayat pesan & Topik lokal yang sepenuhnya terisolasi** — ganti peran tidak akan tercampur dengan sesi utama atau peran lain.
2. **Binding peran di grup**: saat membuat/mengedit grup multi-AI, anggota Cue yang sudah login bisa mengikat satu Agent resmi atau peran kustom, sehingga akun Cue yang sama berpartisipasi dengan identitas keahlian tertentu dalam mode paralel/review/A2A.

<p align="center">
  <img src="docs/screenshots/desktop-v05-cue-roles.png" alt="Bilah multi-peran Cue: Agent resmi & peran kustom lokal dengan sesi terpisah (info sensitif disamarkan)" width="84%" />
</p>

### 3. Kolaborasi grup multi-akun

1. Desktop: klik **"Grup Kolaborasi Multi-AI +"** di kolom kiri (mobile: **"Kontak → Grup Saya +"** atau menu `+` di atas), centang anggota web atau protokol (Cue / Xiaodou / Dot / Hark / Muse), atau tambah model eksternal **"API/CLI"**.
2. Di toolbar atas bisa mengatur **konteks & Skills bersama**, mengedit peran anggota & binding peran Cue, **menyimpulkan hasil ronde ini**, membuka **topik baru**, atau mengatur **adapter situs**.
3. Di bawah kolom input, pilih mode **Paralel / Aliran Review / Estafet A2A**, lalu ketik pesan dan gunakan `@anggota`, `@kanal`, atau `@semua` untuk memulai pertanyaan kolaborasi. **Diskusi dibatasi maksimal 3 ronde (default fork).**

Untuk diskusi tim yang siap pakai, tersedia preset **"Tim Agung — One Piece"** (Luffy Admin 1, Zorro, Nami, Usopp, Robin Admin 2, Brook, Jinbei) dengan jobdesk Editor FB Pro / Drama AI.

### 4. Pool proxy, tes kecepatan langganan & proxy dua lapis global (desktop / mobile)

#### Cara satu: "Pool Proxy Router" bawaan (disarankan — parsing langganan, tes kecepatan & binding banyak-ke-banyak)

1. Pindah ke **"Pool Proxy"** di kolom kiri atau buka lewat **Pengaturan → Kelola Pool Proxy**, klik **"+ Pool Baru"**. Dua sumber node:
   - **Node langganan (desktop)**: tempel langsung tautan langganan airport (Clash YAML / Base64) atau tautan node `vmess://` / `vless://` / `ss://` / `trojan://` / `hysteria2://` / `tuic://`, lalu klik **"Tarik & Parsing"**. Mendukung filter kata kunci/wilayah (mis. `Amerika|Jepang|Singapura`), centang node yang diaktifkan, dan forward port lokal acak yang terisolasi — tanpa mengubah proxy sistem.
   - **Node manual**: satu node HTTP / SOCKS5 per baris, mendukung rentang port & template sesi lengket Resin `{account}`:

     ```text
     http://{account}:TOKEN@127.0.0.1:2260
     http://127.0.0.1:17891-17895
     socks5://user:pass@1.2.3.4:1080
     ```

2. Klik **"Tes Kecepatan"** untuk mengukur latensi nyata lewat pintu masuk layanan yang dipilih; bisa diurutkan per latensi atau "hanya yang bisa dipakai". Centang **"Lewati TUN sistem, koneksi langsung ke node"** agar tidak membentuk loop proxy ganda dengan Shadowrocket/Clash di perangkat. Di kanan, centang akun yang diikat massal dan opsional **"Ikutkan zona waktu default"**.
3. Akun juga bisa dipatok ke satu node tertentu di pool lewat **"Pengaturan Akun → Node tertentu dalam pool"**, atau mengaktifkan pindah otomatis saat node gagal di dalam pool. Dipadukan dengan template Resin `http://{account}:TOKEN@host:port` ([Resin](https://github.com/Resinat/Resin)), IP lengket bisa jalan tanpa mengelola port sama sekali.

#### Cara dua: proxy jalur depan global (proxy berantai dua lapis: jalur depan → IP landing)

1. Bila IP landing (mis. broadband rumah / IP residensial statis) perlu diakses lewat jalur transit cepat dan perangkat tidak ingin menyalakan proxy global sistem, centang **"Proxy Jalur Depan Global (dua lapis, tanpa proxy sistem perangkat)"** di atas **"Pool Proxy Router"**.
2. Pilih satu pool transit (atau node tertentu di pool) atau isi langsung alamat node depan (mis. `http://127.0.0.1:7890` / `socks5://...`); bila perlu centang **"Lewati TUN sistem, koneksi langsung ke node"**, lalu klik **"Simpan Jalur Depan"**.
3. Buka **"Pengaturan Akun"** akun terkait, centang **"Lewat jalur depan global (proxy berantai dua lapis: jalur depan → IP landing)"** — Kang-Muse otomatis membangun terowongan berantai "jalur depan → IP landing" di lokal.

<p align="center">
  <img src="docs/screenshots/desktop-v05-proxy-pool.png" alt="Pool proxy router & pengaturan jalur depan global dua lapis (langganan & node disamarkan)" width="84%" />
</p>

#### Cara tiga: satu akun mengikat multi-port Clash Verge (Windows / macOS)

1. **Tambah skrip ekstensi global**: buka **Clash Verge**, masuk halaman **"Langganan"**, cari **"Skrip Ekstensi Global"**, klik kanan → **"Edit File"**, lalu tulis skrip berikut:

   <p align="center">
     <img src="docs/screenshots/clash-verge-script.jpg" alt="Edit skrip ekstensi global Clash Verge via klik kanan" width="76%" />
   </p>

   ```js
   function main(config) {
     const count = 5;          // jumlah proxy, ubah sesuai kebutuhan
     const startPort = 17891;  // port awal, ubah sesuai kebutuhan
     const allNames = (config.proxies || []).map(p => p.name);

     const accGroups = [];
     const accListeners = [];
     for (let i = 1; i <= count; i++) {
       // Nama grup di Clash Verge (biarkan apa adanya agar cocok dengan tangkapan layar)
       const name = `Akun${i}Keluar`;
       accGroups.push({ name, type: "select", proxies: [...allNames] });
       accListeners.push({
         name: `acc${i}`,
         type: "http",
         port: startPort + i - 1,
         listen: "127.0.0.1",
         proxy: name,
       });
     }

     config["proxy-groups"] = [...accGroups, ...(config["proxy-groups"] || [])];
     config.listeners = [...(config.listeners || []), ...accListeners];
     return config;
   }
   ```

2. **Pilih node untuk tiap grup keluaran**: setelah skrip disimpan & diaktifkan, di halaman **"Proxy"** Clash Verge akan muncul grup kebijakan `Akun1Keluar`, `Akun2Keluar`, dst. — pilih node proxy yang berbeda untuk tiap grup.

   <p align="center">
     <img src="docs/screenshots/clash-verge-groups.jpg" alt="Pilih node berbeda untuk tiap grup kebijakan akun di Clash Verge" width="76%" />
   </p>

3. **Ikat port di Kang-Muse & uji**: buka **"Pengaturan Akun"** akun terkait, isi **"Proxy Mandiri (HTTP / SOCKS5)"** dengan alamat proxy lokal terkait (mis. `http://127.0.0.1:17891` s.d. `http://127.0.0.1:17895`), klik **"Tes Kecepatan & Cek IP"** untuk memverifikasi IP keluar; bisa juga dipadukan dengan **"Zona Waktu Kustom"** di bawahnya.

> **Catatan per platform**: Android dibatasi sistem sehingga belum mendukung proxy mandiri terpisah per akun di level bawah; macOS / iOS yang memakai Shadowrocket tidak bisa membagi per port — gunakan pool proxy "node langganan" bawaan atau klien sekelas Clash yang mendukung multi-`listeners`.

<p align="center">
  <img src="docs/screenshots/proxy-muse1.jpg" alt="Konfigurasi proxy mandiri Muse 1" width="240" />
  <img src="docs/screenshots/proxy-muse2.jpg" alt="Konfigurasi proxy mandiri Muse 2" width="240" />
  <img src="docs/screenshots/proxy-muse3.jpg" alt="Konfigurasi proxy mandiri Muse 3" width="240" />
</p>

### 5. Impor Cookie untuk login (solusi login Google OAuth yang tidak bisa di dalam aplikasi)

1. **Dua cara impor Cookie (Muse · Meta) — bedanya apa**:
   - **Hanya impor Cookie `muse.ai`** (mis. salin header `Cookie:` atau ekspor satu domain `muse.ai` saja): bisa **login normal untuk obrolan Muse, Space, dan sinkronisasi kuota**; tapi karena halaman `muse.ai` tidak mengembalikan email dan tidak ada kredensial `.meta.com`, **email tidak bisa dikenali otomatis** (menu "Akun Meta" di pengaturan Muse juga akan terlihat belum login). Akun tampil sebagai "akun sudah login"; bisa isi nama catatan saat menambah, atau klik **"Ganti Nama Manual"** di bawah kartu.
   - **Impor Cookie `muse.ai` + `meta.com` sekaligus (disarankan)**: selain bisa memakai Muse seperti biasa, aplikasi juga **otomatis mengenali & memperbarui email asli dari Pusat Akun Meta (`accountscenter.meta.com`)**, dan menu "Akun Meta" tetap dalam keadaan login.
2. **Cara ekspor Cookie multi-domain**: disarankan memakai ekstensi Chrome **Get cookies.txt LOCALLY**, klik **Export All Cookies** (atau di halaman `muse.ai` dan `accountscenter.meta.com` masing-masing klik **Copy** di kanan atas lalu gabungkan) untuk mendapatkan `cookies.txt` format Netscape atau array JSON, lalu tempel langsung. Aplikasi menyaring otomatis — hanya Cookie domain yang diizinkan layanan saat ini (`.muse.ai`, `.meta.com`, dst.) yang diimpor, jadi tidak perlu khawatir tercampur Cookie situs lain.
3. **Tempat impor**: klik **"+ Tambah"** di kanan atas kolom layanan, tempel di **"Impor Cookie (opsional)"**, lalu klik **"Buat & Buka"** untuk langsung masuk dalam keadaan login. Bisa juga di akun yang sudah ada, lewat **"Pengaturan Akun (ikon edit)"** → tempel → **"Impor Cookie"** untuk menimpa/memperbarui.

### 6. Sinkronisasi multi-perangkat terenkripsi (desktop ↔ iOS / Android)

1. **Atur cakupan sinkronisasi**: di atas panel sinkronisasi, buka **"Pilih Akun"** untuk mencentang akun yang ikut disinkronkan; centang juga **"Sertakan konfigurasi proxy akun saat sinkron / ekspor"** bila diperlukan (lintas perangkat: default mati).
2. **Kirim langsung LAN via pindai kode (default)**:
   - Perangkat pengirim: desktop klik **"Sinkronisasi"** (mobile: **"Saya → Sinkronisasi Multi-Perangkat Terenkripsi"**) → **"Aktifkan Berbagi"**. Sistem otomatis menyaring TUN/kartu virtual dan membuat kode QR (tutup otomatis setelah 3 menit atau maksimal 3 kali pengambilan).
   - Perangkat iOS / Android di LAN yang sama klik **"Pindai untuk Sinkron Langsung"** untuk mengambil, mendekripsi & menggabungkan (hanya tambah). Desktop juga bisa menempel string sinkronisasi `maam-sync://...` untuk mengambil langsung.
3. **Kanal relay Cloudflare terenkripsi (default mati, aktifkan bila perlu)**:
   - Lintas jaringan atau saat proxy menghalangi koneksi LAN langsung, centang di perangkat pengirim **"Aktifkan Kanal Relay Cloudflare Self-Hosted"** — **fork ini tidak punya relay default**: isi dulu alamat relay self-hosted dari `relay-worker/` (deploy dengan `wrangler deploy`, lalu isi alamatnya di pengaturan sinkronisasi).
   - Setiap sinkronisasi membuat kunci sekali pakai 256-bit di lokal untuk enkripsi `AES-256-GCM`; kunci hanya ada di bagian `#` kode QR / string sinkronisasi dan tidak pernah diunggah ke server; server menghapus ciphertext setelah 3 menit atau setelah batas pengambilan.
4. **Sinkronisasi cloud otomatis (WebDAV / Gist privat GitHub / Cloudflare self-hosted / HTTP kustom)**:
   - Pindah ke tab **"Sinkronisasi Cloud Otomatis"**, pilih backend penyimpanan privat (`WebDAV`, `GitHub Gist` — PAT dikosongkan = otomatis membuat Gist privat, `Cloudflare Worker` self-hosted slot persisten, atau HTTP kustom `GET/PUT` / S3/R2), lalu masukkan kata sandi enkripsi ujung-ke-ujung minimal 4 karakter untuk mengunggah/mengambil.
   - Di **"Sinkronisasi Otomatis Tanpa Rasa"** bisa menyalakan **tarik otomatis saat startup**, **kirim otomatis setelah akun login / impor Cookie**, **tarik otomatis saat kembali ke foreground / saat akun bermasalah**, dan **kirim berkala di latar** (digabung per stempel waktu login tiap akun agar data lama tidak menimpa yang baru). Mendukung kode QR konfigurasi `maam-cloud-cfg://` untuk mengikat perangkat lain sekali pindai.
5. **Berkas backup terenkripsi `.maam`**:
   - Pindah ke tab **"Berkas Backup Terenkripsi"**, atur kata sandi untuk mengekspor/mengimpor paket `.maam`; saat disimpan, data digabung dengan prinsip hanya tambah — data yang sudah ada di perangkat penerima tetap dipertahankan.

---

## Pratinjau antarmuka

### Desktop (v0.5, info sensitif disamarkan)

<p align="center">
  <img src="docs/screenshots/desktop-v05-overview.png" alt="Antarmuka utama desktop v0.5: tata letak tiga kolom gaya WeChat, daftar semua platform & baris kuota ringkas" width="90%" />
</p>

<p align="center">
  <img src="docs/screenshots/desktop-v05-settings-general.png" alt="Pengaturan desktop: bahasa, font & zoom, tray, persetujuan otomatis & kanal protokol" width="49%" />
  <img src="docs/screenshots/desktop-v05-settings-notify.png" alt="Pengaturan desktop: notifikasi & nada, interval keep-alive & pintasan" width="49%" />
</p>

<p align="center">
  <img src="docs/screenshots/desktop-v05-proxy-pool.png" alt="Pool proxy router: parsing node langganan & jalur depan global dua lapis" width="49%" />
  <img src="docs/screenshots/desktop-v05-cue-roles.png" alt="Bilah multi-peran Cue: sinkronisasi Agent resmi & peran kustom dengan sesi terpisah" width="49%" />
</p>

### Grup & impor login (desktop)

<p align="center">
  <img src="docs/screenshots/desktop-group-chat.png" alt="Kolaborasi grup multi-akun (estafet A2A & Agent eksternal)" width="49%" />
  <img src="docs/screenshots/desktop-cookie-import.png" alt="Tambah akun dengan impor Cookie langsung" width="49%" />
</p>

### macOS

<p align="center">
  <img src="docs/screenshots/macos-muse.png" alt="macOS: manajemen multi-akun Muse & sinkronisasi kuota" width="49%" />
  <img src="docs/screenshots/macos-hark.png" alt="macOS: akun Hark & kuota ganda" width="49%" />
</p>

### Windows

<p align="center">
  <img src="docs/screenshots/windows-muse.png" alt="Windows: manajemen multi-akun Muse & sinkronisasi kuota" width="49%" />
  <img src="docs/screenshots/windows-hark.png" alt="Windows: akun Hark & kuota ganda" width="49%" />
</p>

### Android

<p align="center">
  <img src="docs/screenshots/android-muse-accounts.png" alt="Android: multi-akun Muse & kuota" width="210" />
  <img src="docs/screenshots/android-hark-accounts.png" alt="Android: akun Hark & kuota ganda" width="210" />
  <img src="docs/screenshots/android-muse-chat.png" alt="Android: antarmuka obrolan dengan isolasi sesi mandiri" width="210" />
  <img src="docs/screenshots/android-update-modal.png" alt="Android: cek update dalam aplikasi" width="210" />
</p>

---

## Unduh & pasang

Unduh paket instalasi per platform di [GitHub Releases Kang-Muse](https://github.com/aindranto/Kang-Muse/releases):

| Platform | Berkas | Arsitektur / syarat sistem |
| --- | --- | --- |
| macOS | `account-manager-macos-universal.dmg` | Apple Silicon & Intel (macOS 14.0+) |
| Windows | `account-manager-windows-x64-setup.exe` | x64 (Windows 10 / 11) |
| Android | `account-manager-android-universal-release.apk` | ABI universal (Android 7.0+) |
| iOS | `account-manager-ios-unsigned.ipa` | arm64 tanpa tanda tangan (iOS 17.0+, perlu self-sign) |

> `account-manager-macos-universal.app.tar.gz` hanya dipakai untuk update otomatis dalam aplikasi di macOS; instalasi pertama unduh berkas `.dmg`.
>
> **Catatan nama berkas saat ini:** nama berkas paket hasil build masih memakai pola upstream (`account-manager-*`), tetapi nama aplikasi di dalamnya sudah **Kang-Muse** (nama produk di `src-tauri/tauri.conf.json` sudah diganti di working tree ini; berkas `.app` di dalam DMG adalah `Kang-Muse.app`). Perintah di bawah memakai nama berkas yang sebenarnya agar bisa langsung dijalankan.

### macOS

1. **Seret ke folder Aplikasi**: buka `account-manager-macos-universal.dmg`, lalu **wajib** seret ikon aplikasi ke `/Applications` sebelum dijalankan. Jangan dijalankan langsung dari dalam DMG — update dalam aplikasi tidak bisa menimpa berkas dan hanya akan membuka folder hasil ekstrak untuk diganti manual.
2. **Peringatan "aplikasi rusak, tidak bisa dibuka" atau "pengembang tidak dapat diverifikasi"**:
   - Aplikasi belum ditandatangani dengan sertifikat pengembang berbayar Apple (tanpa notarization), sehingga Gatekeeper macOS memberi atribut karantina `com.apple.quarantine` pada aplikasi hasil unduhan browser dan memunculkan peringatan "rusak".
   - **Solusi satu (disarankan — hapus atribut karantina lewat Terminal)**:

     ```bash
     xattr -rd com.apple.quarantine /Applications/Kang-Muse.app
     ```

     Bila muncul error izin, pakai:

     ```bash
     sudo xattr -rd com.apple.quarantine /Applications/Kang-Muse.app
     ```

   - **Solusi dua (izinkan lewat Pengaturan Sistem)**: klik "Batal" dulu, lalu buka **"Pengaturan Sistem → Privasi & Keamanan"**, cari peringatan yang diblokir di bagian bawah halaman dan klik **"Tetap Buka"**.
   - Bila membuka `.dmg` langsung juga muncul peringatan, jalankan dulu di Terminal: `xattr -d com.apple.quarantine ~/Downloads/account-manager-macos-universal.dmg`.
3. **Data tersimpan**: konfigurasi akun ada di `~/Library/Application Support/com.ldjx.accountmanager/`, status login web ada di `WKWebsiteDataStore` sistem. Instalasi timpa atau update dalam aplikasi tidak akan menghilangkan akun yang sudah login.

### Windows

1. **Peringatan SmartScreen ("Windows melindungi PC Anda")**:
   - Paket instalasi belum ditandatangani sertifikat kode EV/OV berbayar, sehingga Microsoft Defender SmartScreen bisa memunculkan peringatan saat pertama menjalankan `account-manager-windows-x64-setup.exe`.
   - Klik **"Info selengkapnya"** di jendela peringatan, lalu klik **"Tetap jalankan"**.
2. **Antivirus salah deteksi & verifikasi hash**:
   - Bila antivirus memblokir, cocokkan hash di halaman Release (`latest.json` → `platforms.windows.sha256`) dengan berkas lokal sebelum mengizinkan:

     ```powershell
     Get-FileHash .\account-manager-windows-x64-setup.exe -Algorithm SHA256
     ```

3. **Dependensi WebView2**:
   - Membutuhkan Microsoft Edge WebView2 Runtime bawaan sistem. Windows 11 umumnya sudah membawa; sebagian Windows 10 versi ringkas/lama yang menampilkan layar kosong atau gagal start perlu menginstal **"penginstal mandiri evergreen (x64)"** dari [halaman unduh resmi Microsoft Edge WebView2](https://developer.microsoft.com/microsoft-edge/webview2/).
4. **Izin instalasi & data tersimpan**:
   - Instalasi ke direktori yang dilindungi sistem butuh otorisasi UAC. Konfigurasi akun & direktori data WebView2 tiap akun tersimpan di `%APPDATA%\com.ldjx.accountmanager\`; instalasi timpa atau update dalam aplikasi tidak menghapus status login.

### Android

1. **Izinkan instalasi dari sumber tak dikenal**: saat pertama memasang `.apk` dan saat update dalam aplikasi, sistem meminta izin "Izinkan instalasi aplikasi dari sumber tak dikenal" — izinkan, lalu kembali untuk memanggil installer sistem dan menimpa versi lama.
2. **Syarat kernel WebView**: isolasi multi-akun bergantung pada kemampuan `MULTI_PROFILE` di Android System WebView; bila muncul peringatan tidak didukung, perbarui Android System WebView (atau Chrome) lewat toko aplikasi / pembaruan sistem.
3. **Konsistensi tanda tangan**: semua APK Release ditandatangani dengan kunci rilis tetap yang sama, sehingga bisa langsung menimpa versi lama dan status login multi-akun tetap utuh.

### iOS

1. **Instalasi self-sign**: `account-manager-ios-unsigned.ipa` adalah build tanpa tanda tangan — pasang dengan **Sideloadly / SideStore / AltStore** memakai Apple ID pribadi (butuh iOS 17.0+).
2. **Percayai sertifikat saat pertama dibuka**: bila muncul "Pengembang Tidak Tepercaya", buka **"Pengaturan → Umum → VPN & Manajemen Perangkat"** dan percayai sertifikat pengembang terkait (iOS 16+: bila diminta mengaktifkan Mode Pengembang, buka **"Pengaturan → Privasi & Keamanan → Mode Pengembang"**, nyalakan, lalu restart).
3. **Perpanjangan 7 hari & data tersimpan**: tanda tangan Apple ID pribadi gratis berlaku 7 hari; sebelum kedaluwarsa, tanda tangani ulang di tempat dengan tool & akun yang sama agar data akun lokal tetap tersimpan (SideStore bisa memperpanjang nirkabel).
4. **Izin**: saat memakai sinkronisasi pindai kode, izinkan popup sistem untuk **"Kamera"** dan **"Jaringan Lokal"**.

---

## Update dalam aplikasi & rilis (untuk maintainer)

- **Cek update di aplikasi**: desktop klik tombol "Update" di bawah kolom kiri; mobile lewat **"Saya → Cek Update"**. Bisa unduh & pasang sekali klik dengan verifikasi hash (iOS dialihkan ke halaman rilis untuk mengunduh IPA terbaru). Aplikasi juga diam-diam mengecek sekali saat startup dan menampilkan titik merah bila ada versi baru.
- **Merilis versi baru**:
  1. Perbarui nomor versi di `package.json`, `package-lock.json`, `src-tauri/Cargo.toml`, `src-tauri/Cargo.lock`, dan `src-tauri/tauri.conf.json` — dan catat perubahan di `CHANGELOG-FORK.md`.
  2. Commit lalu push tag `v*` (mis. `v0.5.1-agung.3`). GitHub Actions otomatis mengompilasi paket empat platform (macOS / Windows / Android / iOS), membuat `latest.json`, dan membuat Release:

     ```bash
     git tag v0.5.1-agung.3
     git push origin v0.5.1-agung.3
     ```

---

## Pengembangan lokal

Syarat: Node.js 22+, Rust 1.85+; build Android butuh Android SDK & NDK 26+; build iOS butuh Xcode di macOS.

```bash
npm ci
npm run tauri -- dev
npm run tauri -- build
bash scripts/build-ios-ipa.sh
cd relay-worker && npx wrangler deploy
```

---

## Keamanan & keterbatasan — baca dulu

- **Akun tersimpan belum terenkripsi di disk.** `accounts.json` dilindungi izin owner-only (0600) dan ada peringatan startup bila izinnya longgar, tetapi isinya — termasuk cookie/token login — **belum terenkripsi at-rest**. Jangan bagikan berkas konfigurasi, dan kunci perangkatmu. Enkripsi at-rest adalah pekerjaan lanjutan, bukan janji versi ini.
- **Approval gate menyala, persetujuan otomatis mati.** Semua permintaan izin tool harus disetujui manual; operasi berbahaya (hapus, hapus akun, keluar, pembayaran, ganti kata sandi) diblokir otomatis. Jangan aktifkan persetujuan otomatis.
- **Tidak ada relay sinkronisasi bawaan.** Sinkronisasi relay hanya jalan dengan relay self-hosted yang kamu isi sendiri; server relay hanya menyimpan ciphertext sementara (maksimal 3 menit / sampai diambil).
- **Login memakai akun pribadimu di layanan pihak ketiga.** Kang-Muse bukan aplikasi resmi Muse, Hark, Cue, Doubao, atau OpenAI. Cookie/token login tersimpan di container WebView terisolasi per akun di perangkatmu; jangan bagikan berkas konfigurasi atau backup `.maam` beserta kata sandinya.
- **Data sensitif di tangkapan layar.** Semua tangkapan layar di repo ini sudah disamarkan; bila kamu mengirim tangkapan layar sendiri untuk laporan bug, samarkan dulu email, token, dan kuota akunmu.

---

## Referensi & atribusi

- **Upstream:** [ldjx7/multi-agent-account-manager](https://github.com/ldjx7/multi-agent-account-manager) ("叠号") — seluruh kode asli, nama produk upstream, dan arsitektur Tauri 2 + isolasi WebView per akun adalah karya **ldjx7** dan kontributor upstream. Kang-Muse adalah fork yang diubah untuk pengguna Indonesia dan tidak mengklaim kepemilikan atas kode upstream. Lisensi: [Apache-2.0](LICENSE) (tidak diubah).
- [qybaihe/botark](https://github.com/qybaihe/botark): referensi ide workbench kanal protokol native — dipakai untuk menyempurnakan kanal Muse (Noise + Protobuf), kirim-terima sesi native Hark, dan balasan protokol media kaya.
- [Resinat/Resin](https://github.com/Resinat/Resin): referensi routing lengket (Sticky Session) gateway pool proxy & pemisahan sesi `{account}` — dipakai untuk membangun pool proxy router bawaan & pindah otomatis saat node gagal.
- Proyek ini tergabung dan berterima kasih kepada komunitas open-source [LINUX DO](https://linux.do/), dan dirilis di bawah lisensi [Apache-2.0](LICENSE).
