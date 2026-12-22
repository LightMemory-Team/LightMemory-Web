---
name: web-design
description: 憶智防線（LightMemory）產品網站的設計規範，包含配色、字級、間距、元件、RWD 與易讀性建議。在這個專案新增或修改任何 HTML 頁面、區塊、CSS 樣式、按鈕、卡片、圖片或版面時使用，使用者說「做首頁」「加一個區塊」「改顏色」「排版怪怪的」「手機版跑掉」「檢查設計」時也要使用。
---

# 憶智防線網頁設計規範

這是畢業專題網站，讀者主要是老師、評審和同學；產品本身服務長者與家屬。**美觀和設計感優先**，同時保持文字好讀。整體感覺溫暖安心，不要像醫院或科技公司。

技術限制與文案用語寫在專案的 `CLAUDE.md`，這裡只談設計。

要介紹 App 功能，或做遊戲卡片、今日任務、聊天泡泡、點數、機器人、logo 與插圖時，先讀 [references/app-components.md](references/app-components.md)。裡面有對照 App 的 HTML／CSS 範例、功能名稱和素材位置，直接沿用，不要另外發明一套。

## 設計變數

配色取自 App 首頁與親友分享頁，讓網站與產品看起來是同一家。App 各頁的綠色略有不同，網站統一用下面這組。建立 `css/style.css` 時，把這段放在最上方：

```css
:root {
  /* 顏色 */
  --green: #2e6342;       /* 主色：按鈕、連結、標題 */
  --green-dark: #234d33;  /* 滑過按鈕、淺綠底上的文字 */
  --green-soft: #7fb08f;  /* 裝飾、漸層 */
  --green-pale: #e3ede5;  /* 淺綠區塊底色 */
  --bg: #f7f6f1;          /* 頁面底色（米白） */
  --card: #ffffff;        /* 卡片底色 */
  --text: #1e1e1e;        /* 內文 */
  --text-sub: #595959;    /* 次要文字 */
  --line: #e4e2da;        /* 分隔線、卡片邊框 */
  --error: #b3261e;       /* 錯誤訊息 */
  --amber-bg: #fdebd3;    /* 點數、小標籤的底色 */
  --amber-text: #8a4b0f;  /* 暖橘底上的文字 */
  --gold: #ffb300;        /* 只用在勳章等圖示，不放文字 */

  /* 間距：只用這幾個值 */
  --space-1: 8px;
  --space-2: 16px;
  --space-3: 24px;
  --space-4: 40px;
  --space-5: 64px;
  --space-6: 96px;

  /* 圓角 */
  --radius-card: 24px;
  --radius-item: 18px;    /* 卡片裡的項目、聊天泡泡 */
  --radius-pill: 999px;

  /* 寬度 */
  --width-page: 1120px;   /* 頁面內容最寬 */
  --width-text: 36em;     /* 長段文字最寬，約 36 個中文字 */
}
```

### 顏色怎麼搭

內文要清楚好讀，對比度以 4.5:1 為目標。大標題、圖上文字和裝飾文字可以放寬到 3:1 左右。下面是算過的組合，不在表上的組合看起來清楚就可以用：

| 文字 | 底色 | 對比度 | 可以用嗎 |
|---|---|---|---|
| `--text` | `--bg` | 15.4 | 可以，內文首選 |
| `--text-sub` | `--bg` | 6.5 | 可以，次要說明 |
| `--text-sub` | `--green-pale` | 5.8 | 可以 |
| `--green` | `--bg` | 6.5 | 可以 |
| `--green` | `--green-pale` | 5.9 | 可以 |
| 白色 | `--green` | 7.1 | 可以，主要按鈕 |
| `--amber-text` | `--amber-bg` | 5.8 | 可以，點數標籤 |
| 白色 | `--green-soft` | 2.5 | 只用在裝飾性的大字 |
| `--gold` | 白色 | 1.8 | 只當圖示，不放文字 |

綠色是主要的強調色，暖橘色用來點綴。可以用漸層，也可以加入相近的綠、米、橘色調，新顏色一樣寫成變數。

## 文字

- 字體：全站用思源宋體，`"Noto Serif TC", "Songti TC", "PMingLiU", "SimSun", serif`，粗細只用 400、500、700。不要直接指定 SimSun 當主字體：它只有 Windows 內建、不能當網路字體，而且是簡體字形。
- 內文建議 16px 以上，圖說、標籤等小字建議 14px 以上。字級用 `rem`。下表是建議值，可以依版面調整。

| 用途 | 手機 | 桌機 | 粗細 | 行高 |
|---|---|---|---|---|
| 主標題 `h1` | 2.25rem | 3.5rem | 700 | 1.3 |
| 區塊標題 `h2` | 1.75rem | 2.25rem | 700 | 1.35 |
| 小標題 `h3` | 1.375rem | 1.5rem | 700 | 1.4 |
| 內文 | 1rem | 1.125rem | 400 | 1.8 |
| 輔助文字 | 0.875rem | 0.875rem | 400 | 1.6 |

- 長段內文靠左對齊，標題和短句可以置中。
- 中文不用斜體，也不拉開內文字距。
- 一頁用一個 `h1`。

## 版面

