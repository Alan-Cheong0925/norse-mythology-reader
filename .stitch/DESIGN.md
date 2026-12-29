# Design System: 北歐神話史詩：從創世到諸神的黃昏 (Norse Mythology Epic Reader)
**Project ID:** 1395353249255816312

## 1. Visual Theme & Atmosphere
**Modern Nordic Editorial & Dark Grimoire（現代北歐史詩典籍）**。整體氛圍靜謐、優雅、克制，如一本在爐火旁翻閱的精裝古籍：寬裕留白（generous whitespace）、閱讀呼吸感、細緻古銅金髮絲線（hairline antique-bronze borders）與低透明度的盧恩符文（Elder Futhark：`ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᛟ`）作為微弱點綴。絕不使用霓虹光暈、漸層炫光或遊戲 UI 式的華麗特效。深度以「平面＋髮絲邊框」為主，僅在懸浮元件（Popover、Dialog）使用極輕柔的擴散陰影。

預設為深色「北歐暗夜」，並以 CSS Custom Properties 無痛延伸「古籍羊皮紙」與「簡約日間」兩套主題（`data-theme="night | parchment | day"`）。

## 2. Color Palette & Roles

### 2.1 預設主題：北歐暗夜 (Nordic Night) — `data-theme="night"`
| Token | 名稱 | Hex | 角色 |
|---|---|---|---|
| `--bg-canvas` | Deep Midnight Slate 深邃午夜藍黑 | `#0B101B` | 頁面底色 |
| `--bg-surface` | Obsidian Folio 黑曜石卡片底 | `#131B2E` | 卡片、側邊欄、Popover |
| `--bg-surface-alt` | Deep Fjord Navy 深峽灣藍 | `#1A243C` | Hover、選取底、次級面板 |
| `--text-primary` | Warm Parchment Ivory 溫潤羊皮紙米白 | `#EAE3D2` | 正文、標題 |
| `--text-secondary` | Weathered Silver Ash 風化銀灰 | `#A6ADBD` | 次要說明、中繼資料 |
| `--text-muted` | Faded Slate 褪色岩灰 | `#6E778C` | 註腳、說明文字 |
| `--accent-gold` | Antique Bronze Gold 古銅金 | `#C9A45C` | 主要點綴、連結、進度條、啟用狀態 |
| `--border-subtle` | Low-Opacity Bronze 低透明古銅 | `rgba(201,164,92,0.22)` | 髮絲邊框 |
| `--lore-underline` | Dashed Antique Gold | `rgba(201,164,92,0.55)` | 內文百科詞彙虛線底線 |
| `--faction-aesir` | Burnished Gold 拋光金 | `#C9A45C` | 阿薩神族 |
| `--faction-vanir` | Nordic Moss Sage 北歐苔綠 | `#6E9B84` | 華納神族 |
| `--faction-jotnar` | Glacial Slate Blue 冰川灰藍 | `#6C8EAD` | 巨人與魔物 |
| `--accent-omen` | Hearth Ember Rust 爐火鏽紅 | `#B85D48` | 末日因果伏筆、警示、宿敵連線 |

### 2.2 主題二：古籍羊皮紙 (Ancient Parchment) — `data-theme="parchment"`
| Token | Hex |
|---|---|
| `--bg-canvas` Aged Vellum Cream | `#F4ECD8` |
| `--bg-surface` Warm Linen Paper | `#EFE4CA` |
| `--bg-surface-alt` Soft Sand | `#E5D7B8` |
| `--text-primary` Deep Espresso Iron-Gall | `#2B241C` |
| `--text-secondary` Muted Umber | `#635747` |
| `--text-muted` | `#8C7E69` |
| `--accent-gold` Deep Burnished Bronze | `#9A732E` |
| `--border-subtle` | `rgba(154,115,46,0.28)` |
| `--lore-underline` | `rgba(154,115,46,0.6)` |
| `--accent-omen` | `#9C4A38` |

### 2.3 主題三：簡約日間 (Nordic Daylight) — `data-theme="day"`
| Token | Hex |
|---|---|
| `--bg-canvas` Crisp Birch White | `#F8F7F4` |
| `--bg-surface` Alabaster Mist | `#FFFFFF` |
| `--bg-surface-alt` Soft Stone | `#F0EEE8` |
| `--text-primary` Charcoal Ink | `#1A1E26` |
| `--text-secondary` Cool Slate Gray | `#5A6270` |
| `--text-muted` | `#8A909C` |
| `--accent-gold` Refined Brass | `#A37C35` |
| `--border-subtle` | `rgba(163,124,53,0.24)` |
| `--lore-underline` | `rgba(163,124,53,0.6)` |
| `--accent-omen` | `#A8503D` |

