// ==========================================================
// ONLINE ÇOK OYUNCULU ODA SİSTEMİ (online.js)
// 1v1 Düello (Forvet vs Kaleci) & 2 Kişilik Eşli Hücum (Co-op vs Bot Kaleci)
// Çift Katmanlı Mimari: WebRTC P2P (0ms Lag) + Firebase RTDB Kesintisiz Bulut Aktarımı
// "Bağlanılıyor"da takılma sorununu %100 ortadan kaldıran garanti bağlantı sistemi
// ==========================================================

// CO-OP 2 KİŞİLİK EŞLİ HÜCUM VARYASYONLARI
const COOP_SCENARIOS = [
  {
    id: 'wing_cross_volley',
    title: 'KANATTAN MUZ ORTA & 90\'A VOLE',
    desc: 'Sağ kanattan ceza sahasına adrese teslim kavisli orta aç, arkadaşın gelişine voleyi 90\'a çatsın!',
    passerPos: { x: 11.5, y: 0.11, z: 17.0 },
    shooterPos: { x: 1.5, y: 0.11, z: 9.5 },
    arcHeight: 2.6,
    curl: -0.45,
    flightDuration: 1.15,
    hasWall: false,
    roleTitle1: '🎯 ORTA AÇAN (KANAT)',
    roleDesc1: 'Ceza sahasında bekleyen arkadaşına kavisli orta kes!',
    roleTitle2: '💥 BİTİRİCİ (FORVET)',
    roleDesc2: 'Orta gelirken ceza sahasında pozisyon al, kaleye voleyi yapıştır!'
  },
  {
    id: 'wall_pass_attack',
    title: 'VER-KAÇ / DUVAR PASI ORGANİZASYONU',
    desc: 'Ceza yayından savunma arkasına al-ver pası! Savunmayı oyundan düşür ve köşeye plaseyi bırak!',
    passerPos: { x: -4.5, y: 0.11, z: 21.0 },
    shooterPos: { x: 2.2, y: 0.11, z: 14.5 },
    arcHeight: 0.35,
    curl: 0.1,
    flightDuration: 0.95,
    hasWall: true,
    roleTitle1: '⚡ DUVAR PASI (ORTA SAHA)',
    roleDesc1: 'Arkadaşının koşu yoluna savunma arkasına pası yuvarla!',
    roleTitle2: '🏃 GOLCÜ (FORVET)',
    roleDesc2: 'Pası kontrol ettiğin an kaleciyi gör ve uzak köşeye bırak!'
  },
  {
    id: 'edge_box_rocket',
    title: 'CEZA SAHASI DIŞI AL-VER & 115 KM/H FÜZE',
    desc: 'Kanattan ceza yayına yerden sert pas çıkar, yay üzerinden gelişine tek vuruşla çatala füze gönder!',
    passerPos: { x: -9.0, y: 0.11, z: 18.0 },
    shooterPos: { x: 0.0, y: 0.11, z: 20.0 },
    arcHeight: 0.25,
    curl: 0.0,
    flightDuration: 0.9,
    hasWall: false,
    roleTitle1: '🎯 YAY ÜZERİNE PAS (KANAT)',
    roleDesc1: 'Ceza sahası yayına arkadaşına yerden sert pas çıkar!',
    roleTitle2: '💣 ŞUTÖR (10 NUMARA)',
    roleDesc2: 'Yay üzerinde beklemeden gelişine çatala 115 km/h füze çek!'
  },
  {
    id: 'cross_header',
    title: 'ARKA DİREK AŞIRTMA ORTA & UÇAN KAFA',
    desc: 'Sol kanattan arka direğe havadan aşırtma orta, kalecinin uzanamayacağı köşeye uçan kafa vuruşu!',
    passerPos: { x: -11.0, y: 0.11, z: 15.5 },
    shooterPos: { x: 3.2, y: 0.11, z: 8.5 },
    arcHeight: 3.0,
    curl: 0.5,
    flightDuration: 1.2,
    hasWall: false,
    roleTitle1: '📐 ARKA DİREĞE ORTA (KANAT)',
    roleDesc1: 'Arka direkte bekleyen arkadaşına yüksek aşırtma orta kes!',
    roleTitle2: '🦅 KAFA VURUŞU (FORVET)',
    roleDesc2: 'Havalanan topa yüksel ve kalecinin tersine kafayı vur!'
  },
  {
    id: 'freekick_trick',
    title: 'AKILLI FRİKİK ORGANİZASYONU & BARAJI DELME',
    desc: 'Frikikte baraja vurmak yerine barajın sağına boşa kaçan arkadaşına aşırtma pası çıkar!',
    passerPos: { x: 0.0, y: 0.11, z: 23.0 },
    shooterPos: { x: 5.5, y: 0.11, z: 16.0 },
    arcHeight: 0.6,
    curl: 0.2,
    flightDuration: 0.95,
    hasWall: true,
    isFreeKick: true,
    roleTitle1: '🧠 ASİSTÇİ (FRİKİKÇİ)',
    roleDesc1: 'Baraja vurmak yerine boşa kaçan arkadaşına pası aktar!',
    roleTitle2: '⚡ BİTİRİCİ (GİZLİ GOLCÜ)',
    roleDesc2: 'Barajın arkasından fırla ve kaleci açıyı kapatmadan golü at!'
  }
];

// 5'Lİ FRİKİK TURNUVASI POZİSYONLARI (Her tur ikili olarak aynı pozisyondan kullanır)
const FREEKICK_TOURNEY_SPOTS = [
  { title: '1. TUR: 19m MERKEZ FRİKİK', distance: 19, spotX: 0.0, wall: 4 },
  { title: '2. TUR: 22m SOL ÇAPRAZ FRİKİK', distance: 22, spotX: -4.2, wall: 4 },
  { title: '3. TUR: 24m SAĞ ÇAPRAZ FRİKİK', distance: 24, spotX: 4.5, wall: 4 },
  { title: '4. TUR: 27m UZAK FÜZE FRİKİĞİ', distance: 27, spotX: -1.8, wall: 5 },
  { title: '5. TUR: 21m FİNAL FRİKİĞİ', distance: 21, spotX: 2.2, wall: 5 }
];

const ONLINE_MODES = {
  coop: {
    label: '🤝 2 KİŞİLİK EŞLİ HÜCUM (BOT KALECİ)',
    shortTitle: '2 Kişilik Eşli Hücum',
    badgeColor: '#00ff88',
    maxRounds: 6,
    next: 'duel'
  },
  duel: {
    label: '🧤 1v1 DÜELLO (KALECİ & FORVET)',
    shortTitle: '1v1 Düello',
    badgeColor: '#00f2fe',
    maxRounds: 5,
    next: 'freekick'
  },
  freekick: {
    label: "🎯 5'Lİ FRİKİK TURNUVASI (SIRA SIRA)",
    shortTitle: "5'li Frikik Turnuvası",
    badgeColor: '#ffd700',
    maxRounds: 10,
    next: 'coop'
  }
};

// Güvenilir STUN + Açık TURN Sunucuları (Simetrik NAT & CGNAT aşımı için)
const RTC_ICE_CONFIG = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
    { urls: 'stun:stun.services.mozilla.com' },
    { urls: 'stun:stun.cloudflare.com:3478' },
    {
      urls: 'turn:openrelay.metered.ca:80',
      username: 'openrelay',
      credential: 'openrelay'
    },
    {
      urls: 'turn:openrelay.metered.ca:443',
      username: 'openrelay',
      credential: 'openrelay'
    },
    {
      urls: 'turn:openrelay.metered.ca:443?transport=tcp',
      username: 'openrelay',
      credential: 'openrelay'
    }
  ]
};

