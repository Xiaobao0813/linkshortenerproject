<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

> [!CAUTION]
> **絕對禁止使用 `middleware.ts`（NEVER use `middleware.ts`）**
> `middleware.ts` 在本專案所使用的 Next.js 版本中已被棄用（deprecated）。
> 任何需要 middleware 功能的需求，**必須改用 `proxy.ts`**。
> 違反此規範將導致執行錯誤，且不會有任何警告提示。
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:project-conventions -->
# Project Conventions

> [!IMPORTANT]
> **強制規範（MANDATORY）：在產出任何程式碼之前，一律嚴格優先查閱 `/docs` 目錄中對應的獨立指令檔。**
> 此規則適用於所有 Agent、所有任務、無任何例外。違反此規範將導致錯誤的實作。

## 必讀指令檔對照表

在撰寫任何程式碼前，**必須（MUST）** 先使用 `read_file` 工具讀取對應的指令檔：

| 涉及領域 | 必讀指令檔 |
|---|---|
| Auth 身分驗證 | [`/docs/auth.md`](/docs/auth.md) |
| UI 元件 | [`/docs/ui.md`](/docs/ui.md) |

**查閱順序（不可省略）：**
1. 判斷任務涉及哪些領域
2. 使用 `read_file` 讀取所有對應的 `/docs/*.md` 指令檔
3. 依照指令檔規範產出程式碼

<!-- END:project-conventions -->
