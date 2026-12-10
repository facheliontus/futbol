// ==========================================================
// TOP FİZİĞİ, FALSO (MAGNUS ETKİSİ) VE ÇARPIŞMALAR (physics.js)
// ==========================================================

class BallPhysics {
  constructor(scene) {
    this.scene = scene;
    this.radius = 0.22; // oyun 5 numara top yarıçapı
    this.mass = 0.43;   // kg

    // Fizik Sabitleri
    this.gravity = -9.81;
    this.dragCoeff = 0.010; // Hava sürtünmesi
    this.magnusCoeff = 0.009; // Falso kuvvet çarpanı
    this.bounceCoeff = 0.65; // Yerden sekme katsayısı

    // Durum Değişkenleri
    this.position = new THREE.Vector3(0, this.radius, 11);
    this.prevPosition = new THREE.Vector3(0, this.radius, 11);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.spin = new THREE.Vector3(0, 0, 0); // x: topspin/dip, y: side curl (falso), z: roll
    this.isMoving = false;
    this.isTrivela = false;
    this.preferredFoot = 'R';
    this.hasScored = false;
    this.hasHitPost = false;
    this.hasBeenSaved = false;
    this.hasHitWall = false;
    this.hasTriggeredEnd = false;

    // 3D Nesneler
    this.mesh = null;
    this.shadow = null;
    this.trail = [];
    this.trailMeshes = [];
    this.vortexMeshes = [];

    this.createBall();
    this.initParticles();
  }