class OnlineManager {
  constructor() {
    this.firebaseDbUrl = 'https://futbol-62e5b-default-rtdb.firebaseio.com';
    this.peer = null;
    this.conn = null;
    this.isHost = false;
    this.roomCode = null;
    this.connected = false;
    this.isOnlineMatch = false;
    this.transport = 'none'; // 'webrtc' veya 'firebase'

    this.playerId = 'pl_' + Math.random().toString(36).substr(2, 7);
    this.sendSeq = 0;
    this.lastReceivedSeq = {};
    this.firebaseRoomReady = false;
    this.peerReady = false;
    this._createRetryCount = 0;

    this.hostRoomEventSource = null;
    this.channelEventSource = null;
    this.roomHeartbeatTimer = null;
    this.connectionWatchdogTimer = null;

    // Oyun Modu: 'coop' (2 Kişilik Eşli Hücum), 'duel' (1v1) veya 'freekick' (5'li Frikik Turnuvası)
    this.gameMode = 'coop';

    // Online Maç Durumu
    this.myRole = 'passer'; // coop: 'passer'/'shooter', duel: 'striker'/'goalkeeper', freekick: 'shooter'/'spectator'
    this.localPlayerName = 'Oyuncu 1';
    this.remotePlayerName = 'Oyuncu 2';
    this.currentRound = 1;
    this.maxRounds = 6;
    this.score = { host: 0, guest: 0 };
    this.coopScore = { goals: 0, attempts: 0 };
    this.freekickMaxPerPlayer = 5;
    this.freekickHistory = { host: [], guest: [] };
    this.turnResolved = false;
    this.game = null;

    this.checkUrlRoomParam();
  }

  setGame(gameInstance) {
    this.game = gameInstance;
  }

