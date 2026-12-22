// =========================================
// 全站互動
// 要在 js/partials/ 的 header.js、footer.js 之後載入，
// 這樣執行時 header 和 footer 已經放進頁面了。
// =========================================

// -----------------------------------------
// header：手機版三條線選單
// -----------------------------------------
const menuToggle = document.querySelector('.menu-toggle');

if (menuToggle) {
  const menuIcon = menuToggle.querySelector('.material-symbols-outlined');

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    // 打開時圖示換成叉叉，讓人知道再按一次會關起來
    menuIcon.textContent = isOpen ? 'menu' : 'close';
  });
}

// -----------------------------------------
// header：「系統展示」下拉選單
// -----------------------------------------
const dropdown = document.querySelector('.nav-dropdown');
const dropdownToggle = document.querySelector('.dropdown-toggle');

if (dropdown && dropdownToggle) {
  const setDropdown = (isOpen) => {
    dropdownToggle.setAttribute('aria-expanded', String(isOpen));
  };

  // 點按鈕（或用鍵盤按 Enter）打開／關閉
  dropdownToggle.addEventListener('click', () => {
    setDropdown(dropdownToggle.getAttribute('aria-expanded') !== 'true');
  });

  // 點選單以外的地方就關起來
  document.addEventListener('click', (event) => {
    if (!dropdown.contains(event.target)) setDropdown(false);
  });

  // 用 Tab 鍵離開選單時關起來
  dropdown.addEventListener('focusout', (event) => {
    if (!dropdown.contains(event.relatedTarget)) setDropdown(false);
  });

  // 按 Esc 關起來，焦點回到按鈕
  dropdown.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    setDropdown(false);
    dropdownToggle.focus();
  });
}

// -----------------------------------------
// footer：捲動到底時，梵谷畫作淡入並從 1.15 倍縮回原尺寸（仿 glossar）
// 手機、觸控裝置、開了「減少動態效果」的人直接顯示原圖，不播動畫。
// -----------------------------------------
const landscape = document.querySelector('.footer-landscape');
const landscapeImage = landscape ? landscape.querySelector('img') : null;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchOrSmall = window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;

if (landscape && landscapeImage && !reduceMotion && !isTouchOrSmall) {
  // 把數字限制在 0 到 1 之間
  const clamp01 = (value) => Math.min(1, Math.max(0, value));
  let isWaiting = false;

  const updateLandscape = () => {
    isWaiting = false;
    // 量外框（沒有縮放）的位置，才不會被圖片本身的縮放影響
    const rect = landscape.getBoundingClientRect();
    // 0：畫作頂端剛出現在畫面底部；1：捲到最底，畫作完整出現
    const progress = clamp01((window.innerHeight - rect.top) / rect.height);

    landscapeImage.style.transform = `scale(${1.15 - 0.15 * progress})`;
    // 前 36% 的捲動距離內淡入完畢
    landscapeImage.style.opacity = clamp01(progress / 0.36).toFixed(3);
  };

  // 每個畫面更新一次就好，避免捲動時重複計算
  const requestUpdate = () => {
    if (isWaiting) return;
    isWaiting = true;
    window.requestAnimationFrame(updateLandscape);
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  updateLandscape();
}

// -----------------------------------------
// footer：滑鼠在 footer 上移動時，沿路冒出紅蘿蔔再淡出
// 只在有滑鼠的裝置播放；開了「減少動態效果」就不播。
// -----------------------------------------
const siteFooter = document.querySelector('.site-footer');
const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (siteFooter && hasMouse && !reduceMotion) {
  const carrotGap = 60;       // 滑鼠移動多少 px 才冒出下一個
  const carrotLife = 900;     // 每個紅蘿蔔存在多久（毫秒），要跟 CSS 動畫一樣長
  let lastX = null;
  let lastY = null;

  siteFooter.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;

    // 跟上一個紅蘿蔔距離太近就先不冒，避免一次冒出一大堆
    if (lastX !== null && Math.hypot(event.clientX - lastX, event.clientY - lastY) < carrotGap) return;
    lastX = event.clientX;
    lastY = event.clientY;

    // 換算成 footer 裡的座標
    const footerRect = siteFooter.getBoundingClientRect();
    const carrot = document.createElement('img');
    carrot.className = 'carrot-trail';
    carrot.src = 'images/carrot.png';
    carrot.alt = '';
    carrot.setAttribute('aria-hidden', 'true');
    carrot.style.left = `${event.clientX - footerRect.left}px`;
    carrot.style.top = `${event.clientY - footerRect.top}px`;
    // 每個紅蘿蔔的角度都不一樣，看起來比較活潑
    carrot.style.setProperty('--carrot-turn', `${Math.round(Math.random() * 60 - 30)}deg`);

    siteFooter.append(carrot);
    window.setTimeout(() => carrot.remove(), carrotLife);
  });

  // 滑鼠離開 footer 後重新計算距離
  siteFooter.addEventListener('pointerleave', () => {
    lastX = null;
    lastY = null;
  });
}

