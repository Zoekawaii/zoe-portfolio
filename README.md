# Zoe Portfolio

前端開發 × 視覺設計作品集。  
用 Vue 3 打造，展示活動頁、響應式網頁、API 串接與平面設計作品。

## Demo

https://zoekawaii.github.io/zoe-portfolio/

## Tech Stack

- **Vue 3**（Composition API）
- **TypeScript**
- **Vite**
- **Vue Router**（Hash mode）
- **Vue I18n**（繁中 / English）
- **Tailwind CSS**
- **GSAP**（KV 動畫）

## Features

- **RWD**：手機 / 平板 / 桌機響應式版面與導覽
- **i18n**：一鍵切換繁中 / 英文
- **API 串接**
  - GitHub REST API：動態抓取公開 repos（loading / error / empty 狀態）
- **作品展示**
  - Web：Grid + Modal（職責 / 技術 / 亮點 / 線上連結）
  - Graphic：分類資料夾 + 同寬畫廊 + Lightbox

## Getting Started

```bash
npm install
npm run dev
```

建置：

```bash
npm run build
```

## Environment Variables

在專案根目錄建立 `.env`（勿提交機密）：

```bash
VITE_GITHUB_USERNAME=你的GitHub帳號
```

## Project Structure

```
src/
  components/   # UI 元件
  data/         # 作品與資料夾資料
  locales/      # 雙語文案
  views/        # 頁面
  router/       # 路由
```

## Notes

- Graphic 圖片請放到 `src/assets/images/graphic/{分類}/`（webp），會自動出現在對應資料夾。
- Web 彈窗完整截圖請放到 `src/assets/images/web-screenshots/`（webp），檔名見 `src/data/works.ts` 的 `webScreenshot("...")`。
