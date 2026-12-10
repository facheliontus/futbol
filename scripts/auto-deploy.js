#!/usr/bin/env node
/**
 * Otomatik Değişiklik Analizörü, Yenilikler Güncelleyici ve GitHub -> Vercel Yayıncısı.
 * Klasördeki değişiklikleri inceler, sitedeki Yenilikler panelini (js/updates-data.js)
 * ve yerel raporu (SON_GUNCELLEME_RAPORU.txt) günceller, commit atar ve GitHub'a push'lar.
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const UPDATES_FILE = path.join(ROOT, 'js', 'updates-data.js');
const REPORT_FILE = path.join(ROOT, 'SON_GUNCELLEME_RAPORU.txt');
const INDEX_FILE = path.join(ROOT, 'index.html');
const REPO_WEB_URL = 'https://github.com/facheliontus/futbol';
const SELF_GENERATED_PATHS = new Set(['js/updates-data.js', 'SON_GUNCELLEME_RAPORU.txt']);

const STATUS_LABELS = {
  A: 'Yeni Eklendi',
  M: 'Güncellendi',
  D: 'Silindi',
  R: 'Yeniden Adlandırıldı',
  C: 'Kopyalandı',
  '??': 'Yeni Eklendi'
};

/**
 * Git komutunu güvenli şekilde çalıştırır.
 */
function runGit(args, allowFailure = false) {
  try {
    return execFileSync('git', args, {
      cwd: ROOT,
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024,
      env: {
        ...process.env,
        GIT_TERMINAL_PROMPT: '0',
        GCM_INTERACTIVE: 'never'
      }
    }).trimEnd();
  } catch (err) {
    if (allowFailure) return null;
    const details = (err.stderr || err.stdout || err.message || '').trim();
    throw new Error(`git ${args.join(' ')} başarısız: ${details}`);
  }
}

/**
 * Tarih ve saati okunabilir Türkçe biçimde döndürür.
 */
