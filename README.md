# 憶智防線（LightMemory）專題網站

憶智防線是一款遊戲化的認知健康 App，陪伴 55 歲以上長者記錄生活、動動腦，也讓家人一起參與。這個專案是它的畢業專題網站。

> 目前在基礎建設階段，網頁檔案已建立，內容尚未製作。

## 技術

純 HTML、CSS、JavaScript，不使用框架，也不需要安裝套件。

## 在本機開啟

在專案資料夾執行：

```bash
python3 -m http.server 8000
```

再用瀏覽器打開 <http://localhost:8000>。按 `Ctrl + C` 可以關閉。

目前頁面都是空的，打開會看到空白畫面，這是正常的。

## 專案結構

```text
LightMemory-Web/
├── index.html         專題簡介：緣起、特色、貢獻
├── team.html          組員資料：系級學號、自我介紹、心得
├── system01.html      系統畫面展示與說明（1）
├── system02.html      系統畫面展示與說明（2）
├── system03.html      系統畫面展示與說明（3）
├── README.md          專案說明
├── CLAUDE.md          給 Claude Code 的專案規則
├── .claude/skills/
│   └── web-design/
│       ├── SKILL.md   網頁設計規範
│       └── references/app-components.md   App 元件對照
│
├── css/               樣式（之後放 style.css）
├── js/                互動（之後放 main.js）
└── images/            圖片（開始做網頁時再建立）
```

## 設計規範

配色、字級、元件與動態效果都寫在[網頁設計規範](.claude/skills/web-design/SKILL.md)，做畫面前請先看過。

想做出跟 App 一樣的卡片、任務清單或聊天泡泡，可以從 [App 元件對照](.claude/skills/web-design/references/app-components.md)複製範例。

## 相關專案

- [LightMemory-frontend](https://github.com/LightMemory-Team/LightMemory-frontend)：App 前端（Flutter）
- [LightMemory-Backend](https://github.com/LightMemory-Team/LightMemory-Backend)：後端 API（Django REST Framework）
