// ==========================================================
// VERCEL SERVERLESS LEADERBOARD & ANTI-CHEAT API (api/leaderboard.js)
// ==========================================================

const FIREBASE_DB_URL = process.env.FIREBASE_DB_URL || 'https://futbol-62e5b-default-rtdb.firebaseio.com';
const FIREBASE_LEADERBOARD_URL = FIREBASE_DB_URL + '/leaderboard.json';
const CLOUD_OBJECT_ID = 'ff808181a09d98f701a0fbb2a1f55f53';
const CLOUD_URL = 'https://api.restful-api.dev/objects/' + CLOUD_OBJECT_ID;
const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const KV_KEY = 'pf3d_global_leaderboard_v1';

if (!global.__pf3dMemoryLeaderboard) {
  global.__pf3dMemoryLeaderboard = [];
}

async function kvGetPlayers() {
  if (!KV_URL || !KV_TOKEN) return null;
  const res = await fetch(`${KV_URL}/get/${KV_KEY}`, {
    headers: { Authorization: `Bearer ${KV_TOKEN}` },
    signal: AbortSignal.timeout(6000)
  });
  if (!res.ok) throw new Error(`KV GET HTTP ${res.status}`);
  const data = await res.json();
  if (!data || !data.result) return [];
  const parsed = typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
  return Array.isArray(parsed) ? parsed : [];
}

async function kvSetPlayers(players) {
  if (!KV_URL || !KV_TOKEN) return false;
  const res = await fetch(`${KV_URL}/set/${KV_KEY}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${KV_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(JSON.stringify(players)),
    signal: AbortSignal.timeout(6000)
  });
  if (!res.ok) throw new Error(`KV SET HTTP ${res.status}`);
  return true;
}

async function httpGet(url) {
  const res = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(8000)
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${text.slice(0, 120)}`);
  }
  return JSON.parse(text);
}

