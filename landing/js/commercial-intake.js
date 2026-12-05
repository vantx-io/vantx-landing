(function(){
"use strict";
const fields=[["topic","Primary challenge","Desafío principal",[["assessment","Architecture, debt or independent assessment","Arquitectura, deuda o auditoría independiente"],["performance","Performance and capacity","Rendimiento y capacidad"],["cost","Cloud costs and efficiency","Costos cloud y eficiencia"],["reliability","Observability and reliability","Observabilidad y confiabilidad"],["quality","Quality and release confidence","Calidad y confianza en entregas"],["automation","AI and automation","IA y automatización"],["continuous","Ongoing engineering support","Continuidad de ingeniería"],["partner","Commercial or technology partnership","Alianza comercial o tecnológica"],["unknown","Not sure yet","Aún no lo sé"]]],["impact","Business impact","Impacto en el negocio",[["growth","Growth or conversion","Crecimiento o conversión"],["cost","Operating cost","Costo de operación"],["risk","Operational or delivery risk","Riesgo operacional o de entrega"],["capacity","Capacity or scalability","Capacidad o escalabilidad"],["unknown","Not quantified yet","Aún no cuantificado"]]],["timing","Decision horizon","Horizonte de decisión",[["urgent","Within 30 days","En 30 días"],["quarter","Within this quarter","Durante este trimestre"],["later","Later / exploring","Más adelante / exploración"],["unknown","Not defined","No definido"]]],["stage","Current situation","Situación actual",[["baseline","Need an initial diagnosis","Necesitamos diagnóstico inicial"],["evidence","Have evidence and need a plan","Tenemos evidencia y necesitamos un plan"],["delivery","Ready to scope a project","Queremos definir un proyecto"],["ongoing","Need recurring support","Necesitamos apoyo recurrente"],["unknown","Not defined","No definido"]]],["role","Your perspective","Tu perspectiva",[["executive","Business leadership","Dirección de negocio"],["finance","Finance or procurement","Finanzas o compras"],["engineering","Technology or engineering","Tecnología o ingeniería"],["partner","Partner / integrator","Partner / integrador"],["other","Other / prefer not to say","Otra / prefiero no indicar"]]]];
const topics=[["assessment","Architecture, debt or independent assessment","Arquitectura, deuda o auditoría independiente","/services/technology-assessment"],["performance","Performance and capacity","Rendimiento y capacidad","/services/performance"],["cost","Cloud costs and efficiency","Costos cloud y eficiencia","/services/cloud-finops"],["reliability","Observability and reliability","Observabilidad y confiabilidad","/services/observability"],["quality","Quality and release confidence","Calidad y confianza en entregas","/services/qa-tech-lead"],["automation","AI and automation","IA y automatización","/services/ai-automation"],["continuous","Ongoing engineering support","Continuidad de ingeniería","/services/continuous-engineering"],["partner","Commercial or technology partnership","Alianza comercial o tecnológica","/partners"],["unknown","Not sure yet","Aún no lo sé","/services/technology-assessment"]];
const sources={"direct":["Website / direct","Web / directo"],"labs":["VANTX Labs","VANTX Labs"],"impact":["Business impact calculator","Calculadora de impacto económico"],"cloud":["Cloud calculator","Calculadora cloud"],"assessment":["Technology self-assessment","Autodiagnóstico tecnológico"],"ceo":["CEO perspective","Perspectiva CEO"],"cfo":["CFO perspective","Perspectiva CFO"],"cto":["CTO perspective","Perspectiva CTO"],"portfolio":["Capability portfolio","Portafolio de capacidades"],"partner":["Partner Network","Partner Network"],"optimize":["Optimize roadmap","Roadmap Optimize"]};
function sourceCode(value){return Object.prototype.hasOwnProperty.call(sources,value)?value:"direct";}
function buildBrief(input,locale){
 const i=locale==="es"?1:0;
 const rows=[i?"Solicitud inicial de diagnóstico VANTX":"VANTX initial assessment request",i?"Origen: "+sources[sourceCode(input.source)][i]:"Source: "+sources[sourceCode(input.source)][i]];
 for(const f of fields){const choice=f[3].find(v=>v[0]===input[f[0]]);if(!choice)throw new TypeError("Invalid "+f[0]);rows.push(f[i+1]+": "+choice[i+1]);}
 const note=typeof input.notes==="string"?input.notes.trim().replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g,"").slice(0,300):"";
 if(note)rows.push((i?"Objetivo adicional: ":"Additional objective: ")+note);
 rows.push("",i?"Solicito evaluar alcance, disponibilidad y próximos pasos.":"Please assess scope, availability and next steps.");
 const selected=topics.find(t=>t[0]===input.topic);
 return {text:rows.join("\n"),route:(i?"/es":"")+selected[3],label:selected[i+1]};
}
function emailDraft(text,locale){if(typeof text!=="string"||!text.trim()||text.length>1600)throw new RangeError("Invalid brief");return "mailto:hello@vantx.io?subject="+encodeURIComponent(locale==="es"?"VANTX — Solicitud de diagnóstico":"VANTX — Assessment request")+"&body="+encodeURIComponent(text);}
if(typeof module!=="undefined"&&module.exports)module.exports={buildBrief,sourceCode,emailDraft};
if(typeof document==="undefined")return;
const root=document.getElementById("intake-inputs");if(!root)return;
const locale=document.documentElement.lang==="es"?"es":"en",i=locale==="es"?1:0;
const selects=Array.from(root.querySelectorAll("[data-intake-field]")),notes=document.getElementById("intake-notes"),result=document.getElementById("intake-result"),status=document.getElementById("intake-status"),brief=document.getElementById("intake-brief"),heading=document.getElementById("intake-result-heading"),rec=document.getElementById("intake-recommendation"),generate=document.getElementById("intake-generate"),reset=document.getElementById("intake-reset");
const source=sourceCode(new URLSearchParams(window.location.search).get("source"));
const preset={impact:"performance",cloud:"cost",assessment:"assessment",partner:"partner",cfo:"cost",optimize:"cost"};
if(preset[source])document.getElementById("intake-topic").value=preset[source];
if(source==="ceo")document.getElementById("intake-role").value="executive";
if(source==="cfo")document.getElementById("intake-role").value="finance";
if(source==="cto")document.getElementById("intake-role").value="engineering";
if(source==="partner")document.getElementById("intake-role").value="partner";
document.getElementById("intake-source").textContent=(i?"Origen: ":"Source: ")+sources[source][i];
function invalidate(){result.hidden=true;brief.value="";status.textContent=i?"Genera un nuevo resumen con las opciones actuales.":"Generate a new brief from the current options.";}
function render(){for(const s of selects)if(!s.reportValidity())return;
 try{const input=Object.fromEntries(selects.map(s=>[s.dataset.intakeField,s.value]));const out=buildBrief({...input,source,notes:notes.value},locale);brief.value=out.text;rec.href=out.route;rec.textContent=out.label;result.hidden=false;status.textContent=i?"Resumen preparado localmente. No se ha enviado.":"Brief prepared locally. Nothing has been sent.";heading.focus();}catch(e){invalidate();}
}
generate.addEventListener("click",render);
for(const s of selects)s.addEventListener("change",invalidate);
notes.addEventListener("input",invalidate);
reset.addEventListener("click",()=>{selects.forEach(s=>s.value="");notes.value="";invalidate();selects[0].focus();});
document.getElementById("intake-copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(brief.value);status.textContent=i?"Resumen copiado.":"Brief copied.";}catch(e){brief.focus();brief.select();status.textContent=i?"Texto seleccionado; cópialo manualmente.":"Text selected; copy it manually.";}});
document.getElementById("intake-email").addEventListener("click",()=>{try{window.location.href=emailDraft(brief.value,locale);status.textContent=i?"Revisa tu aplicación de correo; no se ha confirmado ningún envío.":"Check your email application; no delivery has been confirmed.";}catch(e){status.textContent=i?"Revisa el texto de la solicitud.":"Review the request text.";brief.focus();}});
generate.disabled=false;reset.disabled=false;
})();
