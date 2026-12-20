# App 元件對照

把 LightMemory App（Flutter）的元件改寫成純 HTML／CSS，讓網站跟 App 看起來是同一個產品。樣式都使用 `SKILL.md` 的設計變數。

原始碼在 `/Users/vevila/LightMemory-frontend`，只讀取，不修改。下面的「來源」都是從它的 `lib/` 算起。App 有些小字只有 12 到 15px，網站建議放大到 14px 以上。

`<head>` 裡要先載入 Google Fonts，再載入 `css/style.css`，圖示大小的設定才會生效。

## 目錄

1. [功能名稱與圖示](#1-功能名稱與圖示)
2. [遊戲卡片](#2-遊戲卡片)
3. [今日任務](#3-今日任務)
4. [提示條](#4-提示條)
5. [聊天泡泡](#5-聊天泡泡)
6. [點數標籤與成就卡](#6-點數標籤與成就卡)
7. [機器人小幫手](#7-機器人小幫手)
8. [可用的圖片素材](#8-可用的圖片素材)

## 1. 功能名稱與圖示

名稱要跟 App 完全一樣。圖示用 Material Symbols Outlined。

| 功能 | 圖示 | 一句話說明 |
|---|---|---|
| 聲影日記 | `menu_book` | 用照片和聲音記錄每一天，AI 陪您聊 4 段小對話，聊完生成日記 |
| 動態牆 | `groups` | 看看大家分享的日記，留言互相打氣 |
| 儀表板 | `insert_chart` | 查看六大認知能力的練習趨勢 |
| 點數與成就 | `military_tech` | 完成每日任務累積點數、解鎖成就 |

五款遊戲與對應的認知能力：

| 遊戲 | 圖示 | 能力 |
|---|---|---|
| 來去菜市場 | `location_on` | 注意力 |
| 市場買菜 | `shopping_cart` | 數學 |
| 整理菜籃 | `shopping_basket` | 執行功能 |
| 冰箱清點 | `kitchen` | 視覺空間 |
| 料理準備 | `soup_kitchen` | 工作記憶 |

第六項能力「語言」由聲影日記對應，不是遊戲。六大能力的白話說明在 `features/dashboard/models/ability_catalog.dart`，可以直接引用。

## 2. 遊戲卡片

來源：`features/home/widgets/game_card.dart`。淺綠底、左上圖示、下方能力標籤和名稱。

```html
<ul class="game-list">
  <li class="game-card">
    <span class="material-symbols-outlined game-icon" aria-hidden="true">shopping_cart</span>
    <span class="badge">數學</span>
    <h3>市場買菜</h3>
  </li>
</ul>
```

```css
.game-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr));
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.game-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 176px;
  padding: var(--space-3);
  border-radius: var(--radius-card);
  background: var(--green-pale);
}

.game-icon { margin-bottom: auto; color: var(--green); font-size: 2.5rem; }
.game-card h3 { margin: var(--space-1) 0 0; font-size: 1.375rem; }

.badge {
  padding: 2px 12px;
  border-radius: var(--radius-pill);
  background: var(--card);
  color: var(--green);
  font-size: 1rem;
  font-weight: 700;
}
```

## 3. 今日任務

來源：`features/home/widgets/daily_task_card.dart`。適合用來介紹「每天只要做幾件小事」。在網站上是示意畫面，不是真的按鈕，所以不加箭頭和滑過效果。

```html
<div class="task-card">
  <div class="task-head">
    <h3>今日任務</h3>
    <span class="task-count">完成 1 / 3</span>
  </div>
  <div class="task-bar" aria-hidden="true"><span style="width: 33%"></span></div>
  <ul class="task-list">
    <li class="is-done"><span class="task-check" aria-hidden="true"></span>寫一篇聲影日記<span class="sr-only">（已完成）</span></li>
    <li><span class="task-check" aria-hidden="true"></span>玩一場市場買菜</li>
    <li><span class="task-check" aria-hidden="true"></span>玩一場冰箱清點</li>
  </ul>
</div>
```

```css
.task-card { padding: var(--space-3); border-radius: var(--radius-card); background: var(--green-pale); }
.task-head { display: flex; justify-content: space-between; align-items: baseline; gap: var(--space-2); }
.task-head h3 { margin: 0; font-size: 1.375rem; }
.task-count { color: var(--green); font-weight: 700; }

.task-bar { height: 10px; margin: var(--space-2) 0; border-radius: var(--radius-pill); background: var(--card); overflow: hidden; }
.task-bar span { display: block; height: 100%; background: var(--green); }

.task-list { display: grid; gap: var(--space-1); margin: 0; padding: 0; list-style: none; }
.task-list li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px var(--space-2);
  border-radius: var(--radius-item);
  background: var(--card);
  font-weight: 500;
}
.task-list .is-done { color: var(--text-sub); }

.task-check { flex: none; display: grid; place-items: center; width: 30px; height: 30px; border: 2px solid var(--green); border-radius: 50%; }
.is-done .task-check { background: var(--green); }
.is-done .task-check::after { content: ""; width: 7px; height: 13px; border: solid #fff; border-width: 0 3px 3px 0; transform: translateY(-2px) rotate(45deg); }

.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
```

## 4. 提示條

來源：`features/home/widgets/daily_suggestion_card.dart`。用在一句話的小提醒，一頁最多一條。

```html
<p class="tip">
  <span class="material-symbols-outlined tip-icon" aria-hidden="true">lightbulb</span>
  <span><strong>每日建議</strong><br>今天也找一張照片，說說當時的故事吧。</span>
</p>
```

```css
.tip { display: flex; align-items: center; gap: var(--space-2); margin: 0; padding: var(--space-2) var(--space-3); border-radius: 30px; background: var(--green-pale); }
.tip strong { color: var(--green); }
.tip-icon { flex: none; padding: 10px; border-radius: 50%; background: var(--card); color: var(--green); }
```

## 5. 聊天泡泡

來源：`features/diary/widgets/chat_bubble.dart`。介紹聲影日記時用。AI 在左、淺綠灰底；使用者在右、主色底白字。

```html
<div class="chat">
  <p class="bubble"><span class="sr-only">AI：</span>這張照片裡發生了什麼特別的事情呢？</p>
  <p class="bubble is-user"><span class="sr-only">長輩：</span>那天孫子回來，我煮了咖哩飯。</p>
</div>
```

```css
.chat { display: flex; flex-direction: column; gap: 14px; }
.bubble { max-width: 80%; margin: 0; padding: 12px 20px; border-radius: var(--radius-item); background: var(--green-pale); align-self: flex-start; }
.bubble.is-user { background: var(--green); color: #fff; align-self: flex-end; }
```

示範對話要一看就知道是範例，不要寫成真實使用者的見證。

## 6. 點數標籤與成就卡

來源：`features/home/widgets/greeting_section.dart`、`features/rewards/widgets/achievement_card.dart`。暖橘色只用在點數、成就和小標籤。

```html
<span class="points"><span class="material-symbols-outlined" aria-hidden="true">monetization_on</span>120 點</span>

<div class="achievement">
  <span class="material-symbols-outlined medal" aria-hidden="true">military_tech</span>
  <div>
    <h3>【待補：成就名稱】</h3>
    <p>【待補：解鎖條件】</p>
  </div>
</div>
```

```css
.points { display: inline-flex; align-items: center; gap: 4px; padding: 6px 14px; border-radius: var(--radius-pill); background: var(--amber-bg); color: var(--amber-text); font-size: 1rem; font-weight: 700; }

.achievement { display: flex; gap: var(--space-2); padding: var(--space-3); border: 1px solid #ffe08a; border-radius: var(--radius-card); background: var(--card); }
.achievement h3, .achievement p { margin: 0; }
.medal { flex: none; display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: #fff4d6; color: var(--gold); font-size: 32px; }
```

## 7. 機器人小幫手

來源：`features/dashboard/widgets/robot_avatar.dart`（笑瞇眼、舉手打招呼的表情）。App 註明這是暫時的圖，之後有正式圖片時要一起換掉。

機身接近白色，一定要放在有顏色的圓底上。

```html
<svg class="robot" viewBox="0 0 100 100" aria-hidden="true">
  <g stroke="#f2f5f4" stroke-linecap="round">
    <path d="M50 13V22" stroke-width="3"/>
    <path d="M30 72 24 88M70 70 82 56" stroke-width="7"/>
  </g>
  <g fill="#8fe3c8">
    <circle cx="50" cy="11" r="4"/>
    <rect x="16" y="35" width="7" height="15" rx="3"/>
    <rect x="77" y="35" width="7" height="15" rx="3"/>
  </g>
  <g fill="#f2f5f4">
    <rect x="21" y="21" width="58" height="42" rx="15"/>
    <rect x="33" y="66" width="34" height="28" rx="12"/>
  </g>
  <circle cx="50" cy="78" r="4.5" fill="#8fe3c8"/>
  <rect x="28" y="29" width="44" height="26" rx="11" fill="#1f2d2a"/>
  <path d="M36 42A5 4.5 0 0 1 46 42M54 42A5 4.5 0 0 1 64 42M56.2 47.8A7 4 0 0 1 43.8 47.8" fill="none" stroke="#5ce1e6" stroke-width="3.2" stroke-linecap="round"/>
</svg>
```

```css
.robot { width: 96px; height: 96px; padding: 10px; border-radius: 50%; background: var(--green-soft); }
```

## 8. 可用的圖片素材

路徑從 `/Users/vevila/LightMemory-frontend/assets/images/` 算起。用到哪張才複製哪張到網站的 `images/`，不要整包搬。

| 檔案 | 內容 | 注意 |
|---|---|---|
| `logo.png` | 圓框盾牌、大腦枝葉與雙手的標誌（1600×1600，透明背景） | 邊緣有白色殘留，只放在白色或米白底上；檔案 1.1MB，要先縮小 |
| `tutorial.png` | 長輩坐在沙發上用平板的插圖（1254×1254） | 很適合當首頁主圖；檔案 1.9MB，要先縮小 |
| `abilities/language.jpg` | 聲影日記畫面 | 寬 480 到 650px 的局部截圖，顯示寬度不要超過原圖 |
| `abilities/working_memory.jpg` | 料理準備畫面 | 同上 |
| `abilities/attention.jpg` | 來去菜市場畫面 | 同上 |
| `abilities/executive_function.jpg` | 整理菜籃畫面 | 同上 |
| `abilities/visual_spatial.jpg` | 冰箱清點畫面 | 同上 |
| `abilities/math.jpg` | 市場買菜畫面 | 同上 |
| `game/market_sort/*.png` | 蔬果與肉品插圖（透明背景） | 可以當裝飾，一個區塊最多 3 個 |

- `shop/` 裡是其他公司的商標（星巴克、全聯等），**不要**放到網站上，會讓人以為有合作關係。
- Mac 內建的 `sips` 可以縮圖，記得輸出成新檔案，不要覆蓋原圖：

```bash
sips -Z 480 /Users/vevila/LightMemory-frontend/assets/images/logo.png --out images/logo.png
```