async function httpPut(url, bodyObj) {
  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(bodyObj),
    signal: AbortSignal.timeout(8000)
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${text.slice(0, 120)}`);
  }
  return JSON.parse(text);
}

// Anti-Cheat: Matematiksel tavan doğrulama
function validateAndSanitizePlayer(p) {
  if (!p || typeof p !== 'object') return null;
  const rawName = String(p.name || '').replace(/[<>&"']/g, '').trim().substring(0, 30);
  if (!rawName) return null;
  const name = rawName;
  const club = String(p.club || 'Kulüpsüz').replace(/[<>&"']/g, '').trim().substring(0, 35);
  const id = String(p.id || 'p_' + Math.random().toString(36).substr(2, 9)).substring(0, 50);
  const ovr = Math.max(60, Math.min(99, parseInt(p.ovr) || 75));

  const matches = Math.max(0, parseInt(p.matches) || 0);
  const goals = Math.max(0, parseInt(p.goals) || 0);
  const saves = Math.max(0, parseInt(p.saves) || 0);

  // İncele hilesi koruması: Bir oyuncu oynadığı maç başına en fazla ~600.000 kazanabilir
  const maxPossibleMoney = 700000 + (matches * 600000) + (goals * 15000) + (saves * 10000) + 500000;
  let rawMoney = parseInt(p.money) || 0;
  if (rawMoney > maxPossibleMoney || rawMoney > 200000000 || rawMoney < 0) {
    rawMoney = Math.min(rawMoney, maxPossibleMoney);
  }

  return {
    id,
    name,
    club,
    ovr,
    money: rawMoney,
    matches,
    goals,
    saves,
    country: '🇹🇷',
    lastSeen: Date.now(),
    isReal: true
  };
}

module.exports = async (req, res) => {
  // CORS başlıkları
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // 1. GET: Liderlik tablosunu oku (KV/Redis -> Firebase -> Cloud -> Bellek Önbelleği)
    if (req.method === 'GET') {
      try {
        const kvPlayers = await kvGetPlayers();
        if (Array.isArray(kvPlayers)) {
          const valid = kvPlayers.filter(p => p && typeof p === 'object' && p.id && p.name && p.isRealPlayer !== false);
          global.__pf3dMemoryLeaderboard = valid;
          return res.status(200).json({ success: true, source: 'kv_redis', players: valid });
        }
      } catch (kvErr) {
        console.warn('KV GET hatası:', kvErr.message);
      }

      try {
        const fbData = await httpGet(FIREBASE_LEADERBOARD_URL);
        if (fbData && typeof fbData === 'object' && !fbData.error) {
          const players = Object.values(fbData).filter(
            p => p && typeof p === 'object' && p.id && p.name && p.isRealPlayer !== false
          );
          if (players.length > 0) {
            global.__pf3dMemoryLeaderboard = players;
            return res.status(200).json({ success: true, source: 'firebase', players });
          }
        }
      } catch (fbErr) {
        console.warn('Firebase GET hatası, cloud fallback deneniyor:', fbErr.message);
      }

      try {
        const cloudData = await httpGet(CLOUD_URL);
        const players = (cloudData.data && Array.isArray(cloudData.data.players))
          ? cloudData.data.players.filter(p => p && typeof p === 'object' && p.id && p.name && p.isRealPlayer !== false)
          : [];
        if (players.length > 0) {
          global.__pf3dMemoryLeaderboard = players;
        }
        return res.status(200).json({ success: true, source: 'cloud_backup', players });
      } catch (cloudErr) {
        console.warn('Cloud GET hatası:', cloudErr.message);
        return res.status(200).json({
          success: global.__pf3dMemoryLeaderboard.length > 0,
          source: 'memory_fallback',
          rateLimited: cloudErr.message.includes('405') || cloudErr.message.includes('429'),
          players: global.__pf3dMemoryLeaderboard
        });
      }
    }

    // 2. POST: Yeni/güncel oyuncu kaydet
    if (req.method === 'POST') {
      let body = req.body;
      if (typeof body === 'string') {
        try { body = JSON.parse(body); } catch (e) { body = {}; }
      }
      const rawPlayer = body.player || body;
      const cleanPlayer = validateAndSanitizePlayer(rawPlayer);

      if (!cleanPlayer) {
        return res.status(400).json({ success: false, error: 'Geçersiz oyuncu verisi' });
      }

      // Bellek içi sıcak listeyi güncelle
      const memIdx = global.__pf3dMemoryLeaderboard.findIndex(p => p && p.id === cleanPlayer.id);
      if (memIdx >= 0) {
        global.__pf3dMemoryLeaderboard[memIdx] = { ...global.__pf3dMemoryLeaderboard[memIdx], ...cleanPlayer };
      } else {
        global.__pf3dMemoryLeaderboard.push(cleanPlayer);
      }

      // 0. Vercel KV / Upstash Redis varsa önce oraya yaz
      let kvSuccess = false;
      try {
        const kvList = await kvGetPlayers();
        if (Array.isArray(kvList)) {
          const idx = kvList.findIndex(p => p && p.id === cleanPlayer.id);
          if (idx >= 0) kvList[idx] = { ...kvList[idx], ...cleanPlayer };
          else kvList.push(cleanPlayer);
          const sanitized = kvList.map(p => validateAndSanitizePlayer(p)).filter(Boolean).slice(-100);
          await kvSetPlayers(sanitized);
          global.__pf3dMemoryLeaderboard = sanitized;
          kvSuccess = true;
          return res.status(200).json({
            success: true,
            kv: true,
            cloudSaved: true,
            player: cleanPlayer,
            totalPlayers: sanitized.length,
            players: sanitized
          });
        }
      } catch (kvErr) {
        console.warn('KV POST hatası:', kvErr.message);
      }

      // 1. Firebase Realtime Database'e yaz
      let fbSuccess = false;
      try {
        await httpPut(`${FIREBASE_DB_URL}/leaderboard/${cleanPlayer.id}.json`, cleanPlayer);
        fbSuccess = true;
      } catch (fbWriteErr) {
        console.warn('Firebase POST hatası:', fbWriteErr.message);
      }

      // 2. Yedek bulut nesnesine de yaz
      let players = [...global.__pf3dMemoryLeaderboard];
      let cloudSaved = false;
      let cloudError = null;
      try {
        const cloudData = await httpGet(CLOUD_URL);
        players = (cloudData.data && Array.isArray(cloudData.data.players))
          ? cloudData.data.players
          : [];

        const existingIdx = players.findIndex(p => p && p.id === cleanPlayer.id);
        if (existingIdx >= 0) {
          players[existingIdx] = { ...players[existingIdx], ...cleanPlayer };
        } else {
          players.push(cleanPlayer);
        }

        players = players
          .map(p => validateAndSanitizePlayer(p))
          .filter(Boolean)
          .slice(-60);

        await httpPut(CLOUD_URL, {
          name: 'PRO_FOOTBALL_3D_GLOBAL_LEADERBOARD',
          data: {
            version: 2,
            lastUpdated: Date.now(),
            players: players
          }
        });
        global.__pf3dMemoryLeaderboard = players;
        cloudSaved = true;
      } catch (backupErr) {
        cloudError = backupErr.message;
        console.warn('Cloud PUT hatası:', cloudError);
      }

      if (!kvSuccess && !fbSuccess && !cloudSaved) {
        return res.status(502).json({
          success: false,
          firebase: false,
          cloudSaved: false,
          error: cloudError || 'Bulut veritabanına yazılamadı'
        });
      }

      return res.status(200).json({
        success: true,
        firebase: fbSuccess,
        cloudSaved,
        player: cleanPlayer,
        totalPlayers: players.length,
        players: players
      });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Leaderboard API Error:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
};
