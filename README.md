# LinkShortener

將長網址轉換為簡潔短連結的服務，支援自訂短網址代碼、連結管理，並具備完整的使用者驗證機制。

## 功能特色

- **使用者驗證**：透過 Clerk 提供完整的登入、註冊流程（含 Google 等社群帳號支援）
- **建立短連結**：自動產生 8 碼隨機短代碼，或自訂英文、數字、連字號與底線組成的代碼
- **連結管理**：在個人 Dashboard 中檢視、編輯、刪除自己建立的所有連結
- **安全重新導向**：透過 `/l/[shortcode]` 路由即時將使用者導向至原始網址（HTTP 307），並強制驗證 URL 協議（僅允許 http/https）
- **輸入驗證**：使用 Zod 於 Server Actions 層進行 URL 格式與短代碼格式驗證
- **繁體中文介面**：整體 UI 包含 Clerk 驗證流程，均完整在地化為繁體中文（zh-TW）
- **深色主題**：全站採用深色主題設計

## 截圖預覽

> 可將截圖放置於 `public/screenshots/` 目錄後替換以下路徑。

| 首頁 | Dashboard |
|------|-----------|
| ![首頁](public/screenshots/homepage.png) | ![Dashboard](public/screenshots/dashboard.png) |

## 技術架構

| 類別         | 技術                                                                         |
| ------------ | ---------------------------------------------------------------------------- |
| 框架         | [Next.js](https://nextjs.org) 16.2.10 (App Router)                           |
| 語言         | TypeScript 5                                                                 |
| 驗證服務     | [Clerk](https://clerk.com) `@clerk/nextjs ^7.5.17`（含繁體中文在地化）       |
| 資料庫       | [Neon](https://neon.tech)（PostgreSQL Serverless）                           |
| ORM          | [Drizzle ORM](https://orm.drizzle.team) `^1.0.0-rc.4`                        |
| UI 元件庫    | [shadcn/ui](https://ui.shadcn.com) + [Base UI](https://base-ui.com) `^1.6.0` |
| 樣式         | [Tailwind CSS](https://tailwindcss.com) v4                                   |
| 動畫         | [tw-animate-css](https://github.com/Wombosvideo/tw-animate-css) `^1.4.0`     |
| 圖示         | [Lucide React](https://lucide.dev) `^1.24.0`                                 |
| 驗證 Schema  | [Zod](https://zod.dev) `^4.4.3`                                              |
| 短代碼產生   | [nanoid](https://github.com/ai/nanoid) `^6.0.0`                              |
| 程式碼格式   | [Prettier](https://prettier.io) `^3.9.6`                                     |
| 字體         | Geist Sans / Geist Mono（Next.js 內建字體優化）                               |

## 資料庫 Schema

資料表名稱：`links`

| 欄位          | 型別                      | 說明                                     |
| ------------- | ------------------------- | ---------------------------------------- |
| `id`          | `INTEGER` PK，自動遞增    | 主鍵，由資料庫產生（`GENERATED ALWAYS`） |
| `url`         | `TEXT NOT NULL`           | 原始長網址                               |
| `short_code`  | `TEXT NOT NULL UNIQUE`    | 短代碼，全域唯一                         |
| `user_id`     | `TEXT NOT NULL`           | 擁有者的 Clerk 使用者 ID                 |
| `created_at`  | `TIMESTAMPTZ NOT NULL`    | 建立時間（含時區，預設 `NOW()`）         |
| `updated_at`  | `TIMESTAMPTZ NOT NULL`    | 最後更新時間（含時區，預設 `NOW()`）     |

## 專案結構

```
app/
  layout.tsx             # Root layout（ClerkProvider、Header、深色主題）
  page.tsx               # 首頁（未登入可見，登入後自動跳轉 Dashboard）
  dashboard/
    page.tsx             # 個人連結管理面板（受保護路由）
    actions.ts           # Server Actions：建立、更新、刪除連結
    create-link-button.tsx
    create-link-dialog.tsx
    edit-link-dialog.tsx
    link-card.tsx
  l/[shortcode]/
    route.ts             # 短網址重新導向路由（HTTP 307）
  sign-in/               # Clerk 登入頁
  sign-up/               # Clerk 註冊頁
data/
  links.ts               # 資料存取層（CRUD 函式）
db/
  schema.ts              # Drizzle 資料表定義
  index.ts               # Neon 資料庫連線
components/ui/           # shadcn/ui 共用元件（Button、Card、Dialog 等）
lib/
  utils.ts               # cn() 工具函式
proxy.ts                 # 路由保護（替代已棄用的 middleware.ts）
drizzle/                 # 資料庫遷移檔案
```

## 安全性設計

### HTTP Security Headers

所有回應均透過 `next.config.ts` 套用以下安全標頭：

| 標頭                       | 值                                          | 說明                     |
| -------------------------- | ------------------------------------------- | ------------------------ |
| `X-Frame-Options`          | `DENY`                                      | 防止 Clickjacking 攻擊   |
| `X-Content-Type-Options`   | `nosniff`                                   | 防止 MIME 型別嗅探       |
| `Referrer-Policy`          | `strict-origin-when-cross-origin`           | 限制 Referer 資訊揭露    |
| `Permissions-Policy`       | `camera=(), microphone=(), geolocation=()`  | 禁用敏感裝置存取         |
| `Content-Security-Policy`  | 限制資源來源，僅允許 Clerk 相關網域         | 防範 XSS 與資源注入攻擊  |

### 路由保護

`proxy.ts` 採用 `clerkMiddleware` 保護 `/dashboard` 及其所有子路由，未認證用戶將自動重新導向至登入頁。

### 資料安全

- **用戶隔離**：所有資料存取函式均驗證 `userId`，確保用戶只能操作自己的連結
- **URL 協議驗證**：重新導向前強制驗證目標 URL 必須使用 `http` 或 `https` 協議
- **Server Actions 驗證**：建立與更新連結時，皆於伺服器端透過 Zod 進行格式驗證

## 快速開始

### 環境需求

- Node.js 18+
- Neon 資料庫帳號（[免費方案](https://neon.tech)）
- Clerk 應用程式帳號（[免費方案](https://clerk.com)）

### 安裝與設定

1. 安裝相依套件：

```bash
npm install
```

2. 建立 `.env.local` 並填入以下環境變數：

```env
DATABASE_URL=your_neon_database_url
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
```

> Neon 的連線字串可在 Neon Console → 專案 → Connection string 取得。  
> Clerk 的金鑰可在 Clerk Dashboard → API Keys 取得。

3. 執行資料庫遷移：

```bash
npx drizzle-kit migrate
```

4. 啟動開發伺服器：

```bash
npm run dev
```

開啟 [http://localhost:3000](http://localhost:3000) 即可使用。

## 可用指令

```bash
npm run dev    # 啟動開發伺服器
npm run build  # 建置正式版本
npm run start  # 啟動正式伺服器
npm run lint   # 執行 ESLint 檢查
```

## Roadmap

以下功能規劃於未來版本實作：

- [ ] **點擊追蹤**：記錄每個短連結的點擊次數
- [ ] **訪客分析儀表板**：顯示地理位置、裝置類型、推薦來源等統計資料
- [ ] **QR Code 產生**：為每個短連結自動產生對應的 QR Code
- [ ] **連結有效期設定**：支援設定連結的到期時間
- [ ] **批次管理**：支援批次刪除、匯出連結清單