function formatLocalDate(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
    `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  );
}

/**
 * Dosya yoluna göre kategori etiketi belirler.
 */
function classifyFile(filePath) {
  const lower = filePath.toLowerCase();
  if (lower === 'index.html') return 'Arayüz (HTML)';
  if (lower.endsWith('.css')) return 'Tasarım & Stil (CSS)';
  if (lower.startsWith('js/')) return 'Oyun & Arayüz Modülü (JS)';
  if (lower.startsWith('api/')) return 'Sunucu / API';
  if (lower.startsWith('scripts/') || lower.endsWith('.cmd') || lower.endsWith('.bat')) return 'Otomasyon / Araç';
  if (lower.startsWith('android/') || lower === 'capacitor.config.json') return 'Android / Mobil';
  if (lower.startsWith('assets/')) return 'Görsel / Medya Varlığı';
  if (lower === 'vercel.json' || lower === 'package.json' || lower === 'package-lock.json') return 'Yapılandırma';
  if (lower.endsWith('.md') || lower.endsWith('.txt')) return 'Dokümantasyon';
  return 'Proje Dosyası';
}

/**
 * `git status --porcelain=v1 -uall -z` çıktısını ayrıştırır.
 */
function parseGitStatus() {
  const raw = execFileSync('git', ['status', '--porcelain=v1', '-uall', '-z'], {
    cwd: ROOT,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024
  });
  if (!raw) return [];

  const tokens = raw.split('\0').filter((t) => t.length > 0);
  const items = [];
  for (let i = 0; i < tokens.length; i += 1) {
    const entry = tokens[i];
    const xy = entry.slice(0, 2);
    const filePath = entry.slice(3).replace(/\\/g, '/');
    let oldPath = null;
    if (xy[0] === 'R' || xy[0] === 'C') {
      oldPath = tokens[i + 1] ? tokens[i + 1].replace(/\\/g, '/') : null;
      i += 1;
    }

    let code = 'M';
    if (xy === '??') code = '??';
    else if (xy.includes('D')) code = 'D';
    else if (xy.includes('R')) code = 'R';
    else if (xy.includes('A')) code = 'A';

    items.push({
      path: filePath,
      oldPath,
      status: code,
      statusLabel: STATUS_LABELS[code] || 'Güncellendi',
      category: classifyFile(filePath)
    });
  }
  return items;
}

/**
 * Takip edilen değişmiş dosyaların satır istatistiklerini döndürür.
 */
function getNumstatMap() {
  const map = new Map();
  const out = runGit(['diff', '--numstat', 'HEAD'], true);
  if (!out) return map;

  for (const line of out.split(/\r?\n/)) {
    const parts = line.split('\t');
    if (parts.length < 3) continue;
    const added = parts[0] === '-' ? 0 : parseInt(parts[0], 10) || 0;
    const removed = parts[1] === '-' ? 0 : parseInt(parts[1], 10) || 0;
    const filePath = parts.slice(2).join('\t').replace(/\\/g, '/');
    map.set(filePath, { added, removed });
  }
  return map;
}

/**
 * Dosyanın metin olup olmadığını kabaca kontrol eder ve yeni eklenen satırları döndürür.
 */
function readTextSafe(absPath) {
  if (!fs.existsSync(absPath)) return null;
  const buf = fs.readFileSync(absPath);
  if (buf.length > 512 * 1024) return null;
  const sample = buf.subarray(0, Math.min(buf.length, 4096));
  if (sample.includes(0)) return null;
  return buf.toString('utf8');
}

/**
 * Eklenen kod/içerik satırlarından insan okunabilir teknik detaylar çıkarır.
 */
function extractCodeDetails(filePath, status, addedLines) {
  const details = [];
  const lower = filePath.toLowerCase();

  if (status === 'D') {
    return ['Dosya projeden kaldırıldı.'];
  }
  if (lower.startsWith('assets/') || /\.(png|jpg|jpeg|webp|gif|ico|jar)$/i.test(lower)) {
    const full = path.join(ROOT, filePath);
    const sizeKb = fs.existsSync(full) ? (fs.statSync(full).size / 1024).toFixed(1) : '?';
    return [`Medya / ikili varlık (${sizeKb} KB)`];
  }
  if (lower === 'package-lock.json') {
    return ['Bağımlılık kilit dosyası güncellendi.'];
  }

  const ids = new Set();
  const symbols = new Set();
  const cssSelectors = new Set();
  const headings = new Set();

  for (const line of addedLines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (lower.endsWith('.html')) {
      const idMatch = trimmed.match(/id="([a-zA-Z0-9_-]+)"/);
      if (idMatch) ids.add(`#${idMatch[1]}`);
      const hMatch = trimmed.match(/<h[1-4][^>]*>([^<]{2,60})<\/h[1-4]>/i);
      if (hMatch) headings.add(hMatch[1].trim());
    } else if (lower.endsWith('.css')) {
      const selMatch = trimmed.match(/^([.#][a-zA-Z0-9_-][^{,]{0,45})\{/);
      if (selMatch) cssSelectors.add(selMatch[1].trim());
    } else if (lower.endsWith('.js')) {
      const fnMatch = trimmed.match(/^(?:async\s+)?(?:function\s+([a-zA-Z0-9_$]+)|class\s+([a-zA-Z0-9_$]+)|([a-zA-Z0-9_$]+)\s*\([^)]*\)\s*\{)/);
      const name = fnMatch && (fnMatch[1] || fnMatch[2] || fnMatch[3]);
      if (name && !['if', 'for', 'while', 'switch', 'catch', 'constructor'].includes(name)) {
        symbols.add(name);
      }
    }
  }

  if (headings.size > 0) {
    details.push(`Eklenen başlıklar: ${[...headings].slice(0, 4).join(', ')}`);
  }
  if (ids.size > 0) {
    details.push(`Eklenen/güncellenen arayüz öğeleri: ${[...ids].slice(0, 6).join(', ')}`);
  }
  if (cssSelectors.size > 0) {
    details.push(`Yeni/güncel stil sınıfları: ${[...cssSelectors].slice(0, 6).join(', ')}`);
  }
  if (symbols.size > 0) {
    details.push(`Eklenen/güncellenen fonksiyon/sınıflar: ${[...symbols].slice(0, 6).join(', ')}`);
  }
  if (details.length === 0 && addedLines.length > 0) {
    const meaningful = addedLines
      .map((l) => l.trim())
      .find((l) => l.length > 4 && !l.startsWith('*') && l !== '{' && l !== '}');
    if (meaningful) {
      details.push(`İçerik düzenlemesi: ${meaningful.slice(0, 85)}${meaningful.length > 85 ? '...' : ''}`);
    }
  }
  return details;
}

/**
 * Her değişen dosya için satır sayıları ve detaylı özet toplar.
 */
function analyzeChangedFiles(statusItems) {
  const numstat = getNumstatMap();
  const analyzed = [];

  for (const item of statusItems) {
    let added = 0;
    let removed = 0;
    let addedLines = [];

    if (item.status === '??') {
      const text = readTextSafe(path.join(ROOT, item.path));
      if (text !== null) {
        const lines = text.split(/\r?\n/);
        added = lines.length;
        addedLines = lines.slice(0, 250);
      }
    } else {
      const counts = numstat.get(item.path);
      if (counts) {
        added = counts.added;
        removed = counts.removed;
      }
      if (item.status !== 'D') {
        const diffOut = runGit(['diff', '-U0', 'HEAD', '--', item.path], true);
        if (diffOut) {
          addedLines = diffOut
            .split(/\r?\n/)
            .filter((l) => l.startsWith('+') && !l.startsWith('+++'))
            .map((l) => l.slice(1));
        }
      }
    }

    const details = extractCodeDetails(item.path, item.status, addedLines);
    analyzed.push({
      ...item,
      added,
      removed,
      details
    });
  }

  return analyzed;
}

/**
 * Mevcut js/updates-data.js dosyasını okur; yoksa git geçmişinden ilk kayıtları üretir.
 */
function loadExistingUpdates() {
  if (fs.existsSync(UPDATES_FILE)) {
    const raw = fs.readFileSync(UPDATES_FILE, 'utf8');
    const match = raw.match(/window\.SITE_UPDATES\s*=\s*(\[[\s\S]*\])\s*;?/);
    if (match) {
      try {
        const parsed = JSON.parse(match[1]);
        if (Array.isArray(parsed)) return parsed;
      } catch (_) {
        // Bozuksa aşağıda git geçmişinden yeniden oluştur
      }
    }
  }

  const logOut = runGit(['log', '-n', '6', '--pretty=format:%h|%ad|%s', '--date=format:%Y-%m-%d %H:%M:%S'], true);
  if (!logOut) return [];
  return logOut.split(/\r?\n/).map((line, idx, arr) => {
    const [commit, date, ...msgParts] = line.split('|');
    const title = msgParts.join('|').trim() || 'Proje güncellemesi';
    return {
      version: `v${Math.max(1, 14 - idx)}`,
      commit,
      commitUrl: `${REPO_WEB_URL}/commit/${commit}`,
      date,
      title,
      summary: `Geçmiş sürüm kaydı (${commit}).`,
      highlights: [title],
      stats: {
        filesChanged: 0,
        filesAdded: 0,
        filesModified: 0,
        filesDeleted: 0,
        linesAdded: 0,
        linesRemoved: 0
      },
      files: []
    };
  });
}

/**
 * Bir sonraki vN sürüm numarasını hesaplar.
 */
function computeNextVersion(existing) {
  let maxVer = 14;
  for (const item of existing) {
    const m = String(item.version || '').match(/v(\d+)/i);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n > maxVer) maxVer = n;
    }
  }
  return `v${maxVer + 1}`;
}

