// =========================================
// 系統展示一：聲影日記（system01.html）專用互動
// 要在 js/main.js 之後載入。
// =========================================

// -----------------------------------------
// 捲動淡入：區塊捲進畫面時才淡入、微微上移，只播一次。
// 只有一開始在畫面下方的區塊會先藏起來，所以沒有 JS 時內容一樣看得到；
// 開了「減少動態效果」就不藏，直接顯示。
// 示範對話的泡泡會跟著所在的步驟一起出現（樣式在 css/system01.css）。
// -----------------------------------------
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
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
