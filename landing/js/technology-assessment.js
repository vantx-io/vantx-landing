(function(){
"use strict";
function prioritize(answers){
 if(!Array.isArray(answers)||answers.length!==6||answers.some(v=>!["0","1","2","unknown"].includes(v)))throw new TypeError("Six valid answers required");
 const groups={gap:[],partial:[],unknown:[],established:[]};
 answers.forEach((v,index)=>groups[({"0":"gap","1":"partial","2":"established",unknown:"unknown"})[v]].push(index));return groups;
}
function buildReport(groups,isEs){
 const labels=[['Architecture and technical debt','Arquitectura y deuda técnica'],['Performance and scalability','Rendimiento y escalabilidad'],['Cloud and unit costs','Cloud y costos unitarios'],['Quality and delivery','Calidad y entregas'],['Observability and reliability','Observabilidad y confiabilidad'],['AI and automation','IA y automatización']];
 const recommendations=isEs?['Documenta dependencias críticas, riesgos y responsables.','Mide flujos críticos antes de aumentar la demanda.','Controla uso, coste unitario y oportunidades de optimización.','Automatiza pruebas críticas y úsalas para decidir releases.','Define SLOs, alertas accionables y revisiones de incidentes.','Evalúa seguridad, resultados y supervisión humana.']:['Document critical dependencies, risks and owners.','Measure critical flows before increasing demand.','Track utilization, unit cost and optimization opportunities.','Automate critical tests and use them for release decisions.','Define SLOs, actionable alerts and incident reviews.','Evaluate security, outcomes and human oversight.'];
 const lines=[isEs?'Informe orientativo de autodiagnóstico VANTX':'VANTX technology self-assessment guidance report','',isEs?'Orientativo; no es una auditoría certificada. Las respuestas no se almacenan ni transmiten.':'Indicative only; not a certified audit. Answers are not stored or transmitted.',''];
 for(const kind of ['gap','unknown','partial','established']) for(const index of groups[kind]) lines.push(`${labels[index][isEs?1:0]} — ${recommendations[index]}`);
 return lines.join('\n');
}
if(typeof module!=="undefined"&&module.exports)module.exports={prioritize,buildReport};
if(typeof document==="undefined")return;
const form=document.getElementById("assessment-form");if(!form)return;
const isEs=document.documentElement.lang==="es",prefix=isEs?"/es":"";
const labels=[["Architecture and technical debt","Arquitectura y deuda técnica","/services/technology-assessment"],["Performance and scalability","Rendimiento y escalabilidad","/services/performance"],["Cloud and unit costs","Cloud y costos unitarios","/services/cloud-finops"],["Quality and delivery","Calidad y entregas","/services/qa-tech-lead"],["Observability and reliability","Observabilidad y confiabilidad","/services/observability"],["AI and automation","IA y automatización","/services/ai-automation"]];
const results=document.getElementById("assessment-results"),list=document.getElementById("assessment-priorities"),summary=document.getElementById("assessment-summary"),heading=document.getElementById("assessment-result-heading"),download=document.getElementById("assessment-download");
form.querySelector('button[type="submit"]').disabled=false;
const names=isEs?{gap:"Brecha declarada",partial:"Mejora parcial",unknown:"Falta evidencia",established:"Establecido según tus respuestas"}:{gap:"Self-reported gap",partial:"Partial practice",unknown:"Evidence needed",established:"Established according to your answers"};
form.addEventListener("submit",event=>{
 event.preventDefault();if(!form.reportValidity())return;
 const data=new FormData(form),groups=prioritize(Array.from({length:6},(_,i)=>data.get("q"+i)));list.replaceChildren();
 for(const kind of ["gap","unknown","partial","established"])for(const index of groups[kind]){
  const item=document.createElement("li"),a=document.createElement("a");a.href=prefix+labels[index][2];a.className="oh-link";a.textContent=labels[index][isEs?1:0];item.append(a,document.createTextNode(" — "+names[kind]));list.append(item);}
 summary.textContent=isEs?`${groups.gap.length} brechas declaradas, ${groups.unknown.length} áreas por medir y ${groups.partial.length} prácticas parciales. No es una calificación certificada.`:`${groups.gap.length} self-reported gaps, ${groups.unknown.length} areas to measure and ${groups.partial.length} partial practices. This is not a certified rating.`;
 results.hidden=false;heading.focus();
 if(download)download.onclick=()=>{const url=URL.createObjectURL(new Blob([buildReport(groups,isEs)],{type:"text/plain;charset=utf-8"})),anchor=document.createElement("a");anchor.href=url;anchor.download=isEs?"informe-autodiagnostico-vantx.txt":"vantx-self-assessment-report.txt";anchor.click();URL.revokeObjectURL(url)};
});
form.addEventListener("reset",()=>{results.hidden=true;list.replaceChildren();summary.textContent="";});
})();
