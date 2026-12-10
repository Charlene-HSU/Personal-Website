## 功能

- 關於、技能、經歷、作品、部落格、朋友、聯絡各自是獨立頁面，支援英文與繁體中文。
- 所有文字都放在 YAML 和 Markdown，每次建置前用 Vitest 檢查內容。
- 每一頁都預先渲染成靜態 HTML，JavaScript 還沒載入時也能閱讀。

## 部署流程

推到 `main` 之後會跑檢查、建置 nginx 映像檔並更新 GitOps repository，由 Argo CD 部署到我的 k3s 叢集，再透過 Cloudflare Tunnel 對外提供服務。
