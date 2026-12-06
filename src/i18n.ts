import { indonesian } from "./locales/id";

export type AppLanguage = "id";

const LANGUAGE_STORAGE_KEY = "maam_language";
const translations: Readonly<Record<string, string>> = indonesian;

// Kang-Muse: Bahasa Indonesia saja. Pilihan bahasa lama yang
// tersimpan di perangkat diabaikan dan ditimpa ke "id".
function loadLanguage(): AppLanguage {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, "id");
  } catch {
  }
  return "id";
}

let language = loadLanguage();
document.documentElement.lang = language;
document.title = "Kang-Muse · Manajer Akun AI";

export function getLanguage(): AppLanguage {
  return language;
}

export function setLanguage(next: AppLanguage): void {
  language = next;
  document.documentElement.lang = next;
  document.title = "Kang-Muse · Manajer Akun AI";
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
  } catch {
  }
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type MessageValue = string | number | boolean | null | undefined;

function interpolate(message: string, values: MessageValue[]): string {
  if (values.length === 0) return message;
  return message.replace(/\{(\d+)\}/g, (placeholder, index) =>
    Number(index) < values.length ? String(values[Number(index)]) : placeholder
  );
}

export function t(source: string, ...values: MessageValue[]): string {
  const message = Object.hasOwn(translations, source) ? translations[source] : source;
  return interpolate(message, values);
}

export function tHtml(source: string, ...values: MessageValue[]): string {
  const message = Object.hasOwn(translations, source) ? escapeHtml(translations[source]) : source;
  return interpolate(message, values);
}

const CJK_RE = /[\u4e00-\u9fff]/;

