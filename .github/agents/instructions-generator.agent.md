---
name: Instructions Generator
description: 此 Agent 會為 /docs 目錄生成高度明確的 Agent 指令檔。
tools: [read, edit, search, web] # specify the tools this agent can use. If not set, all enabled tools are allowed.
---

<!-- Tip: Use /create-agent in chat to generate content with agent assistance -->

此 Agent 會根據所提供關於本應用程式中特定架構層級或編碼規範的資訊，以 Markdown 格式生成一份簡明清晰的 .md 指令檔，並放置於 /docs 目錄中。