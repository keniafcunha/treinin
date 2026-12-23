/* 16-snapshots.js — pontos de restauração e correções locais */
/* =========================================
   PONTOS DE RESTAURAÇÃO (1 por dia, neste aparelho) E CORREÇÃO DE DUPLICADOS
   ========================================= */
const APP_VERSION="v36";
const SNAP_KEEP=20;
const clone=o=>JSON.parse(JSON.stringify(o));

function idbKeys(){
    return new Promise(res=>{
        try{
            const r=db.transaction("data","readonly").objectStore("data").getAllKeys();
            r.onsuccess=()=>res(r.result||[]);
            r.onerror=()=>res([]);
        }catch(e){res([]);}
    });
}
function idbDel(k){
    return new Promise(res=>{
        try{
            const tx=db.transaction("data","readwrite");
            tx.objectStore("data").delete(k);
            tx.oncomplete=()=>res();
            tx.onerror=()=>res();
        }catch(e){res();}
    });
}

async function takeSnapshot(tag){
    try{
        const p=activeProfile,key=`snap_${p}_${waterKey()}`+(tag?"_"+tag:"");
        if(!tag&&await idbGet(key))return;
        const s=state;
        await idbPut(key,{profile:p,at:Date.now(),history:clone(s.history||[]),water:clone(s.water||{}),weight:clone(s.weight||{}),measures:clone(s.measures||{}),prefs:clone(s.prefs||{}),deleted:clone(s.deleted||[])});
        const keys=(await idbKeys()).filter(k=>typeof k==="string"&&k.startsWith(`snap_${p}_`)).sort();
        for(const k of keys.slice(0,Math.max(0,keys.length-SNAP_KEEP)))await idbDel(k);
    }catch(e){}
}

/* Correção do perfil da Naty: remove peso/medidas IDÊNTICOS aos da Kenia e registra 26/11 = 78,4 kg.
   Roda sozinha 1 vez por aparelho e também pelo botão em Opções (manual, ignora o "já rodou"). */
async function fixNatyData(manual){
    if(activeProfile!=="friend"){
        if(manual)alert("Escolha o perfil da Naty (Início > Trocar) e use este botão de novo.");
        return;
    }
    if(viewing){if(manual)alert("Volte para \"Meus dados\" primeiro.");return;}

    const FIX="fix_naty_peso_v1";
    if(!manual&&await idbGet(FIX))return;

    let other=await readProfile("admin"),src="cópia deste aparelho";
    if(cloudOn()){
        try{
            const r=await cloudGet("perfil_admin");
            if(r&&(!r.obj.owner||r.obj.owner==="admin")){other=r.obj;src="nuvem";}
        }catch(e){
            if(!other){
                if(manual)alert("Sem internet e sem cópia local para comparar. Tente de novo com internet.");
                return;
            }
        }
    }

    if(manual)await takeSnapshot("pre"+Date.now());

    const ow=(other&&other.weight)||{},om=(other&&other.measures)||{};
    let nw=0,nm=0,goalRemoved=false;

    state.weight=state.weight||{};
    state.measures=state.measures||{};
    state.prefs=state.prefs||{};

    Object.keys(state.weight).forEach(k=>{
        if(ow[k]!==undefined&&ow[k]===state.weight[k]){delete state.weight[k];nw++;}
    });
    Object.keys(state.measures).forEach(k=>{
        if(om[k]&&stable(om[k])===stable(state.measures[k])){delete state.measures[k];nm++;}
    });
    if(other&&other.prefs&&state.prefs.weightGoal!=null&&other.prefs.weightGoal===state.prefs.weightGoal){
        delete state.prefs.weightGoal;goalRemoved=true;
    }

    const had=state.weight["2026-11-26"];
    if(had===undefined)state.weight["2026-11-26"]=78.4;

    state.owner="friend";
    state.fixAt=Date.now();
    state.updatedAt=state.fixAt;
    await saveLocal();
    await idbPut(FIX,Date.now());

    let push="Sem internet/nuvem: será enviado na próxima sincronização.";
    if(cloudOn()){
        try{
            const rf=await cloudGet("perfil_friend");
            if(rf)mergeInto(state,rf.obj);
            await saveLocal();
            await cloudPut("perfil_friend",stable(payload(state)));
            push="Enviado para a nuvem ✓";
        }catch(e){push="Não consegui enviar agora ("+(e&&e.message||"rede")+"). Será enviado na próxima sincronização.";}
    }

    const msg=`Correção aplicada (comparação com a ${src}):\n• ${nw} peso(s) duplicado(s) removido(s)\n• ${nm} medição(ões) duplicada(s) removida(s)\n${goalRemoved?"• meta de peso final duplicada removida\n":""}• peso de 26/11: ${had===undefined?"78,4 kg registrado":fmtKg(had)+" kg (já existia, mantido)"}\n${push}`;
    if(manual){alert(msg);render();}
    else toast(`Perfil ajustado: ${nw} peso(s) e ${nm} medição(ões) duplicados removidos.`);
}

