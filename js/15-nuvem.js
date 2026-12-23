/* 15-nuvem.js — sincronização entre aparelhos (Firestore) */
/* =========================================
   SINCRONIZAÇÃO ENTRE APARELHOS ☁
   (Firebase Firestore via REST, consulta a cada ~5 s)
   ========================================= */

/* Preencha aqui UMA vez (vale para todos os aparelhos que receberem este arquivo),
   ou deixe vazio e preencha na tela: Início > Opções e backup > Sincronização. */
const CLOUD_DEFAULT={projectId:"meutreino-f0fd4",apiKey:"AIzaSyCzHYIrNrbYLOfUdTc_XijOcGGzx3WbfrI",secret:"treino-kn-7h3q9x2m"};

function cloudCfg(){
    try{
        const c=JSON.parse(localStorage.getItem("meuTreinoCloud")||"null");
        if(c&&c.projectId&&c.apiKey&&c.secret)return c;
    }catch(e){}
    return CLOUD_DEFAULT;
}
const cloudOn=()=>{const c=cloudCfg();return !!(c.projectId&&c.apiKey&&/^[A-Za-z0-9_-]{8,}$/.test(c.secret||""));};

let ownState=null,viewing=false,syncing=false,syncAgain=false,pollN=0,pendingRender=false,profileGen=0,profileConfirmed=false,
    fichaSig="",pushTimer=null,badgeText="";

const otherKey=()=>activeProfile==="admin"?"friend":"admin";
const otherName=()=>profileNames[otherKey()]||"Naty";

/* JSON com chaves ordenadas: dois aparelhos geram o mesmo texto para os mesmos dados */
function stable(o){
    if(Array.isArray(o))return "["+o.map(stable).join(",")+"]";
    if(o&&typeof o==="object")
        return "{"+Object.keys(o).sort().filter(k=>o[k]!==undefined).map(k=>JSON.stringify(k)+":"+stable(o[k])).join(",")+"}";
    const s=JSON.stringify(o);
    return s===undefined?"null":s;
}

const histSort=(a,b)=>String(a.date).localeCompare(String(b.date))||String(a.id).localeCompare(String(b.id));

function payload(s){
    return {
        history:[...(s.history||[])].sort(histSort),
        water:s.water||{},
        weight:s.weight||{},
        measures:s.measures||{},
        prefs:s.prefs||{},
        deleted:[...new Set(s.deleted||[])].sort(),
        owner:s.owner||undefined,
        fixAt:s.fixAt||undefined,
        updatedAt:s.updatedAt||0
    };
}

/* Mescla os dados remotos dentro do objeto local, sem perder nada que só existe aqui */
function mergeInto(t,r){
    if(!r)return false;
    if(r.owner&&t.owner&&r.owner!==t.owner)return false;
    const sig=()=>stable([t.history,t.water,t.weight,t.measures,t.prefs,t.deleted,t.updatedAt,t.fixAt]);
    const before=sig();

    const del=[...new Set([...(t.deleted||[]),...(r.deleted||[])])].sort();
    t.deleted=del;

    const m=new Map();
    (t.history||[]).forEach(h=>m.set(h.id,h));
    (r.history||[]).forEach(h=>{
        const a=m.get(h.id);
        if(!a||(h.updatedAt||0)>(a.updatedAt||0))m.set(h.id,h);
    });
    const ds=new Set(del);
    t.history=[...m.values()].filter(h=>!ds.has(h.id)).sort(histSort);

    const rf=r.fixAt||0,tf=t.fixAt||0;
    if(rf>tf||(rf===tf&&(r.updatedAt||0)>(t.updatedAt||0))){
        ["water","weight","measures","prefs"].forEach(k=>{if(r[k])t[k]=r[k];});
        t.updatedAt=Math.max(r.updatedAt||0,t.updatedAt||0);
        t.fixAt=rf;
    }
    applyRenames(t);
    return sig()!==before;
}

/* ----- IndexedDB ----- */
function idbGet(k){
    return new Promise(res=>{
        try{
            const r=db.transaction("data","readonly").objectStore("data").get(k);
            r.onsuccess=()=>res(r.result);
            r.onerror=()=>res(undefined);
        }catch(e){res(undefined);}
    });
}
function idbPut(k,v){
    return new Promise(res=>{
        try{
            const tx=db.transaction("data","readwrite");
            tx.objectStore("data").put(v,k);
            tx.oncomplete=()=>res();
            tx.onerror=()=>res();
        }catch(e){res();}
    });
}
async function readProfile(p){
    return (await idbGet("state_"+p))||(p==="admin"?await idbGet("state"):null)||null;
}

