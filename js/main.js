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
// 組員介紹頁：專題明信片，點一下疊上下一張；三張看完才出現組員區
// 第 1 張進頁面時自己飛進來，之後每點一下多疊一張；
// 三張都疊好後，才出現「往下認識組員」。捲動不會被鎖住。
// 沒有 JS 或開了「減少動態效果」時，三張直接疊好、提示直接出現。
// -----------------------------------------
const postcardDesk = document.querySelector('.postcard-desk');
const scrollHint = document.querySelector('.scroll-hint');
const membersSection = document.querySelector('.members');

if (postcardDesk && scrollHint && !reduceMotion) {
  const postcards = [...postcardDesk.querySelectorAll('.postcard')];
  let shownCount = 0;

  // 蓋在整疊明信片上的透明按鈕，滑鼠、觸控、鍵盤都能用
  const nextButton = document.createElement('button');
  nextButton.type = 'button';
  nextButton.className = 'postcard-next';
  nextButton.setAttribute('aria-label', '看下一張明信片');

  // 明信片下方的提示：綠色膠囊，只放點擊手勢圖示和「點擊 click」。
  // 看到第幾張由上面按鈕的 aria-label 念給螢幕閱讀器聽，提示本身只是裝飾
  const postcardHint = document.createElement('p');
  postcardHint.className = 'postcard-hint';
  postcardHint.setAttribute('aria-hidden', 'true');
  postcardHint.innerHTML = '<span class="material-symbols-outlined postcard-hint-icon">touch_app</span>'
    + '點擊 <span lang="en">click</span>';

  const showNextPostcard = () => {
    if (shownCount >= postcards.length) return;

    postcards[shownCount].classList.remove('is-waiting');
    shownCount += 1;

    const leftCount = postcards.length - shownCount;

    if (leftCount > 0) {
      nextButton.setAttribute('aria-label', `看下一張明信片，還有 ${leftCount} 張`);
      return;
    }

    // 三張都疊好了：拿掉按鈕，出現「往下認識組員」
    const hadFocus = document.activeElement === nextButton;
    nextButton.remove();
    postcardHint.remove();
    scrollHint.classList.remove('is-waiting');
    // 組員區（菜籃目錄和信件）這時才出現
    if (membersSection && membersSection.classList.contains('is-locked')) {
      membersSection.classList.remove('is-locked');
      membersSection.classList.add('is-revealing');
      // 通知菜籃與信件重新開始觀察（藏起來時瀏覽器不會通知它們進入畫面）
      document.dispatchEvent(new Event('members-revealed'));
    }
    // 用鍵盤操作的人，焦點接著移到「往下認識組員」，不會不見
    if (hadFocus) scrollHint.focus({ preventScroll: true });
  };

  // 先把明信片和「往下認識組員」藏起來，再放上按鈕與提示
  postcards.forEach((postcard) => postcard.classList.add('is-waiting'));
  scrollHint.classList.add('is-waiting');
  // 組員區先藏起來，三張明信片看完才出現。
  // 從別頁直接連到某位組員（網址有 #member-3 這類）時不藏，才不會跳到空白
  const linkedTarget = location.hash
    ? document.getElementById(decodeURIComponent(location.hash.slice(1)))
    : null;
  const linkedToMembers = Boolean(linkedTarget && membersSection
    && membersSection.contains(linkedTarget));
  if (membersSection && !linkedToMembers) membersSection.classList.add('is-locked');
  postcardDesk.append(nextButton);
  postcardDesk.after(postcardHint);

  nextButton.addEventListener('click', showNextPostcard);

  // 第 1 張稍等一下再飛進來，讓人看得到進場
  window.setTimeout(showNextPostcard, 300);
}

// -----------------------------------------
// 組員介紹頁：菜籃目錄的蔬果從左右滾到木板上
// 木板一半捲進畫面時才滾進來，只播一次。
// 沒有 JS 或開了「減少動態效果」時，蔬果直接放在木板上。
// -----------------------------------------
const basketBoard = document.querySelector('.basket-list');

if (basketBoard && !reduceMotion && 'IntersectionObserver' in window) {
  basketBoard.classList.add('is-waiting');

  const boardObserver = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    basketBoard.classList.add('is-rolling');
    basketBoard.classList.remove('is-waiting');
    boardObserver.disconnect();
  }, { threshold: 0.5 });

  boardObserver.observe(basketBoard);

  // 組員區從藏起來變成顯示時，重新觀察一次
  document.addEventListener('members-revealed', () => {
    if (!basketBoard.classList.contains('is-waiting')) return;
    boardObserver.unobserve(basketBoard);
    boardObserver.observe(basketBoard);
  });
}

// -----------------------------------------
// 組員介紹頁：捲到時信封打開，抽出組員卡片
// 還沒打開時（is-waiting），每封信只佔一個信封的高度，信封一封接一封排著，
// 中間不會有空白。捲到信封時：封蓋翻開 → 這封信撐開成卡片的高度 →
// 信封從卡片頂端往下滑到底部，像把信封拉開、抽出信紙。每封只播一次。
// 沒有 JS 或開了「減少動態效果」時，信封直接是打開的、卡片直接看得到。
// -----------------------------------------
const letters = [...document.querySelectorAll('.letter')];

