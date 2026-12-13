# GitHub 检索快照与取舍

2026 年 12 月 13 日，GitHub Search API，按 Star 降序。原榜保留噪声、同产品和无关命中。排名代表特定查询的关注度。逐项初筛依据项目描述，重点项目再读原件。下方实时链接返回结果可能变化。

## 职业岗位与能力

[4,454 项命中，取前 20](https://api.github.com/search/repositories?q=%22career%20ladder%22%20OR%20%22career%20framework%22%20OR%20%22job%20skills%22%20OR%20%22job%20titles%22%20OR%20%22occupational%20classification%22%20in%3Adescription%20fork%3Afalse%20archived%3Afalse&sort=stars&order=desc&per_page=20)

`"career ladder" OR "career framework" OR "job skills" OR "job titles" OR "occupational classification" in:description fork:false archived:false`



|序|仓库|Star|取舍|
|---:|---|---:|---|
|1|[sdras/career-ladders](https://github.com/sdras/career-ladders)|830|把抽象的职级要求写成可观察的行为。来自单一组织，不能据此给职业定价。|
|2|[AnasAito/SkillNER](https://github.com/AnasAito/SkillNER)|217|用词典从职位描述里提取技能。英文样例适合研究匹配与去重，中文仍需独立验证。|
|3|[gopiashokan/AI-Resume-Analyzer-and-LinkedIn-Scraper-using-Generative-AI](https://github.com/gopiashokan/AI-Resume-Analyzer-and-LinkedIn-Scraper-using-Generative-AI)|211|简历摘要和岗位建议的交互参考。涉及个人资料与外部服务，本站不接入。|
|4|[egytech-fyi/egytech-fyi](https://github.com/egytech-fyi/egytech-fyi)|153|地区行业调查的展示参考。样本有地域限制，不外推至全球。|
|5|[johnpcarty/Thesaurus-of-Job-Titles](https://github.com/johnpcarty/Thesaurus-of-Job-Titles)|142|区分职位词典与检索别名，适合研究同义词召回。美国称谓要结合中文语境。|
|6|[bullgit/bullshit-job-titles](https://github.com/bullgit/bullshit-job-titles)|117|戏仿职称集合，和正式职业定义无关。仅保留原榜记录。|
|7|[urbanairship/techladder](https://github.com/urbanairship/techladder)|114|工程岗位职责与层级样例，可对照职级变化中的责任范围。|
|8|[fluquid/find_job_titles](https://github.com/fluquid/find_job_titles)|86|从文本里定位职称的工具，适合研究多词职位名的识别。|
|9|[jneidel/job-titles](https://github.com/jneidel/job-titles)|80|职称规范化数据项目。可参考去重方式，未导入其词表。|
|10|[janpeuker/awesome-tech-roles](https://github.com/janpeuker/awesome-tech-roles)|64|按产品、运营和售前售后职责区分相近头衔，适用范围以技术组织为主。|
|11|[egytech-fyi/egytech-fyi-api](https://github.com/egytech-fyi/egytech-fyi-api)|59|地区调查的接口设计参考。与第 4 项属于同一产品，不算独立调查。|
|12|[ShelvanLee/XFEM](https://github.com/ShelvanLee/XFEM)|59|有限元计算项目，由描述中的词组误命中，排除出职业参考。|
|13|[rootstrap/ai-job-title-area-classification](https://github.com/rootstrap/ai-job-title-area-classification)|47|比较多种职称分类方法，可用于理解标题映射时的歧义。|
|14|[eddiepease/career_path_recommendation](https://github.com/eddiepease/career_path_recommendation)|43|职业路径推荐研究。依赖特定训练样本，不能代表个人未来选择。|
|15|[bank-of-england/occupationcoder](https://github.com/bank-of-england/occupationcoder)|37|用职位名称、描述与行业共同匹配英国 SOC 2010。可参考方法，不能直接当作 ISCO 映射。|
|16|[AhmedAbdelgelel/jobscraper](https://github.com/AhmedAbdelgelel/jobscraper)|37|招聘聚合工具。仅供了解职位检索场景，本站不采集招聘网站数据。|
|17|[templatesgrokbot/templatesgrokbot.com](https://github.com/templatesgrokbot/templatesgrokbot.com)|33|通用模板目录包含职业关键词，与职业分类关系较弱。|
|18|[AkilaS8/Searching-ListView-Flutter](https://github.com/AkilaS8/Searching-ListView-Flutter)|31|移动端列表即时检索示例，仅适合参考界面交互。|
|19|[jensjorisdecorte/JobBERT-evaluation-dataset](https://github.com/jensjorisdecorte/JobBERT-evaluation-dataset)|28|用于检验职位名称归一化的数据集，可参考别名检索的测试思路。|
|20|[Nur-Alam39/job-portal](https://github.com/Nur-Alam39/job-portal)|27|职位浏览与收藏交互参考，本站只在浏览器本地保存收藏。|

## 设计规范、控件和动画

[76,772 项命中，取前 50](https://api.github.com/search/repositories?q=%22design%20system%22%20OR%20%22UI%20components%22%20OR%20%22animation%20library%22%20OR%20%22component%20library%22%20in%3Adescription%20fork%3Afalse%20archived%3Afalse%20is%3Apublic&sort=stars&order=desc&per_page=50)

`"design system" OR "UI components" OR "animation library" OR "component library" in:description fork:false archived:false is:public`



|序|仓库|Star|取舍|
|---:|---|---:|---|
|1|[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)|139863|归纳视觉约束，不移用品牌资产|
|2|[shadcn-ui/ui](https://github.com/shadcn-ui/ui)|130514|拆分可替换控件，按钮有明确状态|
|3|[mui/material-ui](https://github.com/mui/material-ui)|99484|输入框、帮助和错误信息成组|
|4|[storybookjs/storybook](https://github.com/storybookjs/storybook)|91939|分开检查空、加载完成、暗色和窄屏|
|5|[Semantic-Org/Semantic-UI](https://github.com/Semantic-Org/Semantic-UI)|50981|只参考语义命名|
|6|[brillout/awesome-react-components](https://github.com/brillout/awesome-react-components)|49085|目录索引，不引入依赖|
|7|[karanpratapsingh/system-design](https://github.com/karanpratapsingh/system-design)|47375|架构系统设计误命中，排除|
|8|[saadeghi/daisyui](https://github.com/saadeghi/daisyui)|43192|用语义色切换日夜|
|9|[motiondivision/motion](https://github.com/motiondivision/motion)|36345|动效服务状态变化，支持减少动态效果|
|10|[meta/astryx](https://github.com/meta/astryx)|36124|对照设计令牌|
|11|[mantinedev/mantine](https://github.com/mantinedev/mantine)|32104|检索与表单布局|
|12|[google-labs-code/design.md](https://github.com/google-labs-code/design.md)|29952|记录颜色字号和设计理由|
|13|[pmndrs/react-spring](https://github.com/pmndrs/react-spring)|29381|不在搜索结果加入弹跳|
|14|[tailwindlabs/headlessui](https://github.com/tailwindlabs/headlessui)|28863|保留原生控件与键盘操作|
|15|[alexpate/awesome-design-systems](https://github.com/alexpate/awesome-design-systems)|26550|目录仅供扩展|
|16|[Polymer/polymer](https://github.com/Polymer/polymer)|21996|历史组件路线不移植|
|17|[vueComponent/ant-design-vue](https://github.com/vueComponent/ant-design-vue)|21749|参考密集筛选|
|18|[Popmotion/popmotion](https://github.com/Popmotion/popmotion)|20171|小幅转场，不做常驻动效|
|19|[radix-ui/primitives](https://github.com/radix-ui/primitives)|19783|原生 dialog 聚焦、Esc 和焦点回归|
|20|[tusen-ai/naive-ui](https://github.com/tusen-ai/naive-ui)|18645|数据选择器语义|
|21|[material-components/material-components-android](https://github.com/material-components/material-components-android)|17507|Android 维护模式，不移植|
|22|[airyland/vux](https://github.com/airyland/vux)|17440|手机操作区参照|
|23|[mattboldt/typed.js](https://github.com/mattboldt/typed.js)|16279|打字机延迟阅读，排除|
|24|[primefaces/primevue](https://github.com/primefaces/primevue)|14449|多列折叠|
|25|[primer/css](https://github.com/primer/css)|13068|对照代码与来源排版|
|26|[primefaces/primeng](https://github.com/primefaces/primeng)|12487|数据表参照|
|27|[cobusgreyling/loop-engineering](https://github.com/cobusgreyling/loop-engineering)|11914|描述误命中，排除|
|28|[jdan/98.css](https://github.com/jdan/98.css)|11670|复古视觉不符合此次方向|
|29|[mui/base-ui](https://github.com/mui/base-ui)|11629|无样式组件参考|
|30|[wasabeef/recyclerview-animators](https://github.com/wasabeef/recyclerview-animators)|11524|移动列表动效，未采用|
|31|[cosscom/ui](https://github.com/cosscom/ui)|11343|组件交互状态参照|
|32|[DouyinFE/semi-design](https://github.com/DouyinFE/semi-design)|10714|中文控件密度|
|33|[MudBlazor/MudBlazor](https://github.com/MudBlazor/MudBlazor)|10686|非本栈，仅作参考|
|34|[akveo/react-native-ui-kitten](https://github.com/akveo/react-native-ui-kitten)|10670|非原生应用，不移植|
|35|[jnsahaj/tweakcn](https://github.com/jnsahaj/tweakcn)|10640|深浅色成组检查|
|36|[carbon-design-system/carbon](https://github.com/carbon-design-system/carbon)|9691|内容层级与错误状态|
|37|[buefy/buefy](https://github.com/buefy/buefy)|9506|轻量控件参考|
|38|[gabrielbull/react-desktop](https://github.com/gabrielbull/react-desktop)|9467|桌面外观仿真不采用|
|39|[themesberg/flowbite](https://github.com/themesberg/flowbite)|9415|表单间距参照|
|40|[NG-ZORRO/ng-zorro-antd](https://github.com/NG-ZORRO/ng-zorro-antd)|9204|移动筛选核对|
|41|[uber/baseweb](https://github.com/uber/baseweb)|9046|可发现性与键盘操作|
|42|[radix-ui/themes](https://github.com/radix-ui/themes)|8925|语义色边界|
|43|[react-cosmos/react-cosmos](https://github.com/react-cosmos/react-cosmos)|8697|单独验证组件状态|
|44|[primefaces/primereact](https://github.com/primefaces/primereact)|8310|表单布局对照|
|45|[akveo/nebular](https://github.com/akveo/nebular)|8114|非本栈参考|
|46|[nolly-studio/cult-ui](https://github.com/nolly-studio/cult-ui)|8002|避免装饰动画抢焦点|
|47|[rebassjs/rebass](https://github.com/rebassjs/rebass)|7896|响应式尺寸|
|48|[Grouper/FlatUIKit](https://github.com/Grouper/FlatUIKit)|7709|旧 iOS 风格不采用|
|49|[Lona/Lona](https://github.com/Lona/Lona)|7533|检查资源与颜色一致性|
|50|[react95-io/React95](https://github.com/react95-io/React95)|7310|复古外观排除|

## 智能体与工作流

[146,456 项命中，取前 20](https://api.github.com/search/repositories?q=%22multi-agent%22%20OR%20%22agent%20workflow%22%20OR%20%22AI%20workflow%22%20in%3Adescription%20fork%3Afalse%20archived%3Afalse%20is%3Apublic&sort=stars&order=desc&per_page=20)

`"multi-agent" OR "agent workflow" OR "AI workflow" in:description fork:false archived:false is:public`



|序|仓库|Star|取舍|
|---:|---|---:|---|
|1|[langgenius/dify](https://github.com/langgenius/dify)|162954|低代码审批，进入重排|
|2|[harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo)|148998|视频生产为主，排除|
|3|[opendatalab/MinerU](https://github.com/opendatalab/MinerU)|85138|可作原件解析前置|
|4|[ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills)|81555|技能目录，非独立可运行工作台|
|5|[FoundationAgents/MetaGPT](https://github.com/FoundationAgents/MetaGPT)|71633|软件团队模板，岗位交付较远|
|6|[zhayujie/CowAgent](https://github.com/zhayujie/CowAgent)|48329|个人助理入口，可做通知|
|7|[THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC)|47091|互动课堂，非岗位工作流|
|8|[Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode)|41341|代码团队编排，可研究接力|
|9|[codewhale-hq/Codewhale](https://github.com/codewhale-hq/Codewhale)|41251|终端编程为主|
|10|[OpenBMB/ChatDev](https://github.com/OpenBMB/ChatDev)|34962|软件团队机制参照|
|11|[openai/openai-agents-python](https://github.com/openai/openai-agents-python)|31190|交接和批准，进入重排|
|12|[labring/FastGPT](https://github.com/labring/FastGPT)|30195|知识库资料检索可参考|
|13|[deepset-ai/haystack](https://github.com/deepset-ai/haystack)|27215|检索管道候选，需自建业务审核|
|14|[activepieces/activepieces](https://github.com/activepieces/activepieces)|26051|通用编排替补，和 n8n 类似|
|15|[NirDiamant/GenAI_Agents](https://github.com/NirDiamant/GenAI_Agents)|25263|教学集合，排除|
|16|[comet-ml/opik](https://github.com/comet-ml/opik)|23610|可作评测层，非完整主流程|
|17|[1jehuang/jcode](https://github.com/1jehuang/jcode)|22550|代码代理执行为主|
|18|[openai/swarm](https://github.com/openai/swarm)|22296|教学原型，选择后续 SDK|
|19|[camel-ai/owl](https://github.com/camel-ai/owl)|20202|通用任务自动化，需另配审阅存档|
|20|[NVIDIA/auto-ontology](https://github.com/NVIDIA/auto-ontology)|20024|知识本体构建，场景较远|

## 补查去模板化表达

[3,759 项命中，取前 20](https://api.github.com/search/repositories?q=%22AI%20slop%22%20OR%20%22%E5%8E%BBAI%E5%91%B3%22%20OR%20%22%E5%8E%BBAI%E6%84%9F%22%20in%3Adescription%20fork%3Afalse%20archived%3Afalse%20is%3Apublic&sort=stars&order=desc&per_page=20)

`"AI slop" OR "去AI味" OR "去AI感" in:description fork:false archived:false is:public`

只筛选界面和语言检查的思路，文章写作与自动创作工具不作为组件依据。

|序|仓库|Star|取舍|
|---:|---|---:|---|
|1|[pbakaus/impeccable](https://github.com/pbakaus/impeccable)|125916|借用密度、文案、状态检查|
|2|[Nutlope/hallmark](https://github.com/Nutlope/hallmark)|69862|检查模板化界面|
|3|[petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop)|14194|保留检索记录，未移植|
|4|[larashero3-dotcom/lieflat-less-ai-tone](https://github.com/larashero3-dotcom/lieflat-less-ai-tone)|10658|保留检索记录，未移植|
|5|[HugoBlox/kit](https://github.com/HugoBlox/kit)|9822|保留检索记录，未移植|
|6|[zenstory-ai/oh-story-claudecode](https://github.com/zenstory-ai/oh-story-claudecode)|9375|保留检索记录，未移植|
|7|[MrGeDiao/shuorenhua](https://github.com/MrGeDiao/shuorenhua)|3073|保留检索记录，未移植|
|8|[iniwap/AIWriteX](https://github.com/iniwap/AIWriteX)|2431|保留检索记录，未移植|
|9|[Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing)|2178|保留检索记录，未移植|
|10|[hexiecs/talk-normal](https://github.com/hexiecs/talk-normal)|1900|保留检索记录，未移植|
|11|[Raymondhou0917/speak-human-tw](https://github.com/Raymondhou0917/speak-human-tw)|1266|保留检索记录，未移植|
|12|[op7418/dsh-guizang-design](https://github.com/op7418/dsh-guizang-design)|1252|保留检索记录，未移植|
|13|[superdesigndev/superdesign-skill](https://github.com/superdesigndev/superdesign-skill)|1141|保留检索记录，未移植|
|14|[LifelongLazyLearner/qu-ai-wei](https://github.com/LifelongLazyLearner/qu-ai-wei)|1087|保留检索记录，未移植|
|15|[OUBIGFA/De-AI-Prompt-Enhancer-Writer-Booster-SKILL](https://github.com/OUBIGFA/De-AI-Prompt-Enhancer-Writer-Booster-SKILL)|1045|保留检索记录，未移植|
|16|[Yu-369/VibeCurb](https://github.com/Yu-369/VibeCurb)|1030|保留检索记录，未移植|
|17|[AThevon/genjutsu](https://github.com/AThevon/genjutsu)|989|保留检索记录，未移植|
|18|[alchaincyf/huashu-md-html](https://github.com/alchaincyf/huashu-md-html)|957|保留检索记录，未移植|
|19|[peakoss/anti-slop](https://github.com/peakoss/anti-slop)|898|保留检索记录，未移植|
|20|[narumiruna/pi-extensions](https://github.com/narumiruna/pi-extensions)|835|保留检索记录，未移植|

## 补查动效

[3,159 项命中，取前 20](https://api.github.com/search/repositories?q=topic%3Aanimation%20language%3ATypeScript%20fork%3Afalse%20archived%3Afalse%20is%3Apublic&sort=stars&order=desc&per_page=20)

`topic:animation language:TypeScript fork:false archived:false is:public`

针对 Web 状态反馈另查，不引入视频编辑、三维或移动端专用引擎。

|序|仓库|Star|取舍|
|---:|---|---:|---|
|1|[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)|100872|保留检索记录，未移植|
|2|[motiondivision/motion](https://github.com/motiondivision/motion)|36345|状态过渡与减少动态效果|
|3|[pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber)|34328|保留检索记录，未移植|
|4|[motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas)|20927|保留检索记录，未移植|
|5|[nexu-io/openmotion](https://github.com/nexu-io/openmotion)|19765|保留检索记录，未移植|
|6|[konvajs/konva](https://github.com/konvajs/konva)|15119|保留检索记录，未移植|
|7|[formkit/auto-animate](https://github.com/formkit/auto-animate)|14013|比较列表位移成本|
|8|[theatre-js/theatre](https://github.com/theatre-js/theatre)|13307|保留检索记录，未移植|
|9|[barbajs/barba](https://github.com/barbajs/barba)|13021|保留检索记录，未移植|
|10|[antvis/G2](https://github.com/antvis/G2)|12687|保留检索记录，未移植|
|11|[software-mansion/react-native-reanimated](https://github.com/software-mansion/react-native-reanimated)|11142|保留检索记录，未移植|
|12|[tweenjs/tween.js](https://github.com/tweenjs/tween.js)|10181|保留检索记录，未移植|
|13|[barvian/number-flow](https://github.com/barvian/number-flow)|7886|保留检索记录，未移植|
|14|[ibelick/motion-primitives](https://github.com/ibelick/motion-primitives)|7194|动效模式对照|
|15|[galacean/engine](https://github.com/galacean/engine)|5933|保留检索记录，未移植|
|16|[DavidHDev/canvas-ui](https://github.com/DavidHDev/canvas-ui)|5896|保留检索记录，未移植|
|17|[react-native-modal/react-native-modal](https://github.com/react-native-modal/react-native-modal)|5647|保留检索记录，未移植|
|18|[swup/swup](https://github.com/swup/swup)|5268|保留检索记录，未移植|
|19|[lucasmarkes/hairline](https://github.com/lucasmarkes/hairline)|4861|保留检索记录，未移植|
|20|[kirillzyusko/react-native-keyboard-controller](https://github.com/kirillzyusko/react-native-keyboard-controller)|3770|保留检索记录，未移植|

## 重点采用与排除

职业参考重点为职级行为、技能词、别名、技术角色和编码歧义，详见 research.js。工作台另按四项评分，逐项提交、原件、客户端、推理、存储、试跑入口见 workflows.js。并非从智能体原榜中直接截取。

* [shadcn-ui/ui · c666d3c](https://github.com/shadcn-ui/ui/tree/c666d3cf934de461faf5ebfb24717cf06ab3bbd5) 以组件边界分解搜索框、详情和切换按钮，未引入 React。
* [radix-ui/primitives · a45c1df](https://github.com/radix-ui/primitives/tree/a45c1dfac45c50e0ccfb0a1f6c3b7dae16e82ef1) 用浏览器原生对话框管理焦点和 Esc。
* [motiondivision/motion · e8b778f](https://github.com/motiondivision/motion/tree/e8b778f696cc243e930c4030bce1367a9849ed44) 只在状态切换时作短过渡。支持 prefers-reduced-motion。
* [storybookjs/storybook · bc7d455](https://github.com/storybookjs/storybook/tree/bc7d455d2121a96594db31a73c950554725c711e) 用真实浏览器逐个验空状态、窄屏、日夜、缺评分，不引入独立组件服务。
* [pbakaus/impeccable · 6a5c946](https://github.com/pbakaus/impeccable/tree/6a5c946804d4429fbc04662917b5f1d1cd276be9) 去掉装饰性数字、无目标的动画和宽泛口号，用结果与练习举证。
* [google-labs-code/design.md · 326ec86](https://github.com/google-labs-code/design.md/tree/326ec860e51fce0241ce4d750df0fe880a374759) 记录视觉决策。亮色底 #f5f5f7、正文 #1d1d1f、链接 #0066cc，暗色链接 #62afff。

## 双语补充检索

仓库和主题按 Star 降序。代码按 API 相关性排列，部分查询会命中无关资料。排除纯目录、无可运行入口、只做无关交付或依赖未获授权操作的方案。以仓库全名去重，增补直达的代表性同类框架。

* ["job description" resume agent in:readme fork:false archived:false is:public](https://api.github.com/search/repositories?q=%22job%20description%22%20resume%20agent%20in%3Areadme%20fork%3Afalse%20archived%3Afalse%20is%3Apublic&sort=stars&order=desc&per_page=30) · 26302 项，检视 30 条
* ["岗位" "简历" "智能体" in:readme fork:false archived:false is:public](https://api.github.com/search/repositories?q=%22%E5%B2%97%E4%BD%8D%22%20%22%E7%AE%80%E5%8E%86%22%20%22%E6%99%BA%E8%83%BD%E4%BD%93%22%20in%3Areadme%20fork%3Afalse%20archived%3Afalse%20is%3Apublic&sort=stars&order=desc&per_page=25) · 1402 项，检视 25 条
* ["HMI" "作品集" in:readme fork:false archived:false is:public](https://api.github.com/search/repositories?q=%22HMI%22%20%22%E4%BD%9C%E5%93%81%E9%9B%86%22%20in%3Areadme%20fork%3Afalse%20archived%3Afalse%20is%3Apublic&sort=stars&order=desc&per_page=15) · 57 项，检视 15 条
* ["本地模型" "工作流" "多智能体" in:readme fork:false archived:false is:public](https://api.github.com/search/repositories?q=%22%E6%9C%AC%E5%9C%B0%E6%A8%A1%E5%9E%8B%22%20%22%E5%B7%A5%E4%BD%9C%E6%B5%81%22%20%22%E5%A4%9A%E6%99%BA%E8%83%BD%E4%BD%93%22%20in%3Areadme%20fork%3Afalse%20archived%3Afalse%20is%3Apublic&sort=stars&order=desc&per_page=25) · 691 项，检视 25 条
* [topic:multi-agent ollama in:readme fork:false archived:false is:public](https://api.github.com/search/repositories?q=topic%3Amulti-agent%20ollama%20in%3Areadme%20fork%3Afalse%20archived%3Afalse%20is%3Apublic&sort=stars&order=desc&per_page=30) · 4004 项，检视 30 条
* [topic:resume-parser agent in:readme fork:false archived:false is:public](https://api.github.com/search/repositories?q=topic%3Aresume-parser%20agent%20in%3Areadme%20fork%3Afalse%20archived%3Afalse%20is%3Apublic&sort=stars&order=desc&per_page=15) · 183 项，检视 15 条
* ["interrupt(" repo:langchain-ai/langgraph language:python](https://api.github.com/search/code?q=%22interrupt(%22%20repo%3Alangchain-ai%2Flanggraph%20language%3Apython&per_page=8) · 51 项，检视 8 条
* ["简历" "岗位" language:python](https://api.github.com/search/code?q=%22%E7%AE%80%E5%8E%86%22%20%22%E5%B2%97%E4%BD%8D%22%20language%3Apython&per_page=8) · 8720 项，检视 8 条
* ["job description" resume language:python](https://api.github.com/search/code?q=%22job%20description%22%20resume%20language%3Apython&per_page=8) · 76800 项，检视 8 条
* ["handoffs" repo:openai/openai-agents-python language:python](https://api.github.com/search/code?q=%22handoffs%22%20repo%3Aopenai%2Fopenai-agents-python%20language%3Apython&per_page=8) · 154 项，检视 8 条
