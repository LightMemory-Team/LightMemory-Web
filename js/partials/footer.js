// =========================================
// 全站 footer partial
// 把頁面上的 <div data-partial="footer"></div> 換成 footer。
// 版面參考 glossar.app：郵戳、資訊膠囊、滑過組名時彈出紅蘿蔔。
// =========================================
(() => {
  const placeholder = document.querySelector('[data-partial="footer"]');
  if (!placeholder) return;

  const footerHtml = `
    <footer class="site-footer">
      <!-- 最底層：梵谷《麥田與柏樹》，白色面板疊在上面 -->
      <div class="footer-landscape" aria-hidden="true">
        <img src="images/footer.jpg" width="1600" height="911" alt="" loading="lazy" decoding="async">
      </div>

      <!-- 信封：背面與打開的封蓋在信紙後面，前面的口袋蓋住信紙底部 -->
      <div class="footer-envelope">
        <div class="envelope-back" aria-hidden="true"></div>

        <!-- 信紙 -->
        <div class="footer-panel">
          <!-- 左上：郵戳（圓形日戳加右邊的波浪銷印線，用 SVG 濾鏡做出墨水不均的效果）；點一下會噴出蔬果 -->
          <button class="footer-postmark" type="button" aria-label="A04 畢業專題 2026 郵戳，點一下會噴出蔬果">
            <svg class="postmark-svg" viewBox="0 0 204 120" aria-hidden="true" focusable="false">
              <defs>
                <filter id="postmark-ink" x="-5%" y="-5%" width="110%" height="110%">
                  <!-- 邊緣抖動：讓線條像蓋在紙上，不是電腦畫的直線 -->
                  <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" result="grain"></feTurbulence>
                  <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.2" xChannelSelector="R" yChannelSelector="G" result="rough"></feDisplacementMap>
                  <!-- 墨色深淺：有些地方墨水沾得比較少 -->
                  <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="8" result="blot"></feTurbulence>
                  <feColorMatrix in="blot" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 2.3" result="inkAlpha"></feColorMatrix>
                  <feComposite in="rough" in2="inkAlpha" operator="in"></feComposite>
                </filter>
                <path id="postmark-ring" d="M16 60a44 44 0 1 1 88 0a44 44 0 1 1-88 0"></path>
              </defs>
              <g filter="url(#postmark-ink)">
                <!-- 圓形日戳：外圈、內圈、繞圈的文字 -->
                <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-width="3"></circle>
                <circle cx="60" cy="60" r="39" fill="none" stroke="currentColor" stroke-width="1.5"></circle>
                <text class="postmark-ring-text" fill="currentColor">
                  <textPath href="#postmark-ring" textLength="270" lengthAdjust="spacing">憶智防線・LIGHTMEMORY・罩亮你的心・</textPath>
                </text>
                <!-- 中間：組別與日期 -->
                <text class="postmark-label" x="60" y="45" text-anchor="middle" fill="currentColor">畢業專題</text>
                <text class="postmark-code" x="60" y="68" text-anchor="middle" fill="currentColor">A04</text>
                <text class="postmark-date" x="60" y="83" text-anchor="middle" fill="currentColor">2026.12</text>
                <!-- 右邊：波浪銷印線 -->
                <g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                  <path d="M122 34q9.5-7 19 0t19 0t19 0t19 0"></path>
                  <path d="M122 52q9.5-7 19 0t19 0t19 0t19 0"></path>
                  <path d="M122 70q9.5-7 19 0t19 0t19 0t19 0"></path>
                  <path d="M122 88q9.5-7 19 0t19 0t19 0t19 0"></path>
                </g>
              </g>
            </svg>
          </button>

          <!-- 郵戳下方：資訊膠囊 -->
          <div class="footer-meta">
            <ul class="meta-row">
              <li><span class="footer-pill">字體：Noto Serif TC</span></li>
              <li><span class="footer-pill">技術：HTML・CSS・JavaScript</span></li>
              <li><span class="footer-pill">最後更新：2026 年 12 月</span></li>
            </ul>
            <ul class="meta-row">
              <li><a class="footer-pill" href="index.html">專題簡介</a></li>
              <li><a class="footer-pill" href="team.html">組員介紹</a></li>
              <li><a class="footer-pill" href="system01.html">系統展示</a></li>
            </ul>
          </div>

          <!-- 膠囊下方：製作者，滑過組名會彈出紅蘿蔔 -->
          <p class="footer-credit">
            <span class="credit-lead" lang="en">
              Made with<img class="credit-icon" src="images/logo.png" width="44" height="44" alt="LightMemory">
            </span>
            <span class="credit-tail">
              by
              <span class="credit-name-wrap">
                <a class="credit-name" href="team.html">A04 憶智防線小組</a>
                <span class="credit-popup" aria-hidden="true"></span>
              </span>
            </span>
            <span class="credit-team">
              <img class="team-icon" src="images/light.png" width="22" height="22" alt="">罩亮你的心
            </span>
          </p>
        </div>

        <div class="envelope-front" aria-hidden="true"></div>
      </div>

      <p class="footer-copy">
        © 2026 A04 憶智防線 LightMemory powered by 罩亮你的心<br>
        background image：梵谷《麥田與柏樹》（1889），<a href="https://www.metmuseum.org/art/collection/search/436535" target="_blank" rel="noreferrer">大都會藝術博物館</a>開放資料<br>
        <!-- Flaticon 免費圖示規定要註明作者與出處 -->
        icons：<span lang="en">Magnific、Darius Dan、justicon</span>／<a href="https://www.flaticon.com" target="_blank" rel="noreferrer" lang="en">Flaticon</a>
      </p>
    </footer>
  `;

  const template = document.createElement('template');
  template.innerHTML = footerHtml.trim();
  placeholder.replaceWith(template.content.firstElementChild);
})();
