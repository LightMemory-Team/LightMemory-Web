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
          <!-- 左上：郵戳（元件在 js/components/postmark.js）；點一下會噴出蔬果 -->
          <button class="footer-postmark" type="button" aria-label="A04 畢業專題 2026 郵戳，點一下會噴出蔬果">
            <span class="postmark-svg" data-component="postmark"></span>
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
