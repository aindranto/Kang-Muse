# NOTICE — Fork maam-agung

Proyek ini adalah **fork** dari:

- Upstream: [ldjx7/multi-agent-account-manager](https://github.com/ldjx7/multi-agent-account-manager)
- Versi upstream: **v0.5.1**, commit `34a2769` ("release: v0.5.1 …")
- Lisensi upstream: **Apache License 2.0** — lihat file `LICENSE` (tidak diubah).
- Tanggal fork: **2026-12-06**
- Fork oleh: Agung (pengguna Muse pribadi, repo privat — belum di-push ke GitHub
  saat fork ini dibuat; lihat `FORK.md` untuk status push).

## Kredit

Seluruh kode asli, nama "叠号", dan arsitektur Tauri 2 + isolasi WebView
per akun adalah karya **ldjx7** dan kontributor upstream. Fork ini
mempertahankan atribusi tersebut dan tidak mengklaim kepemilikan atas kode
upstream.

## Yang diubah fork ini

Ringkasan perubahan ada di `FORK.md` dan `CHANGELOG-FORK.md`
(versi fork: **v0.5.1-agung.1**). Intinya:

1. Relay sync default milik upstream **dihapus** — tidak ada lagi relay
   pihak ketiga bawaan; pengguna wajib mengisi alamat relay self-hosted
   sendiri (`relay-worker/`).
2. `accounts.json` ditulis dengan permission owner-only (0600, Unix) +
   warning startup bila permission longgar.
3. Audit log approval append-only (`approvals.log`).
4. Batas diskusi grup maks **3 ronde** (default, 1–5) + preset tim
   "Tim Agung — One Piece" (template saja, tanpa akun/credential sungguhan).
5. `SECURITY.md`, `FORK.md`, `CHANGELOG-FORK.md`, dan CI baru.

## Lisensi perubahan fork

Perubahan fork ini juga dirilis di bawah **Apache License 2.0** (sama
seperti upstream), kecuali dinyatakan lain di file yang bersangkutan.
