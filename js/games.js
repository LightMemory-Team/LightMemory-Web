// =========================================
// 遊戲系統展示頁（system02.html）專用互動
// 只有 system02.html 載入，要放在 js/main.js 之後。
// 整段包在函式裡，變數不會跟 main.js 互相干擾。
// =========================================
(() => {
  const stage = document.getElementById('showcase-stage');
  const showcaseNav = document.getElementById('showcase-nav');
  if (!stage) return;

  const panels = [...stage.querySelectorAll('[data-game-panel]')];
  const triggers = [...document.querySelectorAll('[data-game-trigger]')];
  const prevGameBtn = document.getElementById('prev-game-btn');
  const nextGameBtn = document.getElementById('next-game-btn');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (panels.length === 0) return;

  let currentGame = 0;

  // -----------------------------------------
  // 切換某一款遊戲裡的操作步驟（同步手機截圖、圓點、右側步驟列）
  // -----------------------------------------
  const setStep = (panel, stepIndex) => {
    const slides = [...panel.querySelectorAll('[data-step-slide]')];
    const stepBtns = [...panel.querySelectorAll('.step-btn[data-step-trigger]')];
    const dots = [...panel.querySelectorAll('.slide-dot[data-step-trigger]')];

    if (slides.length === 0) return;

    // 支援循環切換（按到最後一步再按右箭頭會回到第 1 步）
    const total = slides.length;
    const nextStep = ((stepIndex % total) + total) % total;
    panel.dataset.currentStep = String(nextStep);

    slides.forEach((slide, index) => {
      slide.classList.toggle('is-active', index === nextStep);
    });

    stepBtns.forEach((btn, index) => {
      const isActive = index === nextStep;
      const item = btn.closest('.step-item');
      if (item) item.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    dots.forEach((dot, index) => {
      const isActive = index === nextStep;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });
  };

  // -----------------------------------------
  // 切換目前展示的遊戲（同步路線節點、圖示頁籤、展示面板與上下款按鈕）
  // -----------------------------------------
  const setGame = (gameIndex, { resetStep = true } = {}) => {
    const clamped = Math.max(0, Math.min(panels.length - 1, gameIndex));
    currentGame = clamped;

    panels.forEach((panel, index) => {
      const isActive = index === clamped;
      panel.classList.toggle('is-active', isActive);
      if (isActive && resetStep) {
        setStep(panel, 0);
      }
    });

    triggers.forEach((trigger) => {
      const targetIndex = Number(trigger.dataset.gameTrigger);
      const isActive = targetIndex === clamped;
      trigger.classList.toggle('is-active', isActive);

      if (trigger.classList.contains('route-node')) {
        if (isActive) trigger.setAttribute('aria-current', 'step');
        else trigger.removeAttribute('aria-current');
      } else if (isActive) {
        trigger.setAttribute('aria-current', 'true');
      } else {
        trigger.removeAttribute('aria-current');
      }
    });

    if (prevGameBtn) {
      prevGameBtn.disabled = clamped === 0;
    }
    if (nextGameBtn) {
      nextGameBtn.disabled = clamped === panels.length - 1;
    }
  };

  // -----------------------------------------
  // 啟動互動模式（沒有 JS 時這兩行不會執行，五款遊戲會全部展開可閱讀）
  // -----------------------------------------
  stage.classList.add('is-interactive');
  if (showcaseNav) showcaseNav.classList.add('is-ready');

  // 幫每一款遊戲綁定右側步驟按鈕、左右箭頭與圓點導覽
  panels.forEach((panel) => {
    panel.dataset.currentStep = '0';

    panel.querySelectorAll('[data-step-trigger]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setStep(panel, Number(btn.dataset.stepTrigger));
      });
    });

    panel.querySelectorAll('[data-step-dir]').forEach((arrow) => {
      arrow.addEventListener('click', () => {
        const currentStep = Number(panel.dataset.currentStep || 0);
        const dir = Number(arrow.dataset.stepDir || 0);
        setStep(panel, currentStep + dir);
      });
    });
  });

  // 上方路線節點與圖示頁籤點擊切換遊戲（不跳頁）
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      setGame(Number(trigger.dataset.gameTrigger));
    });
  });

  // 下方「上一款遊戲」「下一款遊戲」按鈕
  const scrollStageIntoViewIfNeeded = () => {
    const rect = stage.getBoundingClientRect();
    const headerHeight = document.querySelector('.site-header')?.offsetHeight || 65;
    if (rect.top < headerHeight) {
      const targetTop = Math.max(0, window.scrollY + rect.top - headerHeight - 16);
      window.scrollTo({
        top: targetTop,
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  if (prevGameBtn) {
    prevGameBtn.addEventListener('click', () => {
      if (currentGame <= 0) return;
      setGame(currentGame - 1);
      scrollStageIntoViewIfNeeded();
    });
  }

  if (nextGameBtn) {
    nextGameBtn.addEventListener('click', () => {
      if (currentGame >= panels.length - 1) return;
      setGame(currentGame + 1);
      scrollStageIntoViewIfNeeded();
    });
  }

  // 若網址帶有 #game-1 到 #game-5，進頁時直接切換到對應遊戲；否則預設第一款「來去菜市場」
  const hashMatch = location.hash.match(/^#game-([1-5])$/);
  const initialGame = hashMatch ? Number(hashMatch[1]) - 1 : 0;
  setGame(initialGame, { resetStep: true });

  // -----------------------------------------
  // 捲動淡入（只藏起畫面下方的區塊，沒有 JS 或開減少動態時直接顯示）
  // -----------------------------------------
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('is-waiting');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add('is-waiting');
      revealObserver.observe(element);
    });
  }
})();

