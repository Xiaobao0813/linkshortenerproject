---
description: 在實作或修改此專案的 Server Actions 時，請先閱讀以下規範。
---

# Server Actions 規範

## 基本原則

- 所有資料變更（新增、更新、刪除）**必須**透過 Server Actions 進行，不得直接從客戶端呼叫 API 或資料庫。
- Server Actions **必須**從 Client Components 中呼叫。

## 檔案命名與位置

- Server Action 檔案名稱**必須**為 `actions.ts`。
- `actions.ts` 必須與呼叫該 Server Action 的元件放在**同一目錄**下。

## 型別安全

- 所有傳遞給 Server Actions 的資料**必須**具有明確的 TypeScript 型別。
- **禁止**使用 `FormData` 作為 Server Action 的參數型別。

## 資料驗證

- 所有傳入 Server Actions 的資料**必須**使用 `zod` 進行驗證，並在執行任何邏輯之前完成。

## 身份驗證檢查

- 每個 Server Action 在執行資料庫操作之前，**必須**先驗證使用者是否已登入。
- 若使用者未登入，應立即中止並回傳錯誤。

## 資料庫操作

- Server Actions **不得**直接使用 drizzle queries。
- 所有資料庫操作**必須**透過位於 `/data` 目錄中、封裝 drizzle queries 的 helper functions 進行。

## 錯誤處理

- Server Actions **不得**拋出（throw）任何錯誤。
- 所有 Server Actions **必須**回傳一個包含 `error` 或 `success` 屬性的物件，以傳達執行結果。
- 當操作失敗時，回傳 `{ error: "錯誤訊息" }`；當操作成功時，回傳 `{ success: true }` 或附帶資料的 `{ success: true, data: ... }`。

## 範例結構

```ts
// app/dashboard/actions.ts
"use server";

import { auth } from "@clerk/nextjs/server";
import { z } from "zod";
import { createLink } from "@/data/links";

const schema = z.object({
  url: z.string().url(),
  slug: z.string().min(1),
});

export async function createLinkAction(input: { url: string; slug: string }) {
  const { userId } = await auth();
  if (!userId) return { error: "未登入" };

  const result = schema.safeParse(input);
  if (!result.success) return { error: "輸入資料無效" };

  try {
    await createLink({ ...result.data, userId });
    return { success: true };
  } catch {
    return { error: "操作失敗，請稍後再試" };
  }
}
```
