// =========================================
// 專題簡介頁（index.html）專用的互動
// 只有 index.html 載入這個檔案，要放在 js/main.js 之後。
// 整段包在函式裡，變數不會跟 main.js 的撞名。
// =========================================
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 焦點跟著移過去，用鍵盤的人下一次按 Tab 才會從那裡開始
  const moveFocus = (element) => {
    if (!element) return;
    element.setAttribute('tabindex', '-1');
    element.focus({ preventScroll: true });
  };

  // -----------------------------------------
  // 「看專題特色」：平滑捲動到特色區，讓讀者知道自己往下移動了多遠。
  // 不用 CSS 的 scroll-behavior: smooth，它會跟 js/main.js 的慣性滾動互搶。
  // 沒有 JS 時，連結照樣直接跳過去。
  // -----------------------------------------
  const featuresLink = document.querySelector('.hero a[href="#features"]');
  const featuresSection = document.querySelector('#features');

  if (featuresLink && featuresSection) {
    featuresLink.addEventListener('click', (event) => {
      event.preventDefault();
      featuresSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      history.pushState(null, '', '#features');
      moveFocus(document.querySelector('#features-title'));
    });
  }

  // -----------------------------------------
  // 回到頂端：捲超過一個畫面才出現，點了平滑捲回最上面（做法跟組員頁一樣）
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
      moveFocus(document.querySelector('#page-title'));
    });
  }

  // -----------------------------------------
  // 捲動淡入：有 class="reveal" 的元素捲進畫面時淡入，只播一次。
  // 只有還在畫面下方的元素會先藏起來（加上 is-waiting），
  // 所以沒有 JS 或開了「減少動態效果」時，內容一樣看得到。
  // -----------------------------------------
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('is-waiting');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach((element) => {
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.classList.add('is-waiting');
    observer.observe(element);
  });
})();
