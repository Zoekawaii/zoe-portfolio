// 集中管理外部串接設定。實際值請放在專案根目錄的 .env（見下方註解）。
//
// .env 範例：
//   VITE_GITHUB_USERNAME=你的GitHub帳號
//
// 沒設定時會使用以下預設值（GitHub 帳號為佔位字串）。

export const GITHUB_USERNAME =
  import.meta.env.VITE_GITHUB_USERNAME || "your-username";
