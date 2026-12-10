// ==========================================================
// 3D STADYUM VE SAHA ORTAMI (stadium.js)
// Three.js r128 ile gerçekçi futbol sahası, kale, ağlar ve tribünler
// ==========================================================

class Stadium {
  constructor(scene) {
    this.scene = scene;
    this.goalWidth = 7.32;   // Standart oyun kale genişliği (m)
    this.goalHeight = 2.44;  // Standart oyun kale yüksekliği (m)
    this.goalDepth = 2.2;    // Kale derinliği (m)
    this.goalZ = 0;          // Kale çizgisi Z koordinatı
    this.netMesh = null;
    this.ledBoards = [];

    this.createSkyDome();
    this.createPitch();
    this.createGoal();
    this.createStands();
    this.createLights();
    this.createBanners();
    this.createSkyline();
    this.createFloodlightTowers();
    this.createCrowdFlashes();
  }

  // ATMOSFERİK GECE STADYUM GÖKYÜZÜ KUBBESİ (Gradient Night Sky + Stars + Stadium Halo)
  createSkyDome() {
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 512;
    skyCanvas.height = 256;
    const sctx = skyCanvas.getContext('2d');

    const grad = sctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#030712');
    grad.addColorStop(0.45, '#09152b');
    grad.addColorStop(0.75, '#122645');
    grad.addColorStop(0.92, '#1a365d');
    grad.addColorStop(1.0, '#0f172a');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 512, 256);

    // İnce gece yıldızları (üst kubbede)
    for (let i = 0; i < 160; i++) {
      const sx = Math.random() * 512;
      const sy = Math.random() * 145;
      const alpha = 0.25 + Math.random() * 0.65;
      sctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
      const r = Math.random() > 0.85 ? 1.4 : 0.85;
      sctx.fillRect(sx, sy, r, r);
    }

    // Stadyum üstü projektör atmosfer parıltısı
    const glow = sctx.createRadialGradient(256, 200, 20, 256, 200, 210);
    glow.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
    glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    sctx.fillStyle = glow;
    sctx.fillRect(0, 80, 512, 176);

    const skyTex = new THREE.CanvasTexture(skyCanvas);
    if (typeof THREE.sRGBEncoding !== 'undefined') skyTex.encoding = THREE.sRGBEncoding;

