const FIREBASE_DB_URL = process.env.FIREBASE_DB_URL || 'https://futbol-62e5b-default-rtdb.firebaseio.com';
const FIREBASE_LEADERBOARD_URL = `${FIREBASE_DB_URL}/leaderboard.json`;
const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const KV_KEY = 'pf3d_global_leaderboard_v1';
const FORBIDDEN = ['amk', 'amina', 'orospu', 'siktir', 'yarrak', 'pic', 'piç', 'ibne', 'fuck', 'shit', 'bitch', 'asshole', 'cunt', 'bastard'];
if (!global.__pf3dMemoryLeaderboard) global.__pf3dMemoryLeaderboard = [];

function cleanName(value) {
  const name = String(value || '').normalize('NFKC').replace(/[<>&"']/g, '').trim().slice(0, 24);
  const normalized = name.toLocaleLowerCase('tr-TR').replace(/[0-9._-]/g, ' ');
  if (!name || FORBIDDEN.some(word => normalized.includes(word))) return '';
  return name;
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(7000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
async function kvGetPlayers() {
  if (!KV_URL || !KV_TOKEN) return null;
  const data = await requestJson(`${KV_URL}/get/${KV_KEY}`, { headers: { Authorization: `Bearer ${KV_TOKEN}` } });
  if (!data || !data.result) return [];
  const parsed = typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
  return Array.isArray(parsed) ? parsed : [];
}
async function kvSetPlayers(players) {
  if (!KV_URL || !KV_TOKEN) return false;
  await requestJson(`${KV_URL}/set/${KV_KEY}`, {
    method: 'POST', headers: { Authorization: `Bearer ${KV_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(JSON.stringify(players))
  });
  return true;
}
async function firebaseRead() {
  const data = await requestJson(FIREBASE_LEADERBOARD_URL, { headers: { Accept: 'application/json' } });
  return data && typeof data === 'object' ? Object.values(data).filter(p => p && p.id && p.name) : [];
}
function sanitizePlayer(p) {
  if (!p || typeof p !== 'object') return null;
  const name = cleanName(p.name);
  const id = String(p.id || '');
  if (!name || !/^[a-zA-Z0-9_-]{3,50}$/.test(id)) return null;
  const matches = Number(p.matches);
  const goals = Number(p.goals);
  const saves = Number(p.saves);
  const ovr = Number(p.ovr);
  const money = Number(p.money);
  if (![matches, goals, saves, ovr, money].every(Number.isFinite)) return null;
  if (matches < 0 || matches > 100000 || goals < 0 || goals > matches * 10 + 100 || saves < 0 || saves > matches * 30 + 100) return null;
  if (ovr < 60 || ovr > 99 || money < 0 || money > 200000000) return null;
  const maxMoney = 100000 + matches * 600000 + goals * 15000 + saves * 10000;
  if (money > maxMoney) return null;
  return {
    id, name, club: String(p.club || 'Kulüpsüz').replace(/[<>&"']/g, '').trim().slice(0, 35),
    ovr: Math.floor(ovr), money: Math.floor(money), matches: Math.floor(matches),
    goals: Math.floor(goals), saves: Math.floor(saves), position: String(p.position || '').slice(0, 3),
    country: 'TR', lastSeen: Date.now(), isRealPlayer: true
  };
}
function validateProgress(next, previous) {
  if (!previous) return next.ovr <= 80 + next.matches;
  if (next.matches < previous.matches || next.goals < previous.goals || next.saves < previous.saves || next.money < previous.money) return false;
  const addedMatches = next.matches - previous.matches;
  const maxOvrIncrease = Math.max(1, addedMatches);
  if (next.ovr - previous.ovr > maxOvrIncrease) return false;
  if (addedMatches === 0 && (next.ovr > previous.ovr || next.goals > previous.goals || next.saves > previous.saves)) return false;
  const addedMoney = next.money - previous.money;
  if (addedMoney > addedMatches * 600000 + (next.goals - previous.goals) * 15000 + (next.saves - previous.saves) * 10000 + 1000) return false;
  return true;
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  try {
    if (req.method === 'GET') {
      try {
        const stored = await kvGetPlayers();
        if (Array.isArray(stored)) {
          const players = stored.map(sanitizePlayer).filter(Boolean).sort((a,b) => b.lastSeen - a.lastSeen).slice(0,100);
          global.__pf3dMemoryLeaderboard = players;
          return res.status(200).json({ success: true, source: 'kv', players });
        }
      } catch (error) { console.warn('Liderlik KV okuma hatası:', error.message); }
      try {
        const players = (await firebaseRead()).map(sanitizePlayer).filter(Boolean).slice(0,100);
        if (players.length) global.__pf3dMemoryLeaderboard = players;
        return res.status(200).json({ success: true, source: 'firebase-readonly', players });
      } catch (error) {
        return res.status(200).json({ success: global.__pf3dMemoryLeaderboard.length > 0, source: 'memory', players: global.__pf3dMemoryLeaderboard });
      }
    }
    if (req.method === 'POST') {
      if (!KV_URL || !KV_TOKEN) return res.status(503).json({ success: false, error: 'Liderlik kaydı şu anda kullanılamıyor' });
      let body = req.body;
      if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
      const player = sanitizePlayer(body && (body.player || body));
      if (!player) return res.status(400).json({ success: false, error: 'Oyuncu verisi geçersiz' });
      const players = await kvGetPlayers() || [];
      const index = players.findIndex(item => item && item.id === player.id);
      const previous = index >= 0 ? sanitizePlayer(players[index]) : null;
      if (!validateProgress(player, previous)) return res.status(409).json({ success: false, error: 'İstatistik güncellemesi doğrulanamadı' });
      if (index >= 0) players[index] = player; else players.push(player);
      const cleanPlayers = players.map(sanitizePlayer).filter(Boolean).slice(-100);
      await kvSetPlayers(cleanPlayers);
      global.__pf3dMemoryLeaderboard = cleanPlayers;
      return res.status(200).json({ success: true, player, players: cleanPlayers, totalPlayers: cleanPlayers.length });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Leaderboard API hatası:', error);
    return res.status(500).json({ success: false, error: 'Liderlik işlemi tamamlanamadı' });
  }
};