/**
 * Değişen dosyalardan otomatik Türkçe başlık ve madde listesi üretir.
 */
function buildSummaryPayload(files, userNote) {
  const addedCount = files.filter((f) => f.status === 'A' || f.status === '??').length;
  const modCount = files.filter((f) => f.status === 'M' || f.status === 'R' || f.status === 'C').length;
  const delCount = files.filter((f) => f.status === 'D').length;
  const linesAdded = files.reduce((acc, f) => acc + f.added, 0);
  const linesRemoved = files.reduce((acc, f) => acc + f.removed, 0);

  const categories = [...new Set(files.map((f) => f.category))];
  const autoTitle = userNote
    ? userNote
    : categories.length === 1
      ? `${categories[0]} Güncellemesi (${files[0].path})`
      : `${categories.slice(0, 2).join(' & ')} Güncellemesi`;

  const summaryParts = [];
  if (addedCount > 0) summaryParts.push(`${addedCount} yeni dosya eklendi`);
  if (modCount > 0) summaryParts.push(`${modCount} dosya güncellendi`);
  if (delCount > 0) summaryParts.push(`${delCount} dosya silindi`);
  const summary = `${summaryParts.join(', ')} (+${linesAdded} / -${linesRemoved} satır).`;

  const highlights = [];
  for (const f of files) {
    const detailText = f.details.length > 0 ? ` — ${f.details.join(' | ')}` : '';
    highlights.push(`[${f.statusLabel}] ${f.path} (+${f.added}/-${f.removed})${detailText}`);
  }

  return {
    title: autoTitle,
    summary,
    highlights,
    stats: {
      filesChanged: files.length,
      filesAdded: addedCount,
      filesModified: modCount,
      filesDeleted: delCount,
      linesAdded,
      linesRemoved
    }
  };
}

