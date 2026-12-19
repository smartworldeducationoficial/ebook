/* =====================================================================
   SmartMat · módulo común
   Firebase, inicio y cierre de sesión, progreso de cada tomo y cierre
   por inactividad. Lo usan index.html y todas las páginas de tomos/.
   ===================================================================== */
(function(){
const CONFIG={
 apiKey:"AIzaSyBbcoRrlFJOr52aHfRVCnWKKh0CjRtIFIE",
 authDomain:"smartmat-735cd.firebaseapp.com",
 projectId:"smartmat-735cd",
 storageBucket:"smartmat-735cd.firebasestorage.app",
 messagingSenderId:"397348560618",
 appId:"1:397348560618:web:07b8e364e459be10c88193"
};
const DOM='smartmat.app',ADMIN='admin@smartmat.app';
const IDLE_MIN=15;                       // minutos sin tocar nada antes de cerrar la sesión
const IDLE_MS=IDLE_MIN*60000,WARN_MS=60000;
const LKEY='smartmat-actividad',MKEY='smartmat-aviso';

firebase.initializeApp(CONFIG);
const auth=firebase.auth(),db=firebase.firestore();
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

let me=null,doc=null;
const SM=window.SM={auth,db,DOM,ADMIN,IDLE_MIN,esc,user:null,doc:null};

/* ---------- progreso por tomo ----------
   En Firestore: usuarios/{uid}.tomos.{idTomo} = {data: JSON de las fichas, t: fecha} */
SM.progreso=(r,id)=>{
 const p=r&&r.tomos&&r.tomos[id];if(p)return p;
 if(id=='tomo4'&&r&&r.data!=null)return {data:r.data,t:r.t||0};   // formato antiguo, de cuando solo existía el Tomo 4
 return null;
};
SM.fichas=(r,id)=>{const p=SM.progreso(r,id);try{return p?JSON.parse(p.data||'{}'):{}}catch(e){return {}}};
SM.resumen=f=>({hechas:Object.values(f).filter(x=>x&&x.s).length,estrellas:Object.values(f).reduce((s,x)=>s+((x&&(x.e||x.s))||0),0)});   // e: total de estrellas cuando una unidad tiene varias prácticas (inglés)

/* ---------- áreas disponibles ----------
   En Firestore: usuarios/{uid}.areas = {mate:true, ingles:false}. Las cambia el administrador.
   Si un estudiante no tiene el dato, vale el campo «abierta» de AREAS (comun/tomos.js). */
SM.areaAbierta=(r,id)=>{const v=r&&r.areas&&r.areas[id];return v!=null?!!v:!!(AREAS.find(a=>a.id==id)||{}).abierta};
SM.puede=id=>me.isAdmin||SM.areaAbierta(doc,id);
// el tomo de la página actual (null en la portada)
const tomoActual=()=>{const p=location.pathname.replace(/\.html$/,'');return TOMOS.find(t=>p.endsWith('/'+t.archivo.replace(/\.html$/,'')))};

const cacheKey=id=>'smartmat-'+id+'-v1:'+me.uid;
function push(id,o){
 if(!me)return;
 db.collection('usuarios').doc(me.uid).set({tomos:{[id]:{data:JSON.stringify(o.f||{}),t:o.t||0}}},{merge:true})
  .catch(e=>console.warn('No se pudo guardar en Firebase',e));
}
let pend={},timer=null;
function flush(){clearTimeout(timer);timer=null;for(const id in pend)push(id,pend[id]);pend={}}
addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden')flush()});

// devuelve {f, t} con la versión más reciente entre la copia del navegador y la nube
SM.loadTomo=id=>{
 const c=lsGet(cacheKey(id));let o={f:(c&&c.f)||{},t:(c&&c.t)||0};
 const p=SM.progreso(doc,id),rt=(p&&p.t)||0;
 if(p&&rt>o.t){o={f:SM.fichas(doc,id),t:rt};lsSet(cacheKey(id),o)}
 else if(o.t>rt)push(id,o);
 return o;
};
SM.saveTomo=(id,f)=>{
 if(!me)return;const o={f,t:Date.now()};
 lsSet(cacheKey(id),o);pend[id]=o;clearTimeout(timer);timer=setTimeout(flush,1500);
};

/* ---------- sesión ---------- */
SM.avisar=m=>lsSet(MKEY,m);
SM.tomarAviso=()=>{const m=lsGet(MKEY);lsDel(MKEY);return m||''};
SM.authErr=x=>{const c=x.code||'';
 return c=='auth/email-already-in-use'?'Ese usuario ya existe. Elige otro.'
  :/invalid-credential|wrong-password|user-not-found|invalid-login|invalid-email/.test(c)?'Usuario o contraseña incorrectos.'
  :c=='auth/weak-password'?'La contraseña es muy débil. Usa al menos 6 caracteres.'
  :c=='auth/too-many-requests'?'Demasiados intentos. Espera un momento y vuelve a probar.'
  :c=='auth/network-request-failed'?'No hay conexión a internet.'
  :c=='auth/operation-not-allowed'?'Falta activar "Correo electrónico/contraseña" en Firebase Authentication.'
  :'No se pudo continuar ('+(c||x.message)+').'};
SM.login=(u,pw)=>{touch(true);return auth.signInWithEmailAndPassword(u.trim().toLowerCase()+'@'+DOM,pw)};
SM.logout=msg=>{flush();hideIdle();lsDel(LKEY);if(msg)SM.avisar(msg);return auth.signOut()};

/* SM.start({onUser(usuario), onNoUser()})
   Sin onNoUser (páginas de tomos), quien no ha iniciado sesión vuelve a la portada. */
SM.start=opts=>{
 auth.onAuthStateChanged(async user=>{
  if(!user){
   me=SM.user=null;doc=SM.doc=null;
   if(opts.onNoUser)opts.onNoUser();else location.replace(opts.portada||'../index.html');
   return;
  }
  const l=lsGet(LKEY);
  if(!l||Date.now()-l>=IDLE_MS)return SM.logout('Tu sesión se cerró porque no hubo actividad por '+IDLE_MIN+' minutos.');
  lastAct=l;
  const isAdmin=user.email==ADMIN,un=(user.email||'').split('@')[0];
  let r;
  try{const d=await db.collection('usuarios').doc(user.uid).get();r=d.exists?d.data():null}
  catch(e){console.warn('No se pudo leer de Firebase',e);r=undefined}     // sin internet: se usa la copia del navegador
  // solo el administrador crea cuentas: sin ficha en la base de datos no hay acceso
  if(!isAdmin&&r===null)return SM.logout('Tu cuenta no está habilitada. Pide ayuda a tu maestro o maestra.');
  if(!isAdmin&&r&&r.bloqueado)return SM.logout('Tu cuenta está bloqueada. Pide ayuda a tu maestro o maestra.');
  if(isAdmin&&r===null)db.collection('usuarios').doc(user.uid).set({name:'Administrador',user:'admin'},{merge:true}).catch(()=>{});
  me=SM.user={uid:user.uid,user:un,name:(r&&r.name)||user.displayName||un,isAdmin};
  const ak='smartmat-areas:'+user.uid;
  if(r)lsSet(ak,r.areas||{});
  doc=SM.doc=r||{areas:lsGet(ak)||{}};                                   // sin internet: los últimos permisos conocidos
  const ta=tomoActual();
  if(ta&&!SM.puede(ta.area))return location.replace('../index.html#tomos');  // área bloqueada
  if(!isAdmin)marcarDia();
  opts.onUser(me);
 });
};

/* ---------- días seguidos ----------
   En Firestore: usuarios/{uid}.dias = ['2026-12-11','2026-12-12',…] (los últimos 60 días con actividad) */
const hoy=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function marcarDia(){
 const d=hoy(),dias=Array.isArray(doc.dias)?doc.dias:[];if(dias.includes(d))return;
 doc.dias=dias.concat(d).slice(-60);
 db.collection('usuarios').doc(me.uid).set({dias:doc.dias},{merge:true}).catch(e=>console.warn('No se pudo guardar el día',e));
}
SM.racha=()=>{const dias=new Set((doc&&doc.dias)||[]);let n=0;const d=new Date();
 if(!dias.has(hoy(d)))d.setDate(d.getDate()-1);
 while(dias.has(hoy(d))){n++;d.setDate(d.getDate()-1)}return n};

/* ---------- tema claro / oscuro (se recuerda en todas las páginas) ---------- */
const TKEY='smartmat-tema';
const aplicarTema=t=>{if(t)document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme};
aplicarTema(lsGet(TKEY));
SM.temaOscuro=()=>{const t=document.documentElement.dataset.theme;return t?t=='dark':matchMedia('(prefers-color-scheme: dark)').matches};
SM.cambiarTema=()=>{const t=SM.temaOscuro()?'light':'dark';lsSet(TKEY,t);aplicarTema(t);return t};

/* ---------- cierre de sesión por inactividad ---------- */
let lastAct=Date.now(),lastSaved=0;
function touch(force){
 lastAct=Date.now();
 if(force||lastAct-lastSaved>10000){lastSaved=lastAct;lsSet(LKEY,lastAct)}
 hideIdle();
}
['pointerdown','keydown','input','wheel','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{if(me)touch()},{passive:true,capture:true}));
function hideIdle(){const d=document.getElementById('sm-idle');if(d)d.remove()}
function showIdle(){
 if(document.getElementById('sm-idle'))return;
 const d=document.createElement('div');d.className='sm-idle';d.id='sm-idle';
 d.innerHTML=`<div role="alertdialog" aria-labelledby="sm-idt"><h2 id="sm-idt">¿Sigues ahí?</h2><p>Tu sesión se cerrará en</p><div class="cd" id="sm-icd">60</div><p>segundos. Tu progreso ya está guardado.</p><button type="button">Sigo aquí</button></div>`;
 document.body.appendChild(d);flush();d.querySelector('button').focus();
}
function idleCheck(){
 if(!me)return;
 const o=lsGet(LKEY);if(o>lastAct){lastAct=o;hideIdle()}       // actividad en otra pestaña
 const gone=Date.now()-lastAct;
 if(gone>=IDLE_MS)return SM.logout('Tu sesión se cerró porque no hubo actividad por '+IDLE_MIN+' minutos.');
 if(gone>=IDLE_MS-WARN_MS){showIdle();const c=document.getElementById('sm-icd');if(c)c.textContent=Math.ceil((IDLE_MS-gone)/1000)}
}
setInterval(idleCheck,1000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible')idleCheck()});

/* ---------- estilos comunes (saludo, botones de la portada, aviso de inactividad) ---------- */
const st=document.createElement('style');
st.textContent=`
.sm-user{display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap}
.sm-user b{font:700 20px Fredoka,Nunito,sans-serif}
.sm-outb{display:inline-flex;align-items:center;background:#ffffff26;color:#fff;border:2px solid #ffffff66;border-radius:12px;min-height:40px;padding:0 14px;font:800 16px Nunito,system-ui,sans-serif;text-decoration:none;cursor:pointer}
.sm-outb:hover{background:#ffffff40}
.sm-idle{position:fixed;inset:0;z-index:50;background:#0009;display:grid;place-items:center;padding:16px}
.sm-idle>div{background:light-dark(#fff,#1c1f2e);color:light-dark(#1e293b,#e5e7eb);border-radius:22px;padding:24px 22px;width:min(100%,380px);display:flex;flex-direction:column;gap:8px;text-align:center;align-items:center;box-shadow:0 12px 40px #0004;font-family:Nunito,system-ui,sans-serif}
.sm-idle h2{font:700 30px Fredoka,Nunito,sans-serif;margin:0}
.sm-idle p{margin:0}
.sm-idle .cd{font:700 48px Fredoka,Nunito,sans-serif;color:#f97316}
.sm-idle button{background:#f97316;color:#fff;border:0;border-radius:14px;min-height:52px;padding:0 26px;font:700 20px Fredoka,Nunito,sans-serif;cursor:pointer;margin-top:6px}`;
document.head.appendChild(st);
})();