/* ----- Firestore (REST) ----- */
function fsUrl(name){
    const c=cloudCfg();
    return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(c.projectId)}/databases/(default)/documents/treino_${encodeURIComponent(c.secret)}/${name}?key=${encodeURIComponent(c.apiKey)}`;
}
async function fsFetch(url,opt){
    const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),9000);
    try{return await fetch(url,{...(opt||{}),signal:ctl.signal});}
    finally{clearTimeout(t);}
}
async function cloudGet(name){
    const r=await fsFetch(fsUrl(name));
    if(r.status===404)return null;
    if(!r.ok)throw new Error("HTTP "+r.status);
    const j=await r.json(),raw=j.fields&&j.fields.json&&j.fields.json.stringValue;
    return raw?{raw,obj:JSON.parse(raw)}:null;
}
async function cloudPut(name,raw){
    const r=await fsFetch(fsUrl(name)+"&updateMask.fieldPaths=json",{
        method:"PATCH",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({fields:{json:{stringValue:raw}}})
    });
    if(!r.ok)throw new Error("HTTP "+r.status);
}

/* ----- ficha (compartilhada; só a administradora publica) ----- */
const fsig=w=>stable((w||[]).map(x=>({...x,exercises:(x.exercises||[]).map(({favorite,...r})=>r)})));

async function applyFicha(o){
    const favs={};
    (ownState.workouts||[]).forEach(w=>w.exercises.forEach(e=>favs[e.id]=e.favorite));
    const w=o.workouts.map(x=>({...x,exercises:x.exercises.map(e=>({...e,favorite:!!favs[e.id]}))}));

    ownState.workouts=w;
    if(state!==ownState)state.workouts=w;
    fichaSig=fsig(w);

    await idbPut("shared_workouts",w);
    await idbPut("ficha_at",o.at);
    await idbPut("state_"+activeProfile,ownState);
}

/* ----- ciclo de sincronização ----- */
function setBadge(t){
    badgeText=t;
    if($("syncBadge"))$("syncBadge").textContent=t;
    if($("cloudStatus"))$("cloudStatus").textContent=t;
}

async function syncNow(){
    if(!profileConfirmed){setBadge("☁ escolha o perfil para sincronizar");return;}
    if(!cloudOn()||!db||!ownState){setBadge(cloudOn()?"☁ aguardando":"☁ sincronização desligada");return;}
    if(syncing){syncAgain=true;return;}
    syncing=true;

    /* tudo que a rodada usa é capturado AGORA; se o perfil mudar no meio, a rodada é descartada */
    const gen=profileGen,me=activeProfile,ot=otherKey(),own=ownState,vs=viewing?state:null,
        stale=()=>gen!==profileGen;
    let changed=false;

    try{
        own.owner=me;

        /* 1) meus dados */
        const rOwn=await cloudGet("perfil_"+me);
        if(stale())return;
        if(rOwn&&mergeInto(own,rOwn.obj)){
            changed=true;
            await idbPut("state_"+me,own);
        }
        if(stale())return;
        const rawOwn=stable(payload(own));
        if(!rOwn||rOwn.raw!==rawOwn)await cloudPut("perfil_"+me,rawOwn);
        if(stale())return;

        /* 2) dados da outra pessoa (só leitura) */
        const rOt=await cloudGet("perfil_"+ot);
        if(stale())return;
        let os=vs||await readProfile(ot);
        if(stale())return;

        if(rOt&&(!rOt.obj.owner||rOt.obj.owner===ot)){
            if(!os){os=initial();os.workouts=own.workouts;}
            os.owner=ot;
            if(mergeInto(os,rOt.obj)){
                changed=true;
                await idbPut("state_"+ot,os);
            }
        }else if(!rOt&&os&&((os.history||[]).length||Object.keys(os.weight||{}).length)){
            os.owner=ot;
            await cloudPut("perfil_"+ot,stable(payload(os)));
        }
        if(stale())return;

        /* 3) ficha (a cada 6 consultas) */
        if(pollN%6===0){
            const rf=await cloudGet("ficha"),at=(await idbGet("ficha_at"))||0;
            if(stale())return;
            if(rf&&(rf.obj.ver||1)>=FICHA_VERSION&&rf.obj.at>at&&!session){
                await applyFicha(rf.obj);
                changed=true;
            }else if(me==="admin"&&(!rf||at>rf.obj.at||(rf.obj.ver||1)<FICHA_VERSION)){
                const at2=at||Date.now();
                if(!at)await idbPut("ficha_at",at2);
                await cloudPut("ficha",stable({at:at2,ver:FICHA_VERSION,workouts:own.workouts}));
            }
        }
        pollN++;

        setBadge("☁ Sincronizado às "+new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}));
        if(changed)refreshUI();
    }catch(e){
        setBadge(navigator.onLine===false?"☁ sem internet — dados guardados no aparelho":"☁ erro ao sincronizar ("+(e&&e.message||"rede")+")");
    }finally{
        syncing=false;
        if(syncAgain){syncAgain=false;setTimeout(syncNow,300);}
    }
}

function pushSoon(){
    if(!cloudOn())return;
    clearTimeout(pushTimer);
    pushTimer=setTimeout(syncNow,700);
}

function refreshUI(){
    const a=document.activeElement;
    if(session||(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName))||!$("profilePicker").classList.contains("hidden")){
        pendingRender=true;
        return;
    }
    pendingRender=false;
    render();
}

setInterval(()=>{
    if(document.hidden)return;
    if(pendingRender)refreshUI();
    syncNow();
},5000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){pollN=0;syncNow();}});
window.addEventListener("online",()=>{pollN=0;syncNow();});
window.addEventListener("focus",()=>syncNow());
