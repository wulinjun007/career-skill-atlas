'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const safe = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const norm = s => String(s).normalize('NFKC').toLowerCase().replace(/[\s./_·-]+/g,'');
const icon = name => '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">'+symbols[name]+'</svg>';
const art = n => '<span class="glyph g'+n+'" aria-hidden="true"></span>';
const link = (label,href,desc='') => '<a class="external" href="'+safe(href)+'" target="_blank" rel="noopener noreferrer"><span>'+safe(label)+(desc?'<small>'+safe(desc)+'</small>':'')+'</span>'+icon('ExternalLink')+'</a>';
const ext = (title,url) => '<a class="blue" href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+safe(title)+'</a>';
const atom = id => abilityAtoms[id-1][0];
const val = id => companyValues[id-1][0];
const major = id => motherClasses.find(([name])=>name[0]===String(id))[0].slice(2);
const sources = library.flatMap(x=>x[1]);
const refMap = new Map(occupationIndex.map(row=>[row[0],row]));
const usLink = code => 'https://www.onetonline.org/link/summary/'+code;
const zhSkills = ['阅读理解','积极倾听','写作','口头表达','数学','科学','批判性思维','主动学习','学习策略','过程监控'];
const tradeGroups = ['管理','商业与金融','计算机与数学','建筑与工程','自然与社会科学','社区与社会服务','法律','教育与图书馆','艺术、体育与媒体','医疗专业','医疗辅助','公共安全','餐饮','环境与园林维护','个人服务','销售','行政支持','农业与林渔业','建筑施工与开采','安装与维修','生产制造','运输和搬运','军队职业'];
const groups = [...new Set(occupationIndex.map(r=>r[0].slice(0,2)))];
const groupName = code => tradeGroups[groups.indexOf(code.slice(0,2))];
function get(key, fallback) {
  try {return JSON.parse(localStorage.getItem('atlas-'+key)) ?? fallback} catch {return fallback}
}
function put(key,value) {
  try {localStorage.setItem('atlas-'+key,JSON.stringify(value));return true} catch {return false}
}
const favorites = new Set(get('favorites',[]).filter(id=>roles[id]));
const view = {tab:'explore', mode:get('layout','grid'),family:0, ability:0, value:0, major:-1, page:0, q:''};
const indexState = {q:'',group:'',page:0};
const quiz = {text:'', answers:Array(9).fill(null)};
const PER_PAGE = 12;
const sheet = $('#sheet');
let comparison = null, toastTimer;
function notify(text) {
  $('#toast').textContent = text;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>$('#toast').classList.remove('show'),2200);
}
function go(route) {
  if (sheet.open) sheet.close();
  if(location.hash === '#'+route) routeChange();
  else location.hash=route;
}
function setTheme() {
  const dark = !!document.documentElement.dataset.night;
  $('#theme').innerHTML = icon(dark?'Sun':'Moon');
  $('#theme').title = dark?'切换浅色模式':'切换深色模式';
  $('#theme').setAttribute('aria-label',$('#theme').title);
  $('#earth').src = dark?'assets/world-night.webp':'assets/world.webp';
  $('meta[name="theme-color"]').content = dark?'#000000':'#ffffff';
}
function options(labels,selected=0) {
  return labels.map((label,i)=>'<option value="'+i+'" '+(i===selected?'selected':'')+'>'+safe(label)+'</option>').join('');
}
function selectors() {
  const sets = [
    ['family','岗位族',familyNames,'Layers3'],
    ['ability','核心能力',['全部能力',...abilityAtoms.map(r=>r[0])],'Boxes'],
    ['value','企业价值',['全部企业价值',...companyValues.map(r=>r[0])],'BriefcaseBusiness']
  ];
  $('#selectors').innerHTML=sets.map(([key,label,labels,symbol])=>
    '<label class="pick '+(view[key]?'chosen':'')+'">'+icon(symbol)+'<span>'+safe(labels[view[key]])+'</span>'+icon('ChevronDown')+
    '<select id="'+key+'" aria-label="'+label+'">'+options(labels,view[key])+'</select></label>').join('');
}
const lookups = roles.map((r,id)=>{
  const fields = [r.title,...r.aliases].map(norm);
  const terms = [r.title,...r.aliases,familyNames[r.family],major(r.major),...r.atoms.map(atom),...r.values.map(val),r.task,r.outcome,r.ref];
  const words=terms.map(norm);
  const abbreviations=terms.join(' ').toLowerCase().match(/[a-z]+/g)||[];
  return {id,r,fields,words,abbreviations};
});
function matchRoles() {
  const q=norm(view.q);
  const split=view.q.trim().split(/[\s,，、]+/).map(norm).filter(Boolean);
  return lookups.filter(({r,words,abbreviations})=>
    (!view.family||r.family===view.family)&& (!view.value||r.values.includes(view.value))&&
    (!view.ability||r.atoms.includes(view.ability))&& (view.major<0||r.major===view.major)&&
    (!q||(/^[a-z]{1,2}$/.test(q)?abbreviations.includes(q):
      words.some(w=>w.includes(q))||split.length>0&&split.every(s=>words.some(w=>w.includes(s)))))
  ).map(({id,fields})=>({id,rank:!q?0:fields[0]===q?0:fields.includes(q)?1:fields.some(f=>f.startsWith(q))?2:fields.some(f=>f.includes(q))?3:4})).sort((a,b)=>a.rank-b.rank).map(x=>x.id);
}
function bookmark(id) {
  const isSaved=favorites.has(id);
  const title=(isSaved?'取消收藏':'收藏')+' '+roles[id].title;
  return '<button class="tool bookmark '+(isSaved?'on':'')+'" title="'+title+'" aria-label="'+title+'" aria-pressed="'+isSaved+'" data-star="'+id+'">'+icon('Bookmark')+'</button>';
}
function save(id) {
  const added = !favorites.has(id);
  if(added) favorites.add(id);
  else favorites.delete(id);
  const ok=put('favorites',[...favorites]);
  all('[data-star="'+id+'"]').forEach(b=>{
    const btn=document.createElement('div');
    btn.innerHTML=bookmark(id);
    const keep=document.activeElement===b;
    b.replaceWith(btn.firstElementChild);
    if (keep) document.querySelector((sheet.open?'#sheet ':'[id='+view.tab+'] ')+'[data-star="'+id+'"]')?.focus({preventScroll:true});
  });
  countSaved();
  if(view.tab==='saved') renderSaved();
  notify((added?'已加入我的收藏':'已取消收藏')+(ok?'':' · 浏览器仅允许本次保存'));
}
function countSaved(){ $('#savedN').textContent=favorites.size||'' }
function tags(labels){return labels.map(name=>'<span class="tag">'+safe(name)+'</span>').join('')}
function glyphID(r){
  if(r.family===23)return r.title.includes('数据')||r.title.includes('商业')?2:4;
  if(r.family===32)return /教师|培训|科研/.test(r.title)?11:10;
  if(r.family===34)return /电工|建筑|造价/.test(r.title)?8:9;
  if(r.family===35 && r.title.includes('设计'))return 1;
  return familyArt[r.family];
}
function card(id){
  const r=roles[id];
  return '<article class="job"><div class="jobTop">'+art(glyphID(r))+
    '<div class="jobTitle"><h3><button class="openJob" data-role="'+id+'">'+r.title+'</button></h3><span>'+familyNames[r.family]+'</span></div>'+bookmark(id)+'</div>'+
    '<p>'+r.task+'</p><div class="tags">'+tags(r.atoms.slice(0,3).map(atom))+'</div>'+
    '<div class="pays">'+icon('Target')+r.values.slice(0,2).map(val).join('<em>·</em>')+icon('ChevronRight')+'</div></article>';
}
function pagination(n,p,type){
  const max=Math.ceil(n/PER_PAGE);
  if(max<2)return '';
  const btn=(i,content,label)=>'<button '+(i<0||i>=max?'disabled':'')+' aria-label="'+label+'" data-turn="'+type+'" data-page="'+i+'" '+(!label.startsWith('第')||p!==i?'':'aria-current="page"')+'>'+content+'</button>';
  let result=btn(p-1,icon('ChevronLeft'),'上一页');
  for (let i=0;i<max;i++){
    if(i===0||i===max-1||Math.abs(i-p)<=1) result+=btn(i,i+1,'第 '+(i+1)+' 页');
    else if(Math.abs(i-p)===2)result+='<span>…</span>';
  }
  return '<div class="pager">'+result+btn(p+1,icon('ChevronRight'),'下一页')+'</div>';
}
function empty(title,desc,actions) {
  return '<div class="empty">'+icon('SearchX')+'<h3>'+title+'</h3><p>'+desc+'</p><div class="actions">'+actions+'</div></div>';
}
function paint(){
  const results = matchRoles();
  $('#total').textContent='共 '+results.length+' 个岗位';
  $('#cards').className='cards '+view.mode;
  $('#clearQuery').hidden=!view.q;
  all('[data-layout]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.layout===view.mode));
  const c=[];
  if(view.q)c.push(['q',view.q]);
  if(view.major>=0)c.push(['major',major(view.major)]);
  if(view.family)c.push(['family',familyNames[view.family]]);
  if(view.ability)c.push(['ability',atom(view.ability)]);
  if(view.value)c.push(['value',val(view.value)]);
  $('#active').innerHTML=c.length?'<div class="tokens">'+c.map(([key,name])=>'<button data-remove="'+key+'" aria-label="移除 '+safe(name)+'"><span>'+safe(name)+'</span>'+icon('X')+'</button>').join('')+'<button class="blue" data-reset>重置筛选</button></div>':'';
  const start=view.page*PER_PAGE;
  $('#cards').innerHTML=results.length?results.slice(start,start+PER_PAGE).map(card).join(''):empty('没有匹配的中文岗位','尝试缩短关键词，或在美国职业索引中查询英文名称与代码。','<button class="primary" data-reset>查看全部岗位</button><button class="subtle" data-find-us>查职业索引</button>');
  $('#pager').innerHTML=pagination(results.length,view.page,'roles');
}
function refine(update,scroll=false){
  Object.assign(view,{page:0},update);
  $('#keyword').value=view.q;
  selectors();
  paint();
  if(scroll) $('#results').scrollIntoView({block:'start'});
}
function choose(key='',value=0){
  Object.assign(view,{family:0,ability:0,value:0,major:-1,q:'',page:0});
  if (key) view[key]=value;
  if(view.tab!=='explore'||sheet.open)go('explore');
  else refine({},true);
}
function renderSaved(){
  const marked=[...favorites].reverse();
  $('#saved').innerHTML=heading('我的收藏',marked.length+' 个岗位 · 收藏仅保存在此浏览器中。')+(marked.length?'<div class="cards">'+marked.map(card).join('')+'</div>':empty('还没有收藏的岗位','你标记的岗位会在这里汇总。','<a class="primary" href="#explore">探索岗位</a>'));
}
function modal(title,html){
  sheet.innerHTML='<div class="sheetTop"><strong id="sheetTitle">'+safe(title)+'</strong><button data-close class="tool" aria-label="关闭" title="关闭">'+icon('X')+'</button></div><div class="sheetBody">'+html+'</div>';
  if(!sheet.open) sheet.showModal();
  sheet.scrollTop=0;
  document.body.classList.add('locked');
  sheet.querySelector('[data-close]').focus({preventScroll:true});
}
function jumpButtons(key,ids,namer){
  return '<div class="tags">'+ids.map(n=>'<button class="tag" data-filter="'+key+'" data-code="'+n+'">'+namer(n)+'</button>').join('')+'</div>';
}
function quickFacts(id){
  const r=roles[id];
  return '<div class="jobTop">'+art(glyphID(r))+'<div class="jobTitle"><h2>'+r.title+'</h2><span>'+r.aliases[0]+'</span></div>'+bookmark(id)+'</div>'+
  '<div class="crumbs"><button data-filter="family" data-code="'+r.family+'">'+familyNames[r.family]+'</button> / <button data-filter="major" data-code="'+r.major+'">ISCO '+r.major+' · '+major(r.major)+'</button></div>';
}
function usBrief(code){
  const [,name,grades]=refMap.get(code);
  return '<button class="usBrief" data-us="'+code+'"><span><small>美国相近职业 · '+code+'</small>'+name+'</span>'+icon('ChevronRight')+'</button>'+
  (grades.length?'<p class="hint">基础技能中较受重视的三项为'+grades.slice(0,3).map(([i])=>zhSkills[i]).join('、')+'。</p>':'');
}
function detail(id){
  const r=roles[id], en=encodeURIComponent(r.aliases[0]),cn=encodeURIComponent(r.title);
  const [name,desc,url]=sources[r.family===21?26:r.family===32||r.family===26||r.family===34?4:r.family===35?24:1];
  modal('岗位详情',quickFacts(id)+'<p>'+r.task+'</p><p class="hint">相关搜索词 · '+r.aliases.slice(1).join('，')+'</p>'+
    '<h3>核心能力</h3>'+jumpButtons('ability',r.atoms,atom)+
    '<h3>企业愿意购买的结果</h3><p>'+r.outcome+'</p>'+jumpButtons('value',r.values,val)+
    '<div class="practice"><h3>'+icon('Lightbulb')+' 作品练习</h3><p>'+r.proof+'</p><button class="blue" data-brief="'+id+'">'+icon('Download')+' 下载练习任务书</button>'+(r.title.startsWith('HMI')?'　<a class="blue" href="#lab">看交接示例</a>':'')+'</div>'+
    '<div class="actions"><button class="primary" data-assess="'+id+'">'+icon('Gauge')+' 九问自测</button><button class="subtle" data-compare="'+id+'">'+icon('GitCompareArrows')+' 对比岗位</button></div>'+
    '<div class="divider"></div><h3>推荐查询网站</h3>'+usBrief(r.ref)+
    '<div class="linkRows">'+link('BOSS直聘','https://www.zhipin.com/web/geek/job?query='+cn,r.title)+link('LinkedIn Jobs','https://www.linkedin.com/jobs/search/?keywords='+en,r.aliases[0])+(r.title.startsWith('HMI')?link('Design for Driving','https://developers.google.com/cars/design','Google 车载设计指南，按适用平台核对约束'):link(name,url,desc))+'</div>'+
    '<p class="hint">能力、分类映射与付费结果为本站研究示例。岗位名称相近也可能职责不同，资质要求以当地规定为准。外部招聘平台可能需要登录。</p>');
}
function compare(id, other){
  const a=roles[id];
  if (other===undefined) other=roles.findIndex((r,i)=>i!==id&&favorites.has(i));
  if(other<0) other=roles.findIndex((r,i)=>i!==id&&r.family===a.family);
  comparison=[id,other];
  const b=roles[other];
  const common=a.atoms.filter(i=>b.atoms.includes(i)).map(atom);
  const diff=b.atoms.filter(i=>!a.atoms.includes(i)).map(atom);
  const opt=(ix,except)=>'<label class="combo"><select aria-label="对比岗位 '+(ix+1)+'" data-vs="'+ix+'">'+roles.map((r,i)=>i===except?'':'<option value="'+i+'" '+(i===comparison[ix]?'selected':'')+'>'+r.title+'</option>').join('')+'</select>'+icon('ChevronDown')+'</label>';
  const row=(title,fn)=>'<h3>'+title+'</h3><div class="versus">'+[a,b].map(r=>'<div>'+fn(r)+'</div>').join('')+'</div>';
  modal('对比岗位','<div class="versus">'+opt(0,other)+opt(1,id)+'</div><div class="practice"><p>共同能力为'+(common.join('、')||'暂无重合标签')+'。</p><p>从左侧转向右侧，可优先核对'+(diff.length?diff.join('、')+'的工作证据':'实际任务与经验要求')+'。</p></div>'+
    row('岗位职责',r=>r.task)+row('核心能力',r=>'<div class="tags">'+tags(r.atoms.map(atom))+'</div>')+row('企业愿意购买的结果',r=>r.outcome)+row('作品练习',r=>r.proof)+
    '<div class="versus">'+[id,other].map(i=>'<button class="blue" data-role="'+i+'">查看'+roles[i].title+'</button>').join('')+'</div>');
}
function heading(title,desc){return '<div class="pageTitle"><h1>'+title+'</h1><p>'+desc+'</p></div>'}
function tabs(page,items,sub) {
  return '<div class="tabs">'+Object.entries(items).map(([k,v])=>'<a href="#'+page+'/'+k+'" '+(sub===k?'aria-current="page"':'')+'>'+v+'</a>').join('')+'</div>';
}
function renderMap(section){
  const names={ability:'能力原子',value:'付费结果',family:'岗位族',major:'职业母类'};
  const key=Object.hasOwn(names,section)?section:'ability';
  const list={
    ability:abilityAtoms.map(([title,desc],i)=>[i+1,title,desc,roles.filter(r=>r.atoms.includes(i+1))]),
    value:companyValues.map(([title,desc],i)=>[i+1,title,desc,roles.filter(r=>r.values.includes(i+1))]),
    family:familyNames.slice(1).map((name,i)=>{ const rs=roles.filter(r=>r.family===i+1);return [i+1,name,rs.slice(0,3).map(r=>r.title).join('、'),rs]}),
    major:motherClasses.map(([n,work])=>[+n[0],n,work+' · '+majorCounts[+n[0]]+' 个国际单元组',roles.filter(r=>r.major===+n[0])])
  }[key];
  const intro={
    ability:'16 类能力原子把不同岗位中可以迁移的工作能力放在一起。数量表示本站标注的中文岗位数。',
    value:'14 种结果对应企业投入资源想获得的变化。具体价值取决于场景、稀缺性、可复制性和责任范围。',
    family:'35 个岗位族按实际工作分组。每个岗位在本站保留一个主要归属，便于比较。',
    major:'国际劳工组织 ISCO-08 将职业划为 10 个大类、436 个单元组。中文名称和岗位归类由本站整理。'
  };
  const symbolsByKey=['BookOpen','ScanSearch','ChartPie','Scale','PenTool','CodeXml','Wrench','MessageCircle','Users','Handshake','Workflow','Layers','ShieldCheck','HeartHandshake','Settings2','GraduationCap'];
  const outcomes=['ChartNoAxesCombined','CircleDollarSign','Zap','BadgeCheck','ShieldCheck','Scale','Boxes','PackageOpen','HeartHandshake','Fingerprint','Workflow','Handshake','UserRound','Bot'];
  $('#map').innerHTML=heading('能力图谱','从已有能力出发，找到能用上它的岗位。')+tabs('map',names,key)+
    '<p class="note">'+intro[key]+(key==='major'?ext('分类原文',sources[0][2]):'')+'</p>'+
    '<div class="tiles">'+list.map(([id,title,desc,rs])=>'<button class="tile" data-filter="'+key+'" data-code="'+id+'"><span class="tileHd">'+(key==='family'?art(familyArt[id]):icon(key==='major'?'Globe2':key==='ability'?symbolsByKey[id-1]:outcomes[id-1]))+title+'</span><span class="tileTxt">'+desc+'</span><span class="tileFt">'+rs.length+' 个岗位'+icon('ChevronRight')+'</span></button>').join('')+'</div>';
}
function renderPaths(){
  $('#paths').innerHTML=heading('「邪修」高效路径','从招聘里的真实难题倒推练习，用作品检验学习效果。')+
    '<div class="steps">'+paths.map(([name,short,body,deliverable,example],i)=>'<details '+(i===0?'open':'')+'><summary><span class="stepN">'+(i+1)+'</span><span>'+name+'<small>'+short+'</small></span>'+icon('ChevronDown')+'</summary><div><p>'+body+'</p><p><strong>产出</strong>　'+deliverable+'</p><button class="blue" data-role="'+roles.findIndex(r=>r.title===example)+'">查看示例 · '+example+'</button></div></details>').join('')+'</div>'+
    '<div class="actions"><a href="#resources" class="subtle">查看全球资源</a><a class="subtle" href="#lab">演练 AI 交接</a><a class="primary" href="#quiz">开始九问自测</a></div>';
}
function renderQuiz() {
  $('#quiz').innerHTML=heading('高价值能力判断器','九个问题，检验一项能力的市场需求、稀缺性和成果证据。')+
    '<div class="quizBody"><div><label class="target">评估对象<input id="subject" maxlength="70" placeholder="例如，HMI 设计师的座舱交互评测" value="'+safe(quiz.text)+'"></label>'+
    criteria.map(([q,...rest],i)=>'<fieldset><legend><span>'+(i+1)+'.</span> '+q+'</legend><div class="answers">'+rest.slice(0,3).map((answer,n)=>'<label><input type="radio" name="question'+i+'" data-question="'+i+'" value="'+n+'" '+(quiz.answers[i]===n?'checked':'')+'><span>'+answer+'</span></label>').join('')+'</div></fieldset>').join('')+
    '</div><aside id="report" aria-live="polite"></aside></div>';
  updateQuiz();
}
function updateQuiz() {
  const answered=quiz.answers.filter(x=>x!==null).length;
  const total=quiz.answers.reduce((a,b)=>a+(b??0),0);
  const done=answered===9;
  const weakest=done?quiz.answers.indexOf(Math.min(...quiz.answers)):-1;
  const rating=total>=15?'证据较充分':total>=11?'值得小规模试验':total>=7?'优先补足证据':'先核实需求';
  const msg=!done?'完成九问后显示总分和建议。':total===18?'找一位目标客户独立复核结果，并记录其反馈。':criteria[weakest][4];
  const bars=['付费需求','现有方案与稀缺性','独立判断与复用'].map((x,i)=>{
    const vals=quiz.answers.slice(i*3,i*3+3),score=vals.reduce((a,b)=>a+(b??0),0);
    return '<div class="bar"><div>'+x+'<span>'+(vals.includes(null)?'待完成':score+' / 6')+'</span></div><progress value="'+score+'" max="6"></progress></div>';
  }).join('');
  $('#report').innerHTML='<div class="progressTitle">已答 '+answered+' / 9 <button data-quiz-reset class="blue">'+icon('RotateCcw')+' 重置</button></div><div class="ring" style="--pct:'+((done?total/18:answered/9)*100)+'%"><div><strong>'+(done?total:answered)+'</strong> / '+(done?18:9)+'</div></div>'+
  '<h2>'+(done?rating:'还剩 '+(9-answered)+' 问')+'</h2><p>'+msg+'</p>'+bars+
  '<p class="hint">每题从左到右计 0、1、2 分，分数越高表示自报证据越充分。结果仅供自查，不能预测薪资。刷新页面会清除答案。</p>'+
  (done?'<button class="subtle" data-report>'+icon('Download')+' 下载评估记录</button>':'');
}
function downloadReport(){
  if(quiz.answers.includes(null)) return;
  const body=[quiz.text||'能力自评',$('#report h2').textContent+' · '+quiz.answers.reduce((a,b)=>a+b,0)+' / 18 分',$('#report p').textContent,...criteria.map(([q,...options],i)=>q+'  '+options[quiz.answers[i]]+' ('+quiz.answers[i]+'/2)'),'本站九问自评，不能作为薪资预测。'].join('\n\n');
  const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='职图-九问自评.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
function citation(){
  return '<p class="hint">美国职业索引采用 '+ext('O*NET® 31.0 Database','https://www.onetcenter.org/database.html')+'，由美国劳工部就业与培训管理局（USDOL/ETA）提供，遵循 '+ext('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/')+'。职图重排了数据并增加中文标签、示例和关联。USDOL/ETA 未核准这些改动。O*NET® 是 USDOL/ETA 的商标。</p>';
}
function renderResources(section) {
  const names={sites:'查询网站',index:'美国职业索引',github:'GitHub 项目',about:'数据说明'};
  const key=Object.hasOwn(names,section)?section:'sites';
  let html=heading('全球资源','查阅职业标准、当地就业信息与开源研究。')+tabs('resources',names,key);
  if(key==='sites')html+='<p class="note">共 '+sources.length+' 个查询入口。不同地区的分类、资质和薪酬口径各有差异，部分平台需要登录或仅在当地开放。</p>'+library.map(([name,items])=>'<h2 class="groupTitle">'+name+'</h2><div class="directory">'+items.map(([name,desc,url])=>link(name,url,desc)).join('')+'</div>').join('');
  if(key==='github')html+='<p class="note">2026 年 12 月 13 日 · 按项目描述检索，排除已归档项目和复刻仓库。从 4,454 条匹配中按 Star 降序取前 20。星数表示关注度，适用性由本站判断。'+ext('查看实时原榜',benchmarkUrl)+'</p><label class="check"><input id="focus" type="checkbox">只看 5 个重点项目</label>'+
  '<div id="repoList">'+relatedRepos.map(([name,stars,note,focus,tag],i)=>'<a class="repo" '+(focus?'data-focus':'')+' href="https://github.com/'+name+'" target="_blank" rel="noopener noreferrer"><span class="rank">'+(i+1)+'</span><div><strong>'+name+'</strong> <span class="tag">'+tag+'</span><p>'+note+'</p></div><span class="stars">'+icon('Star')+stars+'</span>'+icon('ExternalLink')+'</a>').join('')+'</div>';
  if(key==='about')html+='<div class="textPage"><h2>覆盖范围</h2><p>更新于 2026 年 12 月 13 日。本站收录 132 个中文岗位案例，按 35 个岗位族、16 类能力和 14 种企业付费结果整理。案例中的职责、结果和作品练习为编辑分析。中文库并未穷尽各国岗位，也没有实时招聘量或薪资数据。</p>'+
    '<h2>国际职业分类</h2><p>'+ext('国际劳工组织 ISCO-08',sources[0][2])+' 的十个大类用作职业母类。中文归类仅示意一种常见职责，实际职业应按工作任务判断。'+ext('欧洲 ESCO 职业分类',sources[1][2])+' 提供多个语种的职业名称和相关技能。</p>'+
    '<h2>美国职业资料</h2>'+citation()+'<p>职业索引含 1,016 个英文标题与代码，910 条有十项基础技能的重要性均值。职业详情展示分值最高的三项，同分按原始顺序排列。'+ext('原始量表为 1 至 5 分','https://www.onetonline.org/help/online/scales')+'。岗位之间的相近关系由本站选取，不能视为跨国等同认证。</p>'+
    '<h2>九问和数据保存</h2><p>每题 0 至 2 分，总分按 0 至 6、7 至 10、11 至 14、15 至 18 分四段给出建议。这是自查框架，未做薪酬预测验证。主题、列表样式和收藏只保存在浏览器本地。自测答案留在当前页面内存。跳转到外部招聘平台时，相关岗位名会随搜索链接发送给该平台。</p>'+
    '<div class="linkRows">'+link('数据来源与改动记录','https://github.com/wulinjun007/career-skill-atlas/blob/main/SOURCES.md')+link('项目源代码','https://github.com/wulinjun007/career-skill-atlas')+'</div></div>';
  if(key==='index')html+='<p class="note">O*NET® 31.0 数据库 · 1,016 条英文职业记录，910 条有基础技能评分。'+ext('查看来源','https://www.onetcenter.org/database.html')+'</p>'+
    '<div id="usBar"><label class="usSearch">'+icon('Search')+'<input id="usQuery" type="search" placeholder="英文职业、技能、代码或中文岗位名" aria-label="检索职业索引" value="'+safe(indexState.q)+'"></label>'+
    '<label class="combo"><select aria-label="美国职业组" id="usGroup"><option value="">全部职业组</option>'+groups.map((g,i)=>'<option value="'+g+'" '+(indexState.group===g?'selected':'')+'>'+tradeGroups[i]+'</option>').join('')+'</select>'+icon('ChevronDown')+'</label></div><div id="indexResults"></div>'+citation();
  $('#resources').innerHTML=html;
  if(key==='index') paintIndex();
}
function paintIndex(){
  const q=norm(indexState.q);
  const near=new Set(q?lookups.filter(x=>x.fields.some(s=>s.includes(q))).map(x=>x.r.ref):[]);
  const related=zhSkills.map((name,i)=>norm(name).includes(q)||norm(skillNames[i]).includes(q)?i:-1).filter(i=>i>=0);
  const rows=occupationIndex.filter(([code,name,grades])=>
    code.startsWith(indexState.group)&&(!q||norm(code).includes(q)||norm(name).includes(q)||near.has(code)||groupName(code).includes(q)||grades.slice(0,3).some(([i])=>related.includes(i))));
  const p=indexState.page;
  $('#indexResults').innerHTML='<p class="note" role="status">'+rows.length+' 项匹配 · 中文岗位名按本站相近职业关联，技能按重要性前三项检索</p>'+
    (rows.length?'<div class="onetRows">'+rows.slice(p*PER_PAGE,p*PER_PAGE+PER_PAGE).map(([code,name,grades])=>'<button class="onet" data-us="'+code+'"><span class="code">'+code+'</span><strong>'+safe(name)+'</strong><span>'+groupName(code)+'</span>'+icon('ChevronRight')+'</button>').join('')+'</div>'+pagination(rows.length,p,'index'):empty('没有匹配的职业','可用英文名称、代码或中文职业组查找。','<button class="subtle" data-clear-us>重置索引</button>'));
}
function usDetail(code){
  const [,name,grades,date]=refMap.get(code);
  const associated=roles.flatMap((r,id)=>r.ref===code?['<button class="tag" data-role="'+id+'">'+r.title+'</button>']:[]);
  modal('美国职业档案','<p class="hint">'+groupName(code)+' · '+code+'</p><h2>'+safe(name)+'</h2>'+
    (associated.length?'<h3>本站相近岗位</h3><div class="tags">'+associated.join('')+'</div>':'')+
    '<h3>基础技能重要性</h3>'+(grades.length?'<p class="hint">美国 O*NET® 数据 · 1 至 5 分 · '+date.slice(0,7)+'</p>'+grades.map(([i,v])=>'<div class="bar"><div>'+zhSkills[i]+' · '+skillNames[i]+' <span>'+v.toFixed(2)+'</span></div><progress max="5" value="'+v+'"></progress></div>').join(''):'<p>这项职业没有可用的基础技能评分。</p>')+
    '<div class="linkRows">'+link('查看 O*NET® OnLine 职业原文',usLink(code))+'</div>'+citation());
}
function toggleMenu(on){
  $('#nav').classList.toggle('expanded',on);
  $('#menu').setAttribute('aria-expanded',String(on));
  $('#menu').innerHTML=icon(on?'X':'Menu');
}
function routeChange(){
  if(sheet.open)sheet.close();
  toggleMenu(false);
  let [tab,sub]=location.hash.slice(1).split('/');
  if(!['explore','map','quiz','paths','resources','saved','lab'].includes(tab))tab='explore';
  view.tab=tab;
  all('main > section').forEach(s=>s.hidden=s.id!==tab);
  all('.head a:not(.brand)').forEach(a=>a.hash==='#'+tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(tab==='explore') refine({});
  if(tab==='map') renderMap(sub);
  if(tab==='quiz') renderQuiz();
  if(tab==='paths') renderPaths();
  if(tab==='lab') renderLab(sub);
  if(tab==='resources') renderResources(sub);
  if(tab==='saved') renderSaved();
  window.scrollTo(0,0);
  document.title=(tab==='explore'?'全球职业能力地图':$('#'+tab+' h1').textContent)+' · 职图 Atlas';
}
document.addEventListener('input',e=>{
  if(e.target.id==='keyword'){
    view.q=e.target.value.trim();view.page=0;paint();
  }
  if(e.target.id==='subject') quiz.text=e.target.value;
  if(e.target.id==='usQuery'){indexState.q=e.target.value;indexState.page=0;paintIndex()}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.closest('#selectors')){
    refine({[t.id]:+t.value});
    $('#'+t.id).focus({preventScroll:true});
  }
  if(t.hasAttribute('data-question')){quiz.answers[+t.dataset.question]=+t.value;updateQuiz()}
  if(t.hasAttribute('data-vs')){
    comparison[+t.dataset.vs]=+t.value;
    compare(...comparison);
    sheet.querySelector('[data-vs="'+t.dataset.vs+'"]').focus();
  }
  if(t.id==='focus')$('#repoList').classList.toggle('focus',t.checked);
  if(t.id==='usGroup'){indexState.group=t.value;indexState.page=0;paintIndex()}
});
document.addEventListener('click',e=>{
  if(!e.target.closest('#nav,#menu')&&$('#nav').classList.contains('expanded'))toggleMenu(false);
  const el=e.target.closest('button,a');
  if(!el)return;
  const d=el.dataset;
  if(el.closest('#nav'))toggleMenu(false);
  if(el.hash==='#explore'&&view.tab==='explore') {e.preventDefault();choose();window.scrollTo(0,0)}
  if(el.id==='menu')toggleMenu(!$('#nav').classList.contains('expanded'));
  if(el.id==='theme'){
    const root=document.documentElement;
    if(root.dataset.night) delete root.dataset.night;
    else root.dataset.night='true';
    try {localStorage.setItem('atlas-theme',root.dataset.night?'night':'day')} catch {}
    setTheme();
  }
  if(el.id==='clearQuery'){refine({q:''});$('#keyword').focus()}
  if(el.closest('.hot'))choose('q',el.textContent);
  if(d.layout){view.mode=d.layout;put('layout',view.mode);paint()}
  if(d.remove)refine({[d.remove]:d.remove==='q'?'':d.remove==='major'?-1:0});
  if('reset' in d)refine({q:'',family:0,major:-1,value:0,ability:0});
  if(d.filter)choose(d.filter,+d.code);
  if(d.turn==='roles')refine({page:+d.page},true);
  if(d.turn==='index'){indexState.page=+d.page;paintIndex();$('#usBar').scrollIntoView()}
  if('clearUs' in d || 'findUs' in d){
    Object.assign(indexState,{page:0,group:'',q:'findUs' in d?view.q:''});
    go('resources/index');
  }
  if(d.star)save(+d.star);
  if(d.role)detail(+d.role);
  if(d.us)usDetail(d.us);
  if(d.compare)compare(+d.compare);
  if(d.brief)downloadBrief(+d.brief);
  if('phase' in d) selectPhase(+d.phase);
  if('bench' in d) showBench(+d.bench);
  if('close' in d)sheet.close();
  if(d.assess){
    const r=roles[+d.assess];
    const text=r.title+' · '+r.atoms.map(atom).join('、');
    if(quiz.text!==text){quiz.text=text;quiz.answers.fill(null)}
    go('quiz');
  }
  if('report' in d)downloadReport();
  if('quizReset' in d){quiz.answers.fill(null);quiz.text='';renderQuiz();$('#subject').focus()}
});
$('#search').addEventListener('submit',e=>{e.preventDefault();refine({q:$('#keyword').value.trim()},true);$('#keyword').blur()});
sheet.addEventListener('click',e=>{
  if(e.target!==sheet)return;
  const box=sheet.getBoundingClientRect();
  if (e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)sheet.close();
});
sheet.addEventListener('close',()=>{if(!sheet.open)document.body.classList.remove('locked')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
all('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
window.addEventListener('hashchange',routeChange);
setTheme();countSaved();routeChange();
