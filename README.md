# LinkShortener

將長網址轉換為簡潔短連結的服務，支援自訂短網址代碼、連結管理，並具備完整的使用者驗證機制。

## 功能特色

- **使用者驗證**：透過 Clerk 提供完整的註冊、登入流程（支援 Modal 模式）
- **建立短連結**：自動產生 8 碼隨機短代碼，或自訂英文、數字、連字號與底線組成的代碼
- **連結管理**：在個人 Dashboard 中檢視、編輯、刪除自己的所有連結
- **短網址重新導向**：透過 `/l/[shortcode]` 路由即時將使用者導向至原始網址（HTTP 307）
- **輸入驗證**：使用 Zod 於 Server Actions 層進行 URL 格式與短代碼格式驗證

## 技術架構

| 類別        | 技術                                                                |
| ----------- | ------------------------------------------------------------------- |
| 框架        | [Next.js](https://nextjs.org) 16 (App Router)                       |
| 語言        | TypeScript                                                          |
| 驗證服務    | [Clerk](https://clerk.com)（含繁體中文在地化）                      |
| 資料庫      | [Neon](https://neon.tech)（PostgreSQL Serverless）                  |
| ORM         | [Drizzle ORM](https://orm.drizzle.team)                             |
| UI 元件     | [shadcn/ui](https://ui.shadcn.com) + [Base UI](https://base-ui.com) |
| 樣式        | [Tailwind CSS](https://tailwindcss.com) v4                          |
| 圖示        | [Lucide React](https://lucide.dev)                                  |
| 驗證 Schema | [Zod](https://zod.dev)                                              |
| 短代碼產生  | [nanoid](https://github.com/ai/nanoid)                              |
| 字體        | Geist / Geist Mono（Google Fonts）                                  |

## 專案結構

```
app/
  dashboard/          # 個人連結管理頁面與 Server Actions
  l/[shortcode]/      # 短網址重新導向路由
  sign-in/            # 登入頁
  sign-up/            # 註冊頁
data/                 # 資料存取層（links CRUD）
db/                   # Drizzle 資料庫連線與 Schema 定義
components/ui/        # shadcn/ui 共用元件
drizzle/              # 資料庫遷移檔案
```

## 快速開始

### 環境需求

- Node.js 18+
- Neon 資料庫帳號
- Clerk 應用程式帳號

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