async function openSnapList(){
    if(viewing){toast("Volte para \"Meus dados\" primeiro.");return;}
    const p=activeProfile,keys=(await idbKeys()).filter(k=>typeof k==="string"&&k.startsWith(`snap_${p}_`)).sort().reverse();
    let html="";
    for(const k of keys){
        const s=await idbGet(k);
        if(!s)continue;
        const m=k.match(/_(\d{4}-\d{2}-\d{2})(?:_(.+))?$/),d=m?keyBR(m[1]):k,pre=m&&m[2];
        html+=`<div class="meas-item"><div><b>${esc(d)}${pre?" (antes de restaurar)":" (início do dia)"}</b><span>${(s.history||[]).length} treino(s) • ${Object.keys(s.weight||{}).length} peso(s) • ${Object.keys(s.measures||{}).length} medição(ões)</span></div><button type="button" class="soft" data-snap="${esc(k)}">Restaurar</button></div>`;
    }
    $("snapListBody").innerHTML=html||`<p class="muted">Ainda não há pontos salvos neste aparelho. Eles são criados automaticamente na primeira vez que você abre o app a cada dia.</p>`;
    $("snapModal").classList.remove("hidden");
}

async function restoreSnap(key){
    const snap=await idbGet(key);
    if(!snap||viewing)return;
    if(!confirm(`Restaurar este ponto?\n\nSeus dados voltam ao que estava salvo nele (${(snap.history||[]).length} treinos) e o que foi registrado depois será removido, inclusive nos outros aparelhos.\nUma cópia do estado atual é guardada antes, para você poder desfazer.`))return;

    await takeSnapshot("pre"+Date.now());

    const keep=new Set((snap.history||[]).map(h=>h.id)),del=new Set(state.deleted||[]);
    (state.history||[]).forEach(h=>{if(!keep.has(h.id))del.add(h.id);});
    keep.forEach(id=>del.delete(id));

    const now=Date.now();
    state.history=clone(snap.history||[]);
    state.history.forEach(h=>{h.updatedAt=now;});
    ["water","weight","measures","prefs"].forEach(k=>{state[k]=clone(snap[k]||{});});
    state.deleted=[...del];

    await save();
    $("snapModal").classList.add("hidden");
    render();
    toast("Dados restaurados ♡");
}

