/* Pure model + local browser UI. No submissions or telemetry. */
(function(){
'use strict';
function calculate(x){
 const {spend,eligible,opportunity,realization,investment,ongoing}=x;
 if(![spend,eligible,opportunity,realization,investment,ongoing].every(Number.isFinite)||[spend,investment,ongoing].some(n=>n<0)||[eligible,opportunity,realization].some(n=>n<0||n>100))throw new RangeError('Invalid assumptions');
 const gross=spend*(eligible/100)*(opportunity/100)*(realization/100);
 const net=gross-ongoing,year=12*net-investment,cost=investment+12*ongoing;
 return {gross,net,year,roi:cost>0?year/cost*100:null,payback:net>0?investment/net:null};
}
if(typeof module!=='undefined'&&module.exports){module.exports={calculate};return;}
const form=document.getElementById('roi-form');if(!form)return;
const es=document.documentElement.lang==='es',locale=es?'es-CL':'en-US';
const usd=new Intl.NumberFormat(locale,{style:'currency',currency:'USD',maximumFractionDigits:0});
const number=new Intl.NumberFormat(locale,{maximumFractionDigits:1});
function render(e){if(e)e.preventDefault();if(!form.checkValidity()){form.reportValidity();return;}const x=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,Number(v)]));const r=calculate(x);const set=(k,v)=>{document.getElementById('result-'+k).textContent=v};for(const k of ['gross','net','year'])set(k,usd.format(r[k]));set('roi',r.roi===null?'—':number.format(r.roi)+'%');set('payback',r.payback===null?(es?'Sin recuperación':'No payback'):number.format(r.payback)+(es?' meses':' months'));document.getElementById('roi-warning').textContent=r.net<=0?(es?'El escenario no genera beneficio mensual positivo.':'This scenario has no positive monthly benefit.'):(r.year<0?(es?'La inversión no se recupera durante los primeros 12 meses.':'The investment does not pay back in the first 12 months.'):'');}
form.addEventListener('submit',render);render();
})();
