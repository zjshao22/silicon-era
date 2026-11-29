# 硅基纪元 · Silicon Era v3

真实历史驱动的每日决策模拟器。开局 2026-11-12（英伟达官方公告日），每次确认只推进一个日历日。真实档案截至 2026-11-30，之后逐日进入虚构模拟；可选3天/7天快进，逐日自动结算并记录日志。历史新闻不提前展示，空白日期明确标注；所有内部情境与数值均虚构。

## 更新内容
修改 data/timeline.js 的新闻记录、data/simulator.js 的 END（新日期必须先核对来源；没有重大新闻可标为空白）。保持 VERSION=3，END 是历史档案截止日期而非游戏终点；旧存档自动解除旧结束标记。勿改动历史日志。旧版存档保留在原本地键及 Git 历史，不自动覆盖。

## 商业验证
GitHub Pages 只托管静态网页。全站数据需 GA4：在 https://analytics.google.com/ 创建 GA4 网页数据流，网站 https://zjshao22.github.io/silicon-era/ ，将 G- 开头的 Measurement ID 写入 data/analytics.js。没有配置时不发送任何分析请求。用户明确同意匿名统计后才加载 Google 标签。拒绝不影响游玩。运营者打开 ?dev=1 或在隐私设置开启本机测试排除；每个浏览器/设备分别设置。开启前的历史统计无法补回。GA4 用户数是估计的浏览器/设备用户而非实名人数；脚本屏蔽及拒绝统计会漏计。

自定义事件：game_start、game_resume、game_view（同意时若已在游戏）、day_complete（game_day, choice_type）、fast_forward（days_skipped, game_day）、play_time（active_seconds, game_day，前台且近期交互，30秒批量）。GA4 page_view 使用标准来源归因；不上传游戏存档全文或个人身份。建议注册 game_day、choice_type、game_version 自定义维度，active_seconds 自定义指标；探索中按 game_day 查看漏斗、play_time 求和、来源/回访。实时报告验证非测试设备事件后才可宣称统计已上线。

## 测试
引擎纯函数校验：起始日期、无效选项、逐日推进、跨越真实历史边界、日期新闻匹配、快进逐日结算、状态有效性。页面还需真机交互和 GA4 实时端到端验收。
