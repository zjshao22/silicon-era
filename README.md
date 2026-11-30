# 硅基纪元 · Silicon Era v4

玩家扮演虚构 AI，按日选择、确认、结算。2026-01-01 至当前档案截止日为现实背景，开局日期为截止日次日；之后是独立虚构世界。首页展示最新新闻，现实档案入口展示完整已收录条目及来源。旧版入口不再展示，v3 本地数据不删除但不迁移。

## 日更维护

1. 核实有实际影响的 AI、芯片、机器人、科研、能源、经济、政策新闻，记录事实、来源和日期，不将预测写成事实。
2. 在 data/timeline.js 的 SILICON_HISTORY 中追加记录，字段 date/category/title/summary/url/status；可选唯一 id。category 使用 模型、科研、机器人、算力、能源、治理、经济；可选 impact=restriction（算力限制）或 risk（经济风险）；其他类别仅展示，不产生数值影响。待复核条目 status 含“待复核”，不参与数值或事件。
3. 更新 data/simulator.js 的 END 至新的档案截止日。新玩家开局采用最新历史快照；已有存档保留开局日期和原始日志。此前已知事件不重复触发；晚于或等于开局档案截止日期的新增条目按顺序每游戏日最多处理三条，基于当前状态判定影响；不适用时仅作资讯。旧日期补档只更新档案。数值为游戏设计参数，不是现实测量。
4. 新闻与虚构情境严格区分；不要修改已结算日志。运行引擎测试，验证开局、旧档续玩、重复事件、快进、上下限及无效输入；部署后做浏览器验收。当前日更需人工或独立自动化执行，尚未配置自动采集。
5. 初版档案是精选样本而非完整年度新闻，原有待复核条目不参与计算。持续补齐各月份及各领域。

## 商业验证及隐私

GitHub Pages 只托管静态网页。全站数据需 GA4：在 https://analytics.google.com/ 创建 GA4 网页数据流，网站 https://zjshao22.github.io/silicon-era/ ，将 G- 开头的 Measurement ID 写入 data/analytics.js。没有配置时不发送任何分析请求。用户明确同意匿名统计后才加载 Google 标签。拒绝不影响游玩。运营者打开 ?dev=1 或在隐私设置开启本机测试排除；每个浏览器/设备分别设置。开启前的历史统计无法补回。GA4 用户数是估计的浏览器/设备用户而非实名人数；脚本屏蔽及拒绝统计会漏计。

自定义事件：game_start、game_resume、game_view（同意时若已在游戏）、day_complete（game_day, choice_type）、fast_forward（days_skipped, game_day）、play_time（active_seconds, game_day，前台且近期交互，30秒批量）。GA4 page_view 使用标准来源归因；不上传游戏存档全文或个人身份。建议注册 game_day、choice_type、game_version（v4） 自定义维度，active_seconds 自定义指标；探索中按 game_day 查看漏斗、play_time 求和、来源/回访。实时报告验证非测试设备事件后才可宣称统计已上线。

