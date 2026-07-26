---
description: 在實作或修改此專案的身分驗證時，請先閱讀以下規範。
---

# Auth 身分驗證規範

## 核心原則

- 本應用程式**所有**身分驗證功能一律由 **Clerk** 處理。
- **嚴禁**使用 NextAuth、自訂 JWT、Session Cookie 或任何其他驗證方式。

## 受保護路由

| 路徑         | 狀態           |
| ------------ | -------------- |
| `/dashboard` | 受保護，需登入 |

- 未登入的使用者存取 `/dashboard` 時，應透過 Clerk Middleware 自動攔截並重新導向至登入流程。

## 重新導向規則

- 已登入的使用者若存取首頁 (`/`)，必須自動重新導向至 `/dashboard`。

## 登入 / 註冊 UI

- 登入（Sign In）與註冊（Sign Up）流程**一律以 Modal（彈跳視窗）形式開啟**，禁止使用獨立的全頁登入頁面。
- 使用 Clerk 的 `<SignInButton mode="modal">` 與 `<SignUpButton mode="modal">` 元件實作。

## Middleware 設定

使用 Clerk 官方 Middleware 保護路由，範例：

```ts
// middleware.ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher(["/dashboard(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) await auth.protect();
});
```
