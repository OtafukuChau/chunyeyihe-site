---
更新: 2026-12-06
品牌: 春也颐和 TUNE SPRING
定位: 新中式轻养生零食官网设计方案与 AI 审美提示词库
tags: ["春也颐和", "官网设计", "AI提示词", "privacy/private-business"]
privacy: "private-business"
publish: false
---

# 春也颐和 · 官网设计方案、AI 审美提示词与袜子站架构参考

> **当前阶段说明**：现有静态官网已先行推送至 GitHub（`https://github.com/OtafukuChau/chunyeyihe-site`）并部署至 Cloudflare（`https://chunyeyihe-site.otafuku2599.workers.dev`）。本方案整合 Obsidian 品牌定位、AI 设计审美站提示词与「袜子站（`socks-site`）」工程架构作为二期升级蓝图，**暂不执行袜子站架构重构**。

---

## 一、品牌定位与内容口径（整合自 Obsidian）

1. **品类定位**：新中式轻养生零食（把传统东方滋补食材放进年轻人的日常，年轻、简约、轻奢但不疏离）。
2. **两句核心公开表达**：
   - 产品作用：**「把中式食材做成随手可享的小食。」**
   - 生活意义：**「再忙，也给自己留一点好好过日子的时间。」**
3. **双产品矩阵与核实数据**：
   - **东阿阿胶糕**：5g × 40 块（200g），阿胶添加量 ≥27%，0 蔗糖添加（营养表标示糖 17.1g/100g，即单块约 0.86g、约 22 千卡），参考价 69 元（约 1.73 元/块）。酒红长礼盒 + 米白腰封 + 40 枚独立小袋，主打日常茶桌分食与体面礼赠。
   - **阿胶富铁软糖**：180g（约 60 粒，每粒约 3g），每粒标示含铁 3.6mg（约占标签参考值 24%），参考价 19.9 元（约 0.33 元/粒）。白粉纸盒 + 透明旋盖瓶，主打工位/玄关随手咀嚼。
4. **合规与真实性红线**：
   - 严守普通食品边界，禁用「补血、贫血、治疗、孕妇专用」等医疗/特膳用语；
   - 统一透明换算口径（先每百克对齐，再换算到手里一块/一粒）；
   - 艺术场景图与实物原拍图明确区分，配料与营养表以现行完整实物标签为准。

---

## 二、AI 设计审美站精选提示词库（新中式养生轻零食）

参考审美站：`Godly.website`（版面节奏与微交互）、`Minimal.gallery` & `A1.gallery`（极简留白与网格秩序）、`SiteInspire`（报刊杂志感排版）、`DesignPrompts.dev`（反 AI 塑料感约束规范）、`21st.dev` & `Aura.build`（现代前端组件与视觉落位）。

### 视觉基调约束（反「AI 模板味」清单）
- **禁用**：霓虹紫蓝渐变、厚重模糊投影卡片、千篇一律的 Bento 圆角大胶囊、弹跳卡通动效、廉价大红大金老字号堆砌。
- **坚持**：宣纸留白（`#F7F3EC`）、窑变酒红（`#3A151B` / `#8B2635`）、暖洞石/亚麻（`#E8DEC8`）、雾青绿（`#5B6B5C`）、1px 极细报刊分割线、高对比现代宋体（标题/竖排点缀）+ 极简无衬线体（数据与正文）。

### 提示词 A（主推）：东方静奢杂志风 · Quiet Oriental Editorial
> 适用于品牌官网首页与双产品主叙事页，直接用于 v0 / Lovable / Claude / Cursor / Antigravity。

```text
Role & Vibe:
You are an elite digital art director specializing in Quiet Luxury, modern Oriental minimalism, and editorial brand flagships (inspired by Godly.website, Minimal.gallery, and Aesop/Tea-house print monographs). Design a refined web flagship for "TUNE SPRING 春也颐和", a Neo-Chinese light wellness snack brand (Ejiao Cake & Iron-Rich Soft Candy). Strictly avoid generic AI SaaS aesthetics (no neon gradients, no heavy drop shadows, no generic rounded SaaS cards).

Design System:
- Palette: Warm rice-paper off-white (#F7F3EC) canvas, deep burgundy-espresso (#2B1115) primary ink, muted lacquer crimson (#8B2635) for signature accents, warm travertine (#E5DAC8) secondary surfaces, and dusty celadon (#5B6B5C) for subtle ritual/data tags.
- Typography: High-contrast editorial Serif / Songti (Noto Serif SC / Cormorant Garamond) for large headlines and restrained vertical Chinese title markers; ultra-clean sans-serif (Noto Sans SC / Inter) with generous tracking for specs, nutrition tables, and metadata.
- Layout: Asymmetrical broadsheet editorial grid with crisp 1px hairlines (#1A1412 at 12% opacity), generous negative space (py-28 to py-36), sharp 0–2px image corners, and calm museum-like pacing.
- Motion: Slow, weightless cubic-bezier fades and subtle parallax image drift; zero bouncy effects; respect prefers-reduced-motion.

Sections:
1. Minimal transparent sticky header with centered Chinese/English wordmark and subtle shop link.
2. Asymmetrical split Hero: quiet burgundy vertical editorial rail on left with poetic two-line positioning, full-bleed warm studio product photography on right.
3. Dual-Product Showcase (Ejiao Cake 5g×40 & Iron Gummy 3.6mg/piece) with interactive ingredient/spec breakdown and real macro photography.
4. "Morning Red, Evening Black" (早红晚黑) horizontal ritual timeline + interactive daily cost calculator.
5. Transparent Nutrition Comparison table styled like a Swiss/Japanese archival specimen sheet.
6. Gifting & Corporate Customization lookbook + clean footer colophon.
```

