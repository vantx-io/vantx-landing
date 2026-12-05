(function(){
"use strict";
// Only set exact owner-approved, publicly verified event links. Empty disables the button.
const links=Object.freeze({
  discovery:"",
  assessment:"",
  partners:""
});
function validateBookingLink(value){
 if(typeof value!=="string"||!value)return null;
 try{
  const u=new URL(value);
  // Direct public event links only; no arbitrary origins, credentials or tracking parameters.
  if(u.protocol!=="https:"||u.hostname!=="cal.com"||u.port||u.username||u.password||u.search||u.hash)return null;
  if(!/^\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+\/?$/.test(u.pathname))return null;
  return u.href;
 }catch(e){return null;}
}
if(typeof module!=="undefined"&&module.exports)module.exports={validateBookingLink};
if(typeof document==="undefined")return;
const section=document.getElementById("booking-options");if(!section)return;
let visible=false;
section.querySelectorAll("[data-cal-booking]").forEach(a=>{
 const k=a.dataset.calBooking;
 const href=Object.prototype.hasOwnProperty.call(links,k)?validateBookingLink(links[k]):null;
 if(!href){a.hidden=true;a.removeAttribute("href");return;}
 a.href=href;a.hidden=false;visible=true;
});
section.hidden=!visible;
})();