  checkUrlRoomParam() {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const roomParam = urlParams.get('room');
      if (roomParam) {
        setTimeout(() => {
          const inputEl = document.getElementById('input-join-room-code');
          if (inputEl) inputEl.value = roomParam.trim().toUpperCase();
          const tabJoin = document.getElementById('tab-btn-join');
          if (tabJoin) tabJoin.click();
          const modalEl = document.getElementById('online-modal');
          if (modalEl) modalEl.classList.remove('hidden');
        }, 300);
      }
    } catch (e) {
      console.warn("URL Parametresi okunamadı:", e);
    }
  }

  generateRoomCode() {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  getPeerIdFromCode(code) {
    return `fc3d-duel-${code.trim().toUpperCase()}`;
  }

  // Tüm önceki bağlantıları, timerları ve SSE dinleyicilerini temizle
  cleanup(isUnload = false) {
    if (this.connectionWatchdogTimer) {
      clearTimeout(this.connectionWatchdogTimer);
      this.connectionWatchdogTimer = null;
    }
    if (this.roomHeartbeatTimer) {
      clearInterval(this.roomHeartbeatTimer);
      this.roomHeartbeatTimer = null;
    }
    if (this.hostRoomEventSource) {
      this.hostRoomEventSource.close();
      this.hostRoomEventSource = null;
    }
    if (this.channelEventSource) {
      this.channelEventSource.close();
      this.channelEventSource = null;
    }
    if (this.conn) {
      try { this.conn.close(); } catch (e) {}
      this.conn = null;
    }
    if (this.peer) {
      try { this.peer.destroy(); } catch (e) {}
      this.peer = null;
    }

    if (this.isHost && this.roomCode && this.firebaseDbUrl && this.firebaseRoomReady) {
      const roomDelUrl = `${this.firebaseDbUrl}/rooms/${this.roomCode}.json`;
      if (isUnload && navigator.sendBeacon) {
        // Tarayıcı kapanırken odayı temizle
        fetch(roomDelUrl, { method: 'DELETE', keepalive: true }).catch(() => {});
      } else {
        fetch(roomDelUrl, { method: 'DELETE' }).catch(() => {});
      }
    }

    this.connected = false;
    this.isOnlineMatch = false;
    this.transport = 'none';
    this.firebaseRoomReady = false;
    this.peerReady = false;
  }

  resolveLocalDisplayName(inputName, fallbackLabel = 'Oyuncu 1') {
    const p = window.careerManager && window.careerManager.player;
    const careerName = p && p.name ? String(p.name).trim() : '';
    const raw = String(inputName || '').trim();
    const isGeneric = !raw || ['Yıldız Golcü', 'Ev Sahibi', 'Misafir', 'Oyuncu 1', 'Oyuncu 2'].includes(raw);
    if (isGeneric && careerName) return careerName;
    return raw || careerName || fallbackLabel;
  }

  // ==========================================================
  // 1. ODA OLUŞTUR (HOST)
  // ==========================================================
  async createRoom(playerName, isRetry = false) {
    if (!isRetry) {
      this._createRetryCount = 0;
    }
    this.cleanup();

    this.localPlayerName = this.resolveLocalDisplayName(playerName, 'Ev Sahibi');
    this.roomCode = this.generateRoomCode();
    this.isHost = true;

    // Seçili modu al
    const selectedCard = document.querySelector('.online-mode-card.selected');
    const chosenMode = (selectedCard && ONLINE_MODES[selectedCard.getAttribute('data-mode')])
      ? selectedCard.getAttribute('data-mode')
      : 'coop';
    this.gameMode = chosenMode;
    this.maxRounds = ONLINE_MODES[chosenMode].maxRounds;
    this.myRole = (chosenMode === 'duel') ? 'striker' : (chosenMode === 'freekick' ? 'shooter' : 'passer');

    this.updateStatusText(`Oda oluşturuluyor: #${this.roomCode}...`, "waiting");

    // 1. Firebase üzerinde odayı kaydetmeyi dene (erişim varsa yedek/hibrit mod açılır)
    const roomPayload = {
      createdAt: Date.now(),
      updatedAt: Date.now(),
      hostId: this.playerId,
      hostName: this.localPlayerName,
      gameMode: this.gameMode,
      status: 'waiting',
      peerId: this.getPeerIdFromCode(this.roomCode)
    };

    try {
      const fbRes = await fetch(`${this.firebaseDbUrl}/rooms/${this.roomCode}.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(roomPayload)
      });
      if (fbRes.ok) {
        this.firebaseRoomReady = true;
        console.log(`[Host] Firebase odası oluşturuldu: #${this.roomCode}`);
      } else {
        this.firebaseRoomReady = false;
        console.warn(`[Host] Firebase yazma reddedildi (HTTP ${fbRes.status}), doğrudan WebRTC P2P modunda devam ediliyor.`);
      }
    } catch (err) {
      this.firebaseRoomReady = false;
      console.warn("[Host] Firebase oda açma uyarısı, doğrudan WebRTC P2P devrede:", err);
    }

    if (typeof Peer === 'undefined' && !this.firebaseRoomReady) {
      this.updateStatusText("❌ Online bağlantı sunucularına ulaşılamadı! İnternetinizi kontrol edip tekrar deneyin.", "error");
      return;
    }

    // UI'ı bekleme moduna geçir
    this.showHostWaitingUI(this.roomCode);
    if (!this.firebaseRoomReady) {
      this.updateStatusText(`⏳ Oda #${this.roomCode} P2P sunucuya bağlanıyor...`, "waiting");
    }

    // 2. Firebase erişilebilir ise SSE + Heartbeat başlat
    if (this.firebaseRoomReady) {
      this.listenToHostRoom(this.roomCode);
      this.roomHeartbeatTimer = setInterval(() => {
        if (this.isHost && this.roomCode && this.firebaseRoomReady) {
          fetch(`${this.firebaseDbUrl}/rooms/${this.roomCode}/updatedAt.json`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(Date.now())
          }).catch(() => {});
        }
      }, 8000);
    }

    // 3. WebRTC P2P Hazırlığı (PeerJS Cloud Signaling - Firebase kapalı olsa bile tam çalışır)
    if (typeof Peer !== 'undefined') {
      try {
        const peerId = this.getPeerIdFromCode(this.roomCode);
        const activeCode = this.roomCode;
        this.peer = new Peer(peerId, {
          debug: 0,
          config: RTC_ICE_CONFIG
        });

        this.peer.on('open', (id) => {
          if (this.roomCode !== activeCode) return;
          this.peerReady = true;
          console.log('[Host] WebRTC Peer ID hazır:', id);
          const modeName = (ONLINE_MODES[this.gameMode] || ONLINE_MODES.coop).shortTitle;
          this.updateStatusText(`[${modeName}] Oda Kodu #${activeCode} hazır! Arkadaşın bekleniyor...`, "waiting");
        });

        this.peer.on('connection', (conn) => {
          if (this.roomCode !== activeCode) return;
          console.log('[Host] WebRTC P2P bağlantısı geldi!');
          this.conn = conn;
          this.setupPeerConnectionHandlers();
        });

        this.peer.on('error', (err) => {
          if (this.roomCode !== activeCode) return;
          console.warn('[Host] WebRTC bildirim:', err.type || err);
          if (err.type === 'unavailable-id' && !this.connected && this._createRetryCount < 3) {
            this._createRetryCount += 1;
            this.createRoom(playerName, true);
            return;
          }
          if (!this.firebaseRoomReady && !this.peerReady) {
            this.updateStatusText(`❌ P2P oda sunucusuna bağlanılamadı (${err.type || 'ağ hatası'}). Tekrar deneyin.`, "error");
          }
        });
      } catch (err) {
        console.warn('[Host] PeerJS başlatılamadı:', err);
        if (!this.firebaseRoomReady) {
          this.updateStatusText("❌ Online P2P motoru başlatılamadı!", "error");
        }
      }
    }
  }

  // Host: Misafirin Firebase odasına katılımını anlık dinle
  listenToHostRoom(code) {
    if (this.hostRoomEventSource) {
      this.hostRoomEventSource.close();
    }

    const roomUrl = `${this.firebaseDbUrl}/rooms/${code}.json`;
    try {
      this.hostRoomEventSource = new EventSource(roomUrl);
      this.hostRoomEventSource.onmessage = (event) => {
        try {
          const parsed = JSON.parse(event.data);
          const data = parsed && parsed.data ? parsed.data : parsed;
          if (!data) return;

          // Misafir odaya bağlandıysa
          if ((data.status === 'matched' || data.guestId) && !this.connected) {
            this.remotePlayerName = data.guestName || 'Misafir Oyuncu';
            console.log('[Host] Misafir odaya katıldı:', this.remotePlayerName);

            // Kanal dinleyicisini başlat (Misafir mesajları)
            this.listenToMessageChannel(code, 'guestMsg');

            // WebRTC 3.5 saniyede açılmazsa otomatik Firebase bulut aktarımına geç
            this.connectionWatchdogTimer = setTimeout(() => {
              if (!this.connected) {
                console.log('[Host] WebRTC doğrudan bağlantı gecikti. Firebase Kesintisiz Bulut Aktarımı ile maç başlatılıyor!');
                this.onConnectionEstablished('firebase');
              }
            }, 3200);
          }
        } catch (e) {
          console.warn('[Host] SSE veri işleme hatası:', e);
        }
      };

      this.hostRoomEventSource.onerror = () => {
        // SSE düşerse polling ile yedek dinle
        this.pollRoomAsFallback(code);
      };
    } catch (e) {
      this.pollRoomAsFallback(code);
    }
  }

  pollRoomAsFallback(code) {
    if (this._pollingActive || this.connected) return;
    this._pollingActive = true;
    const interval = setInterval(async () => {
      if (this.connected || !this.roomCode) {
        clearInterval(interval);
        this._pollingActive = false;
        return;
      }
      try {
        const res = await fetch(`${this.firebaseDbUrl}/rooms/${code}.json?t=${Date.now()}`);
        const data = await res.json();
        if (data && (data.status === 'matched' || data.guestId) && !this.connected) {
          this.remotePlayerName = data.guestName || 'Misafir Oyuncu';
          this.listenToMessageChannel(code, 'guestMsg');
          this.onConnectionEstablished('firebase');
          clearInterval(interval);
          this._pollingActive = false;
        }
      } catch (e) {}
    }, 1200);
  }

  // ==========================================================
  // 2. ODAYA KATIL (GUEST)
  // ==========================================================
  async joinRoom(code, playerName) {
    const rawCode = (code || '').trim().toUpperCase();
    if (!rawCode || rawCode.length < 3) {
      alert("Lütfen geçerli bir 4 haneli oda kodu girin!");
      return;
    }

    this.cleanup();

    this.localPlayerName = this.resolveLocalDisplayName(playerName, 'Misafir');
    this.roomCode = rawCode;
    this.isHost = false;

    this.updateStatusText(`🔍 #${this.roomCode} kodlu oda aranıyor...`, "waiting");

    // 1. Firebase odasını kontrol et (erişim varsa hızlı doğrulama + hibrit aktarım)
    let firebaseOk = false;
    let roomData = null;
    try {
      const res = await fetch(`${this.firebaseDbUrl}/rooms/${this.roomCode}.json?t=${Date.now()}`);
      if (res.ok) {
        firebaseOk = true;
        roomData = await res.json();
      } else {
        console.warn(`[Guest] Firebase oda sorgusu HTTP ${res.status}, doğrudan P2P bağlantısına geçiliyor.`);
      }
    } catch (err) {
      console.warn("[Guest] Firebase oda sorgu hatası, doğrudan P2P bağlantısına geçiliyor:", err);
    }

    const hasValidFirebaseRoom = Boolean(
      firebaseOk &&
      roomData &&
      roomData.hostId &&
      (Date.now() - (roomData.updatedAt || roomData.createdAt) <= 15 * 60 * 1000)
    );

    if (firebaseOk && roomData && roomData.hostId && !hasValidFirebaseRoom) {
      this.updateStatusText(`❌ #${this.roomCode} kodlu odanın süresi dolmuş! Yeni oda kurun.`, "error");
      return;
    }

    if (hasValidFirebaseRoom && roomData.status === 'in_game' && roomData.guestId && roomData.guestId !== this.playerId) {
      this.updateStatusText(`⚠️ #${this.roomCode} numaralı odada şu an maç oynanıyor!`, "error");
      return;
    }

    this.firebaseRoomReady = hasValidFirebaseRoom;

    if (hasValidFirebaseRoom) {
      this.remotePlayerName = roomData.hostName || 'Ev Sahibi';
      this.gameMode = ONLINE_MODES[roomData.gameMode] ? roomData.gameMode : 'coop';
      this.maxRounds = ONLINE_MODES[this.gameMode].maxRounds;
      this.updateStatusText(`🟢 #${this.roomCode} (${this.remotePlayerName}) odasına bağlanılıyor...`, "waiting");

      // Odaya misafir olarak kayıt ol
      try {
        await fetch(`${this.firebaseDbUrl}/rooms/${this.roomCode}.json`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            guestId: this.playerId,
            guestName: this.localPlayerName,
            status: 'matched',
            updatedAt: Date.now()
          })
        });
        console.log(`[Guest] Firebase odasına katılım bildirildi: #${this.roomCode}`);
      } catch (err) {
        console.warn("[Guest] Katılım kaydı hatası:", err);
      }

      // Firebase kanalını dinlemeye başla (Host mesajları)
      this.listenToMessageChannel(this.roomCode, 'hostMsg');
    } else {
      if (typeof Peer === 'undefined') {
        this.updateStatusText(`❌ #${this.roomCode} odasına ulaşılamadı (Online motoru yüklenemedi).`, "error");
        return;
      }
      this.updateStatusText(`🔗 #${this.roomCode} odasına doğrudan P2P bağlanılıyor...`, "waiting");
    }

    // WebRTC Doğrudan P2P Bağlantısı (Firebase kapalı olsa da tam çalışır)
    const targetPeerId = this.getPeerIdFromCode(this.roomCode);
    const activeCode = this.roomCode;
    if (typeof Peer !== 'undefined') {
      try {
        this.peer = new Peer({
          debug: 0,
          config: RTC_ICE_CONFIG
        });

        this.peer.on('open', () => {
          if (this.roomCode !== activeCode) return;
          console.log('[Guest] WebRTC Peer açıldı, bağlanılıyor:', targetPeerId);
          this.conn = this.peer.connect(targetPeerId, { reliable: true });
          this.setupPeerConnectionHandlers();
        });

        this.peer.on('error', (err) => {
          if (this.roomCode !== activeCode) return;
          console.warn('[Guest] WebRTC bildirim:', err.type || err);
          if (!this.firebaseRoomReady && !this.connected) {
            if (this.connectionWatchdogTimer) {
              clearTimeout(this.connectionWatchdogTimer);
              this.connectionWatchdogTimer = null;
            }
            if (err.type === 'peer-unavailable') {
              this.updateStatusText(`❌ #${activeCode} kodlu oda bulunamadı veya ev sahibi odadan çıktı! Kodu kontrol edin.`, "error");
            } else {
              this.updateStatusText(`❌ Bağlantı hatası (${err.type || 'WebRTC'}). Kodu kontrol edip tekrar deneyin.`, "error");
            }
          }
        });
      } catch (err) {
        console.warn('[Guest] PeerJS başlatılamadı:', err);
        if (!this.firebaseRoomReady) {
          this.updateStatusText(`❌ P2P bağlantı başlatılamadı!`, "error");
          return;
        }
      }
    }

    // Bağlantı Zamanlayıcısı:
    // - Firebase hazırsa 3.2 sn sonra bulut aktarımına düş
    // - Sadece P2P modundaysak 12 sn içinde açılamazsa kullanıcıya net zaman aşımı bildir
    if (this.firebaseRoomReady) {
      this.connectionWatchdogTimer = setTimeout(() => {
        if (!this.connected && this.roomCode === activeCode) {
          console.log('[Guest] WebRTC doğrudan bağlantı gecikti. Firebase Kesintisiz Bulut Aktarımı ile maç başlatılıyor!');
          this.onConnectionEstablished('firebase');
        }
      }, 3200);
    } else {
      this.connectionWatchdogTimer = setTimeout(() => {
        if (!this.connected && this.roomCode === activeCode) {
          this.updateStatusText(`❌ #${activeCode} odasına bağlanılamadı (zaman aşımı). Ev sahibinin odada beklediğinden emin olun.`, "error");
        }
      }, 12000);
    }
  }

  // WebRTC P2P Bağlantı Olaylarını Dinle
  setupPeerConnectionHandlers() {
    if (!this.conn) return;

    const onOpen = () => {
      if (this.connected) return;
      console.log('⚡ WebRTC P2P Doğrudan Veri Kanalı Açıldı!');
      if (this.connectionWatchdogTimer) {
        clearTimeout(this.connectionWatchdogTimer);
        this.connectionWatchdogTimer = null;
      }
      this.onConnectionEstablished('webrtc');
    };

    if (this.conn.open) {
      onOpen();
    } else {
      this.conn.on('open', onOpen);
    }

    this.conn.on('data', (data) => {
      this.handleIncomingData(data);
    });

    this.conn.on('close', () => {
      if (this.transport === 'webrtc') {
        console.log("WebRTC kapandı, Firebase bulut aktarımına geçiliyor...");
        this.transport = 'firebase';
      }
    });

    this.conn.on('error', (err) => {
      console.warn("WebRTC DataConnection hatası:", err);
    });
  }

  // Mesajlaşma Kanalını Dinle (Firebase SSE ile anlık paket alımı)
  listenToMessageChannel(roomCode, channelName) {
    if (this.channelEventSource) {
      this.channelEventSource.close();
    }

    const channelUrl = `${this.firebaseDbUrl}/rooms/${roomCode}/channel/${channelName}.json`;
    try {
      this.channelEventSource = new EventSource(channelUrl);
      this.channelEventSource.onmessage = (event) => {
        try {
          const parsed = JSON.parse(event.data);
          const data = parsed && parsed.data ? parsed.data : parsed;
          if (data && typeof data === 'object') {
            this.handleChannelPayload(data);
          }
        } catch (e) {
          console.warn("Kanal mesaj işleme hatası:", e);
        }
      };

      this.channelEventSource.onerror = () => {
        // SSE düşerse polling ile yedek dinle
        this.pollChannelAsFallback(roomCode, channelName);
      };
    } catch (e) {
      this.pollChannelAsFallback(roomCode, channelName);
    }
  }

  pollChannelAsFallback(roomCode, channelName) {
    if (this._channelPollingActive || !this.isOnlineMatch) return;
    this._channelPollingActive = true;
    const interval = setInterval(async () => {
      if (!this.isOnlineMatch || !this.roomCode) {
        clearInterval(interval);
        this._channelPollingActive = false;
        return;
      }
      try {
        const res = await fetch(`${this.firebaseDbUrl}/rooms/${roomCode}/channel/${channelName}.json?t=${Date.now()}`);
        const data = await res.json();
        if (data && typeof data === 'object') {
          this.handleChannelPayload(data);
        }
      } catch (e) {}
    }, 400);
  }

  // ==========================================================
  // BAĞLANTI TAMAMLANDI - MAÇI BAŞLAT
  // ==========================================================
  onConnectionEstablished(transportType = 'firebase') {
    if (this.connected) return;
    this.connected = true;
    this.isOnlineMatch = true;
    this.transport = transportType;

    const transportLabel = (transportType === 'webrtc') 
      ? '⚡ ULTRA DÜŞÜK GECİKME (P2P)' 
      : '☁️ KESİNTİSİZ BULUT AKTARIMI';

    console.log(`[OnlineManager] Maç Başlatılıyor! Aktarım: ${transportLabel}`);
    this.updateStatusText(`🟢 RAKİP BAĞLANDI! [${transportLabel}] SAHA YÜKLENİYOR...`, "success");

    // Kariyer Profili ve Handshake Gönder
    const p = window.careerManager && window.careerManager.player;
    this.send({
      type: 'handshake',
      name: this.localPlayerName,
      isHost: this.isHost,
      gameMode: this.gameMode,
      careerProfile: p ? {
        id: p.id,
        name: p.name,
        club: window.careerManager.getCurrentClub().name,
        ovr: p.overall,
        money: p.money,
        isRealPlayer: true
      } : null
    });

    setTimeout(() => {
      this.startOnlineMatch();
    }, 1000);
  }

  // Ortak Veri Gönderme Fonksiyonu (WebRTC + Firebase Çift Kanallı Güvence)
  send(payload) {
    if (!this.roomCode) return;
    const seq = ++this.sendSeq;
    const fullPayload = {
      ...payload,
      seq: seq,
      senderId: this.playerId,
      senderName: this.localPlayerName,
      time: Date.now()
    };

    // 1. WebRTC Veri Kanalı Açıksa Direkt Gönder (0ms)
    if (this.conn && this.conn.open) {
      try {
        this.conn.send(fullPayload);
      } catch (e) {
        console.warn("WebRTC send uyarısı:", e);
      }
    }

    // 2. Ayrık oyun olaylarını yedek kanala yaz. Firebase'de her frame konumu
    // aynı JSON düğümüne yazmak pas/şut olayını alıcı okumadan ezebiliyordu.
    const isCritical = (
      payload.type === 'handshake' ||
      payload.type === 'striker_shot' ||
      payload.type === 'gk_position' ||
      payload.type === 'round_result' ||
      payload.type === 'role_swap' ||
      payload.type === 'match_end' ||
      payload.type === 'switch_mode' ||
      payload.type === 'coop_pass' ||
      payload.type === 'coop_shot' ||
      payload.type === 'coop_result' ||
      payload.type === 'coop_round_advance' ||
      payload.type === 'coop_match_end' ||
      payload.type === 'freekick_shot' ||
      payload.type === 'freekick_result' ||
      payload.type === 'freekick_advance' ||
      payload.type === 'freekick_end'
    );

    const shouldWriteFallback = this.firebaseRoomReady && this.transport === 'firebase' && payload.type !== 'coop_player_pos';
    if (this.firebaseRoomReady && this.transport === 'firebase' && payload.type === 'coop_player_pos') {
      const channelName = this.isHost ? 'hostMsg' : 'guestMsg';
      fetch(`${this.firebaseDbUrl}/rooms/${this.roomCode}/channel/${channelName}/state.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fullPayload)
      }).catch(err => console.warn("Firebase konum iletim uyarısı:", err));
    }
    if (this.firebaseRoomReady && (isCritical || shouldWriteFallback)) {
      const channelName = this.isHost ? 'hostMsg' : 'guestMsg';
      fetch(`${this.firebaseDbUrl}/rooms/${this.roomCode}/channel/${channelName}/events.json`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fullPayload)
      }).catch(err => console.warn("Firebase kanal iletim uyarısı:", err));
    }
  }

  // Firebase yedeğinde konum durumu ve eylem kuyruğunu aynı anda işle.
  handleChannelPayload(payload) {
    if (!payload || typeof payload !== 'object') return;
    if (payload.type) {
      this.handleIncomingData(payload);
      return;
    }

    const events = payload.events && typeof payload.events === 'object'
      ? Object.values(payload.events)
      : [];
    events.sort((a, b) => (a.seq || 0) - (b.seq || 0));
    for (const event of events) this.handleIncomingData(event);
    if (payload.state && typeof payload.state === 'object') {
      this.handleIncomingData(payload.state);
    }
  }

  // Gelen Veriyi İşle (Çift Paket ve Yankı Koruması ile)
  handleIncomingData(data) {
    if (!data || !data.type) return;
    if (data.senderId === this.playerId) return; // Kendi yankını atla

    // Sıralı paket filtreleme (aynı paketi iki kez çalıştırma)
    if (data.seq) {
      const stream = data.type === 'coop_player_pos' ? 'state' : 'event';
      const key = `${data.senderId || 'remote'}:${stream}`;
      if (this.lastReceivedSeq[key] && data.seq <= this.lastReceivedSeq[key]) {
        return; // Zaten işlendi
      }
      this.lastReceivedSeq[key] = data.seq;
    }

    switch (data.type) {
      case 'handshake': {
        const incomingName = (data.careerProfile && data.careerProfile.name && (!data.name || ['Yıldız Golcü', 'Ev Sahibi', 'Misafir', 'Oyuncu 1', 'Oyuncu 2'].includes(data.name)))
          ? data.careerProfile.name
          : (data.name || (data.careerProfile && data.careerProfile.name));
        if (incomingName) {
          this.remotePlayerName = incomingName;
        }
        if (!this.isHost && data.gameMode && ONLINE_MODES[data.gameMode]) {
          const modeChanged = (this.gameMode !== data.gameMode);
          this.gameMode = data.gameMode;
          this.maxRounds = ONLINE_MODES[this.gameMode].maxRounds;
          if (this.isOnlineMatch && modeChanged) {
            this.updateModeToggleBtnUI();
            this.setupCurrentRound();
          }
        }
        if (this.isOnlineMatch) {
          if (this.gameMode === 'coop') {
            this.updateCoopScoreDisplay();
            if (this.game && this.game.playerModels && this.game.playerModels.updateTeammateLabel) {
              const roleTag = (this.game.coopRole === 'passer') ? 'FORVET' : 'PASÖR';
              this.game.playerModels.updateTeammateLabel(`${this.remotePlayerName} (${roleTag})`);
            }
          } else {
            this.updateOnlineScoreDisplay();
          }
          if (this.gameMode === 'freekick') this.updateFreekickTrackerUI();
        }
        if (window.careerManager) {
          const peerProfile = data.careerProfile
            ? { ...data.careerProfile, name: this.remotePlayerName || data.careerProfile.name }
            : (this.remotePlayerName ? { id: data.senderId, name: this.remotePlayerName, club: 'Online Rakip', ovr: 76, money: 45000 } : null);
          if (peerProfile) {
            window.careerManager.addOrUpdateOnlinePeer(peerProfile);
          }
        }
        break;
      }

      case 'switch_mode':
        this.switchGameMode(data.mode, false);
        break;

      case 'gk_position':
        if (this.myRole === 'striker' && this.game && this.game.playerModels) {
          this.game.playerModels.setGoalkeeperManualPosition(data.xRatio, data.yRatio !== undefined ? data.yRatio : 0.5, data.isDiving);
        }
        break;

      case 'striker_shot':
        if (this.myRole === 'goalkeeper' && this.game && this.game.ball) {
          if (data.foot && this.game.currentFoot) this.game.currentFoot = data.foot;
          if (data.shotType && this.game.shotType) this.game.shotType = data.shotType;

          if (this.game.playerModels) {
            this.game.playerModels.triggerKickAnimation(() => {
              this.game.ball.shoot(data.dirX, data.dirY, data.power, data.curl);
              this.game.updateSpeedHUD(data.power);
            }, data.isTrivela);
          } else {
            this.game.ball.shoot(data.dirX, data.dirY, data.power, data.curl);
            this.game.updateSpeedHUD(data.power);
          }
        }
        break;

      case 'round_result':
        this.applyRoundOutcome(data.outcome, data.scorer);
        break;

      case 'role_swap':
        this.currentRound = data.round;
        this.myRole = (this.myRole === 'striker') ? 'goalkeeper' : 'striker';
        this.setupCurrentRound();
        break;

      case 'match_end':
        this.showOnlineGameOverModal(data.winner);
        break;

      case 'coop_player_pos':
        if (this.game && this.game.playerModels && this.game.playerModels.teammate) {
          const tm = this.game.playerModels.teammate;
          tm.group.position.x = THREE.MathUtils.lerp(tm.group.position.x, data.x, 0.45);
          tm.group.position.z = THREE.MathUtils.lerp(tm.group.position.z, data.z, 0.45);
          tm.group.rotation.y = data.rotY;
          this.game.playerModels.updateRunningAnimation(tm, data.isMoving, data.isSprinting, 0.035);

          if (data.hasBall && this.game.ball && !this.game.ball.isMoving) {
            const fX = Math.sin(data.rotY);
            const fZ = Math.cos(data.rotY);
            this.game.ball.position.x = data.x + fX * 0.48;
            this.game.ball.position.z = data.z + fZ * 0.48;
            this.game.ball.position.y = this.game.ball.radius;
            this.game.ball.mesh.position.copy(this.game.ball.position);
            this.game.ball.shadow.position.set(this.game.ball.position.x, 0.015, this.game.ball.position.z);
          }
        }
        break;

      case 'coop_pass':
        if (this.game) {
          this.game.receiveCoopPass(data);
        }
        break;

      case 'coop_shot':
        if (this.game) {
          this.game.receiveCoopShot(data);
        }
        break;

      case 'coop_result':
        if (this.game) {
          this.coopScore = data.coopScore || this.coopScore;
          if (data.outcome === 'goal') {
            this.game.showGoalBanner("GOOOOOOL! HARİKA HÜCUM ORGANİZASYONU! 🚀");
            if (window.uiManager) window.uiManager.launchConfetti();
          } else if (data.outcome === 'save') {
            this.game.showGoalBanner("BOT KALECİ ÇIKARDI! KORNER!");
          } else {
            this.game.showGoalBanner("TOP AZ FARKLA DIŞARIDA!");
          }
          this.updateCoopScoreDisplay();
        }
        break;

      case 'coop_round_advance':
        this.currentRound = data.round;
        if (data.coopScore) this.coopScore = data.coopScore;
        this.setupCurrentRound();
        break;

      case 'coop_match_end':
        if (data.coopScore) this.coopScore = data.coopScore;
        this.showCoopGameOverModal(this.coopScore);
        break;

      case 'freekick_shot':
        if (this.game && this.game.playOnlineFreekickShot) {
          this.game.playOnlineFreekickShot(data);
        }
        break;

      case 'freekick_result':
        this.applyFreekickOutcome(data.outcome, data.shooterSide);
        break;

      case 'freekick_advance':
        this.currentRound = data.round;
        if (data.score) this.score = data.score;
        if (data.history) this.freekickHistory = data.history;
        this.setupCurrentRound();
        break;

      case 'freekick_end':
        if (data.score) this.score = data.score;
        if (data.history) this.freekickHistory = data.history;
        this.updateOnlineScoreDisplay();
        this.updateFreekickTrackerUI();
        this.showFreekickGameOverModal(data.winner);
        break;
    }
  }

  // ==========================================================
  // ONLINE MAÇI BAŞLAT VE TURLARI KUR
  // ==========================================================
  startOnlineMatch() {
    const modalEl = document.getElementById('online-modal');
    if (modalEl) modalEl.classList.add('hidden');

    this.currentRound = 1;
    this.score = { host: 0, guest: 0 };
    this.coopScore = { goals: 0, attempts: 0 };
    this.freekickHistory = { host: [], guest: [] };
    this.turnResolved = false;
    this.maxRounds = (ONLINE_MODES[this.gameMode] || ONLINE_MODES.coop).maxRounds;

    this.updateModeToggleBtnUI();
    this.setupCurrentRound();
  }

  setupCurrentRound() {
    if (!this.game) return;

    if (this.gameMode === 'coop') {
      this.setupCoopCurrentRound();
      return;
    }

    if (this.gameMode === 'freekick') {
      this.setupFreekickCurrentRound();
      return;
    }

    // 1v1 DÜELLO SENARYOSU
    const isStriker = (this.myRole === 'striker');
    const roleText = isStriker ? "⚡ ŞUT ÇEKEN (FORVET)" : "🧤 KALEYİ KORU (KALECİ)";

    const scenario = {
      type: (this.currentRound % 2 === 1) ? 'freekick' : 'penalty',
      title: `ONLINE 1v1 - TUR ${this.currentRound}/${this.maxRounds}`,
      desc: isStriker ? `Top senin elinde! Kaleciyi avla!` : `Rakip topun başında! Köşeyi kapat ve uç!`,
      distance: (this.currentRound % 2 === 1) ? 23 : 11
    };

    this.updateOnlineHUD(scenario, roleText);
    if (this.game.career && this.game.career.player) {
      this.game.career.player.position = isStriker ? 'ST' : 'GK';
    }
    this.game.setupScenario(scenario);
  }

  isMyFreekickTurn() {
    if (!this.isOnlineMatch || this.gameMode !== 'freekick') return false;
    const isHostTurn = (this.currentRound % 2 === 1);
    return isHostTurn ? this.isHost : !this.isHost;
  }

  setupFreekickCurrentRound() {
    this.turnResolved = false;
    const isHostTurn = (this.currentRound % 2 === 1);
    const isMyTurn = this.isMyFreekickTurn();
    this.myRole = isMyTurn ? 'shooter' : 'spectator';

    const pairIndex = Math.floor((this.currentRound - 1) / 2);
    const isSuddenDeath = pairIndex >= this.freekickMaxPerPlayer;
    const spot = FREEKICK_TOURNEY_SPOTS[pairIndex % FREEKICK_TOURNEY_SPOTS.length];
    const shotNum = pairIndex + 1;
    const activeName = isMyTurn ? this.localPlayerName : this.remotePlayerName;

    const roundLabel = isSuddenDeath
      ? `🔥 ALTIN FRİKİK #${shotNum}`
      : `🎯 FRİKİK TURNUVASI (${shotNum}/${this.freekickMaxPerPlayer})`;

    const scenario = {
      type: 'freekick',
      isOnlineFreekick: true,
      spectatorMode: !isMyTurn,
      shooterName: activeName,
      title: `${roundLabel} — ${spot.title}`,
      desc: isMyTurn
        ? `Sıra SENDE (${shotNum}/${this.freekickMaxPerPlayer})! Barajın üstünden 90'a falsola!`
        : `👀 Sıra ${activeName} oyuncusunda (${shotNum}/${this.freekickMaxPerPlayer})! Rakibin vuruşu izleniyor...`,
      distance: spot.distance,
      spotX: spot.spotX,
      wall: spot.wall
    };

    if (this.game.career && this.game.career.player) {
      this.game.career.player.position = 'ST';
    }

    this.updateOnlineHUD(scenario, isMyTurn ? '⚡ SIRA SENDE (ŞUTOR)' : `👀 İZLEYİCİ (${activeName})`);
    this.game.setupScenario(scenario);
    this.updateFreekickTrackerUI(isHostTurn ? 'host' : 'guest');
  }

  sendFreekickShot(shotData) {
    if (!this.isOnlineMatch || this.gameMode !== 'freekick') return;
    this.send({
      type: 'freekick_shot',
      ...shotData
    });
  }

  reportFreekickOutcome(outcome) {
    if (!this.isOnlineMatch || this.gameMode !== 'freekick') return;
    if (!this.isMyFreekickTurn() || this.turnResolved) return;
    this.turnResolved = true;

    const shooterSide = (this.currentRound % 2 === 1) ? 'host' : 'guest';
    this.send({
      type: 'freekick_result',
      outcome,
      shooterSide
    });
    this.applyFreekickOutcome(outcome, shooterSide, true);
  }

  applyFreekickOutcome(outcome, shooterSide, isAuthoritative = false) {
    if (outcome === 'goal') {
      this.score[shooterSide] += 1;
    }
    if (!this.freekickHistory[shooterSide]) this.freekickHistory[shooterSide] = [];
    this.freekickHistory[shooterSide].push(outcome);

    this.updateOnlineScoreDisplay();
    this.updateFreekickTrackerUI();

    if (this.game) {
      if (outcome === 'goal') {
        this.game.showGoalBanner(`⚽ GOOOOL! (${shooterSide === 'host' ? (this.isHost ? this.localPlayerName : this.remotePlayerName) : (this.isHost ? this.remotePlayerName : this.localPlayerName)})`);
        if (window.uiManager && this.isMyFreekickTurn()) window.uiManager.launchConfetti();
      } else if (outcome === 'save') {
        this.game.showGoalBanner('🧤 BOT KALECİ KURTARDI!');
      } else {
        this.game.showGoalBanner('❌ FRİKİK DIŞARI GİTTİ!');
      }
    }

    if (!isAuthoritative) return;

    setTimeout(() => {
      const regularTotal = this.freekickMaxPerPlayer * 2;
      const isPairComplete = (this.currentRound % 2 === 0);

      if (this.currentRound >= regularTotal && isPairComplete && this.score.host !== this.score.guest) {
        const winner = (this.score.host > this.score.guest) ? 'host' : 'guest';
        this.send({
          type: 'freekick_end',
          winner,
          score: this.score,
          history: this.freekickHistory
        });
        this.showFreekickGameOverModal(winner);
        return;
      }

      this.currentRound += 1;
      if (this.currentRound === regularTotal + 1 && this.game) {
        this.game.showGoalBanner('🔥 EŞİTLİK! ALTIN FRİKİK SERİSİ BAŞLADI!');
      }

      this.send({
        type: 'freekick_advance',
        round: this.currentRound,
        score: this.score,
        history: this.freekickHistory
      });
      this.setupCurrentRound();
    }, 2300);
  }

  updateFreekickTrackerUI(activeSide = null) {
    const el = document.getElementById('hud-freekick-tracker');
    if (!el) return;
    if (!this.isOnlineMatch || this.gameMode !== 'freekick') {
      el.classList.add('hidden');
      return;
    }
    el.classList.remove('hidden');

    const hostName = this.isHost ? this.localPlayerName : this.remotePlayerName;
    const guestName = this.isHost ? this.remotePlayerName : this.localPlayerName;
    const totalSlots = Math.max(
      this.freekickMaxPerPlayer,
      this.freekickHistory.host.length + (activeSide === 'host' ? 1 : 0),
      this.freekickHistory.guest.length + (activeSide === 'guest' ? 1 : 0)
    );

    const renderSlots = (arr, side) => {
      let html = '';
      for (let i = 0; i < totalSlots; i++) {
        const res = arr[i];
        if (res === 'goal') {
          html += '<span class="fk-slot goal" title="Gol">⚽</span>';
        } else if (res === 'save') {
          html += '<span class="fk-slot save" title="Kaleci Kurtardı">🧤</span>';
        } else if (res === 'miss') {
          html += '<span class="fk-slot miss" title="Kaçtı">❌</span>';
        } else if (i === arr.length && activeSide === side) {
          html += '<span class="fk-slot active" title="Sıradaki Vuruş">🎯</span>';
        } else {
          html += '<span class="fk-slot pending">·</span>';
        }
      }
      return html;
    };

    const escape = (s) => String(s || '').replace(/[<>&"']/g, '');
    el.innerHTML = `
      <div class="fk-player-row ${activeSide === 'host' ? 'is-active' : ''}">
        <span class="fk-player-name">${escape(hostName)}</span>
        <span class="fk-slots">${renderSlots(this.freekickHistory.host, 'host')}</span>
      </div>
      <div class="fk-player-row ${activeSide === 'guest' ? 'is-active' : ''}">
        <span class="fk-player-name">${escape(guestName)}</span>
        <span class="fk-slots">${renderSlots(this.freekickHistory.guest, 'guest')}</span>
      </div>
    `;
  }

  showFreekickGameOverModal(winner) {
    const isWinner = (winner === 'host' && this.isHost) || (winner === 'guest' && !this.isHost);
    const modal = document.getElementById('online-result-modal');
    const title = document.getElementById('online-result-title');
    const text = document.getElementById('online-result-text');
    const score = document.getElementById('online-result-score');

    const formatIcons = (arr) => (arr || []).map((r) => (r === 'goal' ? '⚽' : (r === 'save' ? '🧤' : '❌'))).join(' ');
    const hostName = this.isHost ? this.localPlayerName : this.remotePlayerName;
    const guestName = this.isHost ? this.remotePlayerName : this.localPlayerName;

    if (isWinner) {
      title.innerText = "🏆 FRİKİK TURNUVASI ŞAMPİYONU SENSİN!";
      title.style.color = "#ffd700";
      if (window.uiManager) window.uiManager.launchConfetti();
    } else {
      title.innerText = "🥈 FRİKİK TURNUVASI BİTTİ!";
      title.style.color = "#00f2fe";
    }

    if (score) score.innerText = `${this.score.host} - ${this.score.guest}`;
    if (text) {
      text.innerHTML =
        `${isWinner ? `${this.remotePlayerName} karşısında frikik kupasını kaldırdın!` : `Kupayı ${this.remotePlayerName} kazandı!`}<br><br>` +
        `<b>${hostName}:</b> ${formatIcons(this.freekickHistory.host)}<br>` +
        `<b>${guestName}:</b> ${formatIcons(this.freekickHistory.guest)}`;
    }
    if (modal) modal.classList.remove('hidden');

    const btnRematch = document.getElementById('btn-online-rematch');
    if (btnRematch) {
      btnRematch.onclick = () => window.location.reload();
    }
  }

  setupCoopCurrentRound() {
    const scenIdx = (this.currentRound - 1) % COOP_SCENARIOS.length;
    const scen = COOP_SCENARIOS[scenIdx];

    const isHostPasser = (this.currentRound % 2 === 1);
    this.myRole = (this.isHost ? isHostPasser : !isHostPasser) ? 'passer' : 'shooter';

    const roleTitle = (this.myRole === 'passer') ? scen.roleTitle1 : scen.roleTitle2;
    const roleDesc = (this.myRole === 'passer') ? scen.roleDesc1 : scen.roleDesc2;

    this.updateCoopHUD(scen, roleTitle, roleDesc);
    this.game.setupCoopScenario(scen, this.myRole);
  }

  // 1v1 Veri Gönderimleri
  sendGoalkeeperMove(xRatio, yRatio = 0.5, isDiving = false) {
    if (this.isOnlineMatch && this.myRole === 'goalkeeper') {
      this.send({
        type: 'gk_position',
        xRatio: xRatio,
        yRatio: yRatio,
        isDiving: isDiving
      });
    }
  }

  sendShot(dirX, dirY, power, curl, isTrivela = false, foot = 'right', shotType = 'normal') {
    if (this.isOnlineMatch && this.myRole === 'striker') {
      this.send({
        type: 'striker_shot',
        dirX: dirX,
        dirY: dirY,
        power: power,
        curl: curl,
        isTrivela: isTrivela,
        foot: foot,
        shotType: shotType
      });
    }
  }

  // Co-op Veri Gönderimleri
  throttleSendPlayerPos(pos, rotY, isMoving, isSprinting, hasBall) {
    if (!this.isOnlineMatch || !this.connected) return;
    const now = performance.now();
    const interval = (this.transport === 'webrtc') ? 40 : 80;
    if (this._lastPosSend && (now - this._lastPosSend) < interval) return;
    this._lastPosSend = now;

    this.send({
      type: 'coop_player_pos',
      x: Math.round(pos.x * 100) / 100,
      z: Math.round(pos.z * 100) / 100,
      rotY: Math.round(rotY * 100) / 100,
      isMoving: isMoving,
      isSprinting: isSprinting,
      hasBall: hasBall
    });
  }

  sendCoopPass(targetPos, power, curl, arcHeight, flightDuration) {
    if (this.isOnlineMatch && this.gameMode === 'coop') {
      this.send({
        type: 'coop_pass',
        targetPos: targetPos,
        power: power,
        curl: curl,
        arcHeight: arcHeight,
        flightDuration: flightDuration
      });
    }
  }

  sendCoopShot(dirX, dirY, power, curl, shotType = 'ground') {
    if (this.isOnlineMatch && this.gameMode === 'coop') {
      this.send({
        type: 'coop_shot',
        dirX: dirX,
        dirY: dirY,
        power: power,
        curl: curl,
        shotType: shotType
      });
    }
  }

  reportCoopOutcome(outcome) {
    if (!this.isOnlineMatch || this.gameMode !== 'coop') return;

    if (this.isHost) {
      this.applyCoopOutcome(outcome);
      this.send({
        type: 'coop_result',
        outcome: outcome,
        coopScore: this.coopScore
      });
    }
  }

  applyCoopOutcome(outcome) {
    this.coopScore.attempts++;
    if (outcome === 'goal') {
      this.coopScore.goals++;
    }

    this.updateCoopScoreDisplay();

    setTimeout(() => {
      if (this.isHost) {
        if (this.currentRound < this.maxRounds) {
          this.currentRound++;
          this.send({
            type: 'coop_round_advance',
            round: this.currentRound,
            coopScore: this.coopScore
          });
          this.setupCurrentRound();
        } else {
          this.send({
            type: 'coop_match_end',
            coopScore: this.coopScore
          });
          this.showCoopGameOverModal(this.coopScore);
        }
      }
    }, 2500);
  }

  reportOutcome(outcome) {
    if (!this.isOnlineMatch || this.gameMode === 'coop') return;

    const scorer = (this.myRole === 'striker') ? (this.isHost ? 'host' : 'guest') : (this.isHost ? 'guest' : 'host');

    if (this.isHost) {
      this.applyRoundOutcome(outcome, scorer);
      this.send({
        type: 'round_result',
        outcome: outcome,
        scorer: scorer
      });
    }
  }

  applyRoundOutcome(outcome, scorer) {
    if (outcome === 'goal') {
      if (scorer === 'host') this.score.host++;
      else this.score.guest++;
    }

    this.updateOnlineScoreDisplay();

    setTimeout(() => {
      if (this.isHost) {
        if (this.currentRound < this.maxRounds) {
          this.currentRound++;
          this.myRole = (this.myRole === 'striker') ? 'goalkeeper' : 'striker';
          this.send({
            type: 'role_swap',
            round: this.currentRound
          });
          this.setupCurrentRound();
        } else {
          let winner = 'draw';
          if (this.score.host > this.score.guest) winner = 'host';
          else if (this.score.guest > this.score.host) winner = 'guest';

          this.send({ type: 'match_end', winner: winner });
          this.showOnlineGameOverModal(winner);
        }
      }
    }, 2400);
  }

  // HUD GÜNCELLEMELERİ
  updateOnlineHUD(scenario, roleText) {
    const titleEl = document.getElementById('hud-scenario-title');
    const descEl = document.getElementById('hud-scenario-desc');
    const distEl = document.getElementById('hud-match-distance');

    if (titleEl) titleEl.innerText = scenario.title;
    if (descEl) descEl.innerHTML = `<b style="color: #00f2fe;">${roleText}</b> - ${scenario.desc}`;
    if (distEl) distEl.innerText = scenario.distance + 'm';

    this.updateOnlineScoreDisplay();
  }

  updateCoopHUD(scen, roleTitle, roleDesc) {
    const titleEl = document.getElementById('hud-scenario-title');
    const descEl = document.getElementById('hud-scenario-desc');
    const distEl = document.getElementById('hud-match-distance');

    if (titleEl) titleEl.innerText = `TUR ${this.currentRound}/${this.maxRounds}: ${scen.title}`;
    if (descEl) descEl.innerHTML = `<b style="color: #00ff88;">${roleTitle}</b> - ${roleDesc}`;
    if (distEl) distEl.innerText = `${Math.round(scen.passerPos.z)}m`;

    this.updateCoopScoreDisplay();
  }

  updateOnlineScoreDisplay() {
    const homeTeamEl = document.getElementById('hud-team-home');
    const awayTeamEl = document.getElementById('hud-team-away');
    const scoreEl = document.getElementById('hud-score-display');

    if (homeTeamEl) homeTeamEl.innerText = this.isHost ? this.localPlayerName : this.remotePlayerName;
    if (awayTeamEl) awayTeamEl.innerText = this.isHost ? this.remotePlayerName : this.localPlayerName;
    if (scoreEl) scoreEl.innerText = `${this.score.host} - ${this.score.guest}`;
  }

  updateCoopScoreDisplay() {
    const homeTeamEl = document.getElementById('hud-team-home');
    const awayTeamEl = document.getElementById('hud-team-away');
    const scoreEl = document.getElementById('hud-score-display');

    const localLabel = (this.localPlayerName || 'SEN').toUpperCase();
    const remoteLabel = (this.remotePlayerName || 'ARKADAŞIN').toUpperCase();
    if (homeTeamEl) homeTeamEl.innerText = this.isHost ? localLabel : remoteLabel;
    if (awayTeamEl) awayTeamEl.innerText = this.isHost ? remoteLabel : localLabel;
    if (scoreEl) scoreEl.innerText = `🤝 ${this.coopScore.goals}/${this.coopScore.attempts}`;
  }

  // OYUN BİTTİ EKRANLARI
  showOnlineGameOverModal(winner) {
    const isWinner = (winner === 'host' && this.isHost) || (winner === 'guest' && !this.isHost);
    const isDraw = (winner === 'draw');

    const modal = document.getElementById('online-result-modal');
    const title = document.getElementById('online-result-title');
    const text = document.getElementById('online-result-text');
    const score = document.getElementById('online-result-score');

    if (isDraw) {
      title.innerText = "🤝 DOSTLUK KAZANDI: BERABERE!";
      title.style.color = "#f1c40f";
      text.innerText = "Nefes kesen penaltı düellosu berabere bitti!";
    } else if (isWinner) {
      title.innerText = "🏆 ŞAMPİYON SENSİN! TEBRİKLER!";
      title.style.color = "#00ff88";
      text.innerText = `${this.remotePlayerName} karşısında sahadan zaferle ayrıldın!`;
      if (window.uiManager) window.uiManager.launchConfetti();
    } else {
      title.innerText = "🥈 MAÇ BİTTİ!";
      title.style.color = "#e74c3c";
      text.innerText = `Bu sefer ${this.remotePlayerName} galip geldi!`;
    }

    if (score) score.innerText = `${this.score.host} - ${this.score.guest}`;
    if (modal) modal.classList.remove('hidden');

    const btnRematch = document.getElementById('btn-online-rematch');
    if (btnRematch) {
      btnRematch.onclick = () => {
        window.location.reload();
      };
    }
  }

  showCoopGameOverModal(score) {
    const modal = document.getElementById('online-result-modal');
    const title = document.getElementById('online-result-title');
    const text = document.getElementById('online-result-text');
    const scoreEl = document.getElementById('online-result-score');

    const successRate = Math.round((score.goals / Math.max(1, score.attempts)) * 100);
    title.innerText = "🤝 EFSANE İKİLİ! HÜCUM TAMAMLANDI!";
    title.style.color = "#00ff88";
    if (scoreEl) scoreEl.innerText = `${score.goals} / ${score.attempts} GOL`;

    if (successRate >= 75) {
      text.innerText = `⭐⭐⭐ MÜTHİŞ UYUM! %${successRate} başarı oranıyla dünya çapında bir hücum tandemi oldunuz! Bot kaleciyi çaresiz bıraktınız!`;
    } else if (successRate >= 45) {
      text.innerText = `⭐⭐ HARİKA PERFORMANS! %${successRate} başarı oranıyla harika organizasyonlar yaptınız!`;
    } else {
      text.innerText = `⭐ İYİ MÜCADELE! %${successRate} başarı oranı. Bir dahaki sefere daha keskin vuruşlarla 90'ı avlayın!`;
    }

    if (window.uiManager && score.goals > 0) window.uiManager.launchConfetti();
    if (modal) modal.classList.remove('hidden');

    const btnRematch = document.getElementById('btn-online-rematch');
    if (btnRematch) {
      btnRematch.onclick = () => {
        window.location.reload();
      };
    }
  }

  // ==========================================================
  // CANLI MOD DEĞİŞTİRME METODLARI
  // ==========================================================
  toggleGameMode() {
    if (!this.isOnlineMatch) return;
    const nextMode = (ONLINE_MODES[this.gameMode] || ONLINE_MODES.coop).next;
    this.switchGameMode(nextMode, true);
  }

  switchGameMode(newMode, broadcast = true) {
    this.gameMode = ONLINE_MODES[newMode] ? newMode : 'coop';
    this.currentRound = 1;
    this.score = { host: 0, guest: 0 };
    this.coopScore = { goals: 0, attempts: 0 };
    this.freekickHistory = { host: [], guest: [] };
    this.turnResolved = false;
    this.maxRounds = ONLINE_MODES[this.gameMode].maxRounds;

    this.updateModeToggleBtnUI();

    if (broadcast) {
      this.send({
        type: 'switch_mode',
        mode: this.gameMode
      });
    }

    const modeTitle = ONLINE_MODES[this.gameMode].label;

    if (this.game) {
      this.game.showGoalBanner("🎮 MOD: " + modeTitle);
      this.setupCurrentRound();
    }
  }

  updateModeToggleBtnUI() {
    const btnToggle = document.getElementById('btn-online-mode-toggle');
    if (!btnToggle) return;

    if (!this.isOnlineMatch) {
      btnToggle.style.display = 'none';
      return;
    }

    btnToggle.style.display = 'inline-flex';
    const nextMode = (ONLINE_MODES[this.gameMode] || ONLINE_MODES.coop).next;
    const nextMeta = ONLINE_MODES[nextMode];
    btnToggle.innerHTML = `🔄 MODU DEĞİŞTİR: ${nextMeta.shortTitle.toUpperCase()}`;
    btnToggle.title = `Tıkla ve ${nextMeta.label} Moduna Geç`;
    btnToggle.className = `hud-btn online-mode-toggle-btn ${this.gameMode === 'coop' ? 'coop-active' : 'duel-active'}`;
  }

  toggleHostLobbyMode() {
    this.gameMode = (ONLINE_MODES[this.gameMode] || ONLINE_MODES.coop).next;
    this.updateHostWaitingModeUI();
    const modeCards = document.querySelectorAll('.online-mode-card');
    modeCards.forEach(c => {
      if (c.getAttribute('data-mode') === this.gameMode) {
        c.classList.add('selected');
      } else {
        c.classList.remove('selected');
      }
    });

    if (this.isHost && this.roomCode && this.firebaseRoomReady) {
      fetch(`${this.firebaseDbUrl}/rooms/${this.roomCode}/gameMode.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.gameMode)
      }).catch(() => {});
    }
  }

  updateHostWaitingModeUI() {
    const badge = document.getElementById('host-waiting-mode-badge');
    if (badge) {
      const meta = ONLINE_MODES[this.gameMode] || ONLINE_MODES.coop;
      badge.innerHTML = meta.label;
      badge.style.color = meta.badgeColor;
    }
  }

  // ARAYÜZ GÜNCELLEMELERİ
  showHostWaitingUI(code) {
    const codeDisplay = document.getElementById('host-room-code-display');
    const waitingBox = document.getElementById('host-waiting-box');
    const initBox = document.getElementById('host-init-box');

    if (codeDisplay) codeDisplay.innerText = code;
    if (waitingBox) waitingBox.classList.remove('hidden');
    if (initBox) initBox.classList.add('hidden');

    this.updateHostWaitingModeUI();
    const modeName = (ONLINE_MODES[this.gameMode] || ONLINE_MODES.coop).shortTitle;
    this.updateStatusText(`[${modeName}] Oda Kodu #${code} hazır! Arkadaşın bekleniyor...`, "waiting");

    const shareUrl = `${window.location.origin}${window.location.pathname}?room=${code}`;
    const copyBtn = document.getElementById('btn-copy-room-link');
    if (copyBtn) {
      copyBtn.onclick = () => {
        navigator.clipboard.writeText(shareUrl).then(() => {
          copyBtn.innerText = "✅ LİNK KOPYALANDI!";
          setTimeout(() => { copyBtn.innerText = "📋 ODA LİNKİNİ KOPYALA"; }, 2000);
        }).catch(() => {
          copyBtn.innerText = `KOD: ${code}`;
        });
      };
    }
  }

  updateStatusText(msg, type = "normal") {
    const statusEl = document.getElementById('online-connection-status');
    if (!statusEl) return;
    statusEl.innerText = msg;
    statusEl.className = `online-status-badge status-${type}`;
  }
}

// Pencere kapanırken host odasını temizle
window.addEventListener('beforeunload', () => {
  if (window.onlineManager) {
    window.onlineManager.cleanup(true);
  }
});

window.onlineManager = new OnlineManager();