- 每個區塊只講一件事，區塊上下留白：手機 `--space-5`，桌機 `--space-6`。
- 左右邊距：手機 16px 以上，桌機內容置中、最寬 `--width-page`。
- 先做手機版，再用兩個斷點放大：`min-width: 768px`（平板）、`min-width: 1024px`（桌機）。
- 排版用 CSS Grid 或 Flexbox。手機上不要出現左右捲動。
- 不要每個區塊都是「標題加三張卡片」。依內容換形式：圖文左右並排、步驟、大張 App 截圖、一句重點。

## 元件

### 按鈕

```html
<a class="btn btn-primary" href="#features">看看有哪些功能</a>
```

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 12px 32px;
  border: 2px solid var(--green);
  border-radius: var(--radius-pill);
  font: inherit;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
}

.btn-primary { background: var(--green); color: #fff; }
.btn-primary:hover { background: var(--green-dark); }
.btn-secondary { background: transparent; color: var(--green); }
.btn-secondary:hover { background: var(--green-pale); }
```

- 按鈕文字盡量寫出會看到什麼，例如「看系統畫面」。
- 換頁用 `<a>`，做動作用 `<button>`。

### 卡片

兩種樣式擇一：白底加 `1px solid var(--line)`，或 `--green-pale` 淺綠底不加框。圓角 `--radius-card`、內距 `--space-3`。不加陰影，也不在卡片裡再放卡片。整張卡片可以點時，才加滑過效果。

### 導覽列

列出所有頁面，標示目前所在的頁面。手機版可以收進三條線的選單，按鈕加上 `aria-label="選單"`。

### 圖示與圖片

- 圖示用 Material Symbols Outlined，意思不明顯時旁邊加文字。純裝飾的圖示加 `aria-hidden="true"`。不用 emoji 當圖示。
- 優先用 App 現有的畫面和插圖，清單在 `references/app-components.md`。沒有素材時用標明 `【待補：聲影日記截圖】` 的淺綠色方塊，不拿不相關的圖代替。
- 長者的形象要自然、有活力，不用病床、輪椅、愁容這類畫面。
- 圖片要寫 `width`、`height` 和說明內容的 `alt`。首屏以外的圖片加 `loading="lazy"`。

## 基本易讀性

只要顧到這幾點，不需要逐條符合 WCAG：

- 按鈕和選單好按，大約 44px 高。
- 內文裡的連結看得出來是連結。
- 有意義的圖片寫 `alt`。
- 保留鍵盤焦點的外框，不要寫 `outline: none`。想要好看一點可以用：

```css
:focus-visible {
  outline: 3px solid var(--green-dark);
  outline-offset: 3px;
}
```

## 動態效果

學校鼓勵盡情發揮設計，所以可以用動態讓網頁更生動，但文字永遠要好讀。

| 可以用 | 避免 |
|---|---|
| 捲動到區塊時淡入、微微上移（400 到 700 毫秒，只播一次） | 閃爍、快速跳動、一直晃動的元素 |
| 首頁主圖的進場動畫、緩慢的裝飾動態、輕微的視差 | 搶走捲動控制 |
| 用 GIF、短影片或可以手動切換的輪播展示 App 畫面 | 讓人等動畫播完才能閱讀 |
| 滑過按鈕與卡片的小變化（150 到 250 毫秒） | 同一個畫面有太多動態在搶注意力 |

動畫只改 `opacity` 和 `transform`，才會順暢。不用 Flash，瀏覽器已經不支援。

### 捲動淡入

在要淡入的區塊加上 `class="reveal"`。只有還在畫面下方的區塊會先藏起來，所以沒有 JS 時內容一樣看得到。

```css
.reveal { transition: opacity 600ms ease-out, transform 600ms ease-out; }
.reveal.is-waiting { opacity: 0; transform: translateY(24px); }
```

```js
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('is-waiting');
      observer.unobserve(entry.target);
    });
  });

  document.querySelectorAll('.reveal').forEach((element) => {
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.classList.add('is-waiting');
    observer.observe(element);
  });
}
```

### 動態圖與影片

- 示範 App 操作優先用 MP4，檔案通常比 GIF 小很多，也能讓人暫停。每個檔案盡量在 3MB 以內，並在旁邊用文字說明畫面在做什麼。

```html
<video src="images/diary-demo.mp4" poster="images/diary-demo.jpg" width="360" height="640" controls muted playsinline preload="metadata"></video>
```

- GIF 適合短的循環動畫，注意檔案大小，同一個畫面不要放太多個。

### 尊重減少動態的設定

有些人看到動畫會頭暈，會在手機或電腦開啟「減少動態效果」。把這段放進 `css/style.css` 就處理好了：

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
```

## 完成前檢查

1. 手機（約 375px）和桌機（約 1280px）都看過，沒有左右捲動、文字重疊或被切掉。
2. 內文清楚好讀，尤其是放在圖片或漸層上的文字。
3. 頁面之間的連結都能點，圖片都有出現。
4. 文案沒有醫療療效宣稱，也沒有編造的數據。
5. `【待補】` 的項目有列給使用者。

沒辦法實際打開瀏覽器確認時，要告訴使用者哪幾項還沒檢查。
