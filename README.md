# resume-craft · 简历工坊

**简体中文** | [English](./README.en.md)

一个通用的 Agent Skill：将任意静态简历（PDF、纯文本、Markdown 或 Word）一键构建为基于 **React + Vite + Tailwind CSS v4 + Anime.js + Framer Motion** 的 **6 页全屏交互式在线简历网站**。

![Resume Craft 交互演示](./assets/demo-walkthrough.gif)

## 核心特性

- **6 页全屏幻灯片交互**：支持键盘 `←` / `→` 翻页、移动端触屏滑动切页，以及内置 **中文 / EN 双语实时切换**
- **6 套精选浅色预设 + 实时交互选色**：生成前先根据候选人职业推荐最匹配的一套，并支持实时切换或自定义配色
- **双层景深流动 Canvas 背景**：不限于单一行业，自动根据候选人职业切换背景飘落词条（代码片段、设计规范、金融指标、科研术语或合规法条），并自动适配 `prefers-reduced-motion`
- **3D 动效与数据可视化**：鼠标跟随 3D 倾斜卡片（`TiltCard`）、动态柱状图、弹性展开 6 轴 SVG 雷达图
- **隐私优先的联系方式**：页面默认不直接暴露手机号与邮箱原文，点击按钮即一键复制并弹出提示
- **单页 A4 简历 / PDF 导出**：第 1 页和第 6 页均提供单页直观简历弹窗，内置 `@media print` 打印样式支持一键导出 A4 PDF
- **AI 爬虫友好**：自动生成 `public/llms.txt` 与 `index.html` 中的 Schema.org 结构化元数据

## 6 套配色预设

| 编号 | 预设名称 | 画布底色 | 核心强调色 | 最适用人群 |
| :-- | :-- | :-- | :-- | :-- |
| A | 新粗野瑞士科技风（Neo-Brutalist Swiss Tech） | `#f4f6f9` | 钴蓝 `#1d4ed8` + 电光青 `#06b6d4` | 软件工程师、AI 原生开发者、技术产品 |
| B | 高管毛玻璃（Executive Glassmorphism） | `#F4F6F9` | 行政深蓝 `#1E3A8A → #2563EB` | 企业高管、金融、咨询、企业法务 |
| C | 暖纸编辑风（Warm Editorial Paper） | `#faf9f5` | 陶土橙 `#d97757 → #c96442` | 产品设计师、内容创作者、AI 研究员、战略 |
| D | 亚麻森林植物风（Linen & Forest Botanical） | `#f3f4f1` | 森林墨绿 `#065f46 → #047857` | ESG、合规、医疗生物、建筑 |
| E | 瑞士信号红（Swiss International Signal） | `#f7f7f5` | 信号红 `#dc2626` | 建筑师、工业设计师、创意总监、诉讼律师 |
| F | 静奢单色（Quiet Luxury Monochrome） | `#F9F8F3` | 深酒红 `#5B1E31` | 奢侈品、艺术指导、VC/PE、精品顾问 |

同样支持自定义配色，具体规范见 [references/style-presets.md](./references/style-presets.md)。

## 全行业自适应表现

`resume-craft` 面向全行业求职者，会自动根据简历内容调整**背景流动 Canvas 词条、柱状/雷达维度与页面隐喻**：

| 行业方向 | 背景飘落词条示例 | 核心板块表现形式 |
| :-- | :-- | :-- |
| 研发 / AI / 数据 | `async/await`、`O(log n)`、`CI/CD`、`SQL` | 架构项目卡、技术栈雷达、GitHub / Demo 入口 |
| 产品 / 设计 / 创意 | `8pt Grid`、`Design System`、`UX Flow` | 案例拆解卡、增长漏斗指标、视觉规范矩阵 |
| 金融 / 咨询 / 管理 | `ARR`、`EBITDA`、`M&A`、`CAGR`、`GTM` | 交易/业绩柱状图、横向高管履历步进器 |
| 医疗 / 生物 / 科研 | `Clinical Trial`、`Peer-Reviewed`、`GMP` | 课题/管线里程碑、论文与专利清单 |
| 法律 / 合规 | `Governance`、`Compliance`、`Contract Audit` | 卷宗式时间轴、风险治理与交易结构卡片 |
| 建筑 / 运营 / 教育等 | 直接从简历提炼 12–18 个行业原生关键词 | 结合代表项目与量化成果动态匹配图标与图表 |