// -----------------------------------------
// footer：點郵戳噴出蔬果
// 從郵戳中心往上噴出一把蔬果，飛出去後受重力往下掉、淡出，播完就移除。
// 開了「減少動態效果」時不飛，改成蔬果在郵戳周圍淡入淡出。
// -----------------------------------------
const postmark = document.querySelector('.footer-postmark');

if (postmark && 'animate' in Element.prototype) {
  // 組員頁用的六張蔬果圖，每個隨機挑，每次噴出來的組合都不一樣
  const produceImages = ['apple', 'cabbage', 'fish', 'fried-egg', 'orange', 'tomato']
    .map((name) => `images/${name}.png`);
  const burstCount = 14;   // 一次噴幾個
  const maxOnScreen = 60;  // 連點時畫面上最多幾個，避免太多
  let preloaded = false;

  // 滑鼠移到郵戳上（或用 Tab 移到）時先載入圖片，第一次點就看得到
  const preload = () => {
    if (preloaded) return;
    preloaded = true;
    produceImages.forEach((src) => { new Image().src = src; });
  };
  postmark.addEventListener('pointerenter', preload);
  postmark.addEventListener('focus', preload);

  const random = (min, max) => min + Math.random() * (max - min);

  postmark.addEventListener('click', () => {
    preload();
    if (document.querySelectorAll('.produce-burst').length > maxOnScreen) return;

    // 郵戳像蓋章一樣壓一下
    if (!reduceMotion) {
      postmark.animate([
        { transform: 'rotate(-6deg) scale(1)' },
        { transform: 'rotate(-6deg) scale(0.9)' },
        { transform: 'rotate(-6deg) scale(1.06)' },
        { transform: 'rotate(-6deg) scale(1)' },
      ], { duration: 360, easing: 'ease-out' });
    }

    // 從圓形日戳的中心噴出（日戳在郵戳的左邊）
    const rect = postmark.getBoundingClientRect();
    const originX = rect.left + rect.width * 0.3;
    const originY = rect.top + rect.height / 2;

    for (let i = 0; i < burstCount; i += 1) {
      const size = Math.round(random(30, 48));
      const piece = document.createElement('img');
      piece.className = 'produce-burst';
      piece.src = produceImages[Math.floor(Math.random() * produceImages.length)];
      piece.alt = '';
      piece.setAttribute('aria-hidden', 'true');
      piece.width = size;
      piece.height = size;
      piece.style.left = `${originX - size / 2}px`;
      piece.style.top = `${originY - size / 2}px`;
      document.body.append(piece);

      let animation;
      if (reduceMotion) {
        // 不移動：在郵戳周圍淡入再淡出
        const angle = (i / burstCount) * Math.PI * 2;
        piece.style.transform = `translate(${Math.cos(angle) * 90}px, ${Math.sin(angle) * 60}px)`;
        animation = piece.animate([{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }], { duration: 900 });
      } else {
        // 往上噴成一個扇形（角度 -160° 到 -20°），再受重力往下掉
        const angle = random(-160, -20) * (Math.PI / 180);
        const distance = random(110, 230);
        const peakX = Math.cos(angle) * distance;
        const peakY = Math.sin(angle) * distance;
        const spin = random(-360, 360);
        animation = piece.animate([
          { transform: 'translate(0, 0) scale(0.3) rotate(0deg)', opacity: 1 },
          { transform: `translate(${peakX}px, ${peakY}px) scale(1) rotate(${spin * 0.5}deg)`, opacity: 1, offset: 0.4 },
          { transform: `translate(${peakX * 1.35}px, ${peakY + random(160, 260)}px) scale(0.9) rotate(${spin}deg)`, opacity: 0 },
        ], { duration: random(1000, 1400), easing: 'cubic-bezier(0.25, 0.6, 0.45, 1)' });
      }
      animation.addEventListener('finish', () => piece.remove());
    }
  });
}

