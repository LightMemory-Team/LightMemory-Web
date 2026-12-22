// =========================================
// 全站 header partial
// 把頁面上的 <div data-partial="header"></div> 換成導覽列。
// 要改 header 內容，只要改這個檔案，所有頁面會一起更新。
// =========================================
(() => {
  const placeholder = document.querySelector('[data-partial="header"]');
  if (!placeholder) return;

  const headerHtml = `
    <header class="site-header">
      <a class="skip-link" href="#main">跳到主要內容</a>
      <div class="header-inner">
        <a class="brand" href="index.html">
          <img class="brand-logo" src="images/logo.png" width="40" height="40" alt="">
          <span class="brand-text">
            <span class="brand-name">憶智防線</span>
            <span class="brand-sub" lang="en">LightMemory</span>
          </span>
        </a>

        <button class="menu-toggle" type="button" aria-label="選單" aria-expanded="false" aria-controls="site-nav">
          <span class="material-symbols-outlined" aria-hidden="true">menu</span>
        </button>

        <nav class="site-nav" id="site-nav" aria-label="主要導覽">
          <ul class="nav-list">
            <li><a class="nav-link" href="index.html"><span class="nav-text">專題簡介</span></a></li>
            <li><a class="nav-link" href="team.html"><span class="nav-text">組員介紹</span></a></li>
            <li class="nav-dropdown">
              <button class="nav-link dropdown-toggle" type="button" aria-expanded="false" aria-controls="system-menu">
                <span class="nav-text">系統展示</span>
                <span class="material-symbols-outlined" aria-hidden="true">expand_more</span>
              </button>
              <ul class="dropdown-menu" id="system-menu">
                <li><a class="dropdown-link" href="system01.html"><span class="nav-text">系統展示一</span></a></li>
                <li><a class="dropdown-link" href="system02.html"><span class="nav-text">系統展示二</span></a></li>
                <li><a class="dropdown-link" href="system03.html"><span class="nav-text">系統展示三</span></a></li>
              </ul>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  `;

  // 先把 HTML 字串變成元素，標好目前頁面後再放進頁面
  const template = document.createElement('template');
  template.innerHTML = headerHtml.trim();
  const header = template.content.firstElementChild;

  // 取得目前的檔名；網址結尾是「/」時（例如 /A04/）就是首頁
  const fileName = location.pathname.split('/').pop() || 'index.html';

  header.querySelectorAll('.site-nav a').forEach((link) => {
    if (link.getAttribute('href') === fileName) {
      link.setAttribute('aria-current', 'page');
    }
  });

  // 在系統展示頁時，「系統展示」按鈕也標示為目前所在
  if (fileName.startsWith('system')) {
    header.querySelector('.dropdown-toggle').classList.add('is-current');
  }

  placeholder.replaceWith(header);
})();