  createBall() {
    const geo = new THREE.SphereGeometry(this.radius, 32, 32);
    const mat = new THREE.MeshStandardMaterial({
      map: this.generateBallTexture('ball_pro'),
      roughness: 0.22,
      metalness: 0.16
    });

    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.castShadow = true;
    this.mesh.position.copy(this.position);
    this.scene.add(this.mesh);

    // Zemin Gölgesi
    const shadowGeo = new THREE.CircleGeometry(this.radius * 1.15, 20);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.45
    });
    this.shadow = new THREE.Mesh(shadowGeo, shadowMat);
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.set(this.position.x, 0.015, this.position.z);
    this.scene.add(this.shadow);
  }

  setBallStyle(ballStyle = 'ball_pro') {
    if (!this.mesh) return;
    this.currentBallStyle = ballStyle;
    const tex = this.generateBallTexture(ballStyle);
    this.mesh.material.map = tex;
    if (ballStyle === 'ball_gold') {
      this.mesh.material.metalness = 0.85;
      this.mesh.material.roughness = 0.15;
    } else if (ballStyle === 'ball_cyber') {
      this.mesh.material.metalness = 0.4;
      this.mesh.material.roughness = 0.2;
    } else {
      this.mesh.material.metalness = 0.16;
      this.mesh.material.roughness = 0.22;
    }
    this.mesh.material.needsUpdate = true;
  }

  generateBallTexture(ballStyle = 'ball_pro') {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    if (ballStyle === 'ball_classic') {
      // Klasik Siyah-Beyaz Beşgen Deri Top
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 1024, 512);

      // Siyah beşgenler
      const drawPentagon = (x, y, r) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = '#0f172a';
        ctx.fill();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.restore();
      };

      for (let y = 80; y <= 450; y += 170) {
        for (let x = 60; x <= 980; x += 170) {
          drawPentagon(x, y, 48);
        }
      }
    } else if (ballStyle === 'ball_cyber') {
      // Cyberpunk Neon Matrix
      ctx.fillStyle = '#050b14';
      ctx.fillRect(0, 0, 1024, 512);

      // Neon ızgaralar
      ctx.strokeStyle = '#00f2fe';
      ctx.lineWidth = 3;
      for (let x = 0; x < 1024; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 512);
        ctx.stroke();
      }
      ctx.strokeStyle = '#ff007f';
      for (let y = 0; y < 512; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1024, y);
        ctx.stroke();
      }
      // Parlayan siber çekirdekler
      for (let i = 0; i < 16; i++) {
        const cx = (i * 68) % 1024;
        const cy = ((i * 115) % 450) + 30;
        ctx.fillStyle = '#00f2fe';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (ballStyle === 'ball_lava') {
      // Alevli Volkanik Magma
      ctx.fillStyle = '#1c0a0a';
      ctx.fillRect(0, 0, 1024, 512);

      // Kor alev damarları
      for (let i = 0; i < 35; i++) {
        ctx.strokeStyle = (i % 2 === 0) ? '#ff3300' : '#ff9900';
        ctx.lineWidth = 5 + (i % 4) * 2;
        ctx.beginPath();
        let sx = Math.random() * 1024;
        let sy = Math.random() * 512;
        ctx.moveTo(sx, sy);
        for (let s = 0; s < 5; s++) {
          sx += (Math.random() - 0.5) * 160;
          sy += (Math.random() - 0.5) * 160;
          ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
    } else if (ballStyle === 'ball_gold') {
      // 24K Ballon d'Or Saf Altın
      const grad = ctx.createLinearGradient(0, 0, 1024, 512);
      grad.addColorStop(0, '#fef08a');
      grad.addColorStop(0.3, '#f59e0b');
      grad.addColorStop(0.7, '#d97706');
      grad.addColorStop(1, '#fef08a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);

      // Altın parıltı yıldızları
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 40; i++) {
        const gx = Math.random() * 1024;
        const gy = Math.random() * 512;
        ctx.beginPath();
        ctx.arc(gx, gy, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // oyun QUALITY PRO (Standart)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 1024, 512);

      const drawCurvedPanel = (cx, cy, scale, angle) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.scale(scale, scale);

        ctx.beginPath();
        ctx.moveTo(-60, -40);
        ctx.bezierCurveTo(-20, -90, 40, -85, 75, -30);
        ctx.bezierCurveTo(90, 15, 60, 70, 10, 80);
        ctx.bezierCurveTo(-45, 85, -85, 30, -60, -40);
        ctx.fillStyle = '#ffd700';
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(-45, -25);
        ctx.bezierCurveTo(-15, -65, 30, -60, 55, -20);
        ctx.bezierCurveTo(68, 10, 45, 50, 8, 60);
        ctx.bezierCurveTo(-30, 62, -60, 22, -45, -25);
        ctx.fillStyle = '#00f2fe';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(5, 5, 20, 0, Math.PI * 2);
        ctx.fillStyle = '#0a192f';
        ctx.fill();

        ctx.restore();
      };

      const panelCoords = [
        [128, 128, 1.1, 0.4], [384, 128, 1.1, -0.6], [640, 128, 1.1, 0.8], [896, 128, 1.1, -0.2],
        [128, 384, 1.1, -0.5], [384, 384, 1.1, 0.7], [640, 384, 1.1, -0.4], [896, 384, 1.1, 0.5]
      ];
      panelCoords.forEach(([x, y, sc, a]) => drawCurvedPanel(x, y, sc, a));

      // Termal dikişler
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3;
      for (let x = 0; x <= 1024; x += 128) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + 30, 170, x - 30, 340, x, 512);
        ctx.stroke();
      }
    }

    const ballTexture = new THREE.CanvasTexture(canvas);
    ballTexture.wrapS = THREE.RepeatWrapping;
    ballTexture.wrapT = THREE.ClampToEdgeWrapping;
    ballTexture.anisotropy = 4;
    if (typeof THREE.sRGBEncoding !== 'undefined') ballTexture.encoding = THREE.sRGBEncoding;
    return ballTexture;
  }

  initParticles() {
    // Normal Trail parçacıkları havuzu (Paylaşımlı Geometry & Görünmezken Render Atlanır)
    const tGeo = new THREE.SphereGeometry(this.radius * 0.42, 8, 8);
    for (let i = 0; i < 20; i++) {
      const tMat = new THREE.MeshBasicMaterial({
        color: 0x00f2fe,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const tMesh = new THREE.Mesh(tGeo, tMat);
      tMesh.visible = false;
      this.scene.add(tMesh);
      this.trailMeshes.push(tMesh);
    }

    // Trivela Kasırga Burgusu (Spiral Vortex Trail) Parçacıkları
    this.vortexMeshes = [];
    const vGeo = new THREE.RingGeometry(0.06, 0.24, 12);
    for (let i = 0; i < 24; i++) {
      const vMat = new THREE.MeshBasicMaterial({
        color: (i % 2 === 0) ? 0xffd700 : 0x00f2fe,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const vMesh = new THREE.Mesh(vGeo, vMat);
      vMesh.visible = false;
      this.scene.add(vMesh);
      this.vortexMeshes.push(vMesh);
    }
  }

  // Topu Belirli Bir Konuma Sıfırla
  reset(pos = new THREE.Vector3(0, this.radius, 11)) {
    this.position.copy(pos);
    this.prevPosition.copy(pos);
    this.velocity.set(0, 0, 0);
    this.spin.set(0, 0, 0);
    this.isMoving = false;
    this.isTrivela = false;
    this.hasScored = false;
    this.hasHitPost = false;
    this.hasBeenSaved = false;
    this.hasHitWall = false;
    this.hasTriggeredEnd = false;

    this.isPass = false;
    this.onPassArrival = null;

    this.mesh.position.copy(this.position);
    this.mesh.rotation.set(0, 0, 0);
    this.shadow.position.set(this.position.x, 0.015, this.position.z);
    this.shadow.scale.set(1, 1, 1);

    this.trail = [];
    this.trailMeshes.forEach(m => { m.material.opacity = 0; m.visible = false; });
    if (this.vortexMeshes) this.vortexMeshes.forEach(m => { m.material.opacity = 0; m.visible = false; });
  }

  // TOPU YUMUŞATARAK STOP ETME (First Touch / Top Tutma)
  cushionTrap(receiverPos) {
    this.isMoving = false;
    this.isPass = false;
    this.velocity.set(0, 0, 0);
    this.spin.set(0, 0, 0);
    this.position.set(receiverPos.x, this.radius, receiverPos.z);
    if (this.mesh) this.mesh.position.copy(this.position);
    if (this.shadow) this.shadow.position.set(this.position.x, 0.015, this.position.z);
    this.trail = [];
    this.trailMeshes.forEach(m => { m.material.opacity = 0; m.visible = false; });
    if (this.vortexMeshes) this.vortexMeshes.forEach(m => { m.material.opacity = 0; m.visible = false; });
  }

  // PAS / ORTA ATEŞLEME (Co-op 2 Kişilik Eşli Hücum İçin)
  passTo(targetPos, flightDuration = 1.1, arcHeight = 1.8, curl = 0, onArrival = null) {
    this.isPass = true;
    this.onPassArrival = onArrival;
    this.passTargetPos = targetPos.clone();
    this.passArcHeight = Math.max(0, arcHeight);

    const toTarget = new THREE.Vector3(
      targetPos.x - this.position.x,
      targetPos.y - this.position.y,
      targetPos.z - this.position.z
    );

    this.curveAccelX = curl * 10.5;

    // Hedefe tam iniş için ilk hız:
    const vx = toTarget.x / flightDuration - (0.5 * this.curveAccelX * flightDuration);
    // Parabolayı verilen uçuş süresine ve yüksekliğe göre kur; pas hedefe tam iner.
    const vy = toTarget.y / flightDuration + (4 * this.passArcHeight) / flightDuration;
    const vz = toTarget.z / flightDuration;

    this.velocity.set(vx, vy, vz);
    this.passGravity = flightDuration > 0
      ? (-8 * this.passArcHeight) / (flightDuration * flightDuration)
      : this.gravity;
    this.flightTime = flightDuration;
    this.elapsedFlight = 0;

    this.spin.set(8, curl * 20, 0);

    this.isMoving = true;
    this.hasScored = false;
    this.hasHitPost = false;
    this.hasBeenSaved = false;
    this.hasHitWall = false;
    this.hasTriggeredEnd = false;

    if (window.gameSound) {
      window.gameSound.playKick(0.75);
    }
  }

  // ŞUT ATEŞLEME (Gelişmiş Trivela, uzun mesafe vuruşu Falso ve Sert vuruş Şut Fiziği)
  shoot(dirX, dirY, power = 25, curl = 0, isTrivela = false, preferredFoot = 'R', shotType = 'curve') {
    this.isPass = false;
    this.onPassArrival = null;
    this.isTrivela = isTrivela;
    this.preferredFoot = preferredFoot;
    this.shotType = shotType;

    // Hedef nokta: Tam olarak nişan alınan koordinat
    const targetX = dirX * 4.6;
    const targetY = dirY * 2.5;
    const targetZ = 0; // Kale çizgisi

    // Kaleye olan mesafe ve uçuş süresi (T)
    const toTarget = new THREE.Vector3(targetX - this.position.x, targetY - this.position.y, targetZ - this.position.z);
    const distance = toTarget.length();
    const flightTime = distance / power;

    // Falso İvmesi (X ekseninde çekiş):
    if (isTrivela) {
      // Trivela: Dış ayakla topu kamçılayarak daha sert ve late-swerve kavis üretir
      this.curveAccelX = curl * 13.5;
    } else if (shotType === 'power') {
      // Sert vuruş / Sert üst vuruş: Düşük kavis, yüksek hız ve knuckleball rotası
      this.curveAccelX = curl * 4.8;
    } else {
      // Standart kavis / plase
      this.curveAccelX = curl * 10.5;
    }

    // Hedefe oturması için ilk fırlatma açısı:
    // Trivela vuruşunda top dışa doğru açılı başlar (outward slice), sonra muz gibi 90'a kırılır!
    const offsetFactor = isTrivela ? 0.65 : 0.5;
    const vx = (targetX - this.position.x) / flightTime - (offsetFactor * this.curveAccelX * flightTime);

    // Baraj üzerinden aşırtma ve çatala dalış (Dipping Arc):
    let vy = (targetY - this.position.y - 0.5 * this.gravity * flightTime * flightTime) / flightTime;
    if (dirY > 0.45) {
      vy += (dirY - 0.45) * (shotType === 'power' ? 1.8 : 2.5);
    }

    const vz = toTarget.z / flightTime;

    this.velocity.set(vx, vy, vz);
    this.flightTime = flightTime;
    this.elapsedFlight = 0;

    // Topun dönüş hızı (Görsel ve fiziksel spin)
    if (isTrivela) {
      this.spin.set(
        16, // Topspin / ani düşüş
        curl * 38, // Yoğun yanal burgu
        (preferredFoot === 'R' ? 26 : -26) // Dış ayak eksenel burgusu
      );
    } else if (shotType === 'power') {
      this.spin.set(
        22, // Sert topspin
        curl * 10,
        0
      );
    } else {
      this.spin.set(
        (dirY > 0.5) ? 15 : 0,
        curl * 20,
        0
      );
    }

    this.isMoving = true;
    this.hasScored = false;
    this.hasHitPost = false;
    this.hasBeenSaved = false;
    this.hasHitWall = false;
    this.hasTriggeredEnd = false;

    if (window.gameSound) {
      if (isTrivela) {
        window.gameSound.playTrivelaWhip(power / 24);
      } else if (shotType === 'power') {
        window.gameSound.playPowerStrike(power / 24);
      } else {
        window.gameSound.playKick(power / 26);
      }
    }
  }

  // FİZİK GÜNCELLEMESİ (Her Kare Çağrılır)
  update(dt, stadium, playerModels, onGoal, onMiss, onSave, onPostHit, onWallHit, onStopped) {
    if (!this.isMoving) return;
    this.elapsedFlight += dt;

    // Co-op Pas Varış / İniş Kontrolü
    if (this.isPass && this.elapsedFlight >= this.flightTime) {
      this.isPass = false;
      this.isMoving = false;
      if (this.passTargetPos) {
        this.position.copy(this.passTargetPos);
        this.position.y = Math.max(this.radius, this.position.y);
        this.prevPosition.copy(this.position);
        this.velocity.set(0, 0, 0);
        if (this.mesh) this.mesh.position.copy(this.position);
        if (this.shadow) this.shadow.position.set(this.position.x, 0.015, this.position.z);
      }
      if (this.onPassArrival) {
        const cb = this.onPassArrival;
        this.onPassArrival = null;
        cb();
      }
      return;
    }

    // 1. GERÇEK FALSO İVMESİ (Magnus Etkisi & Trivela Late-Swerve Fiziği)
    if (this.isTrivela) {
      // Trivela Late-Swerve: Uçuşun son yarısında havanın burguyla etkileşimi katlanarak artar (muz kavis)
      const p = Math.min(1.0, this.elapsedFlight / (this.flightTime || 1.0));
      const lateSwerveMultiplier = (p > 0.3) ? (1.0 + Math.pow((p - 0.3) / 0.7, 1.8) * 1.8) : 0.6;
      this.velocity.x += (this.curveAccelX * lateSwerveMultiplier) * dt;

      // Trivela çatal dalışı (Topspin Dip)
      if (p > 0.5) {
        this.velocity.y -= (6.5 * (p - 0.5)) * dt;
      }
    } else {
      this.velocity.x += this.curveAccelX * dt;
      if (this.spin.x > 0 && this.position.z < 12) {
        this.velocity.y -= (this.spin.x * 0.35) * dt;
      }
    }

    // 2. Yerçekimi ve Hava Sürtünmesi
    this.velocity.y += (this.isPass ? this.passGravity : this.gravity) * dt;
    if (!this.isPass) this.velocity.multiplyScalar(1 - this.dragCoeff * dt);

    // 3. Konum Güncellemesi (Önceki konumu sakla)
    this.prevPosition.copy(this.position);
    this.position.addScaledVector(this.velocity, dt);

    // 4. Top Kendi Etrafında Dönüşü (Görsel Animasyon)
    this.mesh.rotation.x += this.velocity.z * dt * 3.5;
    this.mesh.rotation.y += this.spin.y * dt * 0.8;
    this.mesh.rotation.z -= this.velocity.x * dt * 3.5;

    // 5. Zemin Çarpışması (Sekme ve Yuvarlanma)
    if (this.position.y <= this.radius) {
      this.position.y = this.radius;
      if (Math.abs(this.velocity.y) > 0.8) {
        this.velocity.y = -this.velocity.y * this.bounceCoeff;
        this.velocity.x *= 0.85;
        this.velocity.z *= 0.85;
      } else {
        this.velocity.y = 0;
        this.velocity.multiplyScalar(0.95);
        if (!this.isPass && this.velocity.lengthSq() < 0.15) {
          this.isMoving = false;
          if (!this.hasTriggeredEnd) {
            this.hasTriggeredEnd = true;
            if (onStopped) onStopped();
            else if (onMiss) onMiss();
          }
        }
      }
    }

    this.mesh.position.copy(this.position);

    // Gölge Boyutu ve Konumu
    this.shadow.position.x = this.position.x;
    this.shadow.position.z = this.position.z;
    const heightFactor = Math.max(0.1, 1 - (this.position.y / 7));
    this.shadow.scale.set(heightFactor, heightFactor, 1);
    this.shadow.material.opacity = 0.45 * heightFactor;

    // 6. Trail (Kuyruk İzi) Güncelle
    this.updateTrail();

    // 7. BARAJ ÇARPIŞMA KONTROLÜ
    if (playerModels && playerModels.wall.length > 0 && !this.hasScored && !this.hasHitWall) {
      for (const def of playerModels.wall) {
        const defPos = def.group.position;
        const distXZ = Math.hypot(this.position.x - defPos.x, this.position.z - defPos.z);
        const currentDefHeight = def.group.position.y + 1.85;

        if (distXZ < 0.38 && this.position.y >= def.group.position.y && this.position.y <= currentDefHeight) {
          this.hasHitWall = true;
          this.velocity.x += (Math.random() - 0.5) * 5;
          this.velocity.z = Math.abs(this.velocity.z) * 0.35 + 2.0;
          this.velocity.y = Math.abs(this.velocity.y) * 0.4 + 2.0;
          if (window.gameSound) window.gameSound.playKick(0.6);
          if (onWallHit) onWallHit();

          setTimeout(() => {
            if (!this.hasScored && !this.hasTriggeredEnd) {
              this.hasTriggeredEnd = true;
              if (onMiss) onMiss();
            }
          }, 1500);
          break;
        }
      }
    }

    // 8. KALECİ ELDİVENİ / VÜCUDU / KURTARIŞ ÇARPIŞMASI (TOP ASLA İÇİNDEN GEÇMEZ)
    if (playerModels && !this.hasBeenSaved && !this.hasScored) {
      const gkBounds = playerModels.getGoalkeeperGlovesBounds();
      if (gkBounds) {
        const dLeft = this.position.distanceTo(gkBounds.leftGlove);
        const dRight = this.position.distanceTo(gkBounds.rightGlove);
        const dMid = gkBounds.glovesMid ? this.position.distanceTo(gkBounds.glovesMid) : 999;
        const dBody = this.position.distanceTo(gkBounds.bodyCenter);

        const isHuman = !!gkBounds.isPlayerGK;
        const isDiving = !!gkBounds.isDiving;

        // Eldiven ve ekipman reach bonusu (Mağazadan alınan eldivenler kurtarış alanını genişletir)
        let reachBonus = 0;
        if (isHuman && window.careerManager && typeof window.careerManager.getPlayerBonusStats === 'function') {
          reachBonus = (window.careerManager.getPlayerBonusStats().gkReach || 0);
        }
        const reachMultiplier = 1 + (reachBonus / 100);

        const gloveThreshold = (isHuman ? (isDiving ? 1.05 : 0.85) : 0.42) * reachMultiplier;
        const bodyThreshold = (isHuman ? (isDiving ? 1.15 : 0.90) : 0.55) * reachMultiplier;

        let isSaved = false;

        // 1. Noktasal mesafe kontrolü (Eldivenler, orta nokta ve gövde)
        if (dLeft < gloveThreshold || dRight < gloveThreshold || dMid < gloveThreshold || (dBody < bodyThreshold && this.position.z < 1.4)) {
          isSaved = true;
        }

        // 2. Sürekli Çarpışma Testi (CCD): Top kaleci düzlemini geçerken kalecinin kapsama alanına girdi mi?
        if (!isSaved && gkBounds.coverageBox) {
          const box = gkBounds.coverageBox;
          const zGK = 0.4;
          const crossedZ = (this.prevPosition.z >= (zGK - 0.25) && this.position.z <= (zGK + 0.65)) ||
                           (this.position.z >= box.minZ && this.position.z <= box.maxZ);

          if (crossedZ) {
            const dz = this.position.z - this.prevPosition.z;
            let checkX = this.position.x;
            let checkY = this.position.y;
            if (Math.abs(dz) > 0.001) {
              const alpha = THREE.MathUtils.clamp((zGK - this.prevPosition.z) / dz, 0, 1);
              checkX = this.prevPosition.x + alpha * (this.position.x - this.prevPosition.x);
              checkY = this.prevPosition.y + alpha * (this.position.y - this.prevPosition.y);
            }

            if (checkX >= box.minX && checkX <= box.maxX && checkY >= box.minY && checkY <= box.maxY) {
              isSaved = true;
            }
          }
        }

        if (isSaved) {
          this.hasBeenSaved = true;
          this.hasTriggeredEnd = true;

          // TOP KALECİNİN İÇİNDEN ASLA GEÇMEZ: Topu kalecinin önüne sabitle!
          this.position.z = Math.max(0.48, this.position.z);
          this.mesh.position.copy(this.position);

          // Topu öne sahaya doğru ve yana sertçe çel
          const deflectDirX = (this.position.x >= (gkBounds.bodyCenter ? gkBounds.bodyCenter.x : 0)) ? 1 : -1;
          this.velocity.x = deflectDirX * (Math.random() * 4 + 4);
          this.velocity.y = Math.abs(this.velocity.y) * 0.4 + 3.2;
          this.velocity.z = Math.abs(this.velocity.z) * 0.65 + 4.5; // Sahaya doğru fırlar!

          if (window.gameSound) window.gameSound.playSave();
          if (onSave) onSave();
        }
      }
    }

    // 9. DİREKLER VE ÜST DİREK ÇARPIŞMASI (Gerçekçi 7cm Yarıçap)
    if (!this.hasHitPost && stadium) {
      const halfW = stadium.goalWidth / 2;
      const h = stadium.goalHeight;
      const postR = 0.07; // Gerçek oyun direk yarıçapı

      if (Math.abs(this.position.z - stadium.goalZ) < 0.28) {
        // Sol direk kontrolü
        const dLeftPost = Math.hypot(this.position.x - (-halfW), this.position.z - stadium.goalZ);
        if (dLeftPost < postR + this.radius && this.position.y <= h) {
          this.hasHitPost = true;
          this.velocity.x = Math.abs(this.velocity.x) * 1.1 + 2;
          this.velocity.z = Math.abs(this.velocity.z) * 0.8 + 1;
          if (window.gameSound) window.gameSound.playCrossbar();
          if (onPostHit) onPostHit();

          setTimeout(() => {
            if (!this.hasScored && !this.hasTriggeredEnd) {
              this.hasTriggeredEnd = true;
              if (onMiss) onMiss();
            }
          }, 1400);
        }

        // Sağ direk kontrolü
        const dRightPost = Math.hypot(this.position.x - halfW, this.position.z - stadium.goalZ);
        if (dRightPost < postR + this.radius && this.position.y <= h) {
          this.hasHitPost = true;
          this.velocity.x = -Math.abs(this.velocity.x) * 1.1 - 2;
          this.velocity.z = Math.abs(this.velocity.z) * 0.8 + 1;
          if (window.gameSound) window.gameSound.playCrossbar();
          if (onPostHit) onPostHit();

          setTimeout(() => {
            if (!this.hasScored && !this.hasTriggeredEnd) {
              this.hasTriggeredEnd = true;
              if (onMiss) onMiss();
            }
          }, 1400);
        }

        // Üst direk kontrolü (Crossbar)
        if (Math.abs(this.position.x) <= halfW && Math.abs(this.position.y - h) < postR + this.radius) {
          this.hasHitPost = true;
          this.velocity.y = -Math.abs(this.velocity.y) * 0.85;
          this.velocity.z = Math.abs(this.velocity.z) * 0.7 + 1;
          if (window.gameSound) window.gameSound.playCrossbar();
          if (onPostHit) onPostHit();

          setTimeout(() => {
            if (!this.hasScored && !this.hasTriggeredEnd) {
              this.hasTriggeredEnd = true;
              if (onMiss) onMiss();
            }
          }, 1400);
        }
      }
    }

    // 10. GOL TESPİTİ (Kale Çizgisini Geçme)
    if (!this.hasScored && !this.hasBeenSaved && stadium) {
      const halfW = stadium.goalWidth / 2;
      const h = stadium.goalHeight;

      if (this.position.z <= stadium.goalZ && this.position.z >= stadium.goalZ - stadium.goalDepth) {
        if (Math.abs(this.position.x) < halfW - 0.05 && this.position.y < h - 0.05 && this.position.y > 0) {
          this.hasScored = true;
          this.hasTriggeredEnd = true;
          stadium.animateNetImpact();
          this.velocity.multiplyScalar(0.2); // Filede dur
          if (window.gameSound) {
            window.gameSound.playNet();
            window.gameSound.playWhistle(true);
            window.gameSound.playGoalCheer();
          }
          if (onGoal) onGoal();
        }
      }
    }

    // 11. OUT / KAÇAN TOP TESPİTİ (Kale arkasına düşme)
    if (!this.hasScored && !this.hasBeenSaved && !this.hasTriggeredEnd && this.position.z < -1.5) {
      this.hasTriggeredEnd = true;
      this.isMoving = false;
      if (window.gameSound) window.gameSound.playCrowdMiss();
      if (onMiss) onMiss();
    }
  }

  updateTrail() {
    if (!this._trailPool) {
      this._trailPool = [];
      for (let i = 0; i < this.trailMeshes.length; i++) {
        this._trailPool.push(new THREE.Vector3());
      }
    }

    // Shift previous positions down the pool
    for (let i = this.trailMeshes.length - 1; i > 0; i--) {
      this._trailPool[i].copy(this._trailPool[i - 1]);
    }
    this._trailPool[0].copy(this.position);

    const activeCount = Math.min(this.trailMeshes.length, Math.floor((this.elapsedFlight || 0) * 45));
    for (let idx = 0; idx < this.trailMeshes.length; idx++) {
      const m = this.trailMeshes[idx];
      if (idx < activeCount) {
        const op = Math.max(0, 0.58 - (idx / this.trailMeshes.length) * 0.58);
        m.visible = op > 0.01;
        m.position.copy(this._trailPool[idx]);
        m.material.opacity = op;
        const scale = 1 - (idx / this.trailMeshes.length) * 0.6;
        m.scale.set(scale, scale, scale);
      } else {
        m.material.opacity = 0;
        m.visible = false;
      }
    }

    if (this.isTrivela) {
      this.updateTrivelaVortex();
    } else if (this.vortexMeshes) {
      for (let i = 0; i < this.vortexMeshes.length; i++) {
        this.vortexMeshes[i].material.opacity = 0;
        this.vortexMeshes[i].visible = false;
      }
    }
  }

  // TRİVELA KASIRGA BURGUSU (Spiral Vortex Particle Trail)
  updateTrivelaVortex() {
    if (!this.vortexMeshes || this.vortexMeshes.length === 0) return;
    const time = this.elapsedFlight * 22;

    this.vortexMeshes.forEach((mesh, idx) => {
      const offsetT = (idx / this.vortexMeshes.length);
      const angle = time - offsetT * Math.PI * 4;
      const radius = 0.28 + offsetT * 0.26;
      const backDist = offsetT * 1.8;

      mesh.position.set(
        this.position.x + Math.cos(angle) * radius,
        this.position.y + Math.sin(angle) * radius,
        this.position.z + backDist
      );
      mesh.rotation.z = angle;
      mesh.rotation.x = Math.PI / 2;
      const op = Math.max(0, (1 - offsetT) * 0.72);
      mesh.visible = op > 0.01;
      mesh.material.opacity = op;
      const s = 1.0 - offsetT * 0.45;
      mesh.scale.set(s, s, s);
    });
  }
}

window.BallPhysics = BallPhysics;