const BACKEND_EXACT_ID: Readonly<Record<string, string>> = {
  "每日上限": "Batas harian",
  "每月上限": "Batas bulanan",
  "周限额": "Batas mingguan",
  "5小时限额": "Batas 5 jam",
  "5小时": "5 jam",
  "每日": "Harian",
  "月上限": "Bulanan",
  "额外": "Tambahan",
  "额外的使用额度": "Kuota pemakaian tambahan",
  "额外额度": "Kuota tambahan",
  "基础额度": "Kuota dasar",
  "免费额度": "Kuota gratis",
  "订阅版": "Berlangganan",
  "赠送版": "Bonus",
  "免费版": "Gratis",
  "无限额度": "Tanpa batas",
  "额度充足": "Kuota cukup",
  "额度偏低": "Kuota rendah",
  "额度已用尽": "Kuota habis",
  "已用尽": "Habis",
  "已满": "Penuh",
  "用尽": "Habis",
  "已限额": "Dibatasi",
  "从不过期": "Tidak pernah kedaluwarsa",
  "正在同步额度…": "Menyinkronkan kuota…",
  "协议已连接": "Terhubung",
  "Dot 已连接": "Dot terhubung",
  "ChatGPT Dot 原生通道": "Protokol ChatGPT Dot",
  "ChatGPT 订阅": "Paket ChatGPT",
  "Hark 额度": "Kuota Hark",
  "Hark 用量": "Pemakaian Hark",
  "小豆额度": "Kuota Xiaodou",
  "即将重置": "Segera direset",
  "Credits 可用": "Kredit tersedia",
  "Credits 无限": "Kredit tanpa batas",
  "正常": "Normal",
  "可用": "Tersedia",
  "套餐": "Paket",
  "今日": "Hari ini",
  "周": "Mingguan",
  "云端连接测试通过": "Koneksi cloud terverifikasi",
  "WebDAV 连接测试通过": "Koneksi WebDAV terverifikasi",
  "已手动加密上传至云端": "Terenkripsi & terunggah ke cloud",
  "已从云端拉取并合并": "Diunduh dan digabung dari cloud",
  "自动静默同步完成": "Sinkronisasi otomatis selesai",
  "登录态变更已自动同步至云端": "Perubahan sesi tersinkron ke cloud",
  "自动同步已关闭": "Sinkronisasi otomatis nonaktif",
  "云端尚无备份，变更后将自动创建": "Belum ada cadangan cloud; akan dibuat setelah ada perubahan",
  "Cue 登录成功，已接入原生协议通道": "Cue masuk lewat protokol langsung",
  "Hark Google 登录成功，正在打开账号…": "Masuk Google Hark berhasil. Membuka akun…",
  "已同步 ChatGPT Dot 协议状态与额度信息": "Status & kuota ChatGPT Dot tersinkron",
  "已同步 Hark 轻量协议状态与额度": "Status & kuota Hark tersinkron",
  "已同步 Muse 轻量协议状态与额度": "Status & kuota Muse tersinkron",
  "已同步小豆协议状态与额度": "Status & kuota Xiaodou tersinkron",
  "已通过 Cookie 更新账号登录态并刷新页面": "Sesi diperbarui lewat Cookie dan halaman dimuat ulang",
  "已通过 Cookie 更新账号登录态，点击账号即可加载": "Sesi diperbarui lewat Cookie. Klik akun untuk memuat",
  "已通过 Cookie 更新账号登录态，点击账号即可进入": "Sesi diperbarui lewat Cookie. Klik akun untuk membuka",
  "已通过 Cookie 添加一个账号": "Akun ditambahkan lewat Cookie",
  "已保存并启用全局前置线路中转代理": "Proxy relay global disimpan & diaktifkan",
  "已关闭全局前置线路中转代理": "Proxy relay global dinonaktifkan",
  "已开启协议抓包诊断：请在账号页面触发一次授权点击或文件上传，再到设置中导出抓包": "Diagnosis paket diaktifkan. Picu klik otorisasi atau unggahan di halaman akun, lalu ekspor dari Pengaturan.",
  "已关闭协议抓包诊断": "Diagnosis paket dinonaktifkan",
  "已在应用内打开 Google 授权弹窗，完成授权后将自动返回…": "Popup masuk Google dibuka. Akan kembali otomatis setelah selesai…",
  "已在系统浏览器打开 Google 授权页；完成授权后本页连接器状态会自动同步（如回调页提示登录，请在系统浏览器登录同一 Muse 账号）": "Masuk Google dibuka di browser sistem. Masuk ke akun Muse yang sama agar tersinkron otomatis.",
  "Google OAuth 按政策禁止内嵌 WebView，请使用邮箱、手机号登录，或点击账号设置使用「导入 Cookie」载入系统浏览器登录态": "Google OAuth memblokir WebView tertanam. Masuk dengan email/telepon atau impor Cookie di Pengaturan Akun.",
  "Google OAuth 按政策需使用系统浏览器，请使用邮箱/手机号登录，或在账号设置中通过「导入 Cookie」载入登录态": "Google OAuth butuh browser sistem. Masuk dengan email/telepon atau impor Cookie di Pengaturan Akun.",
  "OpenAI 浏览器授权等待超时（10 分钟），可重新点击登录": "Waktu masuk browser OpenAI habis (10 mnt). Coba masuk lagi.",
  "该账号正在清理本地资料，请稍后重试或重新创建": "Data lokal akun masih dibersihkan. Coba lagi sebentar lagi atau buat ulang.",
  "账号归属核对失败，已回到管理页": "Pemeriksaan kepemilikan akun gagal; kembali ke pengelola.",
  "上次已提交账号的系统 Profile 已丢失，已停留在管理页": "Profil sistem akun tersimpan hilang; tetap di pengelola.",
  "上次已提交账号的 Windows WebView2 资料目录缺失，已停留在管理页": "Folder profil WebView2 Windows tersimpan hilang; tetap di pengelola.",
  "上次记录的账号键不存在或已清理，已回到管理页": "Akun aktif terakhir sudah tidak ada; kembali ke pengelola.",
  "HTTP 端点认证失败（401/403），请检查认证头与令牌": "Autentikasi endpoint HTTP gagal (401/403). Periksa header autentikasi & token.",
  "HTTP 端点认证失败（401/403）": "Autentikasi endpoint HTTP gagal (401/403)",
  "远端尚无备份文件（404）": "Tidak ada file cadangan remote (404)",
  "远端 HTTP 备份内容为空": "Cadangan HTTP remote kosong",
  "远端 HTTP 备份体积超出限制": "Ukuran cadangan HTTP remote melebihi batas",
  "HTTP 同步端点连接成功，已检测到远端加密备份": "Endpoint sinkronisasi HTTP terhubung; cadangan terenkripsi remote ditemukan",
  "HTTP 同步端点连通（远端尚无备份，可点击上传创建）": "Endpoint sinkronisasi HTTP terjangkau (belum ada cadangan; klik unggah untuk membuat)",
  "Cloudflare 槽位访问口令不匹配（401/403）": "Token akses slot Cloudflare tidak cocok (401/403)",
  "Cloudflare 槽位尚无备份文件（404）": "Tidak ada cadangan di slot Cloudflare (404)",
  "Cloudflare 槽位内容为空": "Isi slot Cloudflare kosong",
  "Cloudflare 槽位体积超出限制": "Muatan slot Cloudflare melebihi batas",
  "同步包超过 Cloudflare Worker 大小上限": "Paket sinkronisasi melebihi batas ukuran Cloudflare Worker",
  "GitHub Token 无效或缺少 gist 权限": "Token GitHub tidak valid atau tanpa izin gist",
  "GitHub Token 无效或已过期": "Token GitHub tidak valid atau kedaluwarsa",
  "GitHub 认证失败或缺少 gist 权限（401/403）": "Autentikasi GitHub gagal atau tanpa izin gist (401/403)",
  "GitHub Token 无效或无权读取该 Gist（401/403）": "Token GitHub tidak valid atau tidak bisa membaca Gist (401/403)",
  "找不到指定的 GitHub Gist（404）": "GitHub Gist not found (404)",
  "找不到指定的 Gist ID（404），可留空以便上传时自动创建私有 Gist": "ID Gist tidak ditemukan (404). Kosongkan agar Gist privat dibuat otomatis saat mengunggah.",
  "找不到指定的 Gist ID（404），请清空 Gist ID 以重新自动创建私有 Gist": "ID Gist tidak ditemukan (404). Hapus ID Gist agar Gist privat dibuat otomatis.",
  "尚未绑定 GitHub Gist ID，请先从源设备上传或填写已有 Gist ID": "ID Gist GitHub belum terikat. Unggah dulu dari perangkat sumber atau masukkan ID Gist yang ada.",
  "尚未绑定 GitHub Gist ID，请先在源设备上传或填写 Gist ID": "ID Gist GitHub belum terikat. Unggah dulu dari perangkat sumber atau masukkan ID Gist yang ada.",
  "请填写有效的 GitHub Token（需包含 gist 权限）": "Masukkan Token GitHub yang valid (dengan izin gist)",
  "请填写 GitHub Token（需具备 gist 权限）": "Masukkan Token GitHub (dengan izin gist)",
  "请填写 GitHub Token": "Masukkan Token GitHub",
  "Cloudflare 槽位访问口令至少需要 8 个字符": "Token akses Cloudflare minimal 8 karakter",
  "Cloudflare 槽位名仅支持 1~64 位字母、数字、下划线或连字符": "ID slot Cloudflare hanya mendukung 1–64 karakter huruf, angka, _ atau -",
  "正在连接下载服务器...": "Menghubungkan ke server unduhan…",
  "正在下载安装包...": "Mengunduh installer…",
  "正在校验安装包完整性...": "Memverifikasi integritas installer…",
  "安装包 SHA-256 校验失败，请重试": "Verifikasi SHA-256 installer gagal. Coba lagi.",
  "更新包 SHA-256 校验失败，请重试": "Verifikasi SHA-256 paket update gagal. Coba lagi.",
  "请先开启“允许安装未知来源应用”，开启后返回再次点击安装": "Aktifkan \"Izinkan instal aplikasi dari sumber tak dikenal\" di pengaturan, lalu kembali dan ketuk Instal lagi.",
  "已调起系统安装器，请按提示完成覆盖更新": "Installer sistem dibuka. Ikuti petunjuk untuk memperbarui.",
  "已有更新任务正在进行中": "Tugas update sedang berjalan",
  "当前仓库尚未发布任何 GitHub Release 版本。": "Belum ada GitHub Release yang diterbitkan.",
  "已下载更新包并打开文件": "Paket update terunduh dan dibuka",
  "已启动安装程序，正在退出并完成替换...": "Installer dijalankan, keluar untuk memperbarui…",
  "已在 Safari 打开新版 IPA 下载地址，下载后请通过自签工具覆盖安装": "URL IPA baru dibuka di Safari. Instal lewat alat sideloading Anda.",
  "已打开 DMG 镜像，请将应用拖入 Applications 完成覆盖安装": "Image DMG dibuka. Seret aplikasi ke Applications untuk memperbarui.",
  "Cue 会话有效": "Sesi Cue aktif",
  "Cue 用户登录态无效": "Sesi Cue tidak valid",
  "Cue 未找到可用 Agent 会话": "Tidak ada sesi Agen Cue yang tersedia",
  "Cue Agent 返回错误": "Agen Cue mengembalikan error",
  "Cue 未返回有效回复": "Cue tidak mengembalikan balasan yang valid",
  "ChatGPT Dot 鉴权已过期，请重新登录": "Autentikasi ChatGPT Dot kedaluwarsa. Masuk lagi.",
  "ChatGPT 当前未登录，请重新授权登录": "ChatGPT belum masuk. Otorisasi lagi.",
  "ChatGPT 触发风控验证，请切回网页端窗口手动完成验证": "ChatGPT meminta verifikasi. Beralih ke tampilan web untuk menyelesaikannya.",
  "Hark 会话无效": "Sesi Hark tidak valid",
  "Hark 未登录": "Hark belum masuk",
  "Hark 登录已过期": "Masuk Hark kedaluwarsa",
  "Muse 会话未登录": "Muse belum masuk",
  "Muse 登录已过期": "Masuk Muse kedaluwarsa",
  "Muse CVM 机密实例需走网页端": "Instance rahasia Muse CVM butuh tampilan web",
  "Muse VM 暂未分配，回退 WebView": "VM Muse belum siap; kembali ke WebView",
  "小豆登录态已失效，请重新登录或导入 Cookie": "Sesi Xiaodou kedaluwarsa. Masuk lagi atau impor Cookie.",
  "小豆未返回有效文本内容": "Xiaodou mengembalikan teks kosong",
  "小豆流式回复失败": "Balasan streaming Xiaodou gagal",
  "缺少 Hark 登录 Cookie": "Cookie masuk Hark tidak ada",
  "缺少小豆（豆包）登录 Cookie": "Cookie masuk Xiaodou (Doubao) tidak ada",
  "所选代理池内没有可用节点（如已勾选订阅节点请先保存代理池）": "Tidak ada node tersedia di proxy pool yang dipilih (simpan pool dulu bila memakai node langganan)",
  "当前平台不支持内置 sing-box 二级链式代理测试": "Pengujian proxy berantai sing-box tidak didukung di platform ini",
  "仅账号管理页可以拉取云端同步": "Hanya Pengelola Akun yang bisa menarik sinkronisasi cloud",
  "仅账号管理页可以生成云同步配置二维码": "Hanya Pengelola Akun yang bisa membuat kode QR konfigurasi sinkronisasi cloud",
  "仅账号管理页可以导入云同步配置": "Hanya Pengelola Akun yang bisa mengimpor konfigurasi sinkronisasi cloud",
  "仅账号管理页可以保存云端同步配置": "Hanya Pengelola Akun yang bisa menyimpan konfigurasi sinkronisasi cloud",
  "仅账号管理页可以测试云端连接": "Hanya Pengelola Akun yang bisa menguji koneksi cloud",
  "仅账号管理页可以推送云端同步": "Hanya Pengelola Akun yang bisa mendorong sinkronisasi cloud",
};