![6 套配色预设总览](./assets/presets-gallery.png)

<details>
<summary>查看单套预设高清预览图（A–F）</summary>

| 预设 A · 新粗野瑞士科技风 | 预设 B · 高管毛玻璃 |
| :---: | :---: |
| ![Preset A](./assets/preset-a.png) | ![Preset B](./assets/preset-b.png) |

| 预设 C · 暖纸编辑风 | 预设 D · 亚麻森林风 |
| :---: | :---: |
| ![Preset C](./assets/preset-c.png) | ![Preset D](./assets/preset-d.png) |

| 预设 E · 瑞士信号红 | 预设 F · 静奢单色风 |
| :---: | :---: |
| ![Preset E](./assets/preset-e.png) | ![Preset F](./assets/preset-f.png) |

</details>

## 安装方式

将本仓库克隆或复制到你的 Agent 技能目录中：

| Agent 工具 | 安装路径 |
| :-- | :-- |
| Antigravity | `~/.agents/skills/resume-craft/` |
| Claude Code | `~/.claude/skills/resume-craft/` |
| Codex | `~/.codex/skills/resume-craft/` |
| OpenCode | `~/.config/opencode/skills/resume-craft/` |
| 项目级工作区（Cursor 等） | `<project>/.agents/skills/resume-craft/` |

```bash
git clone https://github.com/shiroidaoqi/resume-craft.git ~/.agents/skills/resume-craft
```

## 使用方法

把简历（文本、PDF 或 Word 路径）发给 Agent，并告诉它：

> 用 resume-craft 把我这份简历 `./resume.pdf` 做成一个在线交互简历网站。

Agent 会先提取简历信息，并在开工前向你确认**配色预设**、**语言版本**与**背景流动内容**，随后自动完成搭建、生产构建及浏览器验证。

## 一键上线部署

生成的项目是标准 Vite 静态站点，执行 `npm run build` 即可输出 `dist/` 目录：

**Vercel**
```text
1. 在 vercel.com/new 导入仓库（Framework 选择 Vite）
2. Build Command 填写 npm run build
3. Output Directory 填写 dist，点击 Deploy 即可上线
```

**Cloudflare Pages**
```text
1. 进入 Workers & Pages -> Create -> Pages，连接 Git 仓库
2. Build command 填写 npm run build
3. Build output directory 填写 dist，保存并部署
```

**GitHub Pages**
```text
1. 若为项目主页 (user.github.io/<repo>/)，先在 vite.config.ts 中设置 base: '/<repo>/'
2. 运行 npm run build 并将 dist/ 发布至 gh-pages 分支或配置 GitHub Actions
3. 在仓库 Settings -> Pages 中选择对应发布源即可（个人主页 <user>.github.io 保持 base: '/'）
```

## 目录结构

```text
resume-craft/
├── SKILL.md                      # Skill 核心指令与工作流
├── README.md                     # 简体中文说明文档
├── README.en.md                  # English documentation
├── LICENSE                       # MIT 开源协议
├── assets/                       # 脱敏配色预设预览图与交互演示 GIF
├── resources/
│   ├── resume.schema.ts          # 脱敏双语简历数据结构模板
│   ├── TiltCard.tsx              # 3D 鼠标倾斜卡片组件模板
│   └── FlowingCanvas.tsx         # 双层景深流动文字 Canvas 模板
└── references/
    ├── style-presets.md          # 6 套预设配色与自定义护栏
    └── animation-checklist.md    # 动效规范、移动端适配与避坑清单
```

## 开源协议

MIT License
