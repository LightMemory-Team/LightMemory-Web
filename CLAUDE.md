# CLAUDE.md

憶智防線（LightMemory）的畢業專題網站，依學校規定的頁面與檔名製作。LightMemory 是一款遊戲化的認知健康 App，服務 55 歲以上長者及其家屬照顧者。

**全程使用繁體中文（台灣）**：回覆、說明、提問選項、程式註解、commit 訊息與 PR 內容都用繁體中文（台灣用語），不要切換成英文。程式碼、檔名、指令與專有名詞照原文。

## 技術

- 只用純 HTML、CSS、JavaScript，直接用瀏覽器就能跑。
- **不使用**任何框架、CSS 函式庫、套件管理或打包工具（例如 React、Vue、Tailwind、Bootstrap、jQuery、npm、Vite）。
- 外部資源只允許 Google Fonts（Noto Serif TC、Material Symbols）。要加其他外部資源前先問。

## 頁面（學校規定，檔名與必要內容不能改）

- `index.html`：專題簡介。專題緣起、專題特色、專題貢獻（學術界與實務界要分開說明）。
- `team.html`：組員資料。每位組員的系級學號、自我介紹含照片、專題參與心得。
- `system01.html`、`system02.html`、`system03.html`：系統畫面展示與說明。至少 3 頁，要增加時接著用 `system04.html`。

內容以靜態 HTML 呈現，版面不拘，越美觀越好，可以加入動態圖檔。組員資料與心得由使用者提供，不要代為編造。

## 繳交格式（學校規定）

- 每組一個資料夾，用組別編號命名。本組是 **A04**，繳交資料夾名稱為 `A04`（半形大寫）。
- `index.html` 必須在組別資料夾最上層：`A04/index.html` 正確，`A04/public/index.html` 錯誤。不要把網頁移進 `public/`、`dist/` 這類子資料夾。
- 網站會放在子路徑底下（例如 `/A04/`），所以連結與圖片不能用 `/` 開頭：寫 `images/logo.png`，不寫 `/images/logo.png`。
- 檔名大小寫要跟連結完全一致，Mac 上看得到的圖片，到了學校主機可能因為大小寫不同而找不到。
- 繳交時只放網頁需要的檔案：所有 `.html`、`css/`、`js/`、`images/`。不放 `CLAUDE.md`、`README.md`、`.claude/`、`.DS_Store`。

## 檔案放哪裡

- HTML 頁面都放在根目錄。
- `css/style.css`：全站樣式，顏色與間距變數集中在最上方的 `:root`。
- `js/main.js`：全站互動，用 `<script src="js/main.js" defer></script>` 載入。
- `images/`：圖片。

`css/`、`js/` 資料夾已建立，裡面的檔案和 `images/` 用到時才建立。連結一律用相對路徑。

## 寫法

- HTML：使用語意標籤（`header`、`nav`、`main`、`section`、`footer`），`<html lang="zh-Hant-TW">`。
- CSS：class 用小寫加連字號（`.feature-card`），顏色一律用變數，不寫死色碼。先寫手機版，再用 `min-width` 加上大螢幕樣式。
- JS：用 `const`／`let`，不寫行內 `onclick`。網頁的主要內容在沒有 JS 時也要看得到。
- 縮排 2 格，註解用繁體中文。

## 文案用語

- 使用繁體中文（台灣用語）。
- 描述產品時用「輔助維持認知活躍度」這類非診斷性說法。
- **絕對不要**宣稱醫療療效，例如「延緩失智」「降低失智風險」「預防失智」「檢測失智」。
- 不要使用「腦年齡」，這個說法容易被當成診斷結果。
- 稱呼讀者用「您」。提示訊息避免「錯誤」「失敗」，改說怎麼做，例如「請再試一次」。
- 不要編造使用者人數、見證、合作單位或得獎紀錄。沒有資料就標 `【待補】`。

## 設計

新增或修改畫面、樣式、文案版面前，先使用 `web-design` skill（`.claude/skills/web-design/SKILL.md`）。

## 協作方式

- 使用者是初學者：語氣溫和，專有名詞附簡短說明，多用範例。
- 一次只做一小步，動手前先說明要做什麼、為什麼，等同意再做。
- 一次最多問 2 個問題。
- 改動累積到適合 commit 時，主動提醒。

## 相關專案

需要產品資訊時可以讀，但不要從這裡修改它們，也不要讀取或複製 `.env` 與 `secrets/`。

- App 前端（Flutter）：`/Users/vevila/LightMemory-frontend`。畫面、元件、插圖以這裡為準。它的 README 進度較舊，功能請以 `lib/` 的程式碼為準。
- 後端（Django REST Framework）：`../LightMemory-Backend`。