// -----------------------------------------
// footer：捲動到 footer 時，信紙從信封裡滑出來
// 先把還在畫面下方的信紙收進信封（加上 is-tucked），出現在畫面上再移除。
// 沒有 JS、開了「減少動態效果」、或一進頁面就看得到 footer 時，信紙直接攤開。
// -----------------------------------------
const envelope = document.querySelector('.footer-envelope');

if (envelope && !reduceMotion && 'IntersectionObserver' in window
  && envelope.getBoundingClientRect().top > window.innerHeight) {
  const openEnvelope = () => {
    envelope.classList.remove('is-tucked');
    envelopeObserver.disconnect();
  };

  // 信封有 40% 出現在畫面上時才滑出，使用者才看得到整個過程
  const envelopeObserver = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) openEnvelope();
  }, { threshold: 0.4 });

  envelope.classList.add('is-tucked');
  envelopeObserver.observe(envelope);

  // 用 Tab 鍵移到信紙裡的連結時，馬上把信紙拿出來
  envelope.addEventListener('focusin', openEnvelope, { once: true });
}

// -----------------------------------------
// 全站：慣性滾動＋滾動吸附（只在用滑鼠或觸控板的電腦上）
// 轉滾輪時畫面不直接跳過去，而是慢慢追上目標位置，停下來時帶一點慣性。
// 捲到 footer：只有「往下」會吸附。往下的一次滑動經過信件時會先停在「信件置中」，
// 再滑一次才到底看畫作；每次往下經過都會停。往下停手時靠近信件或最底部，就吸過去
// （剛離開的那個停靠點除外）。往上捲時完全不吸附，照常回到上方內容。
// 手機、平板保留系統原生的慣性；開了「減少動態效果」時不啟用。
// 這兩種情況改用 css/style.css 裡的 scroll-snap 吸附。
// 各頁可以在自己的 JS 幫元素加上 data-snap，當成額外的停靠點：
// 元素頂端停在 header 下方，規則跟 footer 信件一樣（往下經過會停、停手時靠近會吸過去）。
// -----------------------------------------
if (hasMouse && !reduceMotion) {
  const root = document.documentElement;
  const siteHeader = document.querySelector('.site-header');
  const ease = 0.1;        // 每個畫面追上剩下距離的比例，越小越滑
  const snapRange = 0.25;  // 停手時離停靠點多近（畫面高度的比例）才吸過去
  const snapGap = 16;      // data-snap 停靠點跟 header 之間留的空隙（px）
  const gestureGap = 180;  // 多久沒有滾輪事件，就當作這次滑動結束（毫秒）

  let current = window.scrollY;
  let target = current;
  let isAnimating = false;
  let lastTime = 0;
  let gestureStart = null;
  let gestureDirection = 0;  // 這次滑動的方向：1 往下、-1 往上
  let gestureTimer = 0;

  // JS 接手後，關掉 CSS 的吸附，兩邊才不會互搶
  root.classList.add('has-smooth-scroll');

  const maxScroll = () => root.scrollHeight - window.innerHeight;
  const clampScroll = (y) => Math.min(maxScroll(), Math.max(0, y));

  // 信件在畫面正中央（扣掉 header）時的捲動位置
  const letterPoint = () => {
    if (!envelope) return null;
    const rect = envelope.getBoundingClientRect();
    const headerHeight = siteHeader ? siteHeader.offsetHeight : 0;
    const viewCenter = headerHeight + (window.innerHeight - headerHeight) / 2;
    return clampScroll(rect.top + window.scrollY + rect.height / 2 - viewCenter);
  };

  // 有 data-snap 的元素：頂端停在 header 下方時的捲動位置。
  // 每次重新計算，因為頁面高度會變（例如內容展開）；藏起來的元素不算
  const markedPoints = () => {
    const headerHeight = siteHeader ? siteHeader.offsetHeight : 0;
    return [...document.querySelectorAll('[data-snap]')]
      .filter((element) => element.getClientRects().length > 0)
      .map((element) => clampScroll(
        element.getBoundingClientRect().top + window.scrollY - headerHeight - snapGap,
      ));
  };

  // 所有停靠點：data-snap 的元素、footer 信件
  const snapPoints = () => [...markedPoints(), letterPoint()].filter((point) => point !== null);

  const step = (time) => {
    if (!isAnimating) return;
    // 用經過的時間計算，60Hz 和 120Hz 的螢幕追得一樣快
    const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16.7;
    lastTime = time;
    target = clampScroll(target);
    current += (target - current) * (1 - Math.pow(1 - ease, elapsed / 16.7));
    if (Math.abs(target - current) < 0.5) {
      current = target;
      isAnimating = false;
    }
    window.scrollTo(0, current);
    if (isAnimating) window.requestAnimationFrame(step);
  };

  const animate = () => {
    if (isAnimating) return;
    isAnimating = true;
    lastTime = 0;
    window.requestAnimationFrame(step);
  };

  // 停手後：往下捲的話，靠近信件或最底部就吸過去；往上捲不吸。
  // 這次滑動是從某個停靠點出發的，就不吸回那裡，才不會像被卡住拉回去
  const settle = () => {
    const start = gestureStart;
    gestureStart = null;
    if (start === null || target <= start) return;
    const range = window.innerHeight * snapRange;
    let nearest = null;
    [...snapPoints(), maxScroll()].forEach((point) => {
      if (Math.abs(point - target) > range) return;
      if (Math.abs(point - start) <= 4) return;
      if (nearest === null || Math.abs(point - target) < Math.abs(nearest - target)) nearest = point;
    });
    if (nearest !== null && nearest !== target) {
      target = nearest;
      animate();
    }
  };

  // 滾輪停在自己可以捲動的區塊上（例如很長的清單）時，交給瀏覽器捲那個區塊
  const canScrollInside = (element, deltaY) => {
    for (let node = element; node && node !== document.body && node !== root; node = node.parentElement) {
      if (!/(auto|scroll)/.test(getComputedStyle(node).overflowY)) continue;
      const canGoDown = node.scrollTop + node.clientHeight < node.scrollHeight - 1;
      if (deltaY > 0 ? canGoDown : node.scrollTop > 0) return true;
    }
    return false;
  };

  window.addEventListener('wheel', (event) => {
    // 縮放（Ctrl＋滾輪、觸控板捏合）和橫向滑動，照瀏覽器原本的做法
    if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    if (event.target instanceof Element && canScrollInside(event.target, event.deltaY)) return;

    event.preventDefault();
    let delta = event.deltaY;
    if (event.deltaMode === 1) delta *= 16;                  // 以「行」為單位的滑鼠
    else if (event.deltaMode === 2) delta *= window.innerHeight; // 以「頁」為單位

    // 剛用鍵盤或捲軸捲過，從目前的位置開始算
    if (!isAnimating) current = target = window.scrollY;
    // 觸控板的慣性還沒停就反方向滑，也要當成新的一次滑動，
    // 不然會沿用上一次（反方向）的起點，經過信件時不會停
    const direction = Math.sign(delta);
    if (gestureStart === null || (direction !== 0 && direction !== gestureDirection)) {
      gestureStart = target;
      gestureDirection = direction;
    }
    target = clampScroll(target + delta);

    // 往下經過停靠點時先停住（經過好幾個就停在第一個），同一次滑動不會直接衝到最底；往上不擋。
    // 從停靠點出發的那次滑動不會被擋，所以每次往下經過都會停、停完可以繼續
    snapPoints().forEach((point) => {
      if (gestureStart < point - 4 && target > point) target = point;
    });

    window.clearTimeout(gestureTimer);
    gestureTimer = window.setTimeout(settle, gestureGap);
    animate();
  }, { passive: false });

  // 按鍵盤、點滑鼠（例如「回到頂端」按鈕、拖捲軸）時，停下慣性，交給瀏覽器
  const stopInertia = () => {
    isAnimating = false;
    current = target = window.scrollY;
  };
  window.addEventListener('keydown', stopInertia);
  window.addEventListener('pointerdown', stopInertia);

  // 用其他方式捲動後，記下新的位置
  window.addEventListener('scroll', () => {
    if (!isAnimating) current = target = window.scrollY;
  }, { passive: true });
}
