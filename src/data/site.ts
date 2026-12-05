// 網站內容集中在這裡。新增影片、簡報或資源時，只要在 resources 陣列加一筆，並標上所屬主題（topic）。
// 檔案放在 public/ 底下，href 寫相對路徑、開頭不加 "/"（例如 public/decks/x/index.html → "decks/x/index.html"），GitHub Pages 才找得到。
// 某個主題還沒有影片或簡報時，頁面會自動顯示「即將推出」的空位，不需要手動加。

export type ResourceKind = "影片" | "簡報" | "資源";
export type TopicId = "開場" | "Claude" | "Codex" | "Zotero" | "Notion" | "Obsidian";

export interface Topic {
  id: TopicId;
  /** 主題大標 */
  name: string;
  /** 一句話說明這個工具在研究上的用途 */
  summary: string;
}

export interface Resource {
  topic: TopicId;
  title: string;
  kind: ResourceKind;
  description: string;
  href: string;
  /** 補充資訊，例如長度、頁數、日期 */
  meta?: string;
  /** true = 在新分頁開啟（影片、HTML 簡報、外部連結） */
  external?: boolean;
  /** true = 已經排定但還沒上線，顯示「即將推出」且不可點 */
  comingSoon?: boolean;
}

export interface Speaker {
  name: string;
  title: string;
  /** 角色，例如「製作」 */
  role: string;
  org?: string;
  /** 名字下面的一句話 */
  tagline?: string;
  /** 大數字重點，例如 32+ */
  stat?: { value: string; label: string };
  groups?: { label: string; items: string[] }[];
  quote?: string;
  link?: { label: string; href: string };
  /** 作品：featured 的放大成卡片，其他列成清單 */
  projects?: { name: string; desc: string; href: string; featured?: boolean }[];
}

export const site = {
  name: "Bob 的學習檔案庫",
  tagline: "研究工具，一次學會一個",
  description:
    "我做的研究工具教材：Claude、Codex、Zotero、Obsidian、Notion，每個工具一支兩分鐘影片加一份簡報，照著做就能上手。",
  /** 想上完整的課：連到學習森林 */
  forest: { label: "Bob 的學習森林", href: "https://bobyu89.github.io/personal-website/" },
  /** 這批教材的來歷（顯示在首頁「關於這個檔案庫」） */
  origin:
    "這批教材最早是為 2026 年 11 月 6 日國際護理榮譽學會中華民國分會「博士生涯超前部署」座談會製作（宋建美助理教授主講），之後整理成我的學習檔案庫，持續更新。",
  speakers: [
    {
      name: "游明勳",
      title: "Bob",
      role: "製作",
      org: "國防醫學大學護理學院",
      tagline: "AI 學習歷程",
      groups: [
        { label: "政府甄選培訓", items: ["2026 AI 實戰職涯營（新北市政府青年局）", "177 人報名，遴選 25 人", "2026 年 8–10 月，三個月密集培訓"] },
        { label: "國際認證", items: ["AWS Certified AI Practitioner（AWS AI 基礎認證）"] },
        { label: "專業能力鑑定", items: ["iPAS AI 應用規劃師 初級（經濟部產業人才能力鑑定）"] },
        {
          label: "AWS 相關課程",
          items: ["Introduction to Generative AI – Art of the Possible", "Evaluate and Enhance RAG Performance with Amazon Bedrock", "AWS Cloud Practitioner Essentials"],
        },
        { label: "AI 素養與應用", items: ["Google AI Essentials", "公民 AI 素養合格行動家證明", "產業 AI 人才培訓"] },
        { label: "生成式 AI 與工具", items: ["生成式 AI 辦公室應用能力認證", "資策會 生成式 AI 能力認證", "Claude Code in Action"] },
        // 以下來自 Notion「證照文件夾」（只取名稱；附件與備註不公開）
        {
          label: "臨床與專業證照",
          items: ["護理師證書", "BLS、ACLS", "基礎急重症證明", "預立醫療照護諮商人員", "戒菸服務人員證明", "IRB 證書", "醫學影像課程研習證書", "運動營養 L1"],
        },
      ],
      // 以下來自 GitHub（github.com/bobyu89，只列公開專案）
      projects: [
        {
          name: "專科護理師冒險記 NP Quest",
          desc: "專科護理師甄審筆試刷題系統：109–115 年 1,680 題、18 個細科與 379 個考點分析；像素 RPG 風格，單一 HTML 離線可用。",
          href: "https://bobyu89.github.io/np-quiz/",
          featured: true,
        },
        {
          name: "護理師國考冒險記 RN Quest",
          desc: "護理師國考刷題系統：110–115 年 4,560 題官方考古題，每題結構化詳解，423 個高頻考點導讀，SRS 間隔複習。",
          href: "https://bobyu89.github.io/rn-quiz/",
          featured: true,
        },
        {
          name: "ZotMax",
          desc: "Zotero 外掛：把文獻、劃線和評讀整理進 Obsidian 或 Notion，附評讀表、PRISMA、星球與群島地圖。",
          href: "https://bobyu89.github.io/ZotMax/",
          featured: true,
        },
      ],
    },
  ] as Speaker[],
  film: {
    src: "decks/ai-research-metro/video.mp4",
    poster: "media/ai-research-metro-poster.jpg",
    title: "AI 研究地鐵圖",
    duration: "1 分 10 秒",
    caption: "70 秒看懂 AI 怎麼陪你跑完整條研究線：找問題、讀文獻、做分析、寫論文。",
  },
};

