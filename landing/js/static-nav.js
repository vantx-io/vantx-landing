/* Static localized pages: no translation fetch or third-party requests. */
(() => {
 const nav=document.querySelector('.nav'), toggle=nav?.querySelector('.nav__mobile-toggle'), drawer=nav?.querySelector('.nav__drawer');
 if(!toggle||!drawer)return;
 const close=()=>{nav.classList.remove('is-open');drawer.classList.remove('is-open');document.body.classList.remove('nav-open');toggle.setAttribute('aria-expanded','false');toggle.focus();};
 toggle.addEventListener('click',()=>{if(toggle.getAttribute('aria-expanded')==='true'){close();return;}nav.classList.add('is-open');drawer.classList.add('is-open');document.body.classList.add('nav-open');toggle.setAttribute('aria-expanded','true');drawer.querySelector('a,button')?.focus();});
 drawer.addEventListener('click',e=>{if(e.target.closest('a'))close();});
 document.addEventListener('keydown',e=>{if(toggle.getAttribute('aria-expanded')!=='true')return;if(e.key==='Escape')close();if(e.key==='Tab'){const items=[...drawer.querySelectorAll('a[href],button:not([disabled])')];if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1)?.focus();}else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0]?.focus();}}});
 matchMedia('(min-width: 951px)').addEventListener('change',e=>{if(e.matches&&toggle.getAttribute('aria-expanded')==='true')close();});
})();
