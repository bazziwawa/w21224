const drinks = [
  // 鮮果茶
  {
    id: "passion-orange-tea",
    category: "鮮果茶",
    name: "百香柳橙鮮果茶",
    price: "NT$ 65",
    short: "新鮮百香果籽與柳橙切片，搭配清香四季春。",
    desc: "嚴選台灣當季柳橙現榨，融合酸甜飽滿的百香果肉與輕焙四季春茶湯，入口果香四溢、尾韻回甘。",
    sugar: "微糖（3分）",
    ice: "少冰",
    note: "店內人氣 No.1，下午茶最解膩！",
    tag: "店長推薦",
    image: "images/drink-fruit-tea.jpg"
  },
  {
    id: "grapefruit-green",
    category: "鮮果茶",
    name: "紅柚茉莉翠茶",
    price: "NT$ 70",
    short: "滿滿紅寶石葡萄柚果粒，清爽帶點微苦大人味。",
    desc: "每一杯都吃得到新鮮紅柚果肉，搭配淡雅茉莉綠茶，層次分明又不過甜。",
    sugar: "微糖（3分）",
    ice: "去冰或微冰",
    note: "喜歡清爽茶感與果粒口感的朋友必點。",
    tag: "果粒滿滿",
    image: "images/drink-grapefruit-green.jpg"
  },
  {
    id: "apple-oolong",
    category: "鮮果茶",
    name: "青檸百香蘋果茶",
    price: "NT$ 65",
    short: "香甜蘋果汁結合新鮮檸檬，酸甜平衡剛剛好。",
    desc: "清脆蘋果香氣遇上現擠檸檬與少量百香果，喝起來柔和順口，大人小孩都喜歡。",
    sugar: "微糖（3分）",
    ice: "少冰",
    note: "不含咖啡因的調整版可先向店員詢問。",
    tag: "清爽首選",
    image: "images/drink-apple-oolong.jpg"
  },
  // 氣泡飲
  {
    id: "strawberry-yuzu-fizz",
    category: "氣泡飲",
    name: "草莓柚香微氣泡",
    price: "NT$ 75",
    short: "酸甜草莓果露結合日本柚子與細緻強氣泡。",
    desc: "粉嫩漸層超吸睛！新鮮檸檬片與薄荷葉帶出清涼感，每一口都有啵啵氣泡的暢快滋味。",
    sugar: "固定低糖",
    ice: "少冰（氣泡最綿密）",
    note: "拍照最上相，建議 15 分鐘內享用最佳口感。",
    tag: "視覺招牌",
    image: "images/drink-sparkling.jpg"
  },
  {
    id: "honey-lemon-soda",
    category: "氣泡飲",
    name: "蜂蜜檸檬氣泡飲",
    price: "NT$ 60",
    short: "台灣龍眼蜜與屏東檸檬，經典不敗的清爽組合。",
    desc: "不加任何糖漿，只用純龍眼蜜調和新鮮檸檬汁，加上冰涼氣泡水，瞬間趕走午後悶熱。",
    sugar: "微甜蜂蜜",
    ice: "少冰",
    note: "餐後解膩與運動後補水的清爽好選擇。",
    tag: "經典必喝",
    image: "images/drink-sparkling.jpg"
  },
  {
    id: "citrus-mint-sparkling",
    category: "氣泡飲",
    name: "陽光柑橘薄荷氣泡",
    price: "NT$ 70",
    short: "柳橙、萊姆與新鮮薄荷葉的夏日特調氣泡。",
    desc: "散發淡淡草本清香的無酒精氣泡特調，酸度明亮、氣泡細緻，喝一口就像在度假。",
    sugar: "無糖或微糖",
    ice: "少冰",
    note: "喜歡無負擔清爽氣泡感的首選。",
    tag: "季節限定",
    image: "images/drink-citrus-mint-sparkling.jpg"
  },
  // 冰沙
  {
    id: "mango-pineapple-slush",
    category: "冰沙",
    name: "金煌芒果鳳梨冰沙",
    price: "NT$ 85",
    short: "整杯金黃芒果果香，頂層鋪上新鮮芒果丁。",
    desc: "以香甜芒果與微酸鳳梨現打成綿密冰沙，入口即化不死甜，每一口都喝得到熱帶果香。",
    sugar: "微糖（3分）",
    ice: "冰沙固定",
    note: "夏日熱銷冠軍，建議現場馬上開喝！",
    tag: "人氣 No.1",
    image: "images/drink-smoothie.jpg"
  },
  {
    id: "passion-mango-smoothie",
    category: "冰沙",
    name: "百香芒芒雙重奏",
    price: "NT$ 85",
    short: "芒果冰沙加上百香果酸香，層次更加豐富。",
    desc: "喜歡芒果又怕太甜的你一定要試試！百香果的明亮酸味完美平衡芒果的濃郁香甜。",
    sugar: "微糖（3分）",
    ice: "冰沙固定",
    note: "酸甜比例剛剛好，越喝越順口。",
    tag: "酸甜平衡",
    image: "images/drink-smoothie.jpg"
  },
  {
    id: "peach-citrus-slush",
    category: "冰沙",
    name: "蜜桃柑橘雪泥冰沙",
    price: "NT$ 80",
    short: "淡雅水蜜桃果香結合清爽柳橙，細緻綿密。",
    desc: "像雲朵般細緻的果泥冰沙，淡雅甜香不膩口，適合想要來點微甜涼感的時候。",
    sugar: "微糖（3分）",
    ice: "冰沙固定",
    note: "季節限量供應，售完為止。",
    tag: "限量供應",
    image: "images/drink-smoothie.jpg"
  }
];