    const skyGeo = new THREE.SphereGeometry(155, 24, 16);
    const skyMat = new THREE.MeshBasicMaterial({
      map: skyTex,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false
    });
    const skyDome = new THREE.Mesh(skyGeo, skyMat);
    skyDome.position.set(0, 0, 20);
    this.scene.add(skyDome);
  }

  // Çim Sahayı ve Saha Çizgilerini Oluştur
  createPitch() {
    // Dış Çim Çevresi / Saha Kenarı Koyu Zemin (Runoff Apron)
    const apronMat = new THREE.MeshStandardMaterial({
      color: 0x133822,
      roughness: 0.94,
      metalness: 0.02
    });
    const apron = new THREE.Mesh(new THREE.PlaneGeometry(92, 134), apronMat);
    apron.rotation.x = -Math.PI / 2;
    apron.position.set(0, -0.015, 25);
    apron.receiveShadow = true;
    this.scene.add(apron);

    // Yüksek Çözünürlüklü Prosedürel Biçilmiş Çim Dokusu
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // Biçilmiş alternatif zümrüt şeritler + ince ton geçişi
    const stripeCount = 16;
    const stripeHeight = 1024 / stripeCount;
    for (let i = 0; i < stripeCount; i++) {
      const y = i * stripeHeight;
      const g = ctx.createLinearGradient(0, y, 0, y + stripeHeight);
      if (i % 2 === 0) {
        g.addColorStop(0, '#257031');
        g.addColorStop(0.5, '#2b7d38');
        g.addColorStop(1, '#257031');
      } else {
        g.addColorStop(0, '#328c3f');
        g.addColorStop(0.5, '#389645');
        g.addColorStop(1, '#328c3f');
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, y, 1024, stripeHeight);
    }

    // Doğal çim lifleri ve mikro doku (keskin saha yüzeyi)
    for (let i = 0; i < 18000; i++) {
      ctx.fillStyle = Math.random() > 0.48 ? 'rgba(220,255,220,0.035)' : 'rgba(6,32,12,0.05)';
      ctx.fillRect(Math.random() * 1024, Math.random() * 1024, 2, 4);
    }

    const grassTexture = new THREE.CanvasTexture(canvas);
    grassTexture.wrapS = THREE.RepeatWrapping;
    grassTexture.wrapT = THREE.RepeatWrapping;
    grassTexture.repeat.set(4, 8);
    grassTexture.anisotropy = 8;
    if (typeof THREE.sRGBEncoding !== 'undefined') grassTexture.encoding = THREE.sRGBEncoding;

    const pitchGeo = new THREE.PlaneGeometry(70, 110);
    const pitchMat = new THREE.MeshStandardMaterial({
      map: grassTexture,
      roughness: 0.84,
      metalness: 0.04
    });

    const pitch = new THREE.Mesh(pitchGeo, pitchMat);
    pitch.rotation.x = -Math.PI / 2;
    pitch.position.set(0, 0, 25);
    pitch.receiveShadow = true;
    this.scene.add(pitch);

    // Beyaz Saha Çizgileri ve Köşe Bayrakları
    this.createPitchLines();
  }

  createPitchLines() {
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const lineWidth = 0.12;

    // Kale Çizgisi (Goal line)
    const goalLine = new THREE.Mesh(new THREE.PlaneGeometry(64, lineWidth), lineMat);
    goalLine.rotation.x = -Math.PI / 2;
    goalLine.position.set(0, 0.01, this.goalZ);
    this.scene.add(goalLine);

    // Ceza Sahası (Penalty Box: 40.3m x 16.5m)
    const boxW = 40.32;
    const boxD = 16.5;

    // Ceza sahası ön çizgisi
    const pBoxFront = new THREE.Mesh(new THREE.PlaneGeometry(boxW, lineWidth), lineMat);
    pBoxFront.rotation.x = -Math.PI / 2;
    pBoxFront.position.set(0, 0.01, this.goalZ + boxD);
    this.scene.add(pBoxFront);

    // Ceza sahası yan çizgileri
    const pBoxLeft = new THREE.Mesh(new THREE.PlaneGeometry(lineWidth, boxD), lineMat);
    pBoxLeft.rotation.x = -Math.PI / 2;
    pBoxLeft.position.set(-boxW / 2, 0.01, this.goalZ + boxD / 2);
    this.scene.add(pBoxLeft);

    const pBoxRight = new THREE.Mesh(new THREE.PlaneGeometry(lineWidth, boxD), lineMat);
    pBoxRight.rotation.x = -Math.PI / 2;
    pBoxRight.position.set(boxW / 2, 0.01, this.goalZ + boxD / 2);
    this.scene.add(pBoxRight);

    // 6 Pas (Altıpas: 18.32m x 5.5m)
    const sixW = 18.32;
    const sixD = 5.5;
    const sixFront = new THREE.Mesh(new THREE.PlaneGeometry(sixW, lineWidth), lineMat);
    sixFront.rotation.x = -Math.PI / 2;
    sixFront.position.set(0, 0.01, this.goalZ + sixD);
    this.scene.add(sixFront);

    const sixLeft = new THREE.Mesh(new THREE.PlaneGeometry(lineWidth, sixD), lineMat);
    sixLeft.rotation.x = -Math.PI / 2;
    sixLeft.position.set(-sixW / 2, 0.01, this.goalZ + sixD / 2);
    this.scene.add(sixLeft);

    const sixRight = new THREE.Mesh(new THREE.PlaneGeometry(lineWidth, sixD), lineMat);
    sixRight.rotation.x = -Math.PI / 2;
    sixRight.position.set(sixW / 2, 0.01, this.goalZ + sixD / 2);
    this.scene.add(sixRight);

    // Penaltı Noktası (11 metre)
    const penSpotGeo = new THREE.CircleGeometry(0.22, 16);
    const penSpot = new THREE.Mesh(penSpotGeo, lineMat);
    penSpot.rotation.x = -Math.PI / 2;
    penSpot.position.set(0, 0.02, this.goalZ + 11);
    this.scene.add(penSpot);

    // Ceza Yayı (Penalty Arc - D)
    const arcCurve = new THREE.EllipseCurve(0, 0, 9.15, 9.15, 0.65, Math.PI - 0.65, false, 0);
    const arcPoints = arcCurve.getPoints(32);
    const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
    const arcLine = new THREE.Line(arcGeo, new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 }));
    arcLine.rotation.x = -Math.PI / 2;
    arcLine.position.set(0, 0.02, this.goalZ + 11);
    this.scene.add(arcLine);
  }

  // 3D KALE DİREKLERİ VE ESNEYEN AĞ
  createGoal() {
    const postRadius = 0.07;
    const postMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.6
    });

    const halfW = this.goalWidth / 2;
    const h = this.goalHeight;

    // Sol Direk
    const leftPostGeo = new THREE.CylinderGeometry(postRadius, postRadius, h, 16);
    const leftPost = new THREE.Mesh(leftPostGeo, postMat);
    leftPost.position.set(-halfW, h / 2, this.goalZ);
    leftPost.castShadow = true;
    this.scene.add(leftPost);

    // Sağ Direk
    const rightPostGeo = new THREE.CylinderGeometry(postRadius, postRadius, h, 16);
    const rightPost = new THREE.Mesh(rightPostGeo, postMat);
    rightPost.position.set(halfW, h / 2, this.goalZ);
    rightPost.castShadow = true;
    this.scene.add(rightPost);

    // Üst Üst Direk (Crossbar)
    const crossbarGeo = new THREE.CylinderGeometry(postRadius, postRadius, this.goalWidth + postRadius * 2, 16);
    const crossbar = new THREE.Mesh(crossbarGeo, postMat);
    crossbar.rotation.z = Math.PI / 2;
    crossbar.position.set(0, h, this.goalZ);
    crossbar.castShadow = true;
    this.scene.add(crossbar);

    // Arka Destek Demirleri
    const supportMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.7 });
    const backBarGeo = new THREE.CylinderGeometry(0.04, 0.04, this.goalDepth, 8);
    
    // Sol üst arka demir
    const leftTopBar = new THREE.Mesh(backBarGeo, supportMat);
    leftTopBar.rotation.x = Math.PI / 2;
    leftTopBar.position.set(-halfW, h, this.goalZ - this.goalDepth / 2);
    this.scene.add(leftTopBar);

    // Sağ üst arka demir
    const rightTopBar = new THREE.Mesh(backBarGeo, supportMat);
    rightTopBar.rotation.x = Math.PI / 2;
    rightTopBar.position.set(halfW, h, this.goalZ - this.goalDepth / 2);
    this.scene.add(rightTopBar);

    // Zemin arka demiri
    const groundBackGeo = new THREE.CylinderGeometry(0.04, 0.04, this.goalWidth, 8);
    const groundBack = new THREE.Mesh(groundBackGeo, supportMat);
    groundBack.rotation.z = Math.PI / 2;
    groundBack.position.set(0, 0.04, this.goalZ - this.goalDepth);
    this.scene.add(groundBack);

    // SOL & SAĞ 90 KÖŞE EKLEM PARÇALARI (Cast Elbow Joint Flanges)
    const elbowJointMat = new THREE.MeshStandardMaterial({
      color: 0xeeeeee,
      roughness: 0.2,
      metalness: 0.75
    });
    const elbowGeo = new THREE.SphereGeometry(postRadius * 1.22, 16, 16);

    // Sol 90 Köşe Eklem Manşonu
    const leftElbow = new THREE.Mesh(elbowGeo, elbowJointMat);
    leftElbow.position.set(-halfW, h, this.goalZ);
    this.scene.add(leftElbow);

    // Sağ 90 Köşe Eklem Manşonu
    const rightElbow = new THREE.Mesh(elbowGeo, elbowJointMat);
    rightElbow.position.set(halfW, h, this.goalZ);
    this.scene.add(rightElbow);

    // ZEMİN ANKRAJLARI & KİLİT FLANŞLARI (Turf Anchoring Brackets & Pins)
    const anchorMat = new THREE.MeshStandardMaterial({
      color: 0x222222,
      roughness: 0.5,
      metalness: 0.8
    });
    const anchorBaseGeo = new THREE.CylinderGeometry(postRadius * 1.55, postRadius * 1.75, 0.08, 16);
    const boltGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.04, 6);

    // Sol Direk Zemin Ankrajı
    const leftAnchor = new THREE.Mesh(anchorBaseGeo, anchorMat);
    leftAnchor.position.set(-halfW, 0.04, this.goalZ);
    this.scene.add(leftAnchor);
    const leftBolt = new THREE.Mesh(boltGeo, elbowJointMat);
    leftBolt.position.set(-halfW, 0.09, this.goalZ + 0.08);
    this.scene.add(leftBolt);

    // Sağ Direk Zemin Ankrajı
    const rightAnchor = new THREE.Mesh(anchorBaseGeo, anchorMat);
    rightAnchor.position.set(halfW, 0.04, this.goalZ);
    this.scene.add(rightAnchor);
    const rightBolt = new THREE.Mesh(boltGeo, elbowJointMat);
    rightBolt.position.set(halfW, 0.09, this.goalZ + 0.08);
    this.scene.add(rightBolt);

    // Arka Zemin Sabitleme Kazıkları
    const rearAnchorL = new THREE.Mesh(anchorBaseGeo, anchorMat);
    rearAnchorL.position.set(-halfW, 0.03, this.goalZ - this.goalDepth);
    this.scene.add(rearAnchorL);
    const rearAnchorR = new THREE.Mesh(anchorBaseGeo, anchorMat);
    rearAnchorR.position.set(halfW, 0.03, this.goalZ - this.goalDepth);
    this.scene.add(rearAnchorR);

    // KALE AĞI (File Dokusu)
    const netCanvas = document.createElement('canvas');
    netCanvas.width = 128;
    netCanvas.height = 128;
    const nctx = netCanvas.getContext('2d');
    nctx.fillStyle = 'rgba(0,0,0,0)';
    nctx.clearRect(0, 0, 128, 128);
    nctx.strokeStyle = 'rgba(240, 240, 240, 0.85)';
    nctx.lineWidth = 3;

    // Kareli file deseni
    const step = 16;
    for (let x = 0; x <= 128; x += step) {
      nctx.beginPath();
      nctx.moveTo(x, 0);
      nctx.lineTo(x, 128);
      nctx.stroke();
    }
    for (let y = 0; y <= 128; y += step) {
      nctx.beginPath();
      nctx.moveTo(0, y);
      nctx.lineTo(128, y);
      nctx.stroke();
    }

    const netTexture = new THREE.CanvasTexture(netCanvas);
    netTexture.wrapS = THREE.RepeatWrapping;
    netTexture.wrapT = THREE.RepeatWrapping;
    netTexture.repeat.set(12, 6);

    const netMat = new THREE.MeshStandardMaterial({
      map: netTexture,
      transparent: true,
      opacity: 0.8,
      roughness: 0.9,
      side: THREE.DoubleSide
    });

    // Arka Ağ
    const backNetGeo = new THREE.PlaneGeometry(this.goalWidth, h);
    const backNet = new THREE.Mesh(backNetGeo, netMat);
    backNet.position.set(0, h / 2, this.goalZ - this.goalDepth);
    this.scene.add(backNet);

    // Üst Ağ (Tavan)
    const topNetGeo = new THREE.PlaneGeometry(this.goalWidth, this.goalDepth);
    const topNet = new THREE.Mesh(topNetGeo, netMat);
    topNet.rotation.x = Math.PI / 2;
    topNet.position.set(0, h, this.goalZ - this.goalDepth / 2);
    this.scene.add(topNet);

    // Sol Yan Ağ
    const sideNetGeo = new THREE.PlaneGeometry(this.goalDepth, h);
    const leftSideNet = new THREE.Mesh(sideNetGeo, netMat);
    leftSideNet.rotation.y = Math.PI / 2;
    leftSideNet.position.set(-halfW, h / 2, this.goalZ - this.goalDepth / 2);
    this.scene.add(leftSideNet);

    // Sağ Yan Ağ
    const rightSideNet = new THREE.Mesh(sideNetGeo, netMat);
    rightSideNet.rotation.y = -Math.PI / 2;
    rightSideNet.position.set(halfW, h / 2, this.goalZ - this.goalDepth / 2);
    this.scene.add(rightSideNet);

    this.netMesh = backNet;
  }

    // TRİBÜNLER, ÇATI KANOPLARI VE TARAFTAR KALABALIĞI
  createStands() {
    const standMat = new THREE.MeshStandardMaterial({
      color: 0x162030,
      roughness: 0.88,
      metalness: 0.12
    });
    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.65,
      metalness: 0.35
    });
    const fasciaMat = new THREE.MeshBasicMaterial({ color: 0x00f2fe });

    // Tribün dokusu: satırlara oturan, takım tonlarına yakın düşük kontrastlı siluetler.
    const crowdCanvas = document.createElement('canvas');
    crowdCanvas.width = 1024;
    crowdCanvas.height = 512;
    const cctx = crowdCanvas.getContext('2d');
    const cGrad = cctx.createLinearGradient(0, 0, 0, 512);
    cGrad.addColorStop(0, '#202c38');
    cGrad.addColorStop(0.5, '#293743');
    cGrad.addColorStop(1, '#17232f');
    cctx.fillStyle = cGrad;
    cctx.fillRect(0, 0, 1024, 512);

    const crowdBaseHex = (window.careerManager && window.careerManager.getCurrentClub)
      ? window.careerManager.getCurrentClub().colors.primary : '#4d7772';
    const crowdBase = new THREE.Color(crowdBaseHex);
    const crowdPalette = [
      crowdBase.clone().lerp(new THREE.Color('#d2d2c8'), 0.44),
      crowdBase.clone().lerp(new THREE.Color('#516573'), 0.46),
      new THREE.Color('#727f83'), new THREE.Color('#4e626b'), new THREE.Color('#8a8173')
    ].map(color => `#${color.getHexString()}`);

    for (let row = 0; row < 24; row++) {
      const rowY = 12 + row * 20;
      cctx.fillStyle = 'rgba(225,235,238,0.055)';
      cctx.fillRect(0, rowY + 13, 1024, 2);
      for (let seat = 0; seat < 76; seat++) {
        const x = 4 + seat * 13.4 + (Math.random() - 0.5) * 3.5;
        const y = rowY + (Math.random() - 0.5) * 3;
        const color = crowdPalette[Math.floor(Math.random() * crowdPalette.length)];
        const height = 6 + Math.random() * 2.5;
        cctx.globalAlpha = 0.62 + Math.random() * 0.18;
        cctx.fillStyle = color;
        cctx.beginPath();
        cctx.arc(x, y, 2.2 + Math.random() * 0.6, 0, Math.PI * 2);
        cctx.fill();
        cctx.fillRect(x - 2.8, y + 2.5, 5.6, height);
        cctx.fillStyle = 'rgba(10,18,27,0.28)';
        cctx.fillRect(x - 3.2, y + height + 2, 6.4, 2.2);
      }
    }
    cctx.globalAlpha = 1;

    const crowdTexture = new THREE.CanvasTexture(crowdCanvas);
    crowdTexture.wrapS = THREE.RepeatWrapping;
    crowdTexture.wrapT = THREE.ClampToEdgeWrapping;
    crowdTexture.anisotropy = 4;
    if (typeof THREE.sRGBEncoding !== 'undefined') crowdTexture.encoding = THREE.sRGBEncoding;

    const crowdMat = new THREE.MeshStandardMaterial({
      map: crowdTexture,
      roughness: 0.92,
      metalness: 0.05
    });

    // 1. Kuzey (Kale Arkası) Çift Katmanlı Tribün & Çatı Kanopisi
    const northStand = new THREE.Mesh(new THREE.BoxGeometry(74, 19, 22), standMat);
    northStand.position.set(0, 9.5, -21);
    this.scene.add(northStand);

    const northCrowd = new THREE.Mesh(new THREE.PlaneGeometry(72, 16.5), crowdMat);
    northCrowd.name = 'crowd-surface';
    northCrowd.position.set(0, 9.2, -9.8);
    northCrowd.rotation.x = -0.18;
    this.scene.add(northCrowd);

    const northRoof = new THREE.Mesh(new THREE.BoxGeometry(78, 1.4, 14), roofMat);
    northRoof.position.set(0, 20.2, -13);
    northRoof.rotation.x = 0.08;
    this.scene.add(northRoof);

    const northFascia = new THREE.Mesh(new THREE.BoxGeometry(78, 0.25, 0.25), fasciaMat);
    northFascia.position.set(0, 19.4, -6.1);
    this.scene.add(northFascia);

    // 2. Doğu & Batı Yan Tribünler + Taraftar Yüzeyleri + Çatılar
    const sideStandGeo = new THREE.BoxGeometry(20, 19, 96);
    const westStand = new THREE.Mesh(sideStandGeo, standMat);
    westStand.position.set(-46, 9.5, 25);
    this.scene.add(westStand);

    const eastStand = new THREE.Mesh(sideStandGeo, standMat);
    eastStand.position.set(46, 9.5, 25);
    this.scene.add(eastStand);

    const sideCrowdMat = crowdMat;
    const westCrowd = new THREE.Mesh(new THREE.PlaneGeometry(92, 16.5), sideCrowdMat);
    westCrowd.name = 'crowd-surface';
    westCrowd.position.set(-35.6, 9.2, 25);
    westCrowd.rotation.y = Math.PI / 2;
    this.scene.add(westCrowd);

    const eastCrowd = new THREE.Mesh(new THREE.PlaneGeometry(92, 16.5), sideCrowdMat);
    eastCrowd.name = 'crowd-surface';
    eastCrowd.position.set(35.6, 9.2, 25);
    eastCrowd.rotation.y = -Math.PI / 2;
    this.scene.add(eastCrowd);

    const sideRoofGeo = new THREE.BoxGeometry(14, 1.4, 98);
    const westRoof = new THREE.Mesh(sideRoofGeo, roofMat);
    westRoof.position.set(-38, 20.2, 25);
    this.scene.add(westRoof);

    const eastRoof = new THREE.Mesh(sideRoofGeo, roofMat);
    eastRoof.position.set(38, 20.2, 25);
    this.scene.add(eastRoof);
  }

  // REKLAM LED PANOLARI (Saha Kenarı & Kale Arkası - FitBULLK Markalı Hareketli LED)
  createBanners() {
    this.bannerCanvas = document.createElement('canvas');
    this.bannerCanvas.width = 2048;
    this.bannerCanvas.height = 256;
    this.bctx = this.bannerCanvas.getContext('2d');

    // İlk çizim (Görsel yüklenene kadar anında görünen profesyonel LED tasarım)
    this.drawBannerTexture(null);

    // FitBULLK Boğa Logosunu Yükle
    const logoImg = new Image();
    logoImg.crossOrigin = 'anonymous';
    logoImg.src = 'assets/fitbullk.png';
    logoImg.onload = () => {
      this.drawBannerTexture(logoImg);
      if (this.bannerTex) this.bannerTex.needsUpdate = true;
    };

    this.bannerTex = new THREE.CanvasTexture(this.bannerCanvas);
    this.bannerTex.wrapS = THREE.RepeatWrapping;
    this.bannerTex.wrapT = THREE.RepeatWrapping;
    this.bannerTex.repeat.set(3, 1);

    const bannerMat = new THREE.MeshBasicMaterial({
      map: this.bannerTex,
      side: THREE.DoubleSide
    });

    // 1. Kale Arkası Büyük LED Reklam Panosu
    const backBanner = new THREE.Mesh(new THREE.PlaneGeometry(54, 1.45), bannerMat);
    backBanner.position.set(0, 0.72, -4.6);
    this.scene.add(backBanner);

    // Pano Üst Neon Çerçeve Çizgisi (Kırmızı Kor Işıma)
    const topTrimMat = new THREE.MeshBasicMaterial({ color: 0xff1744 });
    const topTrim = new THREE.Mesh(new THREE.BoxGeometry(54.2, 0.05, 0.08), topTrimMat);
    topTrim.position.set(0, 1.45, -4.59);
    this.scene.add(topTrim);

    // 2. Sol Saha Kenarı LED Panosu (Doğu Çizgisi)
    const leftBanner = new THREE.Mesh(new THREE.PlaneGeometry(85, 1.45), bannerMat);
    leftBanner.position.set(-33, 0.72, 30);
    leftBanner.rotation.y = Math.PI / 2;
    this.scene.add(leftBanner);

    // 3. Sağ Saha Kenarı LED Panosu (Batı Çizgisi)
    const rightBanner = new THREE.Mesh(new THREE.PlaneGeometry(85, 1.45), bannerMat);
    rightBanner.position.set(33, 0.72, 30);
    rightBanner.rotation.y = -Math.PI / 2;
    this.scene.add(rightBanner);

    this.ledBoards = [backBanner, leftBanner, rightBanner];
  }

  // FitBULLK Logo ve Tipografisini LED Canvas'a Çiz
  drawBannerTexture(logoImg = null) {
    const ctx = this.bctx;
    if (!ctx) return;

    // Koyu Karbon LED Panel Zemin
    ctx.fillStyle = '#080b12';
    ctx.fillRect(0, 0, 2048, 256);

    // İnce LED Matris Noktaları (Stadyum ekranı ızgarası)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    for (let x = 0; x < 2048; x += 8) {
      ctx.fillRect(x, 0, 2, 256);
    }
    for (let y = 0; y < 256; y += 8) {
      ctx.fillRect(0, y, 2048, 2);
    }

    // Üst ve Alt Kırmızı/Altın LED Neon Kenarlık
    ctx.fillStyle = '#ff1744';
    ctx.fillRect(0, 0, 2048, 6);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(0, 250, 2048, 6);

    // 2 Tekrar Eden Ana FitBULLK Bloğu (1024px aralıkla)
    for (let block = 0; block < 2; block++) {
      const offsetX = block * 1024;

      // 1. Logo Çizimi
      if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
        ctx.save();
        // Kırmızı ışıma efekti
        ctx.shadowColor = '#ff1744';
        ctx.shadowBlur = 20;
        ctx.drawImage(logoImg, offsetX + 35, 28, 200, 200);
        ctx.restore();
      } else {
        // Yedek şık boğa amblemi
        ctx.save();
        ctx.fillStyle = '#ff1744';
        ctx.beginPath();
        ctx.arc(offsetX + 135, 128, 85, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PF', offsetX + 135, 130);
        ctx.restore();
      }

      // 2. "FitBULLK" Tipografisi
      ctx.save();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';

      // "Fit" (Parlak Beyaz / Buz Mavisi)
      ctx.font = '900 86px "Segoe UI", "Impact", sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(0, 242, 254, 0.7)';
      ctx.shadowBlur = 12;
      ctx.fillText('Fit', offsetX + 255, 138);

      const fitW = ctx.measureText('Fit').width;

      // "BULL" (Ateş Kırmızısı & Neon Kor)
      ctx.fillStyle = '#ff1744';
      ctx.shadowColor = '#ff1744';
      ctx.shadowBlur = 26;
      ctx.fillText('BULL', offsetX + 255 + fitW, 138);

      const bullW = ctx.measureText('BULL').width;

      // "K" (Elektrik Sarısı / Altın)
      ctx.fillStyle = '#ffd700';
      ctx.shadowColor = '#ffd700';
      ctx.shadowBlur = 22;
      ctx.fillText('K', offsetX + 255 + fitW + bullW, 138);

      ctx.shadowBlur = 0;

      // Slogan / Alt Başlık
      ctx.font = 'bold 22px "Segoe UI", sans-serif';
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(' SUPREME ATHLETIC POWER & NUTRITION ', offsetX + 260, 185);

      // 3. LED Dinamik Enerji Okları (>>>)
      ctx.font = '900 52px sans-serif';
      ctx.fillStyle = '#ff1744';
      ctx.shadowColor = '#ff1744';
      ctx.shadowBlur = 18;
      ctx.fillText('>>>', offsetX + 870, 138);

      ctx.restore();
    }
  }

  // IŞIKLANDIRMA (Sinematik 3 Noktalı Stadyum Projektörleri + Çim Yansıması)
  createLights() {
    // Gökyüzü (soğuk mavi) + Çim (zümrüt yeşil) yarım küre ortam ışığı (3D hacim hissini güçlendirir)
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1b4d2b, 0.72);
    hemiLight.position.set(0, 35, 10);
    this.scene.add(hemiLight);

    // Genel yumuşak dolgu
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.38);
    this.scene.add(ambientLight);

    // Ana projektör ışığı (Yüksek çözünürlüklü net gölge)
    const mainLight = new THREE.DirectionalLight(0xfff7ed, 1.15);
    mainLight.position.set(16, 36, 28);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    mainLight.shadow.bias = -0.0003;
    mainLight.shadow.normalBias = 0.02;
    mainLight.shadow.camera.near = 2;
    mainLight.shadow.camera.far = 95;
    mainLight.shadow.camera.left = -24;
    mainLight.shadow.camera.right = 24;
    mainLight.shadow.camera.top = 24;
    mainLight.shadow.camera.bottom = -24;
    this.scene.add(mainLight);

    // Kale arkasından kontür / kenar ışığı (Oyuncu omuz ve saç ayrımı için)
    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.45);
    rimLight.position.set(-18, 22, -20);
    this.scene.add(rimLight);

    // Kale aydınlatması için dolgu ışığı
    const goalFillLight = new THREE.PointLight(0xe0f7fa, 0.65, 32);
    goalFillLight.position.set(0, 8, 4);
    this.scene.add(goalFillLight);
  }

  // STADYUM ARKASI GECE ŞEHİR SİLÜETİ (Metropolitan Skyline & Skyscrapers)
  createSkyline() {
    const skylineGroup = new THREE.Group();

    // Gece bina pencereleri dokusu (PBR Procedural Night Windows)
    const winCanvas = document.createElement('canvas');
    winCanvas.width = 256;
    winCanvas.height = 512;
    const wctx = winCanvas.getContext('2d');
    wctx.fillStyle = '#080d1a';
    wctx.fillRect(0, 0, 256, 512);

    const windowColors = ['#fef08a', '#38bdf8', '#fbbf24', '#ffffff', '#0ea5e9'];
    for (let y = 10; y < 500; y += 12) {
      for (let x = 10; x < 246; x += 14) {
        if (Math.random() > 0.45) {
          wctx.fillStyle = windowColors[Math.floor(Math.random() * windowColors.length)];
          wctx.globalAlpha = 0.5 + Math.random() * 0.5;
          wctx.fillRect(x, y, 7, 7);
        }
      }
    }
    wctx.globalAlpha = 1.0;

    const winTex = new THREE.CanvasTexture(winCanvas);
    winTex.wrapS = THREE.RepeatWrapping;
    winTex.wrapT = THREE.RepeatWrapping;

    const buildingMat = new THREE.MeshBasicMaterial({ map: winTex });
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff1744 });

    // 1. Kuzey Kale Arkası Gökdelenleri (Z: -48 to -65)
    for (let i = -6; i <= 6; i++) {
      const bWidth = 10 + Math.random() * 8;
      const bDepth = 10 + Math.random() * 8;
      const bHeight = 35 + Math.random() * 45;
      const bX = i * 14 + (Math.random() - 0.5) * 4;
      const bZ = -52 - (Math.abs(i) * 3) - Math.random() * 10;

      const bGeo = new THREE.BoxGeometry(bWidth, bHeight, bDepth);
      const bMesh = new THREE.Mesh(bGeo, buildingMat);
      bMesh.position.set(bX, bHeight / 2 - 2, bZ);
      skylineGroup.add(bMesh);

      // Çatı Kırmızı Uçak Uyarı İkaz Işığı (Aviation Beacon)
      const beaconGeo = new THREE.SphereGeometry(0.65, 8, 8);
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.set(bX, bHeight - 1.5, bZ);
      skylineGroup.add(beacon);
    }

    // 2. Doğu & Batı Yan Tribün Arkası Gökdelenleri
    [-68, 68].forEach(sideX => {
      for (let j = -2; j <= 5; j++) {
        const bWidth = 12 + Math.random() * 6;
        const bHeight = 28 + Math.random() * 38;
        const bDepth = 12 + Math.random() * 8;
        const bZ = j * 16 + (Math.random() - 0.5) * 5;

        const bGeo = new THREE.BoxGeometry(bWidth, bHeight, bDepth);
        const bMesh = new THREE.Mesh(bGeo, buildingMat);
        bMesh.position.set(sideX, bHeight / 2 - 2, bZ);
        skylineGroup.add(bMesh);
      }
    });

    this.scene.add(skylineGroup);
  }

  // 4 KÖŞE PROJEKTÖR DİREKLERİ & IŞIK HUZMESİ KONİLERİ (Optimize Tek Mesh Projektör Matrisi)
  createFloodlightTowers() {
    const towerMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.3 });

    // 80 ayrı ampul draw call yerine tek bir LED panel dokusu kullan (GPU dostu + daha parlak)
    const panelCanvas = document.createElement('canvas');
    panelCanvas.width = 256;
    panelCanvas.height = 192;
    const pctx = panelCanvas.getContext('2d');
    pctx.fillStyle = '#0f172a';
    pctx.fillRect(0, 0, 256, 192);
    for (let lx = 0; lx < 5; lx++) {
      for (let ly = 0; ly < 4; ly++) {
        const bx = 18 + lx * 46;
        const by = 16 + ly * 42;
        const glow = pctx.createRadialGradient(bx + 18, by + 16, 2, bx + 18, by + 16, 24);
        glow.addColorStop(0, '#ffffff');
        glow.addColorStop(0.55, '#e0f2fe');
        glow.addColorStop(1, 'rgba(56, 189, 248, 0.15)');
        pctx.fillStyle = glow;
        pctx.fillRect(bx - 4, by - 4, 44, 40);
      }
    }
    const panelTex = new THREE.CanvasTexture(panelCanvas);
    const lampMat = new THREE.MeshBasicMaterial({ map: panelTex });
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xcbe8ff,
      transparent: true,
      opacity: 0.055,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    const towerPositions = [
      { x: -38, z: -10, rotY: -Math.PI / 4 },
      { x: 38, z: -10, rotY: Math.PI / 4 },
      { x: -38, z: 62, rotY: -Math.PI * 0.75 },
      { x: 38, z: 62, rotY: Math.PI * 0.75 }
    ];

    const poleGeo = new THREE.CylinderGeometry(0.4, 0.75, 26, 8);
    const headGeo = new THREE.BoxGeometry(4.5, 3.2, 0.6);
    const bulbPanelGeo = new THREE.PlaneGeometry(4.1, 2.8);
    const coneGeo = new THREE.ConeGeometry(18, 42, 14, 1, true);

    towerPositions.forEach(t => {
      const towerGroup = new THREE.Group();
      towerGroup.position.set(t.x, 0, t.z);

      const pole = new THREE.Mesh(poleGeo, towerMat);
      pole.position.y = 13;
      towerGroup.add(pole);

      const head = new THREE.Mesh(headGeo, towerMat);
      head.position.set(0, 26, 0);
      head.rotation.y = t.rotY;
      head.rotation.x = 0.35;
      towerGroup.add(head);

      const bulbPanel = new THREE.Mesh(bulbPanelGeo, lampMat);
      bulbPanel.position.set(0, 26, 0.32);
      bulbPanel.rotation.y = t.rotY;
      bulbPanel.rotation.x = 0.35;
      towerGroup.add(bulbPanel);

      const cone = new THREE.Mesh(coneGeo, beamMat);
      cone.position.set(0, 14, 12);
      cone.rotation.x = -Math.PI / 3;
      cone.rotation.y = t.rotY;
      towerGroup.add(cone);

      this.scene.add(towerGroup);
    });
  }

  // TARAFTAR FLAŞ PATLAMALARI (Tek Geometry + Zamanlayıcısız Akıcı Sönümleme)
  createCrowdFlashes() {
    this.flashMeshes = [];
    const flashGeo = new THREE.SphereGeometry(0.34, 6, 6);

    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        depthWrite: false
      });
      const flashMesh = new THREE.Mesh(flashGeo, mat);
      flashMesh.visible = false;
      const standChoice = Math.random();
      if (standChoice < 0.5) {
        flashMesh.position.set((Math.random() - 0.5) * 58, 4 + Math.random() * 10, -9.2);
      } else if (standChoice < 0.75) {
        flashMesh.position.set(-34, 4 + Math.random() * 10, Math.random() * 50);
      } else {
        flashMesh.position.set(34, 4 + Math.random() * 10, Math.random() * 50);
      }
      flashMesh.userData.life = 0;
      this.scene.add(flashMesh);
      this.flashMeshes.push(flashMesh);
    }
  }

  // Ağ Sarsılma Efekti (Gol olduğunda rAF ile 60-144 FPS akıcı file esnemesi)
  animateNetImpact() {
    if (!this.netMesh) return;
    const raf = (typeof requestAnimationFrame === 'function')
      ? requestAnimationFrame
      : (fn) => setTimeout(() => fn(performance.now()), 16);
    const caf = (typeof cancelAnimationFrame === 'function')
      ? cancelAnimationFrame
      : clearTimeout;
    if (this._netImpactRaf) {
      caf(this._netImpactRaf);
      this._netImpactRaf = null;
    }
    const startZ = this.goalZ - this.goalDepth;
    const startTime = performance.now();
    const durationMs = 720;

    const tick = (now) => {
      const p = Math.min(1, (now - startTime) / durationMs);
      this.netMesh.position.z = startZ - Math.sin(p * Math.PI * 3.5) * Math.exp(-p * 3.2) * 0.5;
      if (p < 1) {
        this._netImpactRaf = raf(tick);
      } else {
        this._netImpactRaf = null;
        this.netMesh.position.z = startZ;
      }
    };
    this._netImpactRaf = raf(tick);
  }

  // Her Kare Güncelleme: LED Reklam ve Taraftar Flaşları
  update(dt) {
    if (this.bannerTex) {
      this.bannerTex.offset.x -= dt * 0.12;
    }

    if (this.flashMeshes && this.flashMeshes.length > 0) {
      if (Math.random() < Math.min(0.25, dt * 4.5)) {
        const randMesh = this.flashMeshes[Math.floor(Math.random() * this.flashMeshes.length)];
        randMesh.userData.life = 1.0;
        randMesh.visible = true;
      }
      for (let i = 0; i < this.flashMeshes.length; i++) {
        const m = this.flashMeshes[i];
        if (m.userData.life > 0) {
          m.userData.life = Math.max(0, m.userData.life - dt * 11.0);
          m.material.opacity = m.userData.life;
          if (m.userData.life <= 0) m.visible = false;
        }
      }
    }
  }
}

window.Stadium = Stadium;
