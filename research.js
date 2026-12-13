// 2026-12-13, GitHub Search API. Stars are recorded snapshots, not quality scores.
const benchmarkUrl = "https://api.github.com/search/repositories?q=%22career%20ladder%22%20OR%20%22career%20framework%22%20OR%20%22job%20skills%22%20OR%20%22job%20titles%22%20OR%20%22occupational%20classification%22%20in%3Adescription%20fork%3Afalse%20archived%3Afalse&sort=stars&order=desc&per_page=20";
const relatedRepos = [
  ["sdras/career-ladders",830,"把抽象的职级要求写成可观察的行为。来自单一组织，不能据此给职业定价。",true,"岗位级别与责任"],
  ["AnasAito/SkillNER",217,"用词典从职位描述里提取技能。英文样例适合研究匹配与去重，中文仍需独立验证。",true,"技能提取"],
  ["gopiashokan/AI-Resume-Analyzer-and-LinkedIn-Scraper-using-Generative-AI",211,"简历摘要和岗位建议的交互参考。涉及个人资料与外部服务，本站不接入。",false,"简历分析"],
  ["egytech-fyi/egytech-fyi",153,"地区行业调查的展示参考。样本有地域限制，不外推至全球。",false,"地区调查"],
  ["johnpcarty/Thesaurus-of-Job-Titles",142,"区分职位词典与检索别名，适合研究同义词召回。美国称谓要结合中文语境。",true,"岗位同义词"],
  ["bullgit/bullshit-job-titles",117,"戏仿职称集合，和正式职业定义无关。仅保留原榜记录。",false,"趣味内容"],
  ["urbanairship/techladder",114,"工程岗位职责与层级样例，可对照职级变化中的责任范围。",false,"工程团队职级"],
  ["fluquid/find_job_titles",86,"从文本里定位职称的工具，适合研究多词职位名的识别。",false,"职称识别"],
  ["jneidel/job-titles",80,"职称规范化数据项目。可参考去重方式，未导入其词表。",false,"职称规范化"],
  ["janpeuker/awesome-tech-roles",64,"按产品、运营和售前售后职责区分相近头衔，适用范围以技术组织为主。",true,"技术岗位职责"],
  ["egytech-fyi/egytech-fyi-api",59,"地区调查的接口设计参考。与第 4 项属于同一产品，不算独立调查。",false,"地区调查接口"],
  ["ShelvanLee/XFEM",59,"有限元计算项目，由描述中的词组误命中，排除出职业参考。",false,"无关命中"],
  ["rootstrap/ai-job-title-area-classification",47,"比较多种职称分类方法，可用于理解标题映射时的歧义。",false,"岗位分类"],
  ["eddiepease/career_path_recommendation",43,"职业路径推荐研究。依赖特定训练样本，不能代表个人未来选择。",false,"路径推荐"],
  ["bank-of-england/occupationcoder",37,"用职位名称、描述与行业共同匹配英国 SOC 2010。可参考方法，不能直接当作 ISCO 映射。",true,"标准职业编码"],
  ["AhmedAbdelgelel/jobscraper",37,"招聘聚合工具。仅供了解职位检索场景，本站不采集招聘网站数据。",false,"岗位聚合"],
  ["templatesgrokbot/templatesgrokbot.com",33,"通用模板目录包含职业关键词，与职业分类关系较弱。",false,"模板目录"],
  ["AkilaS8/Searching-ListView-Flutter",31,"移动端列表即时检索示例，仅适合参考界面交互。",false,"列表交互"],
  ["jensjorisdecorte/JobBERT-evaluation-dataset",28,"用于检验职位名称归一化的数据集，可参考别名检索的测试思路。",false,"归一化测试"],
  ["Nur-Alam39/job-portal",27,"职位浏览与收藏交互参考，本站只在浏览器本地保存收藏。",false,"求职网站"]
];