### 提示词 B：轻盈草本数据透明风 · Botanical Archive & Spec Sheet
> 适用于成分透明页、营养换算器与「买前看懂标签」专题页。

```text
Create a Swiss-Japanese archival editorial layout for a Neo-Chinese wellness snack ingredient & nutrition transparency page. Background: warm unbleached cotton (#FAF8F4), ink: charcoal (#1E1A18), accent: muted jujube red (#8E2C36) and sage mist (#627264). Use strict hairline tables (1px solid), tabular numerals for nutrition values (per 100g vs per single 5g piece / 3g gummy), interactive unit toggle, and generous whitespace. Include clear compliance footnotes distinguishing ordinary food nutrition facts from medical claims.
```

### 提示词 C：视觉 KV / 场景摄影生图提示词（搭配实拍产品图参考）
> 适用于品牌官网横幅、小红书封面、短视频首帧的 AI 场景延展。

```text
Editorial commercial still-life photography for a Neo-Chinese light wellness snack brand. Place the burgundy rectangular gift box with cream vertical belly-band ("阿胶糕") and translucent glistening walnut-sesame ejiao slices on a natural travertine stone plinth beside a matte white ceramic teacup. Soft late-afternoon window sunlight casting delicate bamboo or lattice shadows across a warm rice-paper plaster wall. Quiet luxury, Kinfolk meets modern Beijing tea studio, 85mm macro lens, shallow depth of field, warm earthy neutral palette, crisp authentic packaging details, zero clutter, no watermarks.
```

---

## 三、26 张阿胶实拍原图（`阿胶/`）官网落位规划

| 官网版块 | 推荐实拍原图 | 视觉作用 |
|---|---|---|
| 首屏 / 礼盒主视觉 | `DSC_4362.JPG`（横构图礼盒）、`DSC_4499.JPG`（礼盒+小袋+白瓷盘） | 真实质感建立第一信任感 |
| 礼赠与手提袋 | `DSC_4364.JPG`（手提酒红礼袋）、`DSC_4487.JPG`（书房礼袋套装） | 呈现送礼体面感与米白丝带细节 |
| 开盒与 40 袋规格 | `DSC_4495.JPG`、`DSC_4498.JPG`、`DSC_4500.JPG`（整齐 40 小袋） | 直观展示「5g × 40 块」不散乱 |
| 单袋便携特写 | `DSC_4367.JPG`（单袋立拍）、`DSC_4490.JPG`（扇形小袋） | 强化「随手可享小食」定位 |
| 食材切面微距 | `DSC_4376.JPG`、`DSC_4379.JPG`（手拿透光切片）、`DSC_4391.JPG`（叠层） | 展示黑芝麻、核桃仁、红枣枸杞真实料感 |
| 杂志平铺网格 | `DSC_4392.JPG`、`DSC_4394.JPG`（宣纸白底八块平铺） | 极佳的杂志风配料解析背景图 |

---

## 四、袜子站（`socks-site`）架构参考蓝图（暂不执行重构）

当二期正式启动工程化升级时，可直接复用 `D:\项目新规划\01-创业与商业\创业计划\socks-site` 已验证的成熟架构：

| 模块 | 袜子站现有实现 | 春也颐和二期映射方案 |
|---|---|---|
| **前端与构建** | Vite 8 + React 19 + TypeScript + `tools/prerender.mjs` SSR 预渲染 | 同样采用静态预渲染，输出全量 SEO 页面 + `sitemap.xml` + `robots.txt`，继续托管 Cloudflare / 国内 ECS |
| **多路由结构** | 首页 + 品类页 + 单品页 `/p/<slug>` + `/story` + `/returns` | 首页 + `/ejiao-cake` + `/iron-gummy` + `/gift` + `/ritual`（早红晚黑）+ `/transparency`（成分透明）+ `/story` |
| **特色交互器** | `WeekSet` / `SportWeek`（按一周运动配袜子） | 升级为 **「早红晚黑 21 天节律器」** + **「单块/单粒营养与每日花费计算器」** |
| **内容后台** | `admin/server.mjs`（可视化维护 `catalog.json` / `events.json` / 上传图） | 便于运营随时改价、换图、切抖音小店链接、上节气活动，无需改代码 |
| **节气/节日层** | `Seasonal` (`EventLayer` / `EventLogo`) | 适配新中式核心节点：冬至、春节礼盒、女神节、母亲节、中秋主题轻换肤 |
| **电商与支付** | `shop/`（微信支付 + 支付宝，未开启时自动导流淘宝店） | 一期保持导流抖音官方直营店；二期若开通独立商城，直接启用同套 `shop/` 模块 |
| **双语与可访问性** | `i18n.ts` + `ThemeToggle` + `prefers-reduced-motion` | 保留浅/深双主题（宣纸白 / 窑变暗夜）与中英双语（`TUNE SPRING` 出海/礼赠备用） |