if (letters.length > 0 && !reduceMotion && 'IntersectionObserver' in window) {
  // 直接打開，不播動畫（從菜籃目錄跳過去時，用在目標前面的信）
  const openLetterNow = (letter) => {
    letter.classList.remove('is-waiting');
    letterObserver.unobserve(letter.querySelector('.letter-front'));
  };

  const openLetter = (letter) => {
    if (!letter.classList.contains('is-waiting')) return;

    // 1. 量出撐開前後的高度差
    const closedHeight = letter.offsetHeight;
    letter.classList.add('is-opening');      // 封蓋翻開、卡片淡入的轉場
    openLetterNow(letter);                   // 撐開成卡片的高度
    const drop = closedHeight - letter.offsetHeight;

    // 2. 信封先往上移回卡片頂端（看起來還在原地），不播動畫
    letter.style.setProperty('--drop', `${drop}px`);
    letter.getBoundingClientRect();          // 讓瀏覽器先套用上一步

    // 3. 再讓信封慢慢滑到卡片底部
    letter.classList.add('is-sliding');
    letter.style.setProperty('--drop', '0px');
  };

  // 看的是信封口袋：口袋捲到畫面中間偏下（底部往上 30%）才打開，看得到整個過程
  const letterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) openLetter(entry.target.closest('.letter'));
    });
  }, { rootMargin: '0px 0px -30% 0px' });

  letters.forEach((letter) => {
    letter.classList.add('is-waiting');
    letterObserver.observe(letter.querySelector('.letter-front'));
    // 用 Tab 鍵移到卡片裡的 GitHub 連結時，馬上打開，不會選到看不見的連結
    letter.addEventListener('focusin', () => openLetter(letter), { once: true });
  });

  // 組員區從藏起來變成顯示時，還沒打開的信重新觀察一次
  document.addEventListener('members-revealed', () => {
    letters.forEach((letter) => {
      if (!letter.classList.contains('is-waiting')) return;
      const front = letter.querySelector('.letter-front');
      letterObserver.unobserve(front);
      letterObserver.observe(front);
    });
  });

  // 把已經打開的信闔回去（不播動畫），重新等捲到時再打開一次
  const closeLetter = (letter) => {
    letter.classList.remove('is-opening', 'is-sliding');
    letter.style.removeProperty('--drop');
    letter.classList.add('is-waiting');
    letterObserver.observe(letter.querySelector('.letter-front'));
  };

  // 菜籃目錄：跳到某封信之前，先把它前面的信都直接打開，
  // 避免之後往上捲時，前面的信才撐開、把畫面往下推。
  // 那封信如果已經打開過，先闔回去，跳過去後會再播一次打開的動畫
  document.querySelectorAll('.basket-link').forEach((link) => {
    link.addEventListener('click', () => {
      const target = document.querySelector(link.getAttribute('href'));
      const targetIndex = letters.indexOf(target);
      if (targetIndex < 0) return;
      letters.slice(0, targetIndex).forEach(openLetterNow);
      if (!target.classList.contains('is-waiting')) closeLetter(target);
    });
  });
}

// -----------------------------------------
// 回到頂端：捲超過一個畫面才出現，點了平滑捲回最上面
// 沒有 JS 時按鈕一直都在，點了照樣跳到主要內容最上方
// -----------------------------------------
const backToTop = document.querySelector('.back-to-top');

if (backToTop) {
  const toggleBackToTop = () => {
    backToTop.classList.toggle('is-hidden', window.scrollY < window.innerHeight);
  };

  toggleBackToTop();
  window.addEventListener('scroll', toggleBackToTop, { passive: true });

  backToTop.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });

    // 用鍵盤的人，焦點移到頁面標題，下一次按 Tab 從頁首開始
    const pageTitle = document.querySelector('h1');
    if (pageTitle) {
      pageTitle.setAttribute('tabindex', '-1');
      pageTitle.focus({ preventScroll: true });
    }
  });
}

// -----------------------------------------
// 全站：慣性滾動＋滾動吸附（只在用滑鼠或觸控板的電腦上）
// 轉滾輪時畫面不直接跳過去，而是慢慢追上目標位置，停下來時帶一點慣性。
// 捲到 footer：只有「往下」會吸附。往下的一次滑動經過信件時會先停在「信件置中」，
// 再滑一次才到底看畫作；每次往下經過都會停。往下停手時靠近信件或最底部，就吸過去
// （剛離開的那個停靠點除外）。往上捲時完全不吸附，照常回到上方內容。
// 手機、平板保留系統原生的慣性；開了「減少動態效果」時不啟用。
// 這兩種情況改用 css/style.css 裡的 scroll-snap 吸附。
// -----------------------------------------
if (hasMouse && !reduceMotion) {
  const root = document.documentElement;
  const siteHeader = document.querySelector('.site-header');
  const ease = 0.1;        // 每個畫面追上剩下距離的比例，越小越滑
  const snapRange = 0.25;  // 停手時離停靠點多近（畫面高度的比例）才吸過去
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
    [letterPoint(), maxScroll()].forEach((point) => {
      if (point === null || Math.abs(point - target) > range) return;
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

    // 往下經過信件時先停住，同一次滑動不會直接衝到最底；往上不擋。
    // 從信件出發的那次滑動不會被擋，所以每次往下經過都會停、停完可以繼續
    const point = letterPoint();
    if (point !== null && gestureStart < point - 4 && target > point) target = point;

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
