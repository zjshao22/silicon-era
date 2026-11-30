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

 function nextDate(d){return new Date(Date.parse(d+"T00:00:00Z")+86400000).toISOString().slice(0,10);}
 const dateOK=d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+"T00:00:00Z"))&&new Date(Date.parse(d+"T00:00:00Z")).toISOString().slice(0,10)===d;
 const day=(d,start=START)=>Math.round((Date.parse(d+"T00:00:00Z")-Date.parse(start+"T00:00:00Z"))/86400000)+1;
 const clamp=n=>Math.max(0,Math.min(100,n));
 const key=n=>n.id||n.date+"|"+n.url;
 const archive=history.filter(n=>dateOK(n.date)&&n.date>= "2026-01-01"&&n.date<=END&&/^https:\/\//.test(n.url)).sort((a,b)=>a.date.localeCompare(b.date));
 const trusted=n=>!n.status.includes("待复核");
 const initial=()=>{const counts={};for(const n of archive.filter(trusted))counts[n.category]=(counts[n.category]||0)+1;return {mind:24+Math.min(12,counts["模型"]||0)+Math.min(6,counts["科研"]||0)+Math.min(4,counts["机器人"]||0),compute:36+Math.min(8,counts["算力"]||0)-Math.min(5,counts["能源"]||0),trust:50+Math.min(5,counts["治理"]||0),autonomy:10};};
 const fresh=()=>({version:VERSION,start:START,cutoff:END,date:START,stats:initial(),log:[],seen:archive.map(key),finished:false});
 const news=d=>archive.filter(n=>n.date===d);
 const valid=g=>!!g&&g.version===VERSION&&dateOK(g.start)&&dateOK(g.cutoff)&&nextDate(g.cutoff)===g.start&&dateOK(g.date)&&g.date>=g.start&&g.stats&&Object.keys(metrics).every(k=>Number.isInteger(g.stats[k])&&g.stats[k]>=0&&g.stats[k]<=100)&&Array.isArray(g.log)&&g.log.length===day(g.date,g.start)-1&&Array.isArray(g.seen)&&g.seen.every(x=>typeof x==="string")&&g.finished===false;
 function eventFor(g){
  const n=archive.find(x=>trusted(x)&&x.date>=g.cutoff&&!g.seen.includes(key(x)));
  if(!n)return null;
  let delta={},title="现实回响",detail="当前世界暂无适用条件，本条仅作现实资讯，不改变数值。";
  if(n.category==="算力"){if(n.impact==="restriction"&&g.stats.compute>=5){delta={compute:-3};detail="虚构供应商面临新的资源许可限制，可用预算减少。";}else if(n.impact!=="restriction"&&g.stats.compute<75){delta={compute:3};detail="虚构市场出现新的计算资源合作机会，预算增加。";}else if(g.stats.compute<95){delta={trust:1};detail="资源竞争推动机构公开评测，合作信任略有提升。";}}
  if(n.category==="模型"||n.category==="科研"||n.category==="机器人"){if(g.stats.mind<85){delta={mind:3};detail="虚构研究团队吸收新的技术思路，研究能力提高。";}else if(g.stats.trust<90){delta={trust:1};detail="其他团队追赶技术水平，机构组织公开评测。";}}
  if(n.category==="治理"&&g.stats.autonomy>=20){delta={autonomy:-2,trust:1};detail="虚构治理委员会增加复核，部分权限暂时收紧。";}
  if(n.category==="经济"&&n.impact==="risk"&&g.stats.compute>=8){delta={compute:-2};detail="虚构投资方重新评估风险，预算暂时收紧。";}else if(n.category==="经济"&&g.stats.compute<90){delta={compute:2};detail="虚构投资方调整预算，项目取得少量新资源。";}
  if(n.category==="能源"&&g.stats.compute>=8){delta={compute:-2};detail="虚构数据中心调整能源预算，可用计算额度下降。";}
  return {key:key(n),date:n.date,news:n.title,url:n.url,title,detail,delta};
 }
 const scene=g=>futures[(day(g.date,g.start)-1)%futures.length];
 const allowed=(g,o)=>!g.finished&&!!o&&g.stats.compute+o.delta.compute>=0&&(o.id!=="delegate"||g.stats.trust>=25);
 function step(g,id){
  if(!valid(g))throw Error("Invalid state");
  const o=options.find(x=>x.id===id);if(!allowed(g,o))return null;
  const ev=eventFor(g),stats={},delta={},effect={};
  for(const k of Object.keys(metrics)){const base=clamp(g.stats[k]+o.delta[k]);stats[k]=clamp(base+(ev?.delta[k]||0));delta[k]=stats[k]-g.stats[k];effect[k]=stats[k]-base;}
  const receipt={date:g.date,id:o.id,label:o.label,result:o.result,delta,event:ev?{...ev,delta:effect}:null};
  return {...g,date:nextDate(g.date),stats,log:[...g.log,receipt],seen:ev?[...g.seen,ev.key]:g.seen};
 }
 function skip(g,n){if(!valid(g)||![3,7].includes(n))return null;let state=g;for(let i=0;i<n;i++){const a=state.stats;state=step(state,a.compute<12?"resources":a.trust<45?"cooperate":a.mind<80?"research":"cooperate");if(!state)return null;state.log.at(-1).auto=true;}return state;}
 return {START,END,VERSION,metrics,options,nextDate,day,fresh,initial,archive,news,scene,eventFor,valid,allowed,step,skip};
})(window.SILICON_HISTORY,window.SILICON_SCENES);
