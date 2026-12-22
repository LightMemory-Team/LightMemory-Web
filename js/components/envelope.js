// =========================================
// 元件：組員信封（米白信封＋蔬果郵戳）
// 用法：在 HTML 放一個佔位標籤，用 data-seal 指定郵戳圖片
//   <div class="letter-envelope" data-component="envelope" data-seal="images/cabbage.png"></div>
// 這支程式會在裡面放進信封的四個部分：背面、封蓋、前片、蔬果郵戳。
// 樣子和動畫寫在 css/team.css 的 .letter-*；打開的動畫在 js/team.js。
// 載入順序：要在 js/team.js 之前，team.js 才找得到信封的前片。
// 信封是裝飾，螢幕閱讀器不念；沒有 JS 時只是少了信封，組員卡片照常看得到。
// =========================================
(() => {
  document.querySelectorAll('[data-component="envelope"]').forEach((envelope) => {
    const seal = envelope.dataset.seal;

    envelope.setAttribute('aria-hidden', 'true');
    envelope.innerHTML = `<span class="letter-back"></span>
      <span class="letter-flap"></span>
      <span class="letter-front"></span>
      ${seal ? `<img class="letter-seal" src="${seal}" width="512" height="512" alt="">` : ''}`;
  });
})();
