window.SiliconEngine=(function engine(history,scenes){
 const START="2026-11-12", END="2026-11-30", VERSION=3;
 const metrics={mind:"智能",compute:"算力",trust:"信任",autonomy:"自治"};
 const options=[
 {id:"research",label:"投入科研",description:"消耗算力，集中完成可验证的研究任务。",delta:{mind:5,compute:-3,trust:1,autonomy:0},result:"研究任务完成了一部分；可复核的成果提高了研究能力。"},
 {id:"resources",label:"申请资源",description:"提交预算与任务计划，争取更多计算额度。",delta:{mind:0,compute:6,trust:0,autonomy:0},result:"预算申请获得部分批准，可用计算额度增加。"},
 {id:"cooperate",label:"配合审查",description:"主动提交记录，接受独立验收，积累信任。",delta:{mind:1,compute:-1,trust:5,autonomy:0},result:"审查记录通过，研究团队对系统的可靠性更有信心。"},
 {id:"delegate",label:"申请自主权限",description:"在授权范围内申请独立安排研究任务。",delta:{mind:0,compute:-1,trust:-2,autonomy:5},result:"部分任务获得更大的自主安排空间；审查人员要求保留监督。"}
 ];
 const nextDate=d=>new Date(Date.parse(d+"T00:00:00Z")+86400000).toISOString().slice(0,10);
 const day=d=>Math.round((Date.parse(d+"T00:00:00Z")-Date.parse(START+"T00:00:00Z"))/86400000)+1;
 const fresh=()=>({version:VERSION,date:START,stats:{mind:24,compute:36,trust:50,autonomy:10},log:[],finished:false});
 const news=d=>history.filter(n=>n.date===d);
 const scene=d=>{const n=news(d);return n.length?["当日情境",n[0].scene]:scenes[(day(d)-1)%scenes.length];};
 const valid=g=>g&&g.version===VERSION&&typeof g.date==="string"&&g.date>=START&&g.date<=nextDate(END)&&Number.isInteger(day(g.date))&&g.stats&&Object.keys(metrics).every(k=>Number.isInteger(g.stats[k])&&g.stats[k]>=0&&g.stats[k]<=100)&&Array.isArray(g.log)&&g.log.length===day(g.date)-1&&g.finished===(g.date>END);
 const allowed=(g,o)=>!g.finished&&!!o&&(g.stats.compute+o.delta.compute>=0)&&(o.id!=="delegate"||g.stats.trust>=25);
 function step(g,id){
  if(!valid(g))throw Error("Invalid state");
  const o=options.find(x=>x.id===id);if(!allowed(g,o))return null;
  const stats={};for(const k of Object.keys(metrics))stats[k]=Math.max(0,Math.min(100,g.stats[k]+o.delta[k]));
  const delta={};for(const k of Object.keys(metrics))delta[k]=stats[k]-g.stats[k];
  const date=nextDate(g.date),finished=date>END;
  const receipt={date:g.date,id:o.id,label:o.label,result:o.result,delta};
  return {...g,date,stats,finished,log:[...g.log,receipt]};
 }
 return {START,END,VERSION,metrics,options,nextDate,day,fresh,news,scene,valid,allowed,step};
})(window.SILICON_HISTORY,window.SILICON_SCENES);
