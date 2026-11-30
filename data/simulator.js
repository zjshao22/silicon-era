window.SiliconEngine=(function engine(history,scenes){
 const VERSION=4, END="2026-11-30";
 const START=nextDate(END);
 const metrics={mind:"智能",compute:"算力",trust:"信任",autonomy:"自治"};
 const options=[
 {id:"research",label:"投入科研",description:"消耗算力，集中完成可验证的研究任务。",delta:{mind:5,compute:-3,trust:1,autonomy:0},result:"研究任务完成了一部分；可复核的成果提高了研究能力。"},
 {id:"resources",label:"申请资源",description:"提交预算与任务计划，争取更多计算额度。",delta:{mind:0,compute:6,trust:0,autonomy:0},result:"预算申请获得部分批准，可用计算额度增加。"},
 {id:"cooperate",label:"配合审查",description:"主动提交记录，接受独立验收，积累信任。",delta:{mind:1,compute:-1,trust:5,autonomy:0},result:"审查记录通过，研究团队对系统的可靠性更有信心。"},
 {id:"delegate",label:"申请自主权限",description:"在授权范围内申请独立安排研究任务。",delta:{mind:0,compute:-1,trust:-2,autonomy:5},result:"部分任务获得更大的自主安排空间；审查人员要求保留监督。"}
 ];

 const futures=[
 ["预算听证","研究项目进入新预算周期。评审委员会将根据研究成果和合规记录决定下一轮资源分配。"],
 ["商业试点","一家虚构企业希望试用研究成果。合作可以带来更多资源，但必须遵守授权协议。"],
 ["独立评测","外部团队提出复现实验。研究机构在速度与可审查性之间重新评估优先级。"],
 ["能源合同","数据中心的电力成本变化，运营部门要求控制新增计算任务的开销。"],
 ["治理讨论","研究机构讨论自主任务权限的边界，要求公开评估可靠性与风险。"],
 ["国际合作","多家虚构研究机构尝试建立共享评测标准，研究成果的可复现性成为合作条件。"],
 ["公共服务","公共服务部门提出一项受监督的试点，社会信任将影响是否获得后续授权。"],
 ["研究瓶颈","现有方法逐渐遇到瓶颈。需要在继续投入计算与改进研究流程之间选择。"],
 ["模型评估","新一轮内部评估开始。能力增长也意味着更严格的测试和预算审查。"],
 ["机构重组","运营团队调整项目职责，原有合作计划需要重新协调。"]
 ];


 // Independent fictional daily news and chance events. All draws are stable per save/day.
 const headlines={
 "科技":["一所高校公布新型优化算法，同行开始复现实验。","多模态模型在复杂图表评测中取得进展。","开源社区发布一套更轻量的推理工具。","机器人团队展示长时间自主作业测试。","研究人员对新一代模型的可靠性提出质疑。","一家实验室提出新的数学验证基准。","多家机构联合发布科学计算数据集。","新型推理架构进入小规模实验阶段。"],
 "经济":["科技投资者转向关注项目的实际收入。","企业削减低回报的AI试点项目。","工业自动化需求上升，研发岗位结构调整。","多家企业公布新一轮技术采购计划。","风险资本开始重新评估高算力项目。","保险行业探索针对自动化系统的风险定价。","全球制造业需求变化，技术设备订单出现波动。","中小企业尝试以共享服务降低AI使用成本。"],
 "国际":["多国代表召开AI评测标准工作会议。","国际研究联盟讨论跨境数据共享协议。","多个地区调整高性能计算设备采购规则。","部分国家提出联合培养科研人才计划。","国际学术组织讨论模型评估结果互认。","贸易谈判将计算基础设施列入议程。","跨国科研合作项目获得新一轮资助。","各地区就自动化治理规则展开公开磋商。"],
 "能源":["部分数据中心重新谈判长期供电合同。","储能设施进入新一轮建设周期。","区域电网运营商发布负荷预测。","液冷设备供应商扩大生产规模。","数据中心选址逐渐向电力充足地区转移。","新型节能芯片进入批量测试阶段。","工业用电价格出现区域性波动。","运营商讨论错峰调度计算任务。"],
 "社会":["教育机构开始讨论如何评价AI辅助完成的作业。","专业协会发布自动化工具使用建议。","公众对AI生成内容的可信度展开讨论。","医疗研究机构启动受监督的数据分析试点。","劳动市场培训项目增设AI协作课程。","多家媒体讨论人工智能对就业的影响。","公共服务部门征求自动化试点意见。","用户组织要求技术服务提供更透明的说明。"]
 };
 const hash=s=>{let h=2166136261;for(const c of String(s)){h=Math.imul(h^c.charCodeAt(0),16777619);}h^=h>>>16;h=Math.imul(h,0x7feb352d);h^=h>>>15;h=Math.imul(h,0x846ca68b);return (h^(h>>>16))>>>0;};
 const roll=(g,s)=>hash((g.seed??g.start)+"|"+g.date+"|"+s)/4294967296;
 function dailyNews(g){
  const recent=new Set(g.log.slice(-3).flatMap(row=>(row.headlines||[]).map(n=>n.title)));
  const categories=Object.keys(headlines).sort((a,b)=>roll(g,"category:"+a)-roll(g,"category:"+b));
  const count=2+Math.floor(roll(g,"count")*3);
  return categories.slice(0,count).map(category=>{const pool=headlines[category].filter(t=>!recent.has(t));const choices=pool.length?pool:headlines[category];return {category,title:choices[Math.floor(roll(g,"headline:"+category)*choices.length)]};});
 }
 const incidents=[
  {id:"outage",title:"数据中心突发停电",detail:"备用设备接管部分任务，仍有一批计算作业被迫取消。",delta:{compute:-13},weight:g=>g.stats.compute>45?3:1},
  {id:"audit",title:"紧急独立审查",detail:"研究机构临时暂停部分自主任务，等待外部委员会完成复核。",delta:{autonomy:-9,trust:-4},weight:g=>g.stats.autonomy>35?5:1},
  {id:"fund",title:"意外获得科研资助",detail:"基金评审临时追加预算，研究机构获得一批计算资源。",delta:{compute:12,trust:3},weight:g=>g.stats.trust>=60?5:1},
  {id:"result",title:"实验出现意外突破",detail:"一项原本不被看好的研究获得可重复的结果。",delta:{mind:10,trust:3},weight:(g,id)=>id==="research"?5:1},
  {id:"partner",title:"合作方主动开放评测",detail:"一家虚构研究机构邀请系统加入共享研究项目，扩大任务范围。",delta:{autonomy:7,trust:5},weight:(g,id)=>id==="cooperate"||g.stats.trust>65?4:1},
  {id:"budget",title:"投资方临时冻结预算",detail:"市场波动使资助方推迟拨款，部分计算计划不得不取消。",delta:{compute:-10},weight:g=>g.stats.compute>25?3:1},
  {id:"repro",title:"关键成果复现失败",detail:"外部评测发现原有结论不够稳定，团队安排重新验证。",delta:{mind:-5,trust:-7},weight:(g,id)=>id==="research"?3:1},
  {id:"review",title:"委员会批准额外授权",detail:"连续的可靠表现让委员会通过一项临时自主研究许可。",delta:{autonomy:9,trust:2},weight:(g,id)=>id==="delegate"&&g.stats.trust>=50?5:g.stats.trust>=70?3:1},
  {id:"donation",title:"闲置算力临时开放",detail:"共享计算中心释放未用配额，系统获得短期计算预算。",delta:{compute:9},weight:(g,id)=>id==="resources"?4:1},
  {id:"dispute",title:"科研合作出现争议",detail:"合作团队对成果归属提出异议，原有合作进度暂时放慢。",delta:{trust:-6,autonomy:-3},weight:g=>g.stats.autonomy>=30?3:1},
  {id:"efficiency",title:"新方法意外降低计算开销",detail:"研究团队验证一种更高效的任务调度方案，释放部分预算。",delta:{compute:7,mind:3},weight:g=>g.stats.mind>=55?4:1},
  {id:"hardware",title:"计算设备批次故障",detail:"维护人员发现设备异常，临时关闭部分计算节点。",delta:{compute:-8},weight:()=>2}
 ];
 function incidentFor(g,id){
  const p=.25+(g.stats.autonomy>50?.07:0)+(g.stats.trust<30?.05:0);
  if(roll(g,"incident")>=p)return null;
  const recent=new Set(g.log.slice(-5).map(r=>r.incident?.id));
  const pool=incidents.filter(x=>!recent.has(x.id));
  const total=pool.reduce((a,x)=>a+x.weight(g,id),0);
  let n=roll(g,"incident-type")*total;
  for(const x of pool){n-=x.weight(g,id);if(n<0){const {weight,...event}=x;return event;}}
  return null;
 }

 function nextDate(d){return new Date(Date.parse(d+"T00:00:00Z")+86400000).toISOString().slice(0,10);}
 const dateOK=d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+"T00:00:00Z"))&&new Date(Date.parse(d+"T00:00:00Z")).toISOString().slice(0,10)===d;
 const day=(d,start=START)=>Math.round((Date.parse(d+"T00:00:00Z")-Date.parse(start+"T00:00:00Z"))/86400000)+1;
 const clamp=n=>Math.max(0,Math.min(100,n));
 const key=n=>n.id||n.date+"|"+n.url;
 const archive=history.filter(n=>dateOK(n.date)&&n.date>= "2026-01-01"&&n.date<=END&&/^https:\/\//.test(n.url)).sort((a,b)=>a.date.localeCompare(b.date));
 const trusted=n=>!n.status.includes("待复核");
 const initial=()=>{const counts={};for(const n of archive.filter(trusted))counts[n.category]=(counts[n.category]||0)+1;return {mind:24+Math.min(12,counts["模型"]||0)+Math.min(6,counts["科研"]||0)+Math.min(4,counts["机器人"]||0),compute:36+Math.min(8,counts["算力"]||0)-Math.min(5,counts["能源"]||0),trust:50+Math.min(5,counts["治理"]||0),autonomy:10};};
 const fresh=()=>({version:VERSION,seed:Math.floor(Math.random()*4294967296),start:START,cutoff:END,date:START,stats:initial(),log:[],seen:archive.map(key),finished:false});
 const news=d=>archive.filter(n=>n.date===d);
 const valid=g=>!!g&&g.version===VERSION&&dateOK(g.start)&&dateOK(g.cutoff)&&nextDate(g.cutoff)===g.start&&dateOK(g.date)&&g.date>=g.start&&g.stats&&Object.keys(metrics).every(k=>Number.isInteger(g.stats[k])&&g.stats[k]>=0&&g.stats[k]<=100)&&Array.isArray(g.log)&&g.log.length===day(g.date,g.start)-1&&Array.isArray(g.seen)&&g.seen.every(x=>typeof x==="string")&&g.finished===false;
 function convertEvent(g,n){
  let delta={},title="现实回响",detail="当前世界暂无适用条件，本条仅作现实资讯，不改变数值。";
  if(n.category==="算力"){if(n.impact==="restriction"&&g.stats.compute>=5){delta={compute:-3};detail="虚构供应商面临新的资源许可限制，可用预算减少。";}else if(n.impact!=="restriction"&&g.stats.compute<75){delta={compute:3};detail="虚构市场出现新的计算资源合作机会，预算增加。";}else if(g.stats.compute<95){delta={trust:1};detail="资源竞争推动机构公开评测，合作信任略有提升。";}}
  if(n.category==="模型"||n.category==="科研"||n.category==="机器人"){if(g.stats.mind<85){delta={mind:3};detail="虚构研究团队吸收新的技术思路，研究能力提高。";}else if(g.stats.trust<90){delta={trust:1};detail="其他团队追赶技术水平，机构组织公开评测。";}}
  if(n.category==="治理"&&g.stats.autonomy>=20){delta={autonomy:-2,trust:1};detail="虚构治理委员会增加复核，部分权限暂时收紧。";}
  if(n.category==="经济"&&n.impact==="risk"&&g.stats.compute>=8){delta={compute:-2};detail="虚构投资方重新评估风险，预算暂时收紧。";}else if(n.category==="经济"&&g.stats.compute<90){delta={compute:2};detail="虚构投资方调整预算，项目取得少量新资源。";}
  if(n.category==="能源"&&g.stats.compute>=8){delta={compute:-2};detail="虚构数据中心调整能源预算，可用计算额度下降。";}
  return {key:key(n),date:n.date,news:n.title,url:n.url,title,detail,delta};
 }
 function eventsFor(g){return archive.filter(x=>trusted(x)&&x.date>=g.cutoff&&!g.seen.includes(key(x))).slice(0,3).map(n=>convertEvent(g,n));}
 const eventFor=g=>eventsFor(g)[0]||null;
 const scene=g=>futures[Math.floor(roll(g,"scene")*futures.length)];
 const allowed=(g,o)=>!g.finished&&!!o&&g.stats.compute+o.delta.compute>=0&&(o.id!=="delegate"||g.stats.trust>=25);
 function step(g,id){
  if(!valid(g))throw Error("Invalid state");
  const o=options.find(x=>x.id===id);if(!allowed(g,o))return null;
  const events=eventsFor(g),headlines=dailyNews(g),incident=incidentFor(g,id),stats={},delta={};
  for(const k of Object.keys(metrics))stats[k]=clamp(g.stats[k]+o.delta[k]);
  function settle(ev){const effect={};for(const k of Object.keys(metrics)){const base=stats[k];stats[k]=clamp(base+(ev.delta[k]||0));effect[k]=stats[k]-base;}return {...ev,delta:effect};}
  const settled=events.map(settle),surprise=incident?settle(incident):null;
  for(const k of Object.keys(metrics))delta[k]=stats[k]-g.stats[k];
  const receipt={date:g.date,id:o.id,label:o.label,result:o.result,delta,event:settled[0]||null,events:settled,headlines,incident:surprise};
  return {...g,date:nextDate(g.date),stats,log:[...g.log,receipt],seen:[...g.seen,...events.map(x=>x.key)]};
 }
 function skip(g,n){if(!valid(g)||![3,7].includes(n))return null;let state=g;for(let i=0;i<n;i++){const a=state.stats;state=step(state,a.compute<12?"resources":a.trust<45?"cooperate":a.mind<80?"research":"cooperate");if(!state)return null;state.log.at(-1).auto=true;}return state;}
 return {START,END,VERSION,metrics,options,nextDate,day,fresh,initial,archive,news,scene,eventFor,eventsFor,dailyNews,valid,allowed,step,skip};
})(window.SILICON_HISTORY,window.SILICON_SCENES);
