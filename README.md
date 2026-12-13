# 职图 Atlas · 全球职业能力地图

[直接使用](https://wulinjun007.github.io/career-skill-atlas/) · [能力图谱](https://wulinjun007.github.io/career-skill-atlas/#map) · [AI 工作台](https://wulinjun007.github.io/career-skill-atlas/#lab/reject) · [数据与引用](SOURCES.md)

在首页搜「车载交互」，打开 HMI 交互设计师，比较企业要的结果与作品练习。下载任务书后，把雇主要求、设计假设、实际观察和个人贡献分开填。不同职责可能共用一个头衔，请再核对岗位原文。

## 使用与维护

双击 index.html，或在本目录执行 `python3 -m http.server 8000 --bind 127.0.0.1` 后打开 http://127.0.0.1:8000/ 。无构建步骤，GitHub Pages 直接发布 main 根目录。移动端使用菜单导航。

| 文件 | 用途 |
|---|---|
| index.html、styles.css、app.js | 中文单页界面、哈希路由、搜索和比较、九问报告 |
| catalog.js、roles.js | 分类、能力、付费结果、查询入口、练习和 132 个中文岗位示例 |
| index-data.js | O*NET® 31.0 英文职业索引和可用的基础技能重要性数据 |
| research.js | 固定日期的职业 GitHub 原榜与适用性 |
| workflows.js、lab.js | 工作台对照、原始出处、三条可逐步查看的模拟路径 |
| assets/ | 本地图像、矢量图标和 Lucide 许可 |
| tools/check.cjs | 可选检查，在仓库目录执行 `node tools/check.cjs` |

职业筛选条件取交集，名称完全匹配优先。英文短词按独立缩写查找。相近的美国职业代码是人工参考。九问每项 0 到 2 分，全部答完可导出记录。收藏、主题和显示模式存在浏览器本机，文件方式打开时持久性取决于浏览器。清理网站数据会丢失收藏。答案只留在当前页面内存。

公开版不需要密钥，不收集简历，不自动投递，不连接模型。外部平台可能要求登录，访问招聘搜索链接会将所选岗位名传给对方。GitHub Pages 提供静态托管。此库未收录全球每一种岗位，也不提供实时招聘、工资或资质判断。

## 安全扩充

原有岗位顺序用于本地收藏，追加新行时保留已有顺序。岗位族、能力、结果从 1 起，ISCO 大类从 0 到 9。检查英文代码、空结果、缺评分、深浅主题和反复打开对话框。更换官方数据时先核对许可与字段，更新 SOURCES.md、计数和断言，避免把空评分补成 0。