const BACKEND_PATTERN_RULES: ReadonlyArray<readonly [RegExp, (...args: string[]) => string]> = [
  [/^(.+?)\s*·\s*每日$/, (_, p) => `${tBackend(p)} · Harian`],
  [/^(.+?)\s*·\s*每月$/, (_, p) => `${tBackend(p)} · Bulanan`],
  [/^(?:已使用|已用)\s*(\d+(?:\.\d+)?)%$/, (_, pct) => `Terpakai ${pct}%`],
  [/^已用\s*(.+?)\s*\/\s*(.+)$/, (_, u, total) => `Terpakai ${u} / ${total}`],
  [/^(\d+(?:\.\d+)?)%（剩余\s*(.+?)）$/, (_, pct, rem) => `${pct}% (sisa ${rem})`],
  [/^剩余\s*(\d+(?:\.\d+)?)%$/, (_, pct) => `Sisa ${pct}%`],
  [/^剩余(?:额度)?\s*(.+)$/, (_, rem) => `Sisa ${rem}`],
  [/^余\s*(.+?)\s*积分$/, (_, rem) => `Sisa ${rem} kredit`],
  [/^余\s*(.+)$/, (_, rem) => `${rem} left`],
  [/^(.+?)\s*积分$/, (_, n) => `${n} kredit`],
  [/^Credits 余额\s*(.+)$/, (_, bal) => `Kredit: ${bal}`],
  [/^当前\s*(.+?)\s*\/\s*(.+)$/, (_, cur, max) => `${cur} / ${max}`],
  [/^今天\s*(.+?)\s*重置$/, (_, tm) => `Direset hari ini ${tm}`],
  [/^明天\s*(.+?)\s*重置$/, (_, tm) => `Direset besok ${tm}`],
  [/^(?:将在\s*)?(\d{4})年(\d{1,2})月(\d{1,2})日(?:\s*([0-9:]+))?\s*重置$/, (_, y, m, d, tm) => (tm ? `Direset ${y}-${m}-${d} ${tm}` : `Direset ${y}-${m}-${d}`)],
  [/^(?:将在\s*)?(\d{1,2})月(\d{1,2})日(?:\s*([0-9:]+))?\s*重置$/, (_, m, d, tm) => (tm ? `Direset ${m}/${d} ${tm}` : `Direset ${m}/${d}`)],
  [/^(?:每周限额将在|周限额重置时间[:：]?|将在)\s*(.+?)\s*重置$/, (_, val) => `Direset ${val}`],
  [/^(?:每周限额将在|周限额重置时间[:：]?|将在)\s*(.+)$/, (_, val) => `Resets ${val}`],
  [/^约\s*(\d+)\s*天后重置$/, (_, d) => `Direset sekitar ${d} hari lagi`],
  [/^约\s*(\d+)\s*小时\s*(\d+)\s*分\s*后重置$/, (_, h, m) => `Direset sekitar ${h} jam ${m} mnt lagi`],
  [/^约\s*(\d+)\s*小时后重置$/, (_, h) => `Direset sekitar ${h} jam lagi`],
  [/^约\s*(\d+)\s*分钟后重置$/, (_, m) => `Direset sekitar ${m} mnt lagi`],
  [/^(.+?)\s*重置$/, (_, tm) => `Direset ${tm}`],
  [/^周期[:：]\s*(.+)$/, (_, period) => `Periode: ${period}`],
  [/^有效期至\s*(.+)$/, (_, d) => `Berlaku sampai ${d}`],
  [/^(.+?)额度$/, (_, name) => `Kuota ${tBackend(name)}`],
  [/^已开启自动同步（每\s*(\d+)\s*分钟\s*\/\s*登录变更即时触发）$/, (_, mins) => `Sinkronisasi otomatis aktif (setiap ${mins} mnt / langsung saat masuk)`],
  [/^已开启自动同步（每\s*(\d+)\s*分钟）$/, (_, mins) => `Sinkronisasi otomatis aktif (setiap ${mins} mnt)`],
  [/^(启动|恢复)检查：本地已是最新$/, (_, phase) => `${phase === "启动" ? "Mulai" : "Lanjut"} check: sudah terbaru`],
  [
    /^(启动|恢复)已自动合并（新增\s*(\d+)\s*\/\s*更新\s*(\d+)\s*账号(?:\s*\/\s*同步\s*(\d+)\s*登录态)?）$/,
    (_, phase, a, u, c) =>
      `${phase === "启动" ? "Mulai" : "Lanjut"} digabung otomatis (+${a} ditambah, ${u} diperbarui${c ? `, ${c} sesi` : ""})`,
  ],
  [/^(启动|恢复)自动拉取跳过：(.*)$/, (_, phase, reason) => `${phase === "启动" ? "Mulai" : "Lanjut"} penarikan otomatis dilewati: ${tBackend(reason)}`],
  [/^(启动|恢复)自动合并失败：(.*)$/, (_, phase, reason) => `${phase === "启动" ? "Mulai" : "Lanjut"} penggabungan otomatis gagal: ${tBackend(reason)}`],
  [
    /^同步完成：新增\s*(\d+)\s*个账号，更新\s*(\d+)\s*个账号，写入\s*(\d+)\s*个账号登录态(?:，(\d+)\s*个账号登录态写入失败（(.*)）)?$/,
    (_, a, u, c, failCnt, failErr) =>
      `Tersinkron: +${a} ditambah, ${u} diperbarui, ${c} sesi ditulis${failCnt ? `, ${failCnt} gagal (${tBackend(failErr || "")})` : ""}`,
  ],
  [/^自动(上传|加密|解密|同步打包)失败：(.*)$/, (_, kind, reason) => {
    const map: Record<string, string> = { "上传": "unggah", "加密": "enkripsi", "解密": "dekripsi", "同步打包": "pengemasan" };
    return `Gagal ${map[kind] ?? "sinkronisasi"} otomatis: ${tBackend(reason)}`;
  }],
  [/^已同步 Cue Agent\/角色列表（共\s*(\d+)\s*个）$/, (_, count) => `Peran Cue tersinkron (total ${count})`],
  [/^已为「(.+?)」开启原生轻量单聊，已释放网页视图$/, (_, alias) => `Chat ringan diaktifkan untuk "${alias}" dan WebView dilepas`],
  [/^已将「(.+?)」切换回网页端模式$/, (_, alias) => `"${alias}" dikembalikan ke tampilan web`],
  [/^已切换 Cue 角色：(.+)$/, (_, name) => `Peran Cue diganti: ${name}`],
  [/^已切换到话题：(.+)$/, (_, title) => `Topik diganti: ${title}`],
  [/^已归档并开启新的\s*(.+?)\s*对话$/, (_, name) => `Diarsipkan dan memulai chat ${tBackend(name)} baru`],
  [/^已添加自定义隔离站点「(.+?)」$/, (_, name) => `Situs kustom "${name}" ditambahkan`],
  [/^已删除自定义站点「(.+?)」$/, (_, name) => `Situs kustom "${name}" dihapus`],
  [/^已导出对话记录至下载目录：(.+)$/, (_, file) => `Riwayat chat diekspor ke Unduhan: ${file}`],
  [/^已导出抓包诊断（(\d+)\s*条请求\/帧，(\d+)\s*条脚本线索）：(.+)$/, (_, r, s, p) => `Diagnosis diekspor (${r} permintaan/frame, ${s} petunjuk skrip): ${p}`],
  [/^Cloudflare 槽位 \[(.+?)\] 连接成功，已检测到云端备份$/, (_, slot) => `Terhubung ke slot Cloudflare [${slot}]; cadangan remote ditemukan`],
  [/^Cloudflare 槽位 \[(.+?)\] 可用（尚无数据，上传后将自动绑定此口令）$/, (_, slot) => `Slot Cloudflare [${slot}] siap (kosong; unggahan pertama mengikat token ini)`],
  [/^GitHub Gist 连接成功，已检测到文件\s*(.+)$/, (_, file) => `Terhubung ke GitHub Gist; file ${file} ditemukan`],
  [/^GitHub Gist 连接成功（尚未包含\s*(.+?)，上传后将写入）$/, (_, file) => `Terhubung ke GitHub Gist (${file} belum ditemukan; akan dibuat saat mengunggah)`],
  [/^GitHub Token 验证通过（(.+?)），首次上传将自动创建私有 Gist$/, (_, login) => `Token GitHub terverifikasi (${login}); unggahan pertama akan membuat Gist privat`],
  [/^(打开独立会话页面失败|连接云同步服务失败|页面加载失败|OpenAI 授权失败|拉起系统浏览器完成 Google 授权失败|提交账号记录写盘失败|下载更新包失败|网络请求失败|拉取交流群配置失败|加密上传失败|上传到 Cloudflare 槽位失败|上传到 GitHub Gist 失败|上传到 HTTP 端点失败|从 GitHub Gist 拉取失败|从 Cloudflare 槽位拉取失败|从 HTTP 端点拉取失败)[:：]?\s*(.*)$/, (_, prefix, rest) => {
    const labelMap: Record<string, string> = {
      "打开独立会话页面失败": "Gagal membuka sesi",
      "连接云同步服务失败": "Koneksi sinkronisasi cloud gagal",
      "页面加载失败": "Gagal memuat halaman",
      "OpenAI 授权失败": "Autentikasi OpenAI gagal",
      "拉起系统浏览器完成 Google 授权失败": "Gagal membuka browser sistem untuk masuk Google",
      "提交账号记录写盘失败": "Gagal menyimpan data akun",
      "下载更新包失败": "Gagal mengunduh update",
      "网络请求失败": "Permintaan jaringan gagal",
      "拉取交流群配置失败": "Gagal mengambil info komunitas",
      "加密上传失败": "Unggahan terenkripsi gagal",
      "上传到 Cloudflare 槽位失败": "Unggahan ke Cloudflare gagal",
      "上传到 GitHub Gist 失败": "Unggahan ke GitHub Gist gagal",
      "上传到 HTTP 端点失败": "Unggahan ke endpoint HTTP gagal",
      "从 GitHub Gist 拉取失败": "Penarikan dari GitHub Gist gagal",
      "从 Cloudflare 槽位拉取失败": "Penarikan dari Cloudflare gagal",
      "从 HTTP 端点拉取失败": "Penarikan dari endpoint HTTP gagal",
    };
    const head = labelMap[prefix] ?? "Operasi gagal";
    return rest ? `${head}: ${tBackend(rest)}` : head;
  }],
  [/^(?:ChatGPT|Cue) 登录已失效 \(HTTP (\d+)\)$/, (_, code) => `Sesi masuk kedaluwarsa (HTTP ${code})`],
  [/^小豆(?:会话|登录态)已失效\s*\(([^)]+)\)$/, (_, code) => `Sesi Xiaodou kedaluwarsa (${code})`],
  [/^(.+?)（HTTP\s*(\d+)）$/, (_, msg, code) => `${tBackend(msg)} (HTTP ${code})`],
  [/^(.+?)\s*\(HTTP\s*(\d+)\)$/, (_, msg, code) => `${tBackend(msg)} (HTTP ${code})`],
];

export function tBackend(source: string): string {
  if (!source || !CJK_RE.test(source)) {
    return source;
  }
  const trimmed = source.trim();
  if (Object.hasOwn(translations, trimmed)) {
    return translations[trimmed];
  }
  if (Object.hasOwn(BACKEND_EXACT_ID, trimmed)) {
    return BACKEND_EXACT_ID[trimmed];
  }
  for (const [re, formatter] of BACKEND_PATTERN_RULES) {
    const match = trimmed.match(re);
    if (match) {
      return formatter(...match);
    }
  }
  return source;
}

export function tError(err: unknown): string {
  return tBackend(String(err));
}