const menuGrid = document.getElementById("menu-grid");
const tabButtons = document.querySelectorAll(".tab-btn");

const modal = document.getElementById("drink-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalImg = document.getElementById("modal-img");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const modalDesc = document.getElementById("modal-desc");
const modalSugar = document.getElementById("modal-sugar");
const modalIce = document.getElementById("modal-ice");
const modalNote = document.getElementById("modal-note");

function renderMenu(category) {
  const filtered = drinks.filter((item) => item.category === category);
  menuGrid.innerHTML = filtered
    .map(
      (drink) => `
      <button type="button" class="drink-card" data-id="${drink.id}" aria-label="查看 ${drink.name} 詳情">
        <div class="drink-thumb">
          <img src="${drink.image}" alt="${drink.name}" loading="lazy" />
          <span class="drink-tag">${drink.tag}</span>
        </div>
        <div class="drink-body">
          <h3 class="drink-title">${drink.name}</h3>
          <p class="drink-short">${drink.short}</p>
          <div class="drink-footer">
            <span class="drink-price">${drink.price}</span>
            <span class="drink-more">查看詳情 →</span>
          </div>
        </div>
      </button>
    `
    )
    .join("");

  menuGrid.querySelectorAll(".drink-card").forEach((card) => {
    card.addEventListener("click", () => {
      const selected = drinks.find((item) => item.id === card.dataset.id);
      if (selected) openModal(selected);
    });
  });
}

function openModal(drink) {
  modalImg.src = drink.image;
  modalImg.alt = drink.name;
  modalCategory.textContent = drink.category;
  modalTitle.textContent = drink.name;
  modalPrice.textContent = drink.price;
  modalDesc.textContent = drink.desc;
  modalSugar.textContent = drink.sugar;
  modalIce.textContent = drink.ice;
  modalNote.textContent = drink.note;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    renderMenu(btn.dataset.category);
  });
});

modalCloseBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target.dataset.closeModal === "true") {
    closeModal();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});

// 預設顯示「鮮果茶」
renderMenu("鮮果茶");

/* =========================================================
   神秘森林：Three.js 3D 背景 + 16 張記憶翻牌配對小遊戲
   ========================================================= */
