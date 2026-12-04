// Otomatik olarak scripts/auto-deploy.js tarafından güncellenir.
window.SITE_UPDATES = [
  {
    "version": "v25",
    "commit": "hazirlaniyor",
    "commitUrl": "https://github.com/facheliontus/futbol/commits/main",
    "date": "2026-12-04 17:05:36",
    "title": "3D stadyum grafikleri gelistirildi (gece gokyuzu kubbesi, 3 noktali projektör ve kontur isiklandirmasi, 2048px golgeler, 1024px anizotropik bicilmis cim dokusu, tribün cati kanopisi) ve tum sut/trivela/vole/kafa/baraj/calim/ag animasyonlari ile kamera takibi 60-144 FPS rAF ve kare hizindan bagimsiz yumusak sonumlemeye gecirilerek akicilik artirildi.",
    "summary": "4 dosya güncellendi (+498 / -236 satır).",
    "highlights": [
      "[Güncellendi] js/game.js (+67/-35) — Eklenen/güncellenen fonksiyon/sınıflar: setCameraFollowBall, updateFollowCamera",
      "[Güncellendi] js/physics.js (+27/-11) — İçerik düzenlemesi: ballTexture.anisotropy = 4;",
      "[Güncellendi] js/player.js (+119/-90) — Eklenen/güncellenen fonksiyon/sınıflar: runCharacterAnim",
      "[Güncellendi] js/stadium.js (+285/-100) — Eklenen/güncellenen fonksiyon/sınıflar: createSkyDome"
    ],
    "stats": {
      "filesChanged": 4,
      "filesAdded": 0,
      "filesModified": 4,
      "filesDeleted": 0,
      "linesAdded": 498,
      "linesRemoved": 236
    },
    "files": [
      {
        "path": "js/game.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 67,
        "removed": 35,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: setCameraFollowBall, updateFollowCamera"
        ]
      },
      {
        "path": "js/physics.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 27,
        "removed": 11,
        "details": [
          "İçerik düzenlemesi: ballTexture.anisotropy = 4;"
        ]
      },
      {
        "path": "js/player.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 119,
        "removed": 90,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: runCharacterAnim"
        ]
      },
      {
        "path": "js/stadium.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 285,
        "removed": 100,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: createSkyDome"
        ]
      }
    ]
  },
  {
    "version": "v24",
    "commit": "hazirlaniyor",
    "commitUrl": "https://github.com/facheliontus/futbol/commits/main",
    "date": "2026-12-04 16:49:53",
    "title": "Plase falso verirken yanlislikla trivela vurma hatasi duzeltildi; alttaki sag/sol ayak secim butonu kaldirildi ve vurus tipine, falso yonune ve nisan acisina gore dogal ayak secimi otomatiklestirildi.",
    "summary": "3 dosya güncellendi (+83 / -49 satır).",
    "highlights": [
      "[Güncellendi] index.html (+2/-3) — İçerik düzenlemesi: <!-- İnteraktif Kavis, Şut Tipi & Kamera Kontrolü -->",
      "[Güncellendi] js/game.js (+80/-44) — Eklenen/güncellenen fonksiyon/sınıflar: getAutoFoot, syncAutoFoot",
      "[Güncellendi] js/player.js (+1/-2) — İçerik düzenlemesi: const labelSprite = this.createNameLabelSprite(String(name || 'YILDIZ'), 'rgba(0, 242..."
    ],
    "stats": {
      "filesChanged": 3,
      "filesAdded": 0,
      "filesModified": 3,
      "filesDeleted": 0,
      "linesAdded": 83,
      "linesRemoved": 49
    },
    "files": [
      {
        "path": "index.html",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Arayüz (HTML)",
        "added": 2,
        "removed": 3,
        "details": [
          "İçerik düzenlemesi: <!-- İnteraktif Kavis, Şut Tipi & Kamera Kontrolü -->"
        ]
      },
      {
        "path": "js/game.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 80,
        "removed": 44,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: getAutoFoot, syncAutoFoot"
        ]
      },
      {
        "path": "js/player.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 1,
        "removed": 2,
        "details": [
          "İçerik düzenlemesi: const labelSprite = this.createNameLabelSprite(String(name || 'YILDIZ'), 'rgba(0, 242..."
        ]
      }
    ]
  },
  {
    "version": "v23",
    "commit": "hazirlaniyor",
    "commitUrl": "https://github.com/facheliontus/futbol/commits/main",
    "date": "2026-12-04 16:42:08",
    "title": "Eklemli 3D karakter anatomisi, kosarak gelip vurma ve gercekci kosu/sut fizikleri eklendi",
    "summary": "2 dosya güncellendi (+573 / -186 satır).",
    "highlights": [
      "[Güncellendi] js/game.js (+24/-10) — İçerik düzenlemesi: const gpBallPos = (!this.isCoopMatch && this.ball) ? this.ball.position.clone() : nul...",
      "[Güncellendi] js/player.js (+549/-176) — Eklenen/güncellenen fonksiyon/sınıflar: createAthleticLeg, createAthleticArms, spawnKickDust, triggerKickAnimation, triggerTrivelaAnimation"
    ],
    "stats": {
      "filesChanged": 2,
      "filesAdded": 0,
      "filesModified": 2,
      "filesDeleted": 0,
      "linesAdded": 573,
      "linesRemoved": 186
    },
    "files": [
      {
        "path": "js/game.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 24,
        "removed": 10,
        "details": [
          "İçerik düzenlemesi: const gpBallPos = (!this.isCoopMatch && this.ball) ? this.ball.position.clone() : nul..."
        ]
      },
      {
        "path": "js/player.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 549,
        "removed": 176,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: createAthleticLeg, createAthleticArms, spawnKickDust, triggerKickAnimation, triggerTrivelaAnimation"
        ]
      }
    ]
  },
  {
    "version": "v22",
    "commit": "hazirlaniyor",
    "commitUrl": "https://github.com/facheliontus/futbol/commits/main",
    "date": "2026-12-04 15:34:10",
    "title": "2v2 ve tum online ekranlarda gercek kariyer isimlerinin gosterilmesi saglandi",
    "summary": "5 dosya güncellendi (+100 / -40 satır).",
    "highlights": [
      "[Güncellendi] index.html (+1/-1) — Eklenen/güncellenen arayüz öğeleri: #input-online-player-name",
      "[Güncellendi] js/game.js (+15/-7) — İçerik düzenlemesi: const om = window.onlineManager;",
      "[Güncellendi] js/online.js (+35/-13) — Eklenen/güncellenen fonksiyon/sınıflar: resolveLocalDisplayName",
      "[Güncellendi] js/player.js (+36/-17) — Eklenen/güncellenen fonksiyon/sınıflar: updateTeammateLabel",
      "[Güncellendi] js/ui.js (+13/-2) — İçerik düzenlemesi: const onlineInput = document.getElementById('input-online-player-name');"
    ],
    "stats": {
      "filesChanged": 5,
      "filesAdded": 0,
      "filesModified": 5,
      "filesDeleted": 0,
      "linesAdded": 100,
      "linesRemoved": 40
    },
    "files": [
      {
        "path": "index.html",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Arayüz (HTML)",
        "added": 1,
        "removed": 1,
        "details": [
          "Eklenen/güncellenen arayüz öğeleri: #input-online-player-name"
        ]
      },
      {
        "path": "js/game.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 15,
        "removed": 7,
        "details": [
          "İçerik düzenlemesi: const om = window.onlineManager;"
        ]
      },
      {
        "path": "js/online.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 35,
        "removed": 13,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: resolveLocalDisplayName"
        ]
      },
      {
        "path": "js/player.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 36,
        "removed": 17,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: updateTeammateLabel"
        ]
      },
      {
        "path": "js/ui.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 13,
        "removed": 2,
        "details": [
          "İçerik düzenlemesi: const onlineInput = document.getElementById('input-online-player-name');"
        ]
      }
    ]
  },
  {
    "version": "v21",
    "commit": "hazirlaniyor",
    "commitUrl": "https://github.com/facheliontus/futbol/commits/main",
    "date": "2026-12-04 15:18:51",
    "title": "Liderlik tablosu KV/Redis destegi, 405 koruma ve yerel arkadas onbellek korumasi eklendi",
    "summary": "3 dosya güncellendi (+188 / -79 satır).",
    "highlights": [
      "[Güncellendi] api/leaderboard.js (+156/-60) — Eklenen/güncellenen fonksiyon/sınıflar: kvGetPlayers, kvSetPlayers, httpGet, httpPut",
      "[Güncellendi] js/career.js (+31/-18) — Eklenen/güncellenen fonksiyon/sınıflar: syncWithGlobalCloud",
      "[Güncellendi] js/ui.js (+1/-1) — İçerik düzenlemesi: this.career.syncWithGlobalCloud(true);"
    ],
    "stats": {
      "filesChanged": 3,
      "filesAdded": 0,
      "filesModified": 3,
      "filesDeleted": 0,
      "linesAdded": 188,
      "linesRemoved": 79
    },
    "files": [
      {
        "path": "api/leaderboard.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Sunucu / API",
        "added": 156,
        "removed": 60,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: kvGetPlayers, kvSetPlayers, httpGet, httpPut"
        ]
      },
      {
        "path": "js/career.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 31,
        "removed": 18,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: syncWithGlobalCloud"
        ]
      },
      {
        "path": "js/ui.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 1,
        "removed": 1,
        "details": [
          "İçerik düzenlemesi: this.career.syncWithGlobalCloud(true);"
        ]
      }
    ]
  },
  {
    "version": "v20",
    "commit": "hazirlaniyor",
    "commitUrl": "https://github.com/facheliontus/futbol/commits/main",
    "date": "2026-12-04 15:14:02",
    "title": "Online oyuncu adi liderlik tablosuyla otomatik esitlendi",
    "summary": "2 dosya güncellendi (+28 / -4 satır).",
    "highlights": [
      "[Güncellendi] js/online.js (+7/-2) — İçerik düzenlemesi: if (window.careerManager) {",
      "[Güncellendi] js/ui.js (+21/-2) — İçerik düzenlemesi: if (pNameInput && this.career && this.career.player && (!pNameInput.value.trim() || p..."
    ],
    "stats": {
      "filesChanged": 2,
      "filesAdded": 0,
      "filesModified": 2,
      "filesDeleted": 0,
      "linesAdded": 28,
      "linesRemoved": 4
    },
    "files": [
      {
        "path": "js/online.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 7,
        "removed": 2,
        "details": [
          "İçerik düzenlemesi: if (window.careerManager) {"
        ]
      },
      {
        "path": "js/ui.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 21,
        "removed": 2,
        "details": [
          "İçerik düzenlemesi: if (pNameInput && this.career && this.career.player && (!pNameInput.value.trim() || p..."
        ]
      }
    ]
  },
  {
    "version": "v19",
    "commit": "hazirlaniyor",
    "commitUrl": "https://github.com/facheliontus/futbol/commits/main",
    "date": "2026-12-04 15:12:06",
    "title": "Liderlik tablosu bulut senkronizasyonu duzeltildi (Firebase 401 fallback + id bazli eslestirme)",
    "summary": "3 dosya güncellendi (+69 / -33 satır).",
    "highlights": [
      "[Güncellendi] api/leaderboard.js (+16/-6) — İçerik düzenlemesi: if (res.statusCode < 200 || res.statusCode >= 300) {",
      "[Güncellendi] js/career.js (+39/-18) — Eklenen/güncellenen fonksiyon/sınıflar: isValidPlayerEntry",
      "[Güncellendi] js/ui.js (+14/-9) — İçerik düzenlemesi: if (!entry || typeof entry !== 'object' || !entry.name) return;"
    ],
    "stats": {
      "filesChanged": 3,
      "filesAdded": 0,
      "filesModified": 3,
      "filesDeleted": 0,
      "linesAdded": 69,
      "linesRemoved": 33
    },
    "files": [
      {
        "path": "api/leaderboard.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Sunucu / API",
        "added": 16,
        "removed": 6,
        "details": [
          "İçerik düzenlemesi: if (res.statusCode < 200 || res.statusCode >= 300) {"
        ]
      },
      {
        "path": "js/career.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 39,
        "removed": 18,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: isValidPlayerEntry"
        ]
      },
      {
        "path": "js/ui.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 14,
        "removed": 9,
        "details": [
          "İçerik düzenlemesi: if (!entry || typeof entry !== 'object' || !entry.name) return;"
        ]
      }
    ]
  },
  {
    "version": "v18",
    "commit": "hazirlaniyor",
    "commitUrl": "https://github.com/facheliontus/futbol/commits/main",
    "date": "2026-12-04 15:03:43",
    "title": "Sira sira 5 atisli Online Frikik Turnuvasi modu ve canli skor seridi eklendi",
    "summary": "4 dosya güncellendi (+500 / -67 satır).",
    "highlights": [
      "[Güncellendi] index.html (+9/-3) — Eklenen/güncellenen arayüz öğeleri: #hud-freekick-tracker",
      "[Güncellendi] js/game.js (+105/-18) — Eklenen/güncellenen fonksiyon/sınıflar: playOnlineFreekickShot",
      "[Güncellendi] js/online.js (+311/-44) — Eklenen/güncellenen fonksiyon/sınıflar: isMyFreekickTurn, setupFreekickCurrentRound, sendFreekickShot, reportFreekickOutcome, applyFreekickOutcome, updateFreekickTrackerUI",
      "[Güncellendi] style.css (+75/-2) — Yeni/güncel stil sınıfları: .online-mode-grid, .fk-tracker, .fk-tracker.hidden, .fk-player-row, .fk-player-name, .fk-player-row.is-active .fk-player-name"
    ],
    "stats": {
      "filesChanged": 4,
      "filesAdded": 0,
      "filesModified": 4,
      "filesDeleted": 0,
      "linesAdded": 500,
      "linesRemoved": 67
    },
    "files": [
      {
        "path": "index.html",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Arayüz (HTML)",
        "added": 9,
        "removed": 3,
        "details": [
          "Eklenen/güncellenen arayüz öğeleri: #hud-freekick-tracker"
        ]
      },
      {
        "path": "js/game.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 105,
        "removed": 18,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: playOnlineFreekickShot"
        ]
      },
      {
        "path": "js/online.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 311,
        "removed": 44,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: isMyFreekickTurn, setupFreekickCurrentRound, sendFreekickShot, reportFreekickOutcome, applyFreekickOutcome, updateFreekickTrackerUI"
        ]
      },
      {
        "path": "style.css",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Tasarım & Stil (CSS)",
        "added": 75,
        "removed": 2,
        "details": [
          "Yeni/güncel stil sınıfları: .online-mode-grid, .fk-tracker, .fk-tracker.hidden, .fk-player-row, .fk-player-name, .fk-player-row.is-active .fk-player-name"
        ]
      }
    ]
  },
  {
    "version": "v17",
    "commit": "hazirlaniyor",
    "commitUrl": "https://github.com/facheliontus/futbol/commits/main",
    "date": "2026-12-04 14:56:07",
    "title": "2v2/Co-op karakter buglari, frikik defans mesafesi, yonlu pas ve dengeli sut sistemi duzeltildi",
    "summary": "6 dosya güncellendi (+576 / -202 satır).",
    "highlights": [
      "[Güncellendi] index.html (+1/-0) — Eklenen/güncellenen arayüz öğeleri: #btn-coop-action-mode",
      "[Güncellendi] js/game.js (+425/-126) — Eklenen/güncellenen fonksiyon/sınıflar: lerpAngle, resolveCharacterCollisions, toggleCoopActionMode, updateCoopActionModeUI, computePassParams, computeShotParams",
      "[Güncellendi] js/online.js (+1/-0) — İçerik düzenlemesi: isFreeKick: true,",
      "[Güncellendi] js/physics.js (+1/-1) — İçerik düzenlemesi: if (!this.isPass && this.velocity.lengthSq() < 0.15) {",
      "[Güncellendi] js/player.js (+134/-75) — Eklenen/güncellenen fonksiyon/sınıflar: createAthleticArms, stopCharacterAnimation",
      "[Güncellendi] style.css (+14/-0) — Yeni/güncel stil sınıfları: .coop-mode-btn.hidden, .coop-mode-btn.pass-mode, .coop-mode-btn.shoot-mode"
    ],
    "stats": {
      "filesChanged": 6,
      "filesAdded": 0,
      "filesModified": 6,
      "filesDeleted": 0,
      "linesAdded": 576,
      "linesRemoved": 202
    },
    "files": [
      {
        "path": "index.html",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Arayüz (HTML)",
        "added": 1,
        "removed": 0,
        "details": [
          "Eklenen/güncellenen arayüz öğeleri: #btn-coop-action-mode"
        ]
      },
      {
        "path": "js/game.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 425,
        "removed": 126,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: lerpAngle, resolveCharacterCollisions, toggleCoopActionMode, updateCoopActionModeUI, computePassParams, computeShotParams"
        ]
      },
      {
        "path": "js/online.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 1,
        "removed": 0,
        "details": [
          "İçerik düzenlemesi: isFreeKick: true,"
        ]
      },
      {
        "path": "js/physics.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 1,
        "removed": 1,
        "details": [
          "İçerik düzenlemesi: if (!this.isPass && this.velocity.lengthSq() < 0.15) {"
        ]
      },
      {
        "path": "js/player.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 134,
        "removed": 75,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: createAthleticArms, stopCharacterAnimation"
        ]
      },
      {
        "path": "style.css",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Tasarım & Stil (CSS)",
        "added": 14,
        "removed": 0,
        "details": [
          "Yeni/güncel stil sınıfları: .coop-mode-btn.hidden, .coop-mode-btn.pass-mode, .coop-mode-btn.shoot-mode"
        ]
      }
    ]
  },
  {
    "version": "v16",
    "commit": "hazirlaniyor",
    "commitUrl": "https://github.com/facheliontus/futbol/commits/main",
    "date": "2026-12-04 14:46:27",
    "title": "Online oda baglanti hatasi duzeltildi (Firebase 401 durumunda dogrudan PeerJS P2P)",
    "summary": "1 dosya güncellendi (+164 / -71 satır).",
    "highlights": [
      "[Güncellendi] js/online.js (+164/-71) — Eklenen/güncellenen fonksiyon/sınıflar: createRoom"
    ],
    "stats": {
      "filesChanged": 1,
      "filesAdded": 0,
      "filesModified": 1,
      "filesDeleted": 0,
      "linesAdded": 164,
      "linesRemoved": 71
    },
    "files": [
      {
        "path": "js/online.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 164,
        "removed": 71,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: createRoom"
        ]
      }
    ]
  },
  {
    "version": "v15",
    "commit": "hazirlaniyor",
    "commitUrl": "https://github.com/facheliontus/futbol/commits/main",
    "date": "2026-12-04 14:34:21",
    "title": "Otomatik yayinlayici CMD ve sitede detayli Yenilikler paneli eklendi",
    "summary": "2 yeni dosya eklendi, 6 dosya güncellendi (+1040 / -1 satır).",
    "highlights": [
      "[Güncellendi] .gitignore (+1/-0) — İçerik düzenlemesi: SON_GUNCELLEME_RAPORU.txt",
      "[Güncellendi] index.html (+26/-0) — Eklenen başlıklar: 📢 SİTE GÜNCELLEME NOTLARI | Eklenen/güncellenen arayüz öğeleri: #btn-open-updates, #updates-modal, #btn-close-updates, #updates-summary-bar, #updates-list-container",
      "[Güncellendi] js/ui.js (+164/-0) — Eklenen/güncellenen fonksiyon/sınıflar: escapeHtml, updateUpdatesBadge, renderUpdatesModal",
      "[Güncellendi] package.json (+2/-1) — İçerik düzenlemesi: \"android:open\": \"cap open android\",",
      "[Güncellendi] style.css (+264/-0) — Yeni/güncel stil sınıfları: .updates-btn, .updates-btn:hover, .updates-ver-pill, .updates-btn:hover .updates-ver-pill, .updates-modal-container, .updates-summary-bar",
      "[Güncellendi] vercel.json (+9/-0) — İçerik düzenlemesi: \"source\": \"/js/updates-data.js\",",
      "[Yeni Eklendi] scripts/auto-deploy.js (+532/-0) — Eklenen/güncellenen fonksiyon/sınıflar: runGit, formatLocalDate, classifyFile, parseGitStatus, getNumstatMap, readTextSafe",
      "[Yeni Eklendi] siteyi_guncelle_ve_yayinla.cmd (+42/-0) — İçerik düzenlemesi: @echo off"
    ],
    "stats": {
      "filesChanged": 8,
      "filesAdded": 2,
      "filesModified": 6,
      "filesDeleted": 0,
      "linesAdded": 1040,
      "linesRemoved": 1
    },
    "files": [
      {
        "path": ".gitignore",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Proje Dosyası",
        "added": 1,
        "removed": 0,
        "details": [
          "İçerik düzenlemesi: SON_GUNCELLEME_RAPORU.txt"
        ]
      },
      {
        "path": "index.html",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Arayüz (HTML)",
        "added": 26,
        "removed": 0,
        "details": [
          "Eklenen başlıklar: 📢 SİTE GÜNCELLEME NOTLARI",
          "Eklenen/güncellenen arayüz öğeleri: #btn-open-updates, #updates-modal, #btn-close-updates, #updates-summary-bar, #updates-list-container"
        ]
      },
      {
        "path": "js/ui.js",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Oyun & Arayüz Modülü (JS)",
        "added": 164,
        "removed": 0,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: escapeHtml, updateUpdatesBadge, renderUpdatesModal"
        ]
      },
      {
        "path": "package.json",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Yapılandırma",
        "added": 2,
        "removed": 1,
        "details": [
          "İçerik düzenlemesi: \"android:open\": \"cap open android\","
        ]
      },
      {
        "path": "style.css",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Tasarım & Stil (CSS)",
        "added": 264,
        "removed": 0,
        "details": [
          "Yeni/güncel stil sınıfları: .updates-btn, .updates-btn:hover, .updates-ver-pill, .updates-btn:hover .updates-ver-pill, .updates-modal-container, .updates-summary-bar"
        ]
      },
      {
        "path": "vercel.json",
        "oldPath": null,
        "status": "M",
        "statusLabel": "Güncellendi",
        "category": "Yapılandırma",
        "added": 9,
        "removed": 0,
        "details": [
          "İçerik düzenlemesi: \"source\": \"/js/updates-data.js\","
        ]
      },
      {
        "path": "scripts/auto-deploy.js",
        "oldPath": null,
        "status": "??",
        "statusLabel": "Yeni Eklendi",
        "category": "Otomasyon / Araç",
        "added": 532,
        "removed": 0,
        "details": [
          "Eklenen/güncellenen fonksiyon/sınıflar: runGit, formatLocalDate, classifyFile, parseGitStatus, getNumstatMap, readTextSafe"
        ]
      },
      {
        "path": "siteyi_guncelle_ve_yayinla.cmd",
        "oldPath": null,
        "status": "??",
        "statusLabel": "Yeni Eklendi",
        "category": "Otomasyon / Araç",
        "added": 42,
        "removed": 0,
        "details": [
          "İçerik düzenlemesi: @echo off"
        ]
      }
    ]
  },
  {
    "version": "v14",
    "commit": "3e1feda",
    "commitUrl": "https://github.com/facheliontus/futbol/commit/3e1feda",
    "date": "2026-12-04 14:21:08",
    "title": "chore: sync local updates (mobile controls, gk coop, capacitor android)",
    "summary": "Geçmiş sürüm kaydı (3e1feda).",
    "highlights": [
      "chore: sync local updates (mobile controls, gk coop, capacitor android)"
    ],
    "stats": {
      "filesChanged": 0,
      "filesAdded": 0,
      "filesModified": 0,
      "filesDeleted": 0,
      "linesAdded": 0,
      "linesRemoved": 0
    },
    "files": []
  },
  {
    "version": "v13",
    "commit": "321510f",
    "commitUrl": "https://github.com/facheliontus/futbol/commit/321510f",
    "date": "2026-10-02 15:07:33",
    "title": "fix: bump cache buster to v12 and add anti-cache meta tags",
    "summary": "Geçmiş sürüm kaydı (321510f).",
    "highlights": [
      "fix: bump cache buster to v12 and add anti-cache meta tags"
    ],
    "stats": {
      "filesChanged": 0,
      "filesAdded": 0,
      "filesModified": 0,
      "filesDeleted": 0,
      "linesAdded": 0,
      "linesRemoved": 0
    },
    "files": []
  },
  {
    "version": "v12",
    "commit": "6c320ce",
    "commitUrl": "https://github.com/facheliontus/futbol/commit/6c320ce",
    "date": "2026-10-02 15:04:40",
    "title": "al",
    "summary": "Geçmiş sürüm kaydı (6c320ce).",
    "highlights": [
      "al"
    ],
    "stats": {
      "filesChanged": 0,
      "filesAdded": 0,
      "filesModified": 0,
      "filesDeleted": 0,
      "linesAdded": 0,
      "linesRemoved": 0
    },
    "files": []
  },
  {
    "version": "v11",
    "commit": "1da4986",
    "commitUrl": "https://github.com/facheliontus/futbol/commit/1da4986",
    "date": "2026-10-02 14:52:14",
    "title": "ss",
    "summary": "Geçmiş sürüm kaydı (1da4986).",
    "highlights": [
      "ss"
    ],
    "stats": {
      "filesChanged": 0,
      "filesAdded": 0,
      "filesModified": 0,
      "filesDeleted": 0,
      "linesAdded": 0,
      "linesRemoved": 0
    },
    "files": []
  },
  {
    "version": "v10",
    "commit": "4f850c1",
    "commitUrl": "https://github.com/facheliontus/futbol/commit/4f850c1",
    "date": "2026-10-02 14:36:12",
    "title": "kaleci",
    "summary": "Geçmiş sürüm kaydı (4f850c1).",
    "highlights": [
      "kaleci"
    ],
    "stats": {
      "filesChanged": 0,
      "filesAdded": 0,
      "filesModified": 0,
      "filesDeleted": 0,
      "linesAdded": 0,
      "linesRemoved": 0
    },
    "files": []
  },
  {
    "version": "v9",
    "commit": "8a4b33a",
    "commitUrl": "https://github.com/facheliontus/futbol/commit/8a4b33a",
    "date": "2026-10-02 13:44:33",
    "title": "ekrana sığdırma",
    "summary": "Geçmiş sürüm kaydı (8a4b33a).",
    "highlights": [
      "ekrana sığdırma"
    ],
    "stats": {
      "filesChanged": 0,
      "filesAdded": 0,
      "filesModified": 0,
      "filesDeleted": 0,
      "linesAdded": 0,
      "linesRemoved": 0
    },
    "files": []
  }
];
