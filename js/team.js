// =========================================
// 組員介紹頁（team.html）專用的互動
// 只有 team.html 載入這個檔案，要放在 js/main.js 之後。
// 整段包在函式裡，變數不會跟 main.js 的撞名。
// =========================================
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // -----------------------------------------
  // 組員介紹頁：滾動吸附的停靠點
  // 捲動和吸附的邏輯在 js/main.js，這裡只告訴它組員頁要停在哪裡：
  // 標題「認識我們」、菜籃木板、6 位組員的姓名，停在 header 下方。
  // 手機和平板由 css/team.css 的 scroll-snap 處理。
  // -----------------------------------------
  document.querySelectorAll('#page-title, .basket, .member-name').forEach((element) => {
    element.dataset.snap = '';
  });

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
})();