(function initForestScene() {
  const canvas = document.getElementById("forest-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const section = document.getElementById("forest-game");
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x102a24, 0.055);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 4.2, 14);
  camera.lookAt(0, 2, 0);

  // 燈光
  const ambient = new THREE.AmbientLight(0x88ccaa, 0.9);
  scene.add(ambient);

  const sunLight = new THREE.DirectionalLight(0xffd166, 1.4);
  sunLight.position.set(6, 12, 8);
  scene.add(sunLight);

  // 低多邊形神秘松樹
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3525, roughness: 0.9 });
  const leafMats = [
    new THREE.MeshStandardMaterial({ color: 0x1b4d3e, roughness: 0.8 }),
    new THREE.MeshStandardMaterial({ color: 0x246652, roughness: 0.8 }),
    new THREE.MeshStandardMaterial({ color: 0x2f7d64, roughness: 0.8 })
  ];

  function createPineTree(x, z, scale) {
    const group = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 1.4, 6), trunkMat);
    trunk.position.y = 0.7;
    group.add(trunk);

    const mat = leafMats[Math.floor(Math.random() * leafMats.length)];
    for (let i = 0; i < 3; i++) {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(1.35 - i * 0.28, 2.2 - i * 0.3, 6),
        mat
      );
      cone.position.y = 1.9 + i * 1.15;
      group.add(cone);
    }

    group.position.set(x, -1.5, z);
    group.scale.setScalar(scale);
    return group;
  }

  const treePositions = [
    [-9.5, -2, 1.1],
    [-7.2, -5.5, 1.35],
    [-11.5, -7, 1.5],
    [9.2, -2.5, 1.05],
    [7.4, -6, 1.4],
    [11.2, -6.5, 1.3],
    [-3.5, -10, 1.6],
    [3.8, -11, 1.55],
    [0, -14, 1.8]
  ];
  treePositions.forEach(([x, z, s]) => scene.add(createPineTree(x, z, s)));

  // 漂浮螢火蟲粒子
  const fireflyCount = 70;
  const positions = new Float32Array(fireflyCount * 3);
  for (let i = 0; i < fireflyCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 24;
    positions[i * 3 + 1] = Math.random() * 10 - 1;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;
  }
  const fireflyGeo = new THREE.BufferGeometry();
  fireflyGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const fireflyMat = new THREE.PointsMaterial({
    color: 0xffd166,
    size: 0.16,
    transparent: true,
    opacity: 0.9
  });
  const fireflies = new THREE.Points(fireflyGeo, fireflyMat);
  scene.add(fireflies);

  function resize() {
    const w = section.clientWidth || window.innerWidth;
    const h = section.clientHeight || 600;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", resize);
  resize();

  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.008;
    fireflies.rotation.y = Math.sin(t * 0.4) * 0.12;
    fireflies.position.y = Math.sin(t * 1.4) * 0.35;
    camera.position.x = Math.sin(t * 0.35) * 0.9;
    camera.lookAt(0, 2, 0);
    renderer.render(scene, camera);
  }
  animate();
})();

