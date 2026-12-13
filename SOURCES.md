# 资料、口径和改动

整理于 2026 年 12 月 13 日。按分类、证据和编辑判断分层。

## 原始职业资料

* [ILOSTAT ISCO-08](https://ilostat.ilo.org/methods/concepts-and-definitions/classification-occupation/) 提供十个大类、43 个次大类、130 个小类、436 个单元组的统计依据。本站列十个大类和各自单元组数，未把 436 组冒充 436 个中文岗位。中文简写、岗位映射为编辑解释。
* [欧盟 ESCO](https://esco.ec.europa.eu/en/classification/occupation) 供多语言职称与能力关联查阅。未批量导入该库。[中国职业标准系统入口](https://www.osta.org.cn/index/)供核对当地用语。[BLS](https://www.bls.gov/ooh/)、[英国](https://nationalcareers.service.gov.uk/explore-careers)、[日本](https://shigoto.mhlw.go.jp/User/)、[澳大利亚](https://www.jobsandskills.gov.au/jobs-and-skills-atlas/occupation-osca)等按各自地区使用。第三方薪酬、招聘与作品样例的可靠性有差异。
* This site includes information from the [O*NET® 31.0 Database](https://www.onetcenter.org/database.html) by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). O*NET® is a trademark of USDOL/ETA. These adaptations have not been approved, endorsed, or tested by USDOL/ETA. [License and exceptions](https://www.onetcenter.org/license_db.html).
* [Occupation Data](https://www.onetcenter.org/dl_files/database/db_31_0_json/occupation_data.json) 取 1,016 行代码和英文名称。[Essential Skills](https://www.onetcenter.org/dl_files/database/db_31_0_json/essential_skills.json) 仅保留 scale_id 为 IM、recommend_suppress 为 N 的 9,100 条记录，按代码关联。910 个职业各有 10 项，其余 106 个不填分。保留源表重要性值，分数降序，同分按源顺序，检索能力时用前三项。日期取首项更新月份。重要性为 1 到 5 分，见[原始量表](https://www.onetonline.org/help/online/scales)。中文标签和相近职业指向由本站添加，无官方一一对应关系。

## 编辑方法

35 个岗位族、16 类能力原子、14 种付费结果与 9 问均是本站分析框架。示例来自职业职责的人工归纳与 AI 辅助起草。练习中的参与人数和目标是建议方案。每题自报 0、1、2 分，按 0 至 6、7 至 10、11 至 14、15 至 18 分给出不同提示。未经真实薪酬或录用数据校准。

座舱作品的通用参照包括 [Google Design for Driving](https://developers.google.com/cars/design) 和 [Rivian 设计岗位样例](https://careers.rivian.com/careers-home/jobs/29990?gh_src=Watershed+job+board&lang=en-us)。后者强调跨端系统、工程协作、原型测试和作品集，岗位会下线。停车调温 S1 是独立虚构练习，未做实车或驾驶安全验证。

## 工具与设计参考

[检索原榜与采用判断](BENCHMARKS.md) 记录职业、组件、动效及智能体项目。检索当日的 Star 只用于筛选与同分排序。工作台按业务 40、本地与远程 30、追踪恢复 20、维护许可 10 进行编辑判断。业务看岗位材料、交付结构、证据审阅和返工，协同看端点可替换、任务分配及交接，恢复看运行轨迹、保存、重启和重复控制。维护看最近提交与许可清晰度。许可未识别不表示可随意再分发。

前三项的局部实测使用 LangGraph 1.3.3、pydantic-ai-slim 2.81.0、openai-agents 0.27.0。对同一虚构练习，测试本地模型起稿、程序交接、审核发送前注入超时、模拟退回。仅 LangGraph 使用自身 SQLite 检查点，另两项使用试验脚本存档。相同的二稿共用了一次独立远程校对。官方界面与源码版本并非本机安装版本。演示是纯前端状态回放。未验证真实用户、雇主效果、供应商计费或请求发送后的重复写入保障。

界面为独立实现，参考 [Apple Mac](https://www.apple.com.cn/mac/)、[Radix Dialog](https://www.radix-ui.com/primitives/docs/components/dialog) 和 [Motion 可访问性](https://motion.dev/docs/react-accessibility)。日夜地球和职业图形为本项目 AI 辅助生成，装饰性，不能视为统计地图。蓝色指南针为本项目绘制。内置 [Lucide](https://github.com/lucide-icons/lucide) 0.468.0 图标路径，许可见 [assets/LICENSE-lucide.txt](assets/LICENSE-lucide.txt)。未复制参考网站的代码或品牌素材。