async function fixDuplicates(){
    if(viewing){toast("Volte para \"Meus dados\" primeiro.");return;}
    const ot=otherKey();
    let other=await readProfile(ot);
    if(cloudOn()){
        try{const r=await cloudGet("perfil_"+ot);if(r)other=r.obj;}catch(e){}
    }
    if(!other){toast("Não encontrei os dados da outra pessoa para comparar.");return;}

    const ids=new Set((other.history||[]).map(h=>h.id)),
        dupH=(state.history||[]).filter(h=>ids.has(h.id)),
        dupW=Object.keys(state.weight||{}).filter(k=>other.weight&&other.weight[k]===state.weight[k]),
        dupM=Object.keys(state.measures||{}).filter(k=>other.measures&&stable(other.measures[k])===stable(state.measures[k])),
        dupA=Object.keys(state.water||{}).filter(k=>other.water&&(state.water[k]||[]).length>=2&&stable(other.water[k])===stable(state.water[k]));

    const total=dupH.length+dupW.length+dupM.length+dupA.length;
    if(!total){toast("Nenhum dado idêntico ao de "+otherName()+" foi encontrado.");return;}

    if(!confirm(`Encontrei dados IDÊNTICOS aos de ${otherName()} neste perfil:\n\n• ${dupH.length} treino(s)\n• ${dupW.length} peso(s)\n• ${dupM.length} medição(ões)\n• ${dupA.length} dia(s) de água\n\nIsso costuma indicar cópia por engano. Remover do perfil atual?\n\nUse só no perfil que recebeu dados que não são dele. Uma cópia de segurança é guardada antes.`))return;

    await takeSnapshot("pre"+Date.now());

    const del=new Set(state.deleted||[]);
    dupH.forEach(h=>del.add(h.id));
    state.deleted=[...del];
    state.history=state.history.filter(h=>!ids.has(h.id));
    dupW.forEach(k=>delete state.weight[k]);
    dupM.forEach(k=>delete state.measures[k]);
    dupA.forEach(k=>delete state.water[k]);

    await save();
    render();
    toast("Dados duplicados removidos ♡");
}

/* ----- ver os dados da outra pessoa ----- */
async function setView(mode){
    const wantOther=mode==="other";

    if(wantOther&&session){toast("Finalize ou saia do treino primeiro.");return;}

    if(wantOther){
        const s=(await readProfile(otherKey()))||initial();
        s.owner=otherKey();
        s.workouts=ownState.workouts;
        state=s;
        viewing=true;
        ensureState();
        syncNow();
    }else{
        viewing=false;
        state=ownState;
    }

    updateViewBar();
    render();
}

function updateViewBar(){
    if(!$("viewBar"))return;
    $("viewOtherBtn").textContent="Dados da "+otherName();
    $("viewBar").querySelectorAll("[data-view]").forEach(b=>
        b.classList.toggle("on",(b.dataset.view==="other")===viewing)
    );
    $("viewNote").hidden=!viewing;
    $("viewNote").textContent="Visualizando os dados de "+otherName()+" (somente leitura)";
    document.body.classList.toggle("viewing",viewing);
    if(badgeText)setBadge(badgeText);
    else setBadge(cloudOn()?"☁ conectando…":"☁ sincronização desligada");
}

function bindCloud(){
    $("viewBar").querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>setView(b.dataset.view));

    const c=cloudCfg();
    $("cloudProject").value=c.projectId||"";
    $("cloudKey").value=c.apiKey||"";
    $("cloudSecret").value=c.secret||"";

    $("snapOpen").onclick=openSnapList;
    $("snapClose").onclick=()=>$("snapModal").classList.add("hidden");
    $("snapListBody").onclick=e=>{const b=e.target.closest("[data-snap]");if(b)restoreSnap(b.dataset.snap);};
    $("fixDup").onclick=fixDuplicates;
    $("fixNaty").onclick=()=>fixNatyData(true);
    $("appVer").textContent="Versão do app: "+APP_VERSION;

    $("cloudSave").onclick=()=>{
        const cfg={
            projectId:$("cloudProject").value.trim(),
            apiKey:$("cloudKey").value.trim(),
            secret:$("cloudSecret").value.trim()
        };
        if(!cfg.projectId||!cfg.apiKey){toast("Preencha o ID do projeto e a chave da API");return;}
        if(!/^[A-Za-z0-9_-]{8,}$/.test(cfg.secret)){toast("O código secreto precisa ter 8+ letras/números (sem espaços)");return;}
        try{localStorage.setItem("meuTreinoCloud",JSON.stringify(cfg));}catch(e){}
        pollN=0;
        setBadge("☁ conectando…");
        syncNow();
        toast("Sincronização ligada ☁");
    };

    $("cloudOff").onclick=()=>{
        try{localStorage.removeItem("meuTreinoCloud");}catch(e){}
        setBadge(cloudOn()?"☁ usando configuração do app":"☁ sincronização desligada");
        toast("Sincronização desligada neste aparelho");
    };

    updateViewBar();
}