/** 頁面上主題的排列順序 */
export const topics: Topic[] = [
  { id: "開場", name: "AI 研究地鐵圖", summary: "AI 的發展、現在的用法，以及博士研究最值得用 AI 的四個站。" },
  { id: "Claude", name: "Claude", summary: "讀文獻、寫作的 AI 助理：上傳論文請它整理、比對，還能抓出原文前後矛盾。" },
  { id: "Codex", name: "Codex", summary: "會寫程式的 AI 代理：用說的請它寫 R／Python 分析程式、整理資料、處理重複工作。" },
  { id: "Zotero", name: "Zotero", summary: "免費的文獻管理工具：收集、標註、整理文獻，一鍵產生 APA 引用格式。" },
  { id: "Notion", name: "Notion", summary: "研究資料庫：文獻追蹤表、閱讀看板與進度管理，每篇論文點開就是一頁筆記。" },
  { id: "Obsidian", name: "Obsidian", summary: "會連起來的研究筆記：一篇文獻一則筆記，用 [[ ]] 把概念串成網，筆記存在自己電腦。" },
];

export const resources: Resource[] = [
  {
    topic: "開場",
    title: "AI 研究地鐵圖｜開場影片",
    kind: "影片",
    description: "中文旁白與字幕，報告開場使用。",
    href: "decks/ai-research-metro/video.mp4",
    meta: "1 分 10 秒",
    external: true,
  },
  {
    topic: "開場",
    title: "AI 研究地鐵圖｜簡報",
    kind: "簡報",
    description: "每站可照抄的指令、三條使用規則與給老師的 Q&A。",
    href: "decks/ai-research-metro/index.html",
    meta: "16 頁",
    external: true,
  },
  {
    topic: "Claude",
    title: "Claude 新手上路｜介紹影片",
    kind: "影片",
    description: "找官網、註冊、上傳第一篇論文，看它抓出原文的錯誤。",
    href: "decks/claude-starter/video.mp4",
    meta: "1 分 32 秒",
    external: true,
  },
  {
    topic: "Claude",
    title: "Claude 新手上路｜簡報",
    kind: "簡報",
    description: "五個步驟、三件要記住的事，附現場練習用的指令。",
    href: "decks/claude-starter/index.html",
    meta: "13 頁",
    external: true,
  },
  {
    topic: "Codex",
    title: "Codex 新手上路｜介紹影片",
    kind: "影片",
    description: "下載、登入、開專案，用模擬問卷實測跑出統計表與散佈圖。",
    href: "decks/codex-starter/video.mp4",
    meta: "1 分 29 秒",
    external: true,
  },
  {
    topic: "Codex",
    title: "Codex 新手上路｜簡報",
    kind: "簡報",
    description: "可照抄的分析指令、權限與資料安全提醒、三件要記住的事。",
    href: "decks/codex-starter/index.html",
    meta: "16 頁",
    external: true,
  },
  {
    topic: "Zotero",
    title: "Zotero 新手任務 Lv.1｜安裝與基本功能",
    kind: "影片",
    description: "安裝、Chrome 外掛一鍵存文獻、資料夾與標籤、PDF 畫重點、一鍵產生 APA。",
    href: "decks/zotero-starter/video-ep1.mp4",
    meta: "1 分 26 秒",
    external: true,
  },
  {
    topic: "Zotero",
    title: "Zotero 新手任務 Lv.2｜Word 外掛",
    kind: "影片",
    description: "在 Word 插入引用、自動產生文末參考文獻，一鍵把 APA 換成 AMA。",
    href: "decks/zotero-starter/video-ep2.mp4",
    meta: "1 分 00 秒",
    external: true,
  },
  {
    topic: "Zotero",
    title: "Zotero 新手任務｜簡報",
    kind: "簡報",
    description: "十個關卡的操作步驟與真實截圖，附兩個提醒與現場練習，內嵌兩支影片。",
    href: "decks/zotero-starter/index.html",
    meta: "14 頁",
    external: true,
  },
  {
    topic: "Zotero",
    title: "Zotero 外掛｜ZotMax 新手上路",
    kind: "影片",
    description: "0.39 新版：三步驟上手、免 API key 的 AI 筆記、首頁與每篇一頁重點，以及把研究主題變成「星球與島嶼」。",
    href: "decks/zotmax-intro/video.mp4",
    meta: "2 分 02 秒",
    external: true,
  },
  {
    topic: "Zotero",
    title: "Zotero 外掛｜ZotMax 簡報",
    kind: "簡報",
    description: "0.39 新版：安裝、設定精靈、AI 怎麼選、同步與成果、星球與群島地圖，附三件要記住的事與 Q&A，內嵌介紹影片。",
    href: "decks/zotmax-intro/index.html",
    meta: "16 頁",
    external: true,
  },
  {
    topic: "Zotero",
    title: "Zotero 外掛｜ZotMax 完整安裝指南",
    kind: "資源",
    description: "從沒用過 Zotero、Obsidian、Notion 也能照著做：安裝、設定精靈、AI 選擇到第一次同步，每一步都有截圖和打勾進度。",
    href: "decks/zotmax-guide/index.html",
    meta: "約 15 分鐘",
    external: true,
  },
  {
    topic: "Obsidian",
    title: "Obsidian 新手上路｜介紹影片",
    kind: "影片",
    description: "下載、建立儲存庫、寫第一則文獻筆記，用 [[ ]] 連結概念並打開關聯圖。",
    href: "decks/obsidian-starter/video.mp4",
    meta: "1 分 24 秒",
    external: true,
  },
  {
    topic: "Obsidian",
    title: "Obsidian 新手上路｜簡報",
    kind: "簡報",
    description: "文獻筆記範本、真實介面截圖、搭配 Claude 起草的指令與現場練習。",
    href: "decks/obsidian-starter/index.html",
    meta: "14 頁",
    external: true,
  },
  {
    topic: "Obsidian",
    title: "延伸｜Markdown 入門",
    kind: "影片",
    description: "為什麼 AI 時代最好用的是 Markdown，以及標題、粗體、清單、連結、引用、表格的寫法。",
    href: "decks/markdown-starter/video.mp4",
    meta: "1 分 27 秒",
    external: true,
  },
  {
    topic: "Obsidian",
    title: "延伸｜Markdown 入門簡報",
    kind: "簡報",
    description: "原文與排版對照的語法示範、Word 與 Markdown 比較、結構化提問範本與語法小抄。",
    href: "decks/markdown-starter/index.html",
    meta: "13 頁",
    external: true,
  },
  {
    topic: "Notion",
    title: "Notion 新手上路｜介紹影片",
    kind: "影片",
    description: "註冊、用斜線指令建資料庫，把五篇真實論文收成表格與閱讀看板。",
    href: "decks/notion-starter/video.mp4",
    meta: "1 分 25 秒",
    external: true,
  },
  {
    topic: "Notion",
    title: "Notion 新手上路｜簡報",
    kind: "簡報",
    description: "欄位怎麼設計、看板怎麼用、單篇讀書筆記範本與三件要記住的事。",
    href: "decks/notion-starter/index.html",
    meta: "14 頁",
    external: true,
  },
  {
    topic: "Notion",
    title: "延伸｜OGSM × 甘特圖管論文",
    kind: "影片",
    description: "一頁論文中心：用 OGSM 把論文拆成十個里程碑，甘特圖排到這一週，週報和老師對齊。畫面為示範資料。",
    href: "decks/thesis-ogsm/video.mp4",
    meta: "1 分 57 秒",
    external: true,
  },
  {
    topic: "Notion",
    title: "延伸｜OGSM × 甘特圖管論文簡報",
    kind: "簡報",
    description: "寫好一句話的 O、十個里程碑與衡量指標、IRB 階段的甘特圖範例、每週節奏、三件事與 Q&A，內嵌介紹影片。",
    href: "decks/thesis-ogsm/index.html",
    meta: "15 頁",
    external: true,
  },
  {
    topic: "Notion",
    title: "延伸｜從零建一套論文管理系統",
    kind: "影片",
    description: "先導覽研究室平台首頁的設計邏輯與各區功能，再用七步驟從零建好共用中心：關聯圖、資料庫、自動回寫、成員範本、甘特圖、儀表板、權限與節奏。畫面為示範資料。",
    href: "decks/lab-system/video.mp4",
    meta: "3 分 51 秒",
    external: true,
  },
  {
    topic: "Notion",
    title: "延伸｜從零建一套論文管理系統簡報",
    kind: "簡報",
    description: "平台首頁與四個管理區、學習專區、三個設計邏輯，七步驟建置（關聯圖到權限）、上線檢查清單、常見問題與三件事，內嵌介紹影片。",
    href: "decks/lab-system/index.html",
    meta: "18 頁",
    external: true,
  },
];
