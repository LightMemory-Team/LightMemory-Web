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