> 陣營色 `--faction-vanir` / `--faction-jotnar` 在淺色主題中各自加深 12% 以維持對比度。

## 3. Typography Rules
- **標題與正文**：`"Noto Serif TC", "Noto Serif", Georgia, serif` — 繁體中文高質感襯線字體。
- **UI 標籤、導覽列、徽章、統計**：`"Noto Sans TC", "Inter", system-ui, sans-serif`。

| 層級 | 大小 | 字重 | 行高 | 字距 |
|---|---|---|---|---|
| Display / Chapter H1 | 34–40px (`2.25rem`) | 700 | 1.35 | 0.04em |
| Era / Section H2 | 22–24px | 600 | 1.45 | 0.03em |
| Card Title H3 | 18–20px | 600 | 1.5 | 0.02em |
| **Reading Body** | 預設 18px（可切換 16 / 18 / 20 / 22px） | 400 | **1.9**（範圍 1.8–2.0） | 0.02em |
| UI Body | 14px | 400 | 1.6 | 0 |
| Micro Label / Rune Caption | 11–13px | 500 | 1.4 | 0.10em |

- 段落間距 `1.5em`；首段不縮排，後續段落不縮排但以間距分隔。
- 最大閱讀欄寬 **720px**（符合 700–740px）。

## 4. Component Stylings
* **Buttons：** 圓角 `8px`；主要按鈕為古銅金實心（文字用 `--bg-canvas`）；次要為髮絲古銅邊框透明底 (ghost/outline)；hover 以 `--bg-surface-alt` 輕微提亮，過渡 `150–200ms`。
* **Cards / Containers：** 圓角 `8px`；底色 `--bg-surface`；`1px solid var(--border-subtle)`；平面為主，僅懸浮層使用 `0 12px 32px rgba(0,0,0,0.35)` 的輕柔擴散陰影。
* **Collapsible Sidebar：** 桌面寬 `280px`，可收合；平板以 Sheet 抽屜（左側滑入）呈現；紀元群組為可摺疊清單；已讀章節以古銅金細線勾選圖示標示，目前章節以 `--bg-surface-alt` 與左側 2px 金線標示。
* **Floating Top Utility Bar：** 高 `56–60px`；半透明 `--bg-canvas` 加 `backdrop-blur`；底部髮絲邊框；包含側欄開關、三分頁切換（閱讀器／故事時間線／人物與九界圖鑑）、三色主題切換、字級 A-/A+、語音朗讀（含語速）、書籤、搜尋（⌘K）。
* **Inline Lore Token & Popover：** 內文神明／地名／神器以 `1px dashed var(--lore-underline)` 底線標示；點擊彈出迷你圖鑑卡（類別徽章、名稱＋原文、兩句簡介、相關章節膠囊連結）。
* **Spoiler Accordion：** 「⚡ 本章關鍵事件與末日伏筆」預設折疊，髮絲邊框、標示「防劇透折疊」徽章；展開後以 `--accent-omen` 細線標記末日伏筆條目。
* **Inputs / Search：** 底色 `--bg-surface`，髮絲古銅邊框，focus 時邊框轉 `--accent-gold`；Command 對話框置中、`12px` 圓角。
* **Timeline Nodes：** 章節節點為小型卡片（編號、標題、已讀勾選徽章）；因果伏筆連線為優雅曲線，顏色用 `--accent-omen`，並附小型標籤說明。
* **Faction Badges：** 以陣營色細邊框＋低透明度同色底的膠囊標籤。

## 5. Layout Principles
- 以寬裕留白與閱讀呼吸感為最高原則；單欄置中閱讀區（`max-width: 720px`），上下留白 ≥ `64px`。
- 桌面：可收合左側欄（`280px`）＋主畫布；時間線頁右側可開啟 `360px` 因果檢視面板。
- 平板（≤1024px）：側欄轉為 Sheet 抽屜；圖鑑頁關係圖與檔案卡改為上下堆疊。
- 間距尺度：`4 / 8 / 16 / 24 / 40px`（`space-xs … space-xl`），欄間距 `24px`，頁面外距 `32px`。
- 全站 `rune` 符文僅作為極低透明度（≤ 12%）的裝飾，不干擾閱讀。