/**
 * index.html içindeki önbellek kırıcı ?v=... parametrelerini yeni sürüme günceller.
 */
function bumpIndexCacheBusters(versionTag, changedPaths) {
  if (!fs.existsSync(INDEX_FILE)) return false;
  let html = fs.readFileSync(INDEX_FILE, 'utf8');
  const original = html;
  const changedSet = new Set(changedPaths);
  const cacheToken = `fc_2026_${versionTag}_${Date.now().toString(36)}`;

  html = html.replace(/(src|href)="((?:js\/|style\.css)[^"?]+)(\?v=[^"]*)?"/g, (full, attr, assetPath) => {
    if (assetPath === 'js/updates-data.js' || changedSet.has(assetPath)) {
      return `${attr}="${assetPath}?v=${cacheToken}"`;
    }
    return full;
  });

  if (html !== original) {
    fs.writeFileSync(INDEX_FILE, html, 'utf8');
    return true;
  }
  return false;
}

/**
 * Güncelleme verilerini js/updates-data.js dosyasına yazar.
 */
function writeUpdatesFile(updates) {
  const payload = updates.slice(0, 50);
  const content =
    '// Otomatik olarak scripts/auto-deploy.js tarafından güncellenir.\n' +
    `window.SITE_UPDATES = ${JSON.stringify(payload, null, 2)};\n`;
  fs.mkdirSync(path.dirname(UPDATES_FILE), { recursive: true });
  fs.writeFileSync(UPDATES_FILE, content, 'utf8');
}

/**
 * Detaylı raporu metin olarak biçimlendirir, ekrana basar ve SON_GUNCELLEME_RAPORU.txt'ye kaydeder.
 */
function renderAndSaveReport(entry, pushResultText) {
  const lines = [];
  lines.push('====================================================================');
  lines.push(`  PRO FOOTBALL 3D - OTOMATIK YAYIN & DEGISIKLIK RAPORU (${entry.version})`);
  lines.push('====================================================================');
  lines.push(`Tarih / Saat   : ${entry.date}`);
  lines.push(`Baslik         : ${entry.title}`);
  lines.push(`Ozet           : ${entry.summary}`);
  if (entry.commit) {
    lines.push(`Commit         : ${entry.commit}`);
    lines.push(`GitHub Linki   : ${entry.commitUrl}`);
  }
  lines.push(`Yayin Durumu   : ${pushResultText}`);
  lines.push('');
  lines.push('--- DETAYLI DEGISIKLIK LISTESI ---');
  if (entry.files && entry.files.length > 0) {
    for (const f of entry.files) {
      lines.push(`* [${f.statusLabel}] ${f.path} (${f.category}) [+${f.added} / -${f.removed} satir]`);
      for (const d of f.details || []) {
        lines.push(`    -> ${d}`);
      }
    }
  } else {
    for (const h of entry.highlights || []) {
      lines.push(`* ${h}`);
    }
  }
  lines.push('');
  lines.push('Not: Sitedeki "YENILIKLER" butonuna tiklayarak bu listeyi canli sitede de gorebilirsiniz.');
  lines.push('====================================================================');

  const reportText = lines.join('\n');
  fs.writeFileSync(REPORT_FILE, '\uFEFF' + reportText.replace(/\n/g, '\r\n'), 'utf8');
  process.stdout.write('\n' + reportText + '\n');
}

