(function(){
"use strict";
const limits={"sessions":1000000000,"conversion":100,"ticket":1000000,"uplift":100,"contribution":100,"savings":1000000000,"recurring":1000000000,"investment":1000000000,"delay":12};
function calculate(input){
 for(const [k,max] of Object.entries(limits)){if(typeof input[k]!=="number"||!Number.isFinite(input[k])||input[k]<0||input[k]>max)throw new RangeError("Invalid "+k);}
 if(!Number.isInteger(input.sessions)||!Number.isInteger(input.delay))throw new RangeError("Sessions and delay must be integers");
 const baseline=input.sessions*(input.conversion/100)*input.ticket;
 const delta=Math.min(1-input.conversion/100,input.conversion/100*input.uplift/100);
 const extraRevenue=input.sessions*delta*input.ticket;
 const extraContribution=extraRevenue*input.contribution/100;
 const gross=extraContribution+input.savings;
 const netMonthly=gross-input.recurring;
 const totalCost=input.investment+12*input.recurring;
 const yearNet=(12-input.delay)*gross-totalCost;
 const roi=totalCost>0?100*yearNet/totalCost:null;
 const preBenefitOutlay=input.investment+input.delay*input.recurring;
 const payback=netMonthly>0?(preBenefitOutlay>0?input.delay+preBenefitOutlay/netMonthly:0):null;
 return {baseline,extraRevenue,extraContribution,netMonthly,yearNet,roi,payback};
}
function sensitivity(input){return [.5,1,1.5].map(f=>calculate({...input,uplift:Math.min(100,input.uplift*f)}).yearNet);}
if(typeof module!=="undefined"&&module.exports)module.exports={calculate,sensitivity};
if(typeof document==="undefined")return;
const root=document.getElementById("impact-inputs");if(!root)return;
const es=document.documentElement.lang==="es",fields=Array.from(root.querySelectorAll("[data-impact-field]")),currency=document.getElementById("impact-currency"),calc=document.getElementById("impact-calculate"),print=document.getElementById("impact-print"),warning=document.getElementById("impact-warning");
function update(){
 for(const input of fields){if(!input.reportValidity())return false;}
 const data=Object.fromEntries(fields.map(f=>[f.dataset.impactField,f.valueAsNumber]));
 try{
  const result=calculate(data),money=new Intl.NumberFormat(es?"es-CL":"en-US",{style:"currency",currency:currency.value}),num=new Intl.NumberFormat(es?"es-CL":"en-US",{maximumFractionDigits:2});
  for(const [key,value] of Object.entries(result)){
   document.getElementById("impact-result-"+key).textContent=value===null?(es?"No estimable":"Not estimable"):key==="roi"?num.format(value)+"%":key==="payback"?num.format(value)+(es?" meses":" months"):money.format(value);
  }
  sensitivity(data).forEach((value,i)=>document.getElementById("impact-"+["low","base","high"][i]).textContent=money.format(value));
  warning.textContent=result.netMonthly<=0?(es?"El beneficio mensual neto no es positivo; no se estima recuperación.":"Monthly net benefit is not positive; payback is not estimated."):(es?"Escenario ilustrativo; no garantiza ingresos ni ahorro.":"Illustrative scenario; no guaranteed revenue or savings.");
  return true;
 }catch(e){warning.textContent=es?"Revisa los supuestos.":"Check assumptions.";return false;}
}
calc.addEventListener("click",update);print.addEventListener("click",()=>{if(update())window.print()});calc.disabled=false;print.disabled=false;update();
})();
