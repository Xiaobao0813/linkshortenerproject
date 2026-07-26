---
name: create-copilot-instructions
description: 根據提供的資訊生成 Agent 指令檔
agent: Instructions Generator
---

<!-- Tip: Use /create-copilot-instructions in chat to generate content with agent assistance -->

根據以下資訊，在 /.github/instructions 目錄中生成一份 [Name].instructions.md 格式的 Agent 指令檔。
請依據生成的內容，自動為 [Name] 命名一個合適的檔案名稱。
請確保指令簡明扼要且不過長。
若下方未提供任何資訊，請提示使用者提供關於欲撰寫文件的架構層級或編碼規範之必要細節。
此 .md 檔案應包含帶有 description 屬性的 frontmatter，用來告知 Copilot 何時使用這套指示。