function parseCliArgs() {
  const args = process.argv.slice(2);
  let note = '';
  let noPush = false;
  for (let i = 0; i < args.length; i += 1) {
    if ((args[i] === '--note' || args[i] === '-m') && args[i + 1]) {
      note = args[i + 1].trim();
      i += 1;
    } else if (args[i] === '--no-push') {
      noPush = true;
    }
  }
  return { note, noPush };
}

function main() {
  const { note, noPush } = parseCliArgs();

  const rawStatus = parseGitStatus();
  const realChanges = rawStatus.filter((item) => !SELF_GENERATED_PATHS.has(item.path));

  if (realChanges.length === 0) {
    const aheadCount = parseInt(runGit(['rev-list', '--count', 'origin/main..HEAD'], true) || '0', 10);
    const existing = loadExistingUpdates();
    const latest = existing[0] || {
      version: 'v14',
      date: formatLocalDate(),
      title: 'Güncel Sürüm',
      summary: 'Yeni yerel değişiklik bulunamadı.',
      highlights: ['Klasördeki tüm dosyalar zaten GitHub ile senkron.'],
      files: []
    };

    if (aheadCount > 0 && !noPush) {
      runGit(['push', '-u', 'origin', 'main']);
      renderAndSaveReport(latest, `Bekleyen ${aheadCount} commit GitHub'a push edildi (Vercel otomatik tetiklendi).`);
      return;
    }

    renderAndSaveReport(latest, 'Yeni değişiklik yok; GitHub ve Vercel zaten güncel.');
    return;
  }

  const analyzedFiles = analyzeChangedFiles(realChanges);
  const existingUpdates = loadExistingUpdates();
  const nextVersion = computeNextVersion(existingUpdates);
  const payload = buildSummaryPayload(analyzedFiles, note);
  const dateStr = formatLocalDate();

  bumpIndexCacheBusters(nextVersion, analyzedFiles.map((f) => f.path));

  const newEntry = {
    version: nextVersion,
    commit: 'hazirlaniyor',
    commitUrl: `${REPO_WEB_URL}/commits/main`,
    date: dateStr,
    title: payload.title,
    summary: payload.summary,
    highlights: payload.highlights,
    stats: payload.stats,
    files: analyzedFiles
  };

  writeUpdatesFile([newEntry, ...existingUpdates]);

  runGit(['add', '-A']);
  const commitMsg = `update(${nextVersion}): ${payload.title}`.slice(0, 120);
  runGit(['commit', '-m', commitMsg]);

  const finalHash = runGit(['rev-parse', '--short', 'HEAD']);
  newEntry.commit = finalHash;
  newEntry.commitUrl = `${REPO_WEB_URL}/commit/${finalHash}`;

  // Commit hash'ini site içi updates-data.js dosyasına da eklemek istemeyiz çünkü yeni dirty oluşturur;
  // ancak yerel raporda gerçek commit hash'i yazar, sitede commits/main + tarih + sürüm görünür.
  let pushStatus = 'Yerel commit oluşturuldu (--no-push ile push atlandı).';
  if (!noPush) {
    runGit(['push', '-u', 'origin', 'main']);
    pushStatus = 'GitHub (origin/main) üzerine yüklendi -> Vercel otomatik dağıtımı tetiklendi!';
  }

  renderAndSaveReport(newEntry, pushStatus);
}

try {
  main();
} catch (err) {
  console.error('\n[HATA] Otomatik yayın sırasında sorun oluştu:\n', err.message);
  process.exit(1);
}
