# 《北歐神話史詩：從創世到諸神的黃昏》互動網頁閱讀器

現代北歐史詩典籍風格（Modern Nordic Editorial & Dark Grimoire）的繁體中文北歐神話電子書閱讀 Web App，收錄四大紀元、共 24 篇完整長篇神話故事（總計逾 33,000 字），嚴格統一譯名並參考《散文埃達》（*Prose Edda*）原典考據校訂。

## 功能特色

- **沉浸式閱讀器**：可收合紀元目錄欄、整體閱讀進度條與已讀標記、書籤收藏、`localStorage` 自動保存狀態。
- **三色閱讀主題與字級調整**：支援「北歐暗夜」、「古籍羊皮紙」、「簡約日間」切換與四段字體大小（16 / 18 / 20 / 22px）。
- **內文互動百科**：自動識別神明、九界與神器詞彙，點擊即彈出迷你百科卡並可跳轉相關章節或圖鑑。
- **防劇透伏筆折疊卡**：每章文末預設折疊關鍵事件與諸神黃昏因果伏筆。
- **故事脈絡時間線**：視覺化呈現四大紀元 24 章與跨紀元因果伏筆曲線連線，支援節點檢視與快速跳轉。
- **人物關係與九界圖鑑**：16 位角色互動關係星圖（支援陣營篩選與血緣／夫妻／結拜／宿敵連線）、世界樹（Yggdrasil）三層九界圖譜與聖物神器典籍。
- **繁體中文語音朗讀與搜尋**：內建 Web Speech API 朗讀與語速切換（0.85x–1.5x）、鍵盤左右鍵翻頁與 `⌘K / Ctrl+K` 快速搜尋。

## 技術棧

- Vite + React 18 + TypeScript
- Tailwind CSS v4 + CSS Variables 多主題系統
- Radix UI / shadcn/ui + Lucide Icons
- React Router

## 本地開發

```bash
npm install
npm run dev
```

建置正式版：

```bash
npm run typecheck
npm run build
npm run preview
```

## 線上預覽

已設定 GitHub Actions 自動部署至 GitHub Pages：
`https://alan-cheong0925.github.io/norse-mythology-reader/`
