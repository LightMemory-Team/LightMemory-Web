// =========================================
// 元件：A04 綠色郵戳（圓形日戳＋右邊的波浪銷印線）
// 用法：在 HTML 放一個佔位標籤，加上自己的 class（決定大小、位置、顏色）
//   <span class="postcard-postmark" data-component="postmark"></span>
// 這支程式會把它換成郵戳的 SVG，class 會保留下來。
// 郵戳的顏色跟著外層的文字顏色（currentColor）。
// 載入順序：header.js、footer.js 之後，main.js 之前（footer 裡也有郵戳）。
// 沒有 JS 時只是少了郵戳這個裝飾，內容不受影響。
// =========================================
(() => {
  const placeholders = document.querySelectorAll('[data-component="postmark"]');
  if (placeholders.length === 0) return;

  // 郵戳的圖形只定義一次，放在頁面最前面一個看不見的 SVG 裡，
  // 每個郵戳再用 <use> 引用，同一頁有好幾個郵戳 id 也不會重複
  if (!document.getElementById('lm-postmark')) {
    document.body.insertAdjacentHTML('afterbegin', `
      <svg class="svg-sprite" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="lm-postmark-ink" x="-5%" y="-5%" width="110%" height="110%">
            <!-- 邊緣抖動：讓線條像蓋在紙上，不是電腦畫的直線 -->
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" result="grain"></feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.2" xChannelSelector="R" yChannelSelector="G" result="rough"></feDisplacementMap>
            <!-- 墨色深淺：有些地方墨水沾得比較少 -->
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="8" result="blot"></feTurbulence>
            <feColorMatrix in="blot" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 2.3" result="inkAlpha"></feColorMatrix>
            <feComposite in="rough" in2="inkAlpha" operator="in"></feComposite>
          </filter>
          <!-- 繞圈文字走的圓形路徑 -->
          <path id="lm-postmark-ring" d="M16 60a44 44 0 1 1 88 0a44 44 0 1 1-88 0"></path>
        </defs>

        <symbol id="lm-postmark" viewBox="0 0 204 120">
          <g filter="url(#lm-postmark-ink)" font-weight="700">
            <!-- 圓形日戳：外圈、內圈、繞圈的文字 -->
            <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-width="3"></circle>
            <circle cx="60" cy="60" r="39" fill="none" stroke="currentColor" stroke-width="1.5"></circle>
            <text fill="currentColor" font-size="9" letter-spacing="0.5">
              <textPath href="#lm-postmark-ring" textLength="270" lengthAdjust="spacing">憶智防線・LIGHTMEMORY・罩亮你的心・</textPath>
            </text>
            <!-- 中間：組別與日期 -->
            <text x="60" y="45" text-anchor="middle" fill="currentColor" font-size="9">畢業專題</text>
            <text x="60" y="68" text-anchor="middle" fill="currentColor" font-size="22" letter-spacing="1">A04</text>
            <text x="60" y="83" text-anchor="middle" fill="currentColor" font-size="9">2026.12</text>
            <!-- 右邊：波浪銷印線 -->
            <g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <path d="M122 34q9.5-7 19 0t19 0t19 0t19 0"></path>
              <path d="M122 52q9.5-7 19 0t19 0t19 0t19 0"></path>
              <path d="M122 70q9.5-7 19 0t19 0t19 0t19 0"></path>
              <path d="M122 88q9.5-7 19 0t19 0t19 0t19 0"></path>
            </g>
          </g>
        </symbol>
      </svg>
    `);
  }

  // 把每個佔位標籤換成郵戳，保留原本的 class
  placeholders.forEach((placeholder) => {
    placeholder.outerHTML = `<svg class="${placeholder.className}" viewBox="0 0 204 120" aria-hidden="true" focusable="false">
        <use href="#lm-postmark"></use>
      </svg>`;
  });
})();