(function initForestGame() {
  const board = document.getElementById("game-board");
  const timerEl = document.getElementById("game-timer");
  const movesEl = document.getElementById("game-moves");
  const matchesEl = document.getElementById("game-matches");
  const startBtn = document.getElementById("game-start-btn");
  const retryBtn = document.getElementById("game-retry-btn");
  const resultBox = document.getElementById("game-result");
  const resultTitle = document.getElementById("result-title");
  const resultDesc = document.getElementById("result-desc");
  const rewardBox = document.getElementById("reward-box");
  const copyBtn = document.getElementById("copy-code-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  if (!board) return;

  const symbols = [
    { key: "orange", emoji: "🍊", name: "柳橙" },
    { key: "mango", emoji: "🥭", name: "芒果" },
    { key: "strawberry", emoji: "🍓", name: "草莓" },
    { key: "lemon", emoji: "🍋", name: "檸檬" },
    { key: "apple", emoji: "🍎", name: "蘋果" },
    { key: "peach", emoji: "🍑", name: "水蜜桃" },
    { key: "pine", emoji: "🌲", name: "秘林" },
    { key: "leaf", emoji: "🍃", name: "茶葉" },
    { key: "grape", emoji: "🍇", name: "葡萄" },
    { key: "pineapple", emoji: "🍍", name: "鳳梨" },
    { key: "watermelon", emoji: "🍉", name: "西瓜" },
    { key: "kiwi", emoji: "🥝", name: "奇異果" },
    { key: "cherry", emoji: "🍒", name: "櫻桃" },
    { key: "melon", emoji: "🍈", name: "哈密瓜" },
    { key: "coconut", emoji: "🥥", name: "椰子" },
    { key: "mushroom", emoji: "🍄", name: "森菇" }
  ];

  const TOTAL_PAIRS = symbols.length; // 16 對 = 32 張
  const TIME_LIMIT = 120;

  let flippedCards = [];
  let lockBoard = false;
  let moves = 0;
  let matches = 0;
  let timeLeft = TIME_LIMIT;
  let timerId = null;
  let isPlaying = false;

  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function updateHud() {
    timerEl.textContent = String(timeLeft);
    movesEl.textContent = String(moves);
    matchesEl.textContent = `${matches} / ${TOTAL_PAIRS}`;
  }

  function renderBoard() {
    const deck = shuffle([...symbols, ...symbols]);
    board.innerHTML = deck
      .map(
        (item, idx) => `
        <button
          type="button"
          class="memory-card"
          data-key="${item.key}"
          data-index="${idx}"
          aria-label="翻開神秘卡片"
        >
          <span class="card-face card-back">
            <span class="card-back-icon">🌿</span>
            <span class="card-back-text">LAB</span>
          </span>
          <span class="card-face card-front">
            <span class="card-emoji">${item.emoji}</span>
            <span class="card-name">${item.name}</span>
          </span>
        </button>
      `
      )
      .join("");

    board.querySelectorAll(".memory-card").forEach((card) => {
      card.addEventListener("click", () => handleFlip(card));
    });
  }

  function startGame() {
    clearInterval(timerId);
    flippedCards = [];
    lockBoard = false;
    moves = 0;
    matches = 0;
    timeLeft = TIME_LIMIT;
    isPlaying = true;
    resultBox.hidden = true;
    rewardBox.hidden = true;
    copyFeedback.textContent = "";
    startBtn.textContent = "重新開始";
    updateHud();
    renderBoard();

    timerId = setInterval(() => {
      timeLeft -= 1;
      updateHud();
      if (timeLeft <= 0) {
        endGame(false);
      }
    }, 1000);
  }

  function handleFlip(card) {
    if (!isPlaying) {
      startGame();
      const target = board.querySelector(`[data-index="${card.dataset.index}"]`);
      if (target) handleFlip(target);
      return;
    }
    if (lockBoard || card.classList.contains("is-flipped") || card.classList.contains("is-matched")) {
      return;
    }

    card.classList.add("is-flipped");
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      moves += 1;
      updateHud();
      checkMatch();
    }
  }

  function checkMatch() {
    const [first, second] = flippedCards;
    if (first.dataset.key === second.dataset.key) {
      first.classList.add("is-matched");
      second.classList.add("is-matched");
      flippedCards = [];
      matches += 1;
      updateHud();
      if (matches === TOTAL_PAIRS) {
        endGame(true);
      }
    } else {
      lockBoard = true;
      setTimeout(() => {
        first.classList.remove("is-flipped");
        second.classList.remove("is-flipped");
        flippedCards = [];
        lockBoard = false;
      }, 750);
    }
  }

  function endGame(won) {
    clearInterval(timerId);
    isPlaying = false;
    lockBoard = true;
    resultBox.hidden = false;

    if (won) {
      resultTitle.textContent = "恭喜闖關成功！🎉";
      resultDesc.textContent = `你用了 ${TIME_LIMIT - timeLeft} 秒、${moves} 步找到全部 ${TOTAL_PAIRS} 對神秘鮮果！`;
      rewardBox.hidden = false;
    } else {
      resultTitle.textContent = "時間到啦！再挑戰一次吧";
      resultDesc.textContent = `這次成功配對 ${matches} / ${TOTAL_PAIRS} 對，差一點就能拿到第二杯半價折扣碼！`;
      rewardBox.hidden = true;
    }
  }

  startBtn.addEventListener("click", startGame);
  retryBtn.addEventListener("click", startGame);

  copyBtn.addEventListener("click", async () => {
    const code = "FOREST50";
    try {
      await navigator.clipboard.writeText(code);
      copyFeedback.textContent = "已複製折扣碼 FOREST50！結帳時出示即可（示範用）";
    } catch {
      copyFeedback.textContent = "請手動選取並複製：FOREST50";
    }
  });

  // 初始畫面先排好 16 張背面卡片
  updateHud();
  renderBoard();
})();

/* =========================================================
   全頁 Three.js：神秘森林果茶園（夢幻自然風）
   支援：一路往下滑像走進森林裡 ＋ 立體果樹 ＋ 柔和光束 ＋ 螢火蟲
   ========================================================= */
