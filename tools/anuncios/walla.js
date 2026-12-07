window.sl=ms=>new Promise(r=>setTimeout(r,ms));
window.wedit=async(k,dir,n)=>{const r=[];const W=window._W||(window._W=await (await fetch('https://raw.githubusercontent.com/Metra76/GameStockPro/main/tools/anuncios/walla-zapas.json?'+Date.now())).json());const o=W[k];
const S=(sel,v)=>{const e=document.querySelector(sel);const proto=e.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;e.focus();Object.getOwnPropertyDescriptor(proto,'value').set.call(e,v);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));e.blur();return e.value};
r.push(S('input[name=title]',o.t),S('textarea[name=description]',o.d).length,S('input[name=price_amount]',String(o.p)));
// delete existing photos
for(let i=0;i<15;i++){const b=document.querySelector('.DropAreaPreview__close-button');if(!b)break;b.click();await sl(600);const y=[...document.querySelectorAll('button,walla-button')].find(x=>/S[ií], elim[ií]nala/i.test(x.innerText||x.getAttribute('text')||''));if(y){(y.shadowRoot?.querySelector('button')||y).click();}await sl(800);}
r.push('left:'+document.querySelectorAll('.DropAreaPreview__close-button').length);
const base='https://raw.githubusercontent.com/Metra76/GameStockPro/main/tools/anuncios/fotos/'+dir+'/';const fs=[];for(let i=1;i<=Math.min(n,10);i++){const b=await (await fetch(base+i+'.jpg')).blob();fs.push(new File([b],dir+'-'+i+'.jpg',{type:'image/jpeg'}));}
const inp=document.querySelector('input[type=file]');const dt=new DataTransfer();fs.forEach(f=>dt.items.add(f));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));await sl(12000);
r.push('fotos:'+document.querySelectorAll('.DropAreaPreview__close-button').length);
const ship=[...document.querySelectorAll('input[type=checkbox]')].filter(c=>/^[0-9a-f-]{36}$/.test(c.id)).pop();if(ship&&ship.checked){ship.click();await sl(800);}r.push('envio:'+ship?.checked);
r.push('color:'+[...document.querySelectorAll('input[type=checkbox]')].filter(c=>c.checked&&!/^[0-9a-f-]{36}$/.test(c.id)).map(c=>c.id||c.name).join(','));
window.scrollTo(0,document.body.scrollHeight);return r.join(' · ')};
