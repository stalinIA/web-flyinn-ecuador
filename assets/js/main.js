// === PARTÍCULAS ===
(function(){
  const c=document.getElementById('pts');
  if(!c)return;
  for(let i=0;i<20;i++){
    const p=document.createElement('div');
    p.className='pt';
    p.style.cssText=`left:${Math.random()*100}%;width:${Math.random()*3+1}px;height:${Math.random()*3+1}px;animation-duration:${Math.random()*15+10}s;animation-delay:${Math.random()*10}s`;
    c.appendChild(p);
  }
})();

// === NAV SCROLL ===
window.addEventListener('scroll',()=>{
  document.getElementById('nav').classList.toggle('s',scrollY>60);
});

// === HAMBURGER ===
function toggleNav(){
  document.getElementById('nl').classList.toggle('on');
  document.getElementById('hbg').classList.toggle('on');
}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{
  document.getElementById('nl').classList.remove('on');
  document.getElementById('hbg').classList.remove('on');
}));

// === REVEAL ===
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.1});
document.querySelectorAll('.rv').forEach(el=>ro.observe(el));

// === COUNTERS ===
const co=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target,t=parseInt(el.dataset.t),d=1800,s=t/(d/16);
  let cur=0;
  const ti=setInterval(()=>{
    cur=Math.min(cur+s,t);
    const n=Math.floor(cur);
    el.textContent=n.toLocaleString('es-EC');
    if(cur>=t){
      el.textContent=t>=1000?t.toLocaleString('es-EC')+'+':t===7?t+' años':t+'%';
      clearInterval(ti);
    }
  },16);
  co.unobserve(el);
}),{threshold:.5});
document.querySelectorAll('[data-t]').forEach(el=>co.observe(el));

// === COOKIES ===
function ckOk(){document.getElementById('ck').classList.add('off');try{localStorage.setItem('fk','1')}catch(e){}}
function ckNo(){document.getElementById('ck').classList.add('off');try{localStorage.setItem('fk','0')}catch(e){}}
try{if(localStorage.getItem('fk'))document.getElementById('ck').classList.add('off')}catch(e){}

// === MODALES ===
function abrirModal(id){document.getElementById('modal-'+id).classList.add('on');document.body.style.overflow='hidden'}
function cerrarModal(id){document.getElementById('modal-'+id).classList.remove('on');document.body.style.overflow=''}
document.querySelectorAll('.modal-ov').forEach(m=>{
  m.addEventListener('click',e=>{if(e.target===m){m.classList.remove('on');document.body.style.overflow=''}});
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')document.querySelectorAll('.modal-ov.on').forEach(m=>{m.classList.remove('on');document.body.style.overflow=''});
});

// === FORMULARIO ===
document.getElementById('flyinn-form').addEventListener('submit',function(e){
  e.preventDefault();
  const err=document.getElementById('ferr');
  err.style.display='none';
  const n=document.getElementById('nombres').value.trim();
  const ap=document.getElementById('apellidos').value.trim();
  const correo=document.getElementById('correo').value.trim();
  const tl=document.getElementById('telefono').value.trim();
  const ci=document.getElementById('ciudad').value;
  const de=document.getElementById('destino').value;
  const cp=document.getElementById('cp').checked;
  const tarjetas=document.querySelectorAll('input[name="tarjeta"]:checked');
  if(!n||!ap){err.textContent='⚠️ Ingresa tu nombre completo.';err.style.display='block';return}
  if(!correo||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)){err.textContent='⚠️ Ingresa un correo válido.';err.style.display='block';return}
  if(!tl){err.textContent='⚠️ Ingresa tu número de teléfono.';err.style.display='block';return}
  if(!ci){err.textContent='⚠️ Selecciona tu ciudad.';err.style.display='block';return}
  if(!de){err.textContent='⚠️ Selecciona un destino de interés.';err.style.display='block';return}
  if(tarjetas.length===0){err.textContent='⚠️ Selecciona al menos una forma de pago.';err.style.display='block';return}
  if(!cp){err.textContent='⚠️ Debes aceptar la Política de Privacidad para continuar.';err.style.display='block';return}

  // Payload Klaviyo — reemplazar TU_API_KEY con tu clave real
  const payload={
    data:{type:"profile",attributes:{
      email:correo,first_name:n,last_name:ap,phone_number:tl,
      location:{city:ci,country:"Ecuador"},
      properties:{
        destino:de,
        viajeros:document.getElementById('viajeros').value,
        fecha:document.getElementById('fecha').value,
        tarjetas:Array.from(tarjetas).map(t=>t.value).join(', '),
        mensaje:document.getElementById('mensaje').value,
        marketing:document.getElementById('cm').checked,
        fuente:"Landing Flyinn Ecuador - Cliente Final",
        fecha_registro:new Date().toISOString()
      }
    }}
  };
  console.log('Klaviyo payload:', JSON.stringify(payload,null,2));
  // fetch('https://a.klaviyo.com/client/profiles/',{method:'POST',headers:{'Content-Type':'application/json','revision':'2023-12-15','Authorization':'Klaviyo-API-Key TU_API_KEY'},body:JSON.stringify(payload)});

  document.getElementById('fcon').style.display='none';
  document.getElementById('fsuc').style.display='block';
  document.getElementById('fsuc').scrollIntoView({behavior:'smooth',block:'center'});
});
