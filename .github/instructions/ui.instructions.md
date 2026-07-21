---
description: 在實作或修改此專案的 UI 元件時，請先閱讀以下規範。
---

# UI 元件規範

## 元件庫

本專案**統一使用 [shadcn/ui](https://ui.shadcn.com/)** 作為唯一的 UI 元件來源。

## 規則

- **嚴禁**自行建立任何自訂 UI 元件
- 所有 UI 需求必須優先尋找對應的 shadcn/ui 元件
- 元件透過 `npx shadcn@latest add <component>` 安裝後放置於 `components/ui/` 目錄

## 使用方式

```tsx
// 正確 ✅
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// 禁止 ❌
const MyButton = () => <button className="...">...</button>;
```

## 可用元件清單

執行以下指令查看所有可安裝的 shadcn/ui 元件：

```bash
npx shadcn@latest add
```

新增元件前，請確認 shadcn/ui 官方文件中是否已有對應元件可供使用。
