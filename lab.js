'use strict';
// Public, deterministic walkthrough. No SDK, user input or API keys needed.
const draftStep=['写出初稿','FileText','从原文提取六项内容','HMI 交互设计师 · 停车调温 · 超时重试 · 状态图 · 任务完成率 · 尚未量产或实测。','初稿已保存，后续步骤只读取该版本。'];
const sourceStep=['读取原文','FileSearch','先明确证据边界','虚构样题 S1。只在停车场景演示空调调温，网络超时后能重试。交付状态图，用任务完成率检验。现在只有概念稿。','可交付的是练习方案，真实效果仍需测试。'];
const finalStep=['确认归档','ClipboardCheck','保留可追溯的作品任务','请参与者在停车模拟器中调整温度并完成一次超时重试。保留状态图、操作录像、成功与失败记录，注明协助情况。','计划指标为无协助完成的人数占比。没有观察结果时留空。'];
const runs={
 normal:[sourceStep,draftStep,['核对证据','ScanSearch','要求和指标逐条对应','对照原文检查有没有把静态原型写成量产项目，或给尚未测量的成功率填上数字。','只保留原文能支持的声明。'],['人工确认','UserRound','把评估方法写具体','明确何为成功、何时中止、哪些失败也要计入分母。把原始记录和设计推测分别保存。','本次演示模拟人工通过。'],finalStep],
 timeout:[sourceStep,draftStep,['模型超时','Clock3','停在审核请求前','模拟一次审核中断。初稿和任务编号已经保存，尚未取得审核结果。','遇到已发出但结果未知的请求，先查服务记录，防止重复写入。'],['恢复审核','RotateCcw','从已有初稿接着做','加载 S1 的检查点，确认草稿摘要一致。只发出审核请求，核对返回内容，再请人确认。','初稿只生成一次。本例没有模拟服务端已成功但响应丢失的情况。'],finalStep],
 reject:[sourceStep,draftStep,['人工退回','UserRound','给初稿加一条修改意见','退回意见为“补充重试前保留原温度的设想，标出它的来源”。将意见和初稿分别留存。','退回只产生一个修订任务。'],['拦截二稿','ShieldCheck','查出一处事实混淆','二稿写成“网络超时后重试（保留原温度）”。原要求只提到重试，保留原温度是后续设计设想。','二稿仍然保留，缺失假设标记时停止交付。'],['重新送审','Pencil','把假设和原始要求分开','原要求为超时可重试。设计假设为重试前保留原温度。验证时请参与者指出实际温度与请求温度，记录误读。','待人工确认。演示不会替你发布或投递。']]
};
let routeSteps=[];
function renderLab(section){
 const key=Object.hasOwn(runs,section)?section:'normal';
 routeSteps=runs[key];
 $('#lab').innerHTML=heading('AI 工作台','将岗位要求变成一份作品任务。用停车调温的例子，看看审核从哪一步继续。')+
 tabs('lab',{normal:'正常执行',timeout:'模型超时',reject:'人工退回'},key)+
 '<div class="stage"><div class="phaseList">'+routeSteps.map(([name,symbol],i)=>'<button data-phase="'+i+'"><span>'+icon(symbol)+'</span>'+name+'</button>').join('')+'</div>'+
 '<div class="scene" id="scene" aria-live="polite"></div><div class="stageNav"><span class="hint">虚构样题 · 交互演示 · 不调用模型</span><div class="actions"><button id="backPhase" class="subtle">上一步</button><button id="nextPhase" class="primary">下一步</button></div></div></div>'+
 '<h2 class="groupTitle">20 个可借鉴的工作台</h2><p class="hint">2026 年 12 月 13 日选型。岗位任务 40 分、本地与远程协同 30 分、追踪恢复 20 分、维护许可 10 分。同分按当日 Star 排序。点开查看采用理由、限制、来源与试跑方法。</p>'+
 '<div class="benchList">'+benches.map((o,i)=>'<button data-bench="'+i+'" class="repo"><span class="rank">'+(i+1)+'</span><div><strong>'+safe(o.title)+'</strong><p>'+safe(o.borrow)+'</p></div><span class="score">'+o.total+' 分</span>'+icon('ChevronRight')+'</button>').join('')+'</div>';
 selectPhase(0);
}
function selectPhase(i){
 const step=routeSteps[i];
 if(!step)return;
 all('.phaseList button').forEach((b,n)=>{b.setAttribute('aria-pressed',String(n===i));b.classList.toggle('passed',n<i)});
 $('#scene').innerHTML='<div><span class="hint">第 '+(i+1)+' 步，共 '+routeSteps.length+' 步</span><h2>'+step[2]+'</h2><p>'+step[3]+'</p><p class="mark">'+icon('Lightbulb')+step[4]+'</p></div>';
 const prev=$('#backPhase'),next=$('#nextPhase');
 prev.disabled=i===0;
 prev.dataset.phase=i-1;
 next.dataset.phase=(i+1)%routeSteps.length;
 next.textContent=i===routeSteps.length-1?'从头演练':'下一步';
}
function showBench(i){
 const o=benches[i];
 if(!o)return;
 modal('工作台 · '+(i+1)+' / 20','<h2>'+safe(o.title)+'</h2><p class="hint">'+o.status+' · '+o.version+' · '+(o.license==='NOASSERTION'?'需查阅原许可':o.license)+'</p>'+
 '<p>'+safe(o.borrow)+'</p><div class="practice"><h3>机制示意</h3><p>'+o.steps.map(safe).join(' → ')+'</p><p class="hint">'+safe(o.entry)+'</p></div>'+
 '<h3>运行位置与任务交接</h3><p>'+[o.client,o.models,o.store].map(safe).join('。')+'。</p><h3>试跑指令</h3><p>'+safe(o.trial)+'</p><p class="hint">'+safe(o.limit)+'</p><h3>'+o.total+' 分 · 选型判断</h3>'+
 ['业务适配','本地与远程协同','追踪与恢复','维护与许可'].map((t,k)=>'<div class="bar"><div>'+t+'<span>'+o.score[k]+' / '+[40,30,20,10][k]+'</span></div><progress max="'+[40,30,20,10][k]+'" value="'+o.score[k]+'"></progress></div>').join('')+
 '<p class="hint">前三项仅实测本地样题与程序传递，共用一次外部复核。后两项由应用自行保存进度。其他项目按文档筛选。许可需按实际用途再核对。</p><div class="linkRows">'+link(o.repo,o.url)+link('查看关键实现 · '+o.version,o.source)+link('配套源码或文档',o.other)+'</div>');
}
function downloadBrief(id){
 const r=roles[id];
 const body=['职图 · '+r.title+'作品练习','练习方向　'+r.task,'练习任务　'+r.proof,'能力　'+r.atoms.map(atom).join('、'),'预期成果　'+r.outcome,'企业可能关注　'+r.values.map(val).join('、'),'相近职业参考　'+usLink(r.ref),'以下内容请对照具体岗位原文补充。留空项代表未知。','雇主、地区、原文地址与日期','要求原句与证据编号','限制条件和不可承诺项','拟验证的设计假设和反例','计划交付物与验收人','成功条件、基线和分母','实际观察、失败情况与原始记录','个人贡献、AI 辅助与修改理由','待核实事项与下一次验证','此任务书是编辑示例，不代表真实用人单位委托或已取得的成果。'].join('\n\n');
 const a=document.createElement('a');
 const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
 a.href=url;a.download='职图-'+r.title.replaceAll('/','与')+'-作品任务书.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
