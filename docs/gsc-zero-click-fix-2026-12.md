# GSC 7 日数据：高曝光零点击页面的修复（2026-12-19）

数据来源：GSC「排名靠前的网页」，2026-12-12 → 2026-12-18（7 天）。

| 页面 | 点击 | 展示 | CTR |
|---|---:|---:|---:|
| health.senopigeon.com/en/diseases/ | 0 | 6,114 | 0.00% |
| research.senopigeon.com/en/research/homing/ | 0 | 205 | 0.00% |
| 其余 8 页 | 8 | 42 | 19.0% |
| 合计 | 8 | 6,361 | 0.13% |

判断：0 / 6,114 的 CTR 说明这 6,114 次展示绝大部分发生在第 2–5 页（平均排名约 15–50 的长尾 query），
瓶颈是排名深度与意图匹配，不是 title 文案。修复顺序：先给索引页补"可被摘取"的对照内容与 FAQ，
再打通内部链接（英文页一律链到子站 /en/ 页面），最后重构 homing 研究页。

## 已做的修改

### health.pigeongene — `docs/en/diseases/index.md`（commit 44c98c3）

- title：`Pigeon Health Problems: 12 Common Diseases & Tests` → `…: 12 Common Diseases, Signs & Tests`
- description 改为 155 字符，加入 viral / bacterial / fungal / parasitic 与 which test
- 新增首段 **Short answer**（答案前置）
- 新增 **The 12 pigeon diseases at a glance** 表：Pathogen｜Group｜Main signs｜Sample｜Test（12 行）
- 原 `Start with the sign, not the pathogen name` → `Pigeon diseases by symptom`（避开与主站 pillar 的 H2 撞句）
- 删除重复的分组小表（Pathogen｜English｜Test method），内容合并进总表
- FAQ 6 → **10**（新增 how many / most common / carrier without signs / twisted neck），
  frontmatter `faq` 与可见 FAQ 文案一致，FAQPage 10 题
- 新增 `Last reviewed: 19 December 2026 by the Senopigeon Tech Team` + evidence-grading 链接
- 正文 1,703 → 2,326 词

### senopigeon — 主站（commit f122f00、c6b8280）

- `/en/pigeon-health-problems/` 的 H2 `Start with the sign, not the disease name` →
  `Sick pigeon symptoms, sign by sign`（与子站 H2 不再撞句）
- 修正 7 篇英文博客 + `/en/pathogens/[slug]` 里 **14 条**指向子站「中文 URL」的链接 → `/en/...`
- Footer 三个子站链接按语言分流（en → `/en/`，zh → 根）
- `/en/knowledge/` 的 Health / Research 卡片改为 `/en/`
- `/en/sampling/` 增加一条指向 `/en/diseases/` 的内链（锚文本 pigeon disease index）

### research.pigeongene — `docs/en/research/homing.md`（commit bdb4ea5）

- 535 → 946 词（含表格）
- 新增 **What homing research has to explain**（初始定向 / 航路维持 / 归巢识别）
- 新增 **Candidate navigation mechanisms** 表：机制｜能提供什么｜怎么研究
  （磁罗盘、太阳罗盘+生物钟、气味、地标、次声）
- 新增 **What the evidence does not support**（无单一 homing gene、无预测性 DNA 检测等）
- 新增 3 条相关文献链接、证据分级链接
- 页尾链接从 `/zhishi/` 改为 `/en/knowledge/`

## 待验证（2–4 周后看）

- `health.senopigeon.com/en/diseases/` 的**平均排名**与 CTR
- `research.senopigeon.com/en/research/homing/` 的平均排名
- 若平均排名仍 > 20：下一步是外链/被引用，而不是继续加字

## 2026-12-19 追加：回查 + 编辑观点 + 情景推演

按 `simulation-evaluation-writing` 的「嵌入既有站点」规则补了两节（每页 1 节 Desk simulation + 1 节 Our view）：

- `health.pigeongene` commit `b698905`：`/en/diseases/` 加
  **Desk simulation: how many birds does a loft need to test?**
  （P = 1 − (1 − p)^k；参数表 + 敏感性 + 局限）与 **Our view**（立场 / 披露 / 反例）。
- `research.pigeongene` commit `c554457`：`/en/research/homing/` 加
  **Desk simulation: how fast does selection move homing ability?**
  （R = h²·i·σ，i 取 1.27 / 1.76 / 2.06）与 **Our view**。

### 推演给出的结论

- 疾病索引：60 只鸽、5% 带菌时，随机抽 10 只「至少检出 1 只」的概率 40.1%；要 95% 把握需 59 只。
  → 小样本阴性不能当「鸽舍清干净了」；查个体就测病鸟，查群体就得测大比例或反复测。
- homing：即使按宽厚的 h² = 0.2、选前 10%（i = 1.76），一代只移动 0.35 σ；5 代约 1.76 σ。
  → 选择有效但慢，单基因检测不可能替代系谱 + 赛绩。

### 回查结果

- 12 行「at a glance」表的 Sample / Test 与 12 个病害页 `Diagnosis and testing` 逐行对齐（12/12）。
- 7 病毒 + 3 细菌 + 1 真菌 + 1 寄生虫 = 12；FAQ schema 10 题与可见 FAQ 一致。
- 推演数字用 `statistics.NormalDist` 与 `math.log` 复算，与正文一致。