(function initGlobalDreamyForest() {
  const canvas = document.getElementById("scene-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0b241c, 0.036);

  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 120);
  camera.position.set(0, 2.8, 12);

  // 柔和林間燈光
  scene.add(new THREE.AmbientLight(0x9be0bd, 0.72));

  const sunLight = new THREE.DirectionalLight(0xffe194, 1.8);
  sunLight.position.set(8, 16, 10);
  scene.add(sunLight);

  const warmGlow = new THREE.PointLight(0xffb703, 2.2, 35);
  warmGlow.position.set(-4, 5, -6);
  scene.add(warmGlow);

  // 森林地面
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(80, 120),
    new THREE.MeshStandardMaterial({ color: 0x0d2b21, roughness: 0.95 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -1.5, -20);
  scene.add(ground);

  // 立體果樹生成器
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4d3423, roughness: 0.9 });
  const leafMats = [
    new THREE.MeshStandardMaterial({ color: 0x1b523e, roughness: 0.85 }),
    new THREE.MeshStandardMaterial({ color: 0x246b50, roughness: 0.82 }),
    new THREE.MeshStandardMaterial({ color: 0x2e805f, roughness: 0.8 })
  ];
  const fruitMats = [
    new THREE.MeshStandardMaterial({ color: 0xff8a24, emissive: 0xff6a00, emissiveIntensity: 0.45 }),
    new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xffaa00, emissiveIntensity: 0.4 }),
    new THREE.MeshStandardMaterial({ color: 0xff6b81, emissive: 0xd63050, emissiveIntensity: 0.4 })
  ];

  function createFruitTree(x, z, scale) {
    const group = new THREE.Group();

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 2.2, 7), trunkMat);
    trunk.position.y = 1.1;
    group.add(trunk);

    const leafMat = leafMats[Math.floor(Math.random() * leafMats.length)];
    for (let i = 0; i < 3; i++) {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(1.5 - i * 0.3, 2.4 - i * 0.35, 7),
        leafMat
      );
      cone.position.y = 2.4 + i * 1.15;
      group.add(cone);
    }

    // 樹上點綴發光鮮果
    const fruitCount = 5;
    for (let i = 0; i < fruitCount; i++) {
      const angle = (i / fruitCount) * Math.PI * 2 + Math.random() * 0.4;
      const radius = 0.85 + Math.random() * 0.45;
      const fruit = new THREE.Mesh(
        new THREE.SphereGeometry(0.16 + Math.random() * 0.05, 10, 10),
        fruitMats[(i + Math.floor(Math.random() * 3)) % fruitMats.length]
      );
      fruit.position.set(Math.cos(angle) * radius, 2.1 + Math.random() * 1.7, Math.sin(angle) * radius);
      group.add(fruit);
    }

    group.position.set(x, -1.5, z);
    group.scale.setScalar(scale);
    return group;
  }

  // 沿著森林步道兩側排列果樹
  const trees = [];
  for (let i = 0; i < 18; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = 8 - i * 3.4;
    const x = side * (4.4 + Math.random() * 4.2);
    const scale = 0.95 + Math.random() * 0.6;
    const tree = createFruitTree(x, z, scale);
    scene.add(tree);
    trees.push(tree);
  }

  // 柔和穿透樹林的金色光束
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xffe69c,
    transparent: true,
    opacity: 0.065,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const beams = [];
  const beamCoords = [
    [-3, 6, -4],
    [4, 7, -14],
    [-2, 6.5, -24],
    [3.5, 6, -34]
  ];
  beamCoords.forEach(([x, y, z]) => {
    const beam = new THREE.Mesh(new THREE.ConeGeometry(3.2, 18, 16, 1, true), beamMat);
    beam.position.set(x, y, z);
    beam.rotation.z = -0.28;
    scene.add(beam);
    beams.push(beam);
  });

  // 180 隻發光漂浮螢火蟲
  const fireflyCount = 180;
  const fireflyPositions = new Float32Array(fireflyCount * 3);
  for (let i = 0; i < fireflyCount; i++) {
    fireflyPositions[i * 3] = (Math.random() - 0.5) * 26;
    fireflyPositions[i * 3 + 1] = Math.random() * 10 - 0.5;
    fireflyPositions[i * 3 + 2] = 10 - Math.random() * 58;
  }
  const fireflyGeo = new THREE.BufferGeometry();
  fireflyGeo.setAttribute("position", new THREE.BufferAttribute(fireflyPositions, 3));
  const fireflyMat = new THREE.PointsMaterial({
    color: 0xffdf7e,
    size: 0.16,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const fireflies = new THREE.Points(fireflyGeo, fireflyMat);
  scene.add(fireflies);

  // 滑鼠與捲動狀態
  let mouseX = 0;
  let mouseY = 0;
  let scrollProgress = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = (e.clientY / window.innerHeight) * 2 - 1;
  });

  function updateScroll() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProgress = window.scrollY / maxScroll;
  }
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener("resize", resize);
  resize();

  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.008;

    // 往下滑動時鏡頭一路走進森林深處
    const targetZ = 12 - scrollProgress * 34;
    const targetX = mouseX * 1.4;
    const targetY = 2.6 - mouseY * 0.65 + Math.sin(t * 0.7) * 0.15;

    camera.position.z += (targetZ - camera.position.z) * 0.05;
    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.position.y += (targetY - camera.position.y) * 0.04;
    camera.lookAt(mouseX * 0.8, 2.0, camera.position.z - 12);

    // 螢火蟲輕輕飄浮與閃爍
    fireflies.position.y = Math.sin(t * 1.2) * 0.4;
    fireflyMat.opacity = 0.68 + Math.sin(t * 2.5) * 0.22;

    // 光束柔和擺動
    beams.forEach((b, idx) => {
      b.rotation.z = -0.28 + Math.sin(t * 0.5 + idx) * 0.04;
    });

    renderer.render(scene, camera);
  }
  animate();
})();
