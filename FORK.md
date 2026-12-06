# FORK — maam-agung

Fork lokal dari **ldjx7/multi-agent-account-manager v0.5.1**
(commit upstream `34a2769`), dibuat **2026-12-06**.

- Versi fork: **v0.5.1-agung.3** (lihat `CHANGELOG-FORK.md`)
- Lisensi: Apache-2.0 (file `LICENSE` asli dipertahankan; kredit upstream
  di `NOTICE-FORK.md`)
- Status: **agung.1 dan agung.2 sudah di GitHub**
  ([aindranto/Kang-Muse](https://github.com/aindranto/Kang-Muse),
  commit `2e8a387` + `cfaaf2`); **agung.3 commit lokal saja, belum
  di-push.** Branch `main` di GitHub sudah diprotect (wajib PR), jadi
  publish agung.3 nanti lewat browser/PR setelah Agung review. Remote
  lokal yang ada hanya `upstream` (read-only, URL upstream); tidak ada
  remote `origin` — push selama ini dilakukan lewat browser (Codespace)
  sebagai `aindranto`, tanpa token di chat.

## Kenapa fork ini dibuat

Agung memakai Muse untuk kerja tim konten (FB Pro, Drama AI) dengan 7 akun
dalam satu grup, mode diskusi maks 3 ronde, dan approval gate. Upstream
adalah implementasi publik terdekat dari ide itu, tapi:

- relay sync default-nya mengarah ke server pihak ketiga milik upstream
  (dihapus di fork ini — alamat lama: `sync.ldjx7.qzz.io`, dicatat di sini
  hanya sebagai catatan penghapusan);
- tidak ada batas ronde diskusi;
- tidak ada audit log approval;
- tidak ada preset tim Agung.

## Patch yang sudah dikerjakan (Fase 1)

### 1. Keamanan — relay default dihapus
- `src-tauri/src/sync_bundle.rs`: `OFFICIAL_RELAY_URL` default menjadi
  string kosong (sebelumnya relay upstream). `official_relay_url()`
  mengembalikan `None` bila kosong.
- `normalize_relay_base_url("")` sekarang menolak dengan pesan
  Indonesia + Inggris: relay pihak ketiga belum diisi, isi manual alamat
  relay self-hosted (`relay-worker/`); data sync tetap terenkripsi E2E
  (AES-256-GCM).
- `relay-worker/wrangler.toml`: route domain upstream diganti placeholder
  `sync.YOUR-DOMAIN.example` — wajib diganti domain sendiri sebelum deploy.
- `README.md` (bagian sync) + teks UI di `src/main.ts` diperbarui:
  tidak ada lagi "relay default / situs resmi upstream".
- Verifikasi: `grep -r "sync.ldjx7.qzz.io"` di seluruh fork = **0 hasil**
  (kecuali dokumen ini dan `CHANGELOG-FORK.md` sebagai catatan penghapusan).
- Test baru: `sync_bundle::tests::fork_no_default_third_party_relay`.

### 2. Keamanan — accounts.json di disk
- `src-tauri/src/storage.rs` — `save_store_atomic()`: file sementara dan
  hasil akhir di-set permission **0600** (owner-only, Unix).
- `load_or_migrate_store()`: bila `accounts.json` bisa dibaca grup/lain,
  startup menampilkan warning (`startup_notice`) berisi saran `chmod 600`.
- Format file **tidak diubah** — data lama tetap bisa dibaca/migrasi.
- KETERBATASAN (jujur): file ini **belum terenkripsi at-rest**.
  Lihat `SECURITY.md` — enkripsi passphrase / OS keychain direncanakan
  di fase berikutnya.
- Test baru: `fork_save_store_atomic_sets_owner_only_permissions`
  (Unix) di `storage.rs`.

### 3. Keamanan — audit log approval + setting distribusi
- `src-tauri/src/session_manager.rs`:
  - `approvals.log` (append-only, satu baris JSON per keputusan) di
    direktori data app. Dicatat: timestamp, provider, jenis aksi,
    keputusan, sumber (`auto` / `manual` / `manual_required`),
    `approval_id` (opaque). TIDAK dicatat: isi pesan, cookie, token,
    atau secret apa pun.
  - `auto_resolve_protocol_approvals()` menerima direktori audit dan
    mencatat setiap auto-approve SUKSES maupun setiap pengembalian ke
    manual (auto-approve mati / batas 6 tercapai / aksi berbahaya).
  - `resolve_direct_approval()` (keputusan manual pengguna) dicatat
    dengan sumber `manual`.
  - `MAX_PROTOCOL_AUTO_APPROVALS = 6` dan default `auto_approve: false`
    TIDAK diubah.
- Setting baru `AppSettings.require_approval_for_distribution`
  (default **true**, `storage.rs`): ekspor `.maam` dan berbagi sync
  (LAN) tidak pernah di-auto-approve; pemanggilan dari UI dicatat
  sebagai approval manual di `approvals.log`.
- TODO (Fase 2): dialog konfirmasi kedua di UI sebelum ekspor, dan
  enforcement yang sama untuk distribusi ke Telegram/FB/IG/Threads
  saat fitur itu ada (saat ini fitur distribusi itu belum ada).

### 4. Fitur — diskusi maks 3 ronde
- `src-tauri/src/storage.rs` — `GroupChatRecord` mendapat field baru:
  `max_rounds` (default **3**, clamp 1–5), `current_round` (0),
  `last_conclusion` (""). Migrasi file lama: tanpa `maxRounds` → 3.
  Helper: `default_max_rounds()`, `clamp_max_rounds()`,
  `discussion_round_allowed(current, max)`.
- `src-tauri/src/session_manager.rs` — `send_group_message()`:
  satu pesan grup = satu ronde, hanya untuk mode **Review** dan **A2A**
  (Parallel adalah satu pass per pesan, tidak dihitung).
  Bila `current_round >= max_rounds`, diskusi dihentikan: pesan sistem
  `"Diskusi dihentikan di ronde 3 — butuh persetujuan Agung untuk lanjut."`
  ditampilkan + kesimpulan ronde terakhir disimpan ke `last_conclusion`.
  Pesan stop tidak diduplikasi bila sudah menjadi pesan terakhir.
- `update_group_workflow()` + command Tauri + UI kini menerima
  `max_rounds`; `reset_group_discussion_rounds()` (command baru) mereset
  ronde ke 0 setelah persetujuan Agung — TODO UI: tombol
  "Lanjut dengan persetujuan Agung" (belum ada tombolnya).
- Test baru (logika): `fork_max_rounds_defaults_to_3_clamps_1_to_5_and_blocks_round_4`
  di `storage.rs` + assert di test `session_manager.rs` — membuktikan
  ronde ke-4 ditolak (`discussion_round_allowed(3, 3) == false`).
  Catatan jujur: test ini menguji fungsi logika + migrasi, BUKAN
  end-to-end kirim pesan grup (itu butuh WebView/protocol live).

### 5. Fitur — preset tim Agung
- `src/main.ts`: `AGUNG_TEAM_PRESET` — "Tim Agung — One Piece":
  Luffy (Admin 1), Zorro, Nami, Usopp, Robin (Admin 2), Brook, Jinbei;
  jobdesk default Editor FB Pro / Editor Drama AI; mode Review;
  maks 3 ronde; approval gate menyala.
- Tombol "Pakai preset: Tim Agung — One Piece" di modal buat grup —
  mengisi nama grup dengan nama preset.
- **Template saja**: tidak membuat akun Muse sungguhan, tidak menyimpan
  credential. Anggota grup tetap harus dipilih dari akun yang sudah login.

### 6. Dokumen + CI
- Baru: `NOTICE-FORK.md`, `SECURITY.md`, `FORK.md` (file ini),
  `CHANGELOG-FORK.md`.
- Baru: `.github/workflows/ci.yml` (checkout, `npm ci`,
  `npx tsc --noEmit`, `cargo check`, `cargo audit` bila tersedia,
  CodeQL) + `.github/dependabot.yml`.
- **Status CI: BELUM DIJALANKAN di GitHub Actions** (butuh push fork).
  Lihat bagian "Verifikasi" di bawah untuk hasil cek lokal.

### 7. Bahasa Indonesia saja + perbaikan UI (v0.5.1-agung.2)

- Baru `src/locales/id.ts` (1.047 string): seluruh UI Mandarin →
  Bahasa Indonesia; `src/i18n.ts` hanya `"id"`; pemilih bahasa dihapus
  (label statis "Bahasa Indonesia"); judul "Kang-Muse · Manajer Akun AI".
- `@semua` dikenali sebagai @all (frontend + parser Rust).
- Preset skill grup di-Indonesia-kan isinya (sebelumnya memerintah
  jawaban Bahasa Mandarin); preset Tim Agung tidak berubah isinya.
- CSS: tombol/input min-height 44px di layar sentuh (ramah HP Android).
- Sisa Mandarin: nilai `id.ts` 0 karakter; pesan error backend Rust
  (±2.094 baris) masih Mandarin — gelombang berikutnya. Detail +
  contoh sebelum/sesudah di `CHANGELOG-FORK.md`.

### 8. Bersihkan sisa Mandarin, termasuk README (v0.5.1-agung.3)

- Total karakter CJK repo (teks): 56.482 → 33.486; backend Rust
  (`src-tauri/src/*.rs`): 19.623 → 4.293.
- `session_manager.rs` 10.135 → 3.339 (pesan error/notifikasi/approval
  + template prompt diskusi grup); `sync_bundle.rs` 1.927 → 19;
  `lib.rs` 1.245 → 0; file protokol 2.474 → 601; plugin native
  Android/iOS 103 string diterjemahkan (error + kamera + installer);
  `README.md` 36 → 4 karakter (hanya nama upstream "叠号" ×2).
- Perbaikan nyata saat verifikasi: sanitizer kesimpulan ronde kini
  menerima penanda lama Mandarin dan baru Indonesia; placeholder kuota
  diselaraskan di semua produsen (Rust + blob JS native) dan comparator
  tetap menerima placeholder lama; 4 baris string Rust rusak (kutip
  `"` polos ganti 「」) diperbaiki jadi “…”;
  regex deteksi error `main.ts` ditambah kata kunci Indonesia.
- Yang dipertahankan sengaja: key string sumber `id.ts`/`en.ts`/
  `i18n.ts`, regex/deteksi Mandarin dari backend & halaman web,
  string yang dicocokkan frontend, nama provider/protokol, data test,
  screenshot PNG. Detail + hitungan per file di `CHANGELOG-FORK.md`.

## Verifikasi (lokal, 2026-12-06)

- `git log -1` sumber: `34a2769 release: v0.5.1 …` (terverifikasi sebelum copy).
- `grep -r "sync.ldjx7.qzz.io"` di fork: **0 hasil** (kecuali dokumen ini
  dan `CHANGELOG-FORK.md` sebagai catatan penghapusan).
- `grep maxRounds` / `max_rounds`: ada di `storage.rs`,
  `session_manager.rs`, `lib.rs`, `types.ts`, `main.ts`.
- `cargo check --lib`: lihat `CHANGELOG-FORK.md` bagian Verifikasi —
  hasil apa adanya (toolchain Rust 1.85 dipasang di VM khusus untuk cek
  ini; di VM awalnya tidak ada cargo).
- `npx tsc --noEmit`: lihat `CHANGELOG-FORK.md` bagian Verifikasi.
- Test Rust baru belum bisa dijalankan penuh di VM ini tanpa `cargo test`
  (butuh build Tauri lengkap); test ditulis sebagai unit test standar
  (`cargo test -p multi-agent-account-manager`) dan harus dijalankan di CI
  setelah push.

## Yang TIDAK dikerjakan (Fase 2, bukan Fase 1)

- Enkripsi at-rest penuh `accounts.json` (passphrase / OS keychain).
- Google Drive read-only (cek folder produksi).
- Distribusi ke Telegram / FB / IG / Threads (termasuk dialog konfirmasi
  kedua untuk distribusi).
- Tombol UI "Lanjut dengan persetujuan Agung" (command backend sudah ada).
- Jalur protokol Muse native (Noise/Protobuf) — fork ini tetap memakai
  WebView + fallback upstream; tidak ada perubahan protokol.
- Instalasi / registrasi REA MCP server (skill REA sudah terinstall
  terpisah di `~/workspace/custom-skills/`, bukan bagian repo ini).

## Yang dibutuhkan dari Agung untuk push ke GitHub

1. **Username GitHub** Agung.
2. **Nama repo privat** yang diinginkan (misal `maam-agung`).
3. **Izin koneksi GitHub** di Muse (lewat flow koneksi resmi).
4. Setelah itu: buat repo privat kosong di GitHub → tambahkan sebagai
   `origin` di fork ini → `git push -u origin main` → tag
   `v0.5.1-agung.1` bila mau memicu release build.

**Jangan kirim token / password GitHub di chat.** Token tidak pernah
dibutuhkan di chat untuk langkah ini.
