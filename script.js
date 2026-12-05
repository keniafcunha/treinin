const DAYS=["Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sábado","Domingo"],SHORT=["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"];

const seed = [
  ["Segunda-feira", "Treino A: Quadríceps + glúteos", "Quadríceps e glúteos", [
    ["Agachamento no Smith", "Quadríceps", "Smith", 3, "10–12"],
    ["Leg Press 45", "Quadríceps", "Leg press", 3, "10–12"],
    ["Cadeira Extensora", "Quadríceps", "Máquina", 3, "12–15"],
    ["Abdução de Quadril na Polia", "Glúteos/Abdutores", "Polia", 3, "12–15"],
    ["Cadeira Abdutora", "Glúteos/Abdutores", "Máquina", 3, "12–15"],
    ["Agachamento Hack Vertical Reverso na Máquina", "Quadríceps/Glúteos", "Máquina", 3, "10–12"],
    ["Abdominal Supra no Solo", "Abdominal", "Peso corporal", 3, "12–15"]
  ]],

  ["Terça-feira", "Treino B: Costas + ombros", "Costas e ombros", [
    ["Puxada Aberta (Pegada Pronada)", "Costas", "Polia", 3, "10–12"],
    ["Remada Baixa Sentada (Pegada Neutra)", "Costas", "Cabo", 3, "10–12"],
    ["Remada Cavalinho", "Costas", "Máquina", 3, "10–12"],
    ["Puxada com Triângulo (Pegada Neutra)", "Costas", "Polia", 3, "10–12"],
    ["Desenvolvimento Sentado com Halteres", "Ombros", "Halteres", 3, "10–12"],
    ["Elevação Lateral com Halteres", "Ombros", "Halteres", 3, "12–15"],
    ["Prancha Frontal", "Abdominal", "Peso corporal", 3, "30–45 s"]
  ]],

  ["Quarta-feira", "Treino C: Posteriores + glúteos", "Posteriores e glúteos", [
    ["Stiff com Barra", "Posteriores/Glúteos", "Barra", 3, "10–12"],
    ["Mesa Flexora", "Posteriores", "Máquina", 3, "12–15"],
    ["Flexão de Joelho em Pé", "Posteriores", "Máquina", 3, "12–15"],
    ["Elevação Pélvica na Máquina", "Glúteos", "Máquina", 3, "10–12"],
    ["Agachamento Sumô com Kettlebell no Step", "Glúteos/Quadríceps", "Kettlebell", 3, "10–12"],
    ["Panturrilha no Hack", "Panturrilhas", "Hack", 4, "15–20"],
    ["Flexão Lateral de Tronco no Banco Romano", "Abdominal/Oblíquos", "Banco Romano", 3, "12–15"]
  ]],

  ["Quinta-feira", "Treino D: Tríceps + peito + bíceps", "Tríceps, peito e bíceps", [
    ["Crucifixo Peitoral na Máquina", "Peito", "Máquina", 3, "12–15"],
    ["Supino Inclinado na Máquina", "Peito", "Máquina", 3, "10–12"],
    ["Tríceps na Polia com Barra Reta", "Tríceps", "Polia", 3, "10–12"],
    ["Tríceps Francês na Polia com Corda", "Tríceps", "Polia", 3, "10–12"],
    ["Rosca Direta na Polia Baixa com Barra Reta", "Bíceps", "Polia", 3, "10–12"],
    ["Rosca Martelo na Polia com Corda", "Bíceps", "Polia", 3, "10–12"],
    ["Canivete Abdominal", "Abdominal", "Peso corporal", 3, "12–15"]
  ]],

  ["Sexta-feira", "Treino E: Pernas completas", "Pernas completas", [
    ["Agachamento Hack na Máquina", "Quadríceps", "Hack", 3, "10–12"],
    ["Avanço", "Quadríceps/Glúteos", "Peso livre", 3, "10–12"],
    ["Coice na Polia Baixa", "Glúteos", "Polia", 3, "12–15"],
    ["Cadeira Abdutora", "Glúteos/Abdutores", "Máquina", 3, "15–20"],
    ["Leg Press Sentado", "Quadríceps/Posteriores", "Máquina", 3, "10–12"],
    ["Cadeira Flexora", "Posteriores", "Máquina", 3, "12–15"],
    ["Panturrilha no Leg Press Horizontal", "Panturrilhas", "Leg press", 4, "15–20"],
    ["Hiperextensão Lombar", "Lombar/Glúteos", "Banco Romano", 3, "12–15"]
  ]],

  ["Sábado", "Treino F: Superiores completos + cardio", "Superiores completos", [
    ["Remada Baixa Sentada (Pegada Pronada)", "Costas", "Cabo", 3, "10–12"],
    ["Crucifixo Inverso na Máquina", "Costas/Deltoide posterior", "Máquina", 3, "12–15"],
    ["Elevação Frontal com Halteres", "Ombros", "Halteres", 3, "12–15"],
    ["Rosca Martelo com Halteres", "Bíceps", "Halteres", 3, "10–12"],
    ["Rosca Alternada com Halteres", "Bíceps", "Halteres", 3, "10–12"],
    ["Tríceps Testa Corda na Polia", "Tríceps", "Polia", 3, "10–12"],
    ["Tríceps Francês com Halter", "Tríceps", "Halter", 3, "10–12"],
    ["Abdominal com Toque Alternado no Calcanhar", "Abdominal/Oblíquos", "Peso corporal", 3, "12–15 por lado"]
  ]],

  ["Domingo", "Descanso / Recuperação", "Recuperação", []]
];

const FICHA_VERSION=4;

/* nomes trocados na ficha: o histórico de cargas antigo passa a valer para o nome novo */
const RENAMES={"Extensão de Quadril na Polia Baixa":"Coice na Polia Baixa"};
function applyRenames(s){
    ((s&&s.history)||[]).forEach(h=>(h.sets||[]).forEach(x=>{if(RENAMES[x.name])x.name=RENAMES[x.name];}));
}

/* =========================================
   TEMAS POR PERFIL
   ========================================= */
const THEMES={
    admin:{ /* Kenia: lilás + azul bebê */
        primary:"#b79ce8",
        secondary:"#8ecbf0",
        dark:"#7a5cc0",
        soft:"#efe8fb",
        border:"#d9ccf0",
        track:"#e6eefb",
        bg:"linear-gradient(160deg,#f3edff 0%,#eaf5ff 100%)",
        meta:"#b79ce8"
    },
    friend:{ /* Naty: rosa + pêssego */
        primary:"#d878a5",
        secondary:"#ffa987",
        dark:"#b3447c",
        soft:"#fde8f1",
        border:"#e9c9d9",
        track:"#f4e5ec",
        bg:"linear-gradient(160deg,#fff0f6 0%,#e6faf6 100%)",
        meta:"#d878a5"
    }
};

const uid=()=>Math.random().toString(36).slice(2,10);

const initial=()=>({
    workouts:seed.map((w,wi)=>({
        id:"w"+wi,
        day:w[0],
        title:w[1],
        muscle:w[2],
        exercises:w[3].map((e,i)=>({
            id:"f2"+wi+"_"+i,
            name:e[0],
            muscle:e[1],
            equipment:e[2],
            sets:e[3],
            reps:e[4],
            favorite:false,
            custom:false
        }))
    })),
    history:[],
    water:{},
    weight:{},
    measures:{},
    deleted:[],
    prefs:{rest:60,autoRest:false,waterGoal:2000}
});

/* Garante que dados antigos (sem água) continuem funcionando */
function ensureState(){
    if(!state.history)state.history=[];
    if(!state.water)state.water={};
    if(!state.weight)state.weight={};
    if(!state.measures)state.measures={};
    if(!state.deleted)state.deleted=[];
    applyRenames(state);
    if(!state.prefs)state.prefs={rest:60,autoRest:false};
    if(!state.prefs.waterGoal)state.prefs.waterGoal=2000;
}

let db,
    state=initial(),
    session=null,
    activeProfile="admin",
    timer={seconds:60,left:60,running:false,end:0},
    timerInterval=null;

function openDB(){
    return new Promise((res,rej)=>{
        let r=indexedDB.open("MeuTreinoRosa",1);
        r.onupgradeneeded=()=>{r.result.createObjectStore("data");};
        r.onsuccess=()=>{db=r.result;res();};
        r.onerror=()=>rej(r.error);
    });
}

function save(){
    if(viewing)return Promise.resolve();
    ownState=state;
    state.updatedAt=Date.now();

    if(activeProfile==="admin"){
        const s=fsig(state.workouts);
        if(s!==fichaSig){fichaSig=s;idbPut("ficha_at",Date.now());}
    }

    return saveLocal().then(()=>{pushSoon();});
}

function saveLocal(){
    return new Promise((res,rej)=>{
        let tx=db.transaction("data","readwrite"),
            store=tx.objectStore("data");
        store.put(state,"state_"+activeProfile);
        store.put(state.workouts,"shared_workouts");
        tx.oncomplete=res;
        tx.onerror=()=>rej(tx.error);
    });
}

function load(){
    return new Promise(res=>{
        try{
            const tx=db.transaction("data","readonly"),
                store=tx.objectStore("data"),
                profileReq=store.get("state_"+activeProfile),
                legacyReq=store.get("state"),
                sharedReq=store.get("shared_workouts"),
                verReq=store.get("ficha_ver");

            tx.oncomplete=()=>{
                state=profileReq.result||
                    (activeProfile==="admin"?legacyReq.result:null)||
                    initial();

                if(sharedReq.result){
                    state.workouts=sharedReq.result;
                }else{
                    const wtx=db.transaction("data","readwrite");
                    wtx.objectStore("data").put(state.workouts,"shared_workouts");
                }

                if(verReq.result!==FICHA_VERSION){
                    const favs={};
                    (state.workouts||[]).forEach(w=>w.exercises.forEach(e=>{if(e.favorite)favs[e.name]=true;}));
                    const fresh=initial().workouts;
                    fresh.forEach(w=>w.exercises.forEach(e=>e.favorite=!!favs[e.name]));
                    state.workouts=fresh;
                    const mtx=db.transaction("data","readwrite"),ms=mtx.objectStore("data");
                    ms.put(fresh,"shared_workouts");
                    ms.put(FICHA_VERSION,"ficha_ver");
                    ms.put(activeProfile==="admin"?Date.now():0,"ficha_at");
                }

                ensureState();
                res();
            };

            tx.onerror=()=>{state=initial();res();};
        }catch(e){
            state=initial();
            res();
        }
    });
}

const $=id=>document.getElementById(id);

const allExercises=()=>state.workouts.flatMap(w=>
    w.exercises.map(e=>({
        ...e,
        workoutId:w.id,
        workout:w.title,
        day:w.day,
        workoutMuscle:w.muscle
    }))
);

function toast(s){
    $("toast").textContent=s;
    $("toast").classList.add("show");
    setTimeout(()=>$("toast").classList.remove("show"),2300);
}

function page(name){
    document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
    $(name).classList.add("active");
    document.querySelectorAll(".nav").forEach(n=>
        n.classList.toggle("active",n.dataset.page===name)
    );
    if(name!=="session")render();
}

document.querySelectorAll(".nav").forEach(b=>
    b.onclick=()=>page(b.dataset.page)
);

const todayIndex=()=>{
    let d=new Date().getDay();
    return d===0?6:d-1;
};

const profileNames={admin:"Kenia",friend:"Naty"};

/* =========================================
   APLICAR TEMA DO PERFIL
   ========================================= */
function applyTheme(profile){
    const t=THEMES[profile]||THEMES.friend;

    document.body.dataset.theme=profile;

    let meta=document.querySelector('meta[name="theme-color"]');
    if(!meta){
        meta=document.createElement("meta");
        meta.name="theme-color";
        document.head.appendChild(meta);
    }
    meta.content=t.meta;
}

function updateProfileUI(){
    const name=profileNames[activeProfile]||"Naty";

    applyTheme(activeProfile);

    if($("activeProfileLabel"))$("activeProfileLabel").textContent=name;
    if($("profileNameTitle"))$("profileNameTitle").textContent=name;
    if($("profileRoleText"))
        $("profileRoleText").textContent=
            (activeProfile==="admin"?"Administradora":"Usuária")+
            " • dados salvos neste aparelho";
    if($("addExercise"))
        $("addExercise").style.display=activeProfile==="admin"?"":"none";
    if($("resetData"))
        $("resetData").style.display=activeProfile==="admin"?"":"none";
}

function openProfilePicker(){
    $("profilePicker").classList.remove("hidden");
}

async function selectProfile(profile){
    if(session){
        toast("Finalize ou saia do treino antes de trocar de perfil.");
        return;
    }

    profileGen++;
    profileConfirmed=false;
    activeProfile=profile==="friend"?"friend":"admin";

    try{localStorage.setItem("meuTreinoPerfilAtivo",activeProfile);}catch(e){}

    await load();
    state.owner=activeProfile;
    ownState=state;
    await takeSnapshot();
    try{await fixNatyData(false);}catch(e){}
    profileConfirmed=true;
    viewing=false;
    fichaSig=fsig(state.workouts);
    pollN=0;

    timer.seconds=timer.left=state.prefs.rest||60;
    $("autoRest").checked=!!state.prefs.autoRest;

    updateProfileUI();
    $("profilePicker").classList.add("hidden");
    updateViewBar();
    render();
    syncNow();
}

document.querySelectorAll("[data-profile]").forEach(b=>
    b.onclick=()=>selectProfile(b.dataset.profile)
);

$("profileSwitchHome").onclick=openProfilePicker;

/* ----- descanso / troca de dias (vale só para a semana atual) ----- */
function swapPreview(){
    const eff=effWeek(wkStart(new Date())),a=+$("swapRest").value,b=+$("swapTo").value;
    $("swapPreview").textContent=a===b?"Escolha dois dias diferentes.":
        !eff[b].exercises.length?`${DAYS[a]} vira Descanso e "${eff[a].title}" vai para ${DAYS[b]}.`:
        `"${eff[a].title}" e "${eff[b].title}" trocam de dia.`;
}

function openSwap(){
    const eff=effWeek(wkStart(new Date())),t=todayIndex(),
        opts=eff.map((w,i)=>`<option value="${i}">${DAYS[i]}${i===t?" (hoje)":""} • ${esc(w.title)}</option>`).join("");
    $("swapRest").innerHTML=opts;
    $("swapTo").innerHTML=opts;
    $("swapRest").value=t;
    let to=eff.findIndex((w,i)=>i!==t&&!w.exercises.length);
    if(to<0)to=(t+1)%7;
    $("swapTo").value=to;
    swapPreview();
    $("swapModal").classList.remove("hidden");
}

function bindSwap(){
    $("swapBtn").onclick=openSwap;
    $("swapClose").onclick=()=>$("swapModal").classList.add("hidden");
    $("swapRest").onchange=$("swapTo").onchange=swapPreview;

    $("swapApply").onclick=()=>{
        const a=+$("swapRest").value,b=+$("swapTo").value;
        if(a===b){toast("Escolha dois dias diferentes");return;}
        const key=waterKey(wkStart(new Date()));
        state.prefs.swaps=state.prefs.swaps||{};
        (state.prefs.swaps[key]=state.prefs.swaps[key]||[]).push([a,b]);
        pickedFor="";
        save().then(()=>{$("swapModal").classList.add("hidden");render();toast("Semana atualizada ♡");});
    };

    $("swapReset").onclick=()=>{
        const key=waterKey(wkStart(new Date()));
        if(!(state.prefs.swaps&&state.prefs.swaps[key])){toast("Nenhuma troca nesta semana");return;}
        delete state.prefs.swaps[key];
        pickedFor="";
        save().then(()=>{$("swapModal").classList.add("hidden");render();toast("Trocas desfeitas");});
    };
}

/* ----- semanas ----- */
const wkStart=d=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x;};
const fmtDM=d=>d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"});
let weekOffset=0,pickedWorkout=null,pickedFor="";

const sameW=(h,w)=>h.workoutId?h.workoutId===w.id:h.title===w.title;
function inWeek(h,start){
    const d=new Date(h.date),e=new Date(start);
    e.setDate(e.getDate()+7);
    return d>=start&&d<e;
}
function bestEntry(w,start){
    return state.history.filter(h=>sameW(h,w)&&inWeek(h,start))
        .sort((a,b)=>(b.percent||0)-(a.percent||0))[0];
}

/* ----- cardio (aparece na página inicial, DEPOIS do bloco "Sua semana") ----- */
const CIRCUITO=["Polichinelo — 3 × 40","Agachamento com Salto — 3 × 15","Skipping Joelho Alto — 3 × 45 s"];
const CARDIO=[
    {t:"Escada",d:"15 a 20 min • velocidade 3, 4, 5 alternada"},
    {t:"Bike",d:"15 min"},
    {t:"Funcional",d:"Circuito",items:CIRCUITO},
    {t:"Escada",d:"15 a 20 min • velocidade 3, 4, 5 alternada"},
    {t:"Bike",d:"15 min"},
    {t:"Funcional",d:"Circuito",items:CIRCUITO},
    null
];

let cardioDay=null;
const cardioState=k=>{const v=((state.prefs||{}).cardio||{})[k];return v===true||v==="d"?"d":(v||"");};
const CTYPES={Escada:CARDIO[0],Bike:CARDIO[1],Funcional:CARDIO[2]};
const cardioPlan=(i,k)=>{const p=((state.prefs||{}).cardioPick||{})[k];return p&&CTYPES[p]?CTYPES[p]:CARDIO[i];};

/* Posiciona o card de cardio logo abaixo do bloco do treino do dia (.hero / botão Iniciar) */
/* último bloco de "Sua semana" (faixa dos dias, contador, filtro/setas) */
function weekAnchor(){
    const home=$("home")||document.body,
        top=el=>{
            while(el&&el.parentElement&&el.parentElement!==home)el=el.parentElement;
            return el&&el.parentElement===home?el:null;
        };
    let anchor=null;
    ["weekStrip","weekCount","weekSelect","weekPrev","weekNext"].forEach(id=>{
        const t=top($(id));
        if(!t)return;
        if(!anchor||(anchor.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING))anchor=t;
    });
    return anchor;
}

/* ordem na página: Sua semana -> treinos do mês -> cardio */
function placeCardio(card){
    const home=$("home")||document.body,
        ms=$("monthStats"),
        anchor=(ms&&ms.parentElement===home)?ms:weekAnchor();

    if(!anchor){
        const el=$("weekStrip");
        if(el)el.insertAdjacentElement("afterend",card);
        else if(card.parentElement!==home)home.appendChild(card);
        return;
    }
    if(anchor.nextElementSibling!==card)anchor.insertAdjacentElement("afterend",card);
}

function weekTitleEl(){
    return [...document.querySelectorAll("#home *")].find(e=>e.children.length===0&&e.textContent.trim().toLowerCase()==="sua semana")||null;
}

function renderCardio(idx,start){
    let card=$("cardioCard");
    if(!card){
        card=document.createElement("div");
        card.id="cardioCard";
        card.className="cardio-card";
        card.onclick=e=>{
            const dEl=e.target.closest("[data-cday]");
            if(dEl){cardioDay=+dEl.dataset.cday;renderHome();return;}
            const b=e.target.closest("[data-cs]");
            if(!b||viewing)return;
            const k=b.dataset.k,v=b.dataset.cs,c=(state.prefs.cardio=state.prefs.cardio||{});
            if(cardioState(k)===v)delete c[k];else c[k]=v;
            save().then(render);
            toast(c[k]==="d"?"Cardio feito! 🔥":c[k]==="n"?"Cardio marcado como não feito":c[k]==="r"?"Dia de descanso 💤":"Marcação removida");
        };
        card.onchange=e=>{
            const s=e.target.closest("[data-cpick]");
            if(!s||viewing)return;
            const k=s.dataset.cpick,p=(state.prefs.cardioPick=state.prefs.cardioPick||{});
            if(s.value)p[k]=s.value;else delete p[k];
            save().then(render);
        };
    }

    placeCardio(card);

    const di=cardioDay!=null?cardioDay:idx,t=todayIndex(),
        keyOf=i=>{const d=new Date(start);d.setDate(d.getDate()+i);return waterKey(d);},
        key=keyOf(di),plan=cardioPlan(di,key),st=cardioState(key),
        pick=((state.prefs||{}).cardioPick||{})[key]||"";

    let cells="",dn=0,sk=0,rs=0,planned=0;
    SHORT.forEach((n,i)=>{
        const k=keyOf(i),s=cardioState(k),pl=cardioPlan(i,k),rest=s==="r"||(!pl&&s!=="d"&&s!=="n");
        if(pl||s==="d"||s==="n"){planned++;if(s==="d")dn++;else if(s==="n")sk++;}
        if(s==="r")rs++;
        const cls=s==="d"?"done":s==="n"?"skip":rest?"rest":"";
        cells+=`<div class="week-day cd ${cls} ${i===di?"sel":""}" data-cday="${i}">${n}<b>${k.slice(8).replace(/^0/,"")}</b>${rest&&s!=="n"?`<span class="wk zz">💤<i>Descanso</i></span>`:`<span class="wk">${s==="d"?"✓":s==="n"?"✕":""}</span>`}</div>`;
    });
    planned-=rs;

    const ref=weekTitleEl(),rc=$("weekCount"),
        cs=el=>{
            if(!el)return "";
            const c=getComputedStyle(el);
            return `font-family:${c.fontFamily};font-size:${c.fontSize};font-weight:${c.fontWeight};color:${c.color};letter-spacing:${c.letterSpacing};line-height:${c.lineHeight};text-transform:${c.textTransform}`;
        },
        hp=ref&&ref.parentElement&&ref.parentElement!==$("home")?ref.parentElement.className:"",
        stripCls=($("weekStrip")&&$("weekStrip").className)||"cd-strip",
        stripGap=$("weekStrip")?getComputedStyle($("weekStrip")).gap:"8px";

    card.innerHTML=`<div class="cardio-head ${esc(hp)}"><h2 style="${esc(cs(ref))}">Cardio</h2><span style="${esc(cs(rc))}">${DAYS[di]}${st==="r"?" • descanso":""}</span></div>
        <div class="${esc(stripCls)} cd-strip" style="display:grid;grid-template-columns:repeat(7,1fr);gap:${esc(stripGap)}">${cells}</div>
        <div class="cardio-body">
        <h3>${plan?esc(plan.t):"Dia livre"}</h3>
        <p class="cardio-d">${plan?esc(plan.d):"Sem cardio programado, mas você pode escolher um abaixo ou marcar como feito."}</p>${plan&&plan.items?`<ul>${plan.items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
        <div class="cs-btns"><button type="button" class="soft ${st==="d"?"on-d":""}" data-cs="d" data-k="${key}">✓ Feito</button><button type="button" class="soft ${st==="n"?"on-n":""}" data-cs="n" data-k="${key}">✕ Não feito</button><button type="button" class="soft ${st==="r"?"on-r":""}" data-cs="r" data-k="${key}">💤 Descanso</button></div>
        <label class="fl cpick">Cardio deste dia<select data-cpick="${key}"><option value="">Padrão do dia${CARDIO[di]?" ("+CARDIO[di].t+")":" (descanso)"}</option>${Object.keys(CTYPES).map(n=>`<option value="${n}" ${pick===n?"selected":""}>${n}</option>`).join("")}</select></label>
        </div>
        <p class="cardio-week">Cardio da semana: ${dn}/${Math.max(planned,0)} feitos${sk?` • ${sk} não feito(s)`:""}${rs?` • ${rs} dia(s) de descanso`:""}</p>`;
}

(function addExtraStyles(){
    const s=document.createElement("style");
    s.textContent=`
        .lastload{margin:-8px 0 14px;font-size:12px;color:var(--deeper);background:var(--softer);border-radius:10px;padding:8px 10px}
        .lastload.none{color:var(--muted)}
        .cardio-card{margin:22px 0 14px;padding:0;background:none;border:0;box-shadow:none}
        .cardio-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:0 0 12px}
        .cardio-head h2{margin:0}
        .cardio-head span{text-transform:none}
        .cd-strip{margin:0 0 12px}
        .cd{cursor:pointer;min-width:0}
        .cd.sel{outline:2px solid var(--pink);outline-offset:-2px}
        .cd.skip{background:#fdf0f2;color:#b9707f}
        .cd.skip b{color:#8a4a58}
        .cd.skip .wk{color:#c0556f}
        .cardio-body{background:#fff;border:1px solid var(--line);border-radius:20px;padding:15px;box-shadow:var(--shadow)}
        .cardio-body h3{font-size:18px;margin:0 0 2px}
        .cardio-d{margin:6px 0 4px;font-size:13px;color:var(--ink)}
        .cardio-body ul{margin:4px 0 8px;padding-left:20px;font-size:13px}
        .cardio-week{margin:10px 2px 0;font-size:13px;color:var(--muted)}
        .cs-btns{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin:10px 0 4px}.cs-btns .soft{padding:10px 4px;font-size:12px}
        .cs-btns .on-d{background:#2f8f5b;color:#fff}.cs-btns .on-n{background:#c0556f;color:#fff}.cs-btns .on-r{background:#8d7fb0;color:#fff}
        body.viewing [data-cs],body.viewing .cpick{display:none!important}
    `;
    document.head.appendChild(s);
})();

/* Uma caixinha só, abaixo de "Sua semana": total | mês anterior | mês atual.
   Visual copiado do card "Treinos feitos" (que fica escondido, pois o total agora aparece aqui). */
function renderMonthStats(){
    const tot=$("totalSessions"),box=document.querySelector("#home .stats"),home=$("home");
    if(!tot||!box||!home)return;

    let card=tot;
    while(card&&card.parentElement&&card.parentElement!==box)card=card.parentElement;
    if(!card||card.parentElement!==box)return;

    /* estilos do card original (lidos antes de esconder) */
    const cs=getComputedStyle(card),ns=getComputedStyle(tot),
        leaf=[...card.querySelectorAll("*")].find(e=>e!==tot&&!e.children.length&&e.textContent.trim()),
        ls=leaf?getComputedStyle(leaf):null;

    let wrap=$("monthStats");
    if(!wrap){
        wrap=document.createElement("div");
        wrap.id="monthStats";
    }
    const anchor=weekAnchor();
    if(anchor&&anchor.nextElementSibling!==wrap)anchor.insertAdjacentElement("afterend",wrap);
    else if(!anchor&&wrap.parentElement!==home)home.appendChild(wrap);

    const now=new Date(),
        cnt=(y,m)=>state.history.filter(h=>{
            const d=hDate(h);
            return (h.percent||0)>=100&&d.getFullYear()===y&&d.getMonth()===m;
        }).length,
        prev=new Date(now.getFullYear(),now.getMonth()-1,1),
        nm=d=>d.toLocaleDateString("pt-BR",{month:"long"}),
        cols=[
            [tot.textContent.trim(),"treinos","Total de treinos concluídos"],
            [cnt(prev.getFullYear(),prev.getMonth()),"mês anterior",nm(prev)],
            [cnt(now.getFullYear(),now.getMonth()),"mês atual",nm(now)]
        ];

    const border=cs.borderTopColor,
        numCss=`font-family:${ns.fontFamily};font-size:${ns.fontSize};font-weight:${ns.fontWeight};color:${ns.color};line-height:1.1`,
        lblCss=ls?`font-family:${ls.fontFamily};font-size:${ls.fontSize};font-weight:${ls.fontWeight};color:${ls.color}`:"font-size:12px;color:#887780";

    wrap.style.cssText=`display:grid;grid-template-columns:repeat(3,1fr);margin:14px 0 0;box-sizing:border-box;`+
        `background:${cs.backgroundColor};background-image:${cs.backgroundImage};border:${cs.borderTopWidth} ${cs.borderTopStyle} ${border};border-radius:${cs.borderTopLeftRadius};box-shadow:${cs.boxShadow};padding:${cs.paddingTop} 0`;

    wrap.innerHTML=cols.map((c,i)=>
        `<div title="${esc(c[2])}" style="text-align:center;min-width:0;${i?`border-left:1px solid ${border};`:""}"><div style="${numCss}">${esc(c[0])}</div><div style="${lblCss};margin-top:6px">${esc(c[1])}</div></div>`
    ).join("");

    /* o card antigo do total some (o total agora está na caixinha) */
    card.style.display="none";
    if([...box.children].every(c=>c.style.display==="none"))box.style.display="none";

    /* o cardio fica depois deste bloco */
    const cc=$("cardioCard");
    if(cc)placeCardio(cc);
}

function renderHome(){
    const t=todayIndex(),cur=wkStart(new Date()),todayStr=new Date().toDateString();

    const effCur=effWeek(cur);

    if(pickedFor!==todayStr||!effCur.some(x=>x.id===pickedWorkout)){
        pickedWorkout=effCur[t].id;
        pickedFor=todayStr;
    }

    $("workoutPicker").innerHTML=effCur.map((x,i)=>
        `<option value="${esc(x.id)}">${DAYS[i]}${i===t?" (hoje)":i===(t+1)%7?" (amanhã)":""} • ${esc(x.title)}</option>`
    ).join("");
    $("workoutPicker").value=pickedWorkout;

    const idx=effCur.findIndex(x=>x.id===pickedWorkout),
        w=effCur[idx];

    document.querySelector(".hero .eyebrow").textContent=idx===t?"TREINO DO DIA":"TREINO ESCOLHIDO";
    $("todayWorkout").textContent=w.title;
    $("todayMeta").textContent=w.exercises.length?
        `${DAYS[idx]} • ${w.exercises.length} exercícios • ${w.muscle}`:
        "Dia de descanso e recuperação";

    $("todayLabel").textContent=new Date().toLocaleDateString(
        "pt-BR",
        {weekday:"long",day:"numeric",month:"long"}
    );

    const entry=bestEntry(w,cur),
        paid=!!entry&&(entry.percent||0)>=100,
        partial=!!entry&&!paid&&(entry.percent||0)>0,
        btn=$("startToday");

    btn.classList.toggle("paid",paid);

    if(!w.exercises.length){
        btn.textContent="♡ Dia de recuperação";
        btn.onclick=()=>toast("Aproveite seu dia de recuperação ♡");
    }else if(paid){
        btn.textContent="👍 Treino pago";
        btn.onclick=()=>toast("Treino concluído! Escolha outro treino acima se quiser.");
    }else if(partial){
        btn.textContent=`♡ Continuar treino (${entry.percent}%)`;
        btn.onclick=()=>startWorkout(w.id,entry.id);
    }else{
        btn.textContent="♡ Iniciar treino";
        btn.onclick=()=>startWorkout(w.id);
    }

    /* filtro de semana */
    let opts="";
    for(let i=0;i<=26;i++){
        const s=new Date(cur);s.setDate(s.getDate()-7*i);
        const e=new Date(s);e.setDate(e.getDate()+6);
        opts+=`<option value="${i}">${i===0?"Esta semana":i===1?"Semana passada":i+" semanas atrás"} • ${fmtDM(s)} a ${fmtDM(e)}</option>`;
    }
    $("weekSelect").innerHTML=opts;
    $("weekSelect").value=weekOffset;

    const start=new Date(cur);
    start.setDate(start.getDate()-7*weekOffset);

    const effShown=effWeek(start);
    let doneCount=0,strip="";
    SHORT.forEach((d,i)=>{
        const day=new Date(start);day.setDate(day.getDate()+i);
        const wo=effShown[i],
            en=wo&&wo.exercises.length?bestEntry(wo,start):null,
            done=!!en&&(en.percent||0)>=100,
            part=!!en&&!done&&(en.percent||0)>0;
        if(done)doneCount++;
        const rest=!wo||!wo.exercises.length;
        strip+=`<div class="week-day ${weekOffset===0&&i===t?"today":""} ${done?"done":""} ${part?"part":""} ${rest?"rest":""}">${d}<b>${day.getDate()}</b>${rest?`<span class="wk zz">💤<i>Descanso</i></span>`:`<span class="wk">${done?"✓":part?"◐":""}</span>`}</div>`;
    });

    $("weekStrip").innerHTML=strip;
    renderCardio(idx,start);
    $("weekCount").textContent=`${doneCount}/${plannedPerWeek()} concluídos`;
    $("totalSessions").textContent=state.history.filter(h=>(h.percent||0)>=100).length;
    renderMonthStats();
}

function options(id,values){
    let el=$(id),
        old=el.value;

    el.innerHTML=el.options[0].outerHTML+
        values.filter(Boolean).sort().map(v=>`<option>${esc(v)}</option>`).join("");

    if([...el.options].some(o=>o.value===old))el.value=old;
}

function renderFilters(){
    options("fDay",DAYS);
    options("fMuscle",[...new Set(allExercises().map(e=>e.muscle))]);
    options("fWorkout",state.workouts.map(w=>w.title));
    options("fEquip",[...new Set(allExercises().map(e=>e.equipment))]);
}

function matches(e){
    let q=$("search").value.toLowerCase(),
        day=$("fDay").value,
        m=$("fMuscle").value,
        w=$("fWorkout").value,
        eq=$("fEquip").value,
        s=$("fStatus").value;

    let done=!!(
        session&&
        session.workoutId===e.workoutId&&
        session.logs[e.id]?.some(x=>x.done)
    );

    return (!q||[e.name,e.muscle,e.equipment].join(" ").toLowerCase().includes(q))
        &&(!day||e.day===day)
        &&(!m||e.muscle.includes(m))
        &&(!w||e.workout===w)
        &&(!eq||e.equipment===eq)
        &&(!s||(s==="fav"?e.favorite:s==="custom"?e.custom:s==="done"?done:!done));
}

function renderWorkouts(){
    renderFilters();

    let list=$("workoutList"),
        ex=allExercises().filter(matches);

    $("filterInfo").textContent=
        `${ex.length} exercício(s) • filtros ativos: ${
            [$("fDay").value,$("fMuscle").value,$("fWorkout").value,$("fEquip").value,$("fStatus").value].filter(Boolean).length
        }`;

    list.innerHTML="";

    state.workouts.forEach(w=>{
        let es=ex.filter(e=>e.workoutId===w.id);
        if(!es.length)return;

        let card=document.createElement("div");
        card.className="workout-card";

        card.innerHTML=`
            <div class="workout-head">
                <div>
                    <h3>${esc(w.title)}</h3>
                    <p>${w.day} • ${w.muscle}</p>
                </div>
                <button class="start-small" data-start="${w.id}">Iniciar</button>
            </div>
            <div class="exercise-list"></div>
        `;

        let inner=card.querySelector(".exercise-list");

        es.forEach(e=>{
            let row=document.createElement("div");
            row.className="exercise-row";
            row.innerHTML=`
                <div class="exercise-icon">${DUMBBELL}</div>
                <div class="exercise-info">
                    <b>${esc(e.name)}</b>
                    <small>${esc(e.muscle)} • ${esc(e.equipment)} • ${e.sets} × ${esc(e.reps)}</small>
                </div>
                ${activeProfile==="admin"?`<button class="edit-ex" data-edit="${esc(e.id)}" aria-label="Editar exercício">✎</button>`:""}
                <button class="star ${e.favorite?"on":""}" data-fav="${e.id}">${e.favorite?"♥":"♡"}</button>
            `;
            inner.append(row);
        });

        list.append(card);
    });

    list.querySelectorAll("[data-edit]").forEach(b=>
        b.onclick=()=>openEx(b.dataset.edit)
    );

    list.querySelectorAll("[data-start]").forEach(b=>
        b.onclick=()=>startWorkout(b.dataset.start)
    );

    list.querySelectorAll("[data-fav]").forEach(b=>
        b.onclick=()=>{
            let e=findExercise(b.dataset.fav);
            e.favorite=!e.favorite;
            save().then(render);
            toast(e.favorite?"Adicionado aos favoritos":"Removido dos favoritos");
        }
    );
}

function findExercise(id){
    return allExercises().find(e=>e.id===id);
}

/* =========================================
   HISTÓRICO DE TREINOS
   ========================================= */

function renderHistory(){
    let list=$("historyList")||$("historyListContainer")||$("historyRecords")||$("historyContent");

    if(!list){
        const pageEl=$("history");
        if(!pageEl)return;
        list=document.createElement("div");
        list.id="historyList";
        pageEl.appendChild(list);
    }

    if(!state.history.length){
        list.innerHTML=`
            <div class="history-empty">
                <p>♡</p>
                <h3>Nenhum treino registrado</h3>
                <small>Seus treinos concluídos aparecerão aqui.</small>
            </div>
        `;
        return;
    }

    const history=[...state.history].sort((a,b)=>new Date(b.date)-new Date(a.date));

    list.innerHTML=history.map(h=>{
        const date=new Date(h.date),
            duration=Math.floor((h.duration||0)/60000),
            sets=h.sets||[],
            completedSets=sets.filter(s=>s.done).length,
            skippedSets=sets.filter(s=>s.skipped).length,
            percent=Number.isFinite(+h.percent)?Math.max(0,Math.min(100,+h.percent)):0;

        return `
            <div class="history-card">
                <div class="history-head">
                    <div>
                        <h3>${esc(h.title||"Treino")}</h3>
                        <p>${date.toLocaleDateString("pt-BR")} • ${esc(h.day||"")}</p>
                    </div>
                    <button type="button" class="delete-history" data-delete-history="${esc(h.id)}" title="Excluir treino" aria-label="Excluir treino">🗑</button>
                </div>
                <div class="history-info">
                    <span>♡ ${h.exerciseCount||0} exercícios</span>
                    <span>✓ ${completedSets} séries feitas</span>${skippedSets?`<span>✕ ${skippedSets} não realizadas</span>`:""}
                    <span>◷ ${duration} min</span>
                </div>
                <div class="history-progress"><div style="width:${percent}%"></div></div>
                <small>${percent}% concluído</small>
                <div class="history-actions"><button type="button" class="soft" data-continue="${esc(h.id)}">${percent>=100?"✎ Editar treino":"▶ Continuar treino"}</button></div>
            </div>
        `;
    }).join("");

    list.querySelectorAll("[data-continue]").forEach(button=>{
        button.onclick=()=>{
            const h=state.history.find(x=>x.id===button.dataset.continue);
            const w=h&&(state.workouts.find(x=>x.id===h.workoutId)||state.workouts.find(x=>x.title===h.title));
            if(!w||!w.exercises.length){toast("Este treino não existe mais na ficha.");return;}
            startWorkout(w.id,h.id);
        };
    });

    list.querySelectorAll("[data-delete-history]").forEach(button=>{
        button.onclick=()=>deleteHistory(button.dataset.deleteHistory);
    });
}

function deleteHistory(id){
    const workout=state.history.find(h=>h.id===id);
    if(!workout)return;

    if(!confirm(`Deseja excluir o registro "${workout.title||"Treino"}" do histórico?`))return;

    const previousHistory=state.history;
    (state.deleted=state.deleted||[]).push(id);
    state.history=state.history.filter(h=>h.id!==id);

    save().then(()=>{
        render();
        toast("Treino excluído do histórico ♡");
    }).catch(()=>{
        state.history=previousHistory;
        render();
        toast("Não foi possível excluir o treino.");
    });
}

/* =========================================
   PROGRESSO E GRÁFICOS
   ========================================= */

function renderProgress(){
    document.querySelectorAll("#progPeriod button").forEach(b=>b.classList.toggle("on",b.dataset.p===progPeriod));

    const win=progWindow(),W=aggregate(win.start,win.weeks);

    renderAlerts();
    renderKpis(win,W);
    renderGoals();
    renderHeat();
    drawWeeklyChart(W);
    drawGoalChart(win);
    renderMuscle(win);
    renderPRs();

    /* evolução por exercício: treino do dia -> exercício */
    const g={},addG=(k,n)=>{(g[k]=g[k]||new Set()).add(n);};
    state.workouts.forEach(w=>w.exercises.forEach(e=>addG(wlabel(w.title),e.name)));
    state.history.forEach(h=>(h.sets||[]).forEach(s=>addG(wlabel(h.title),s.name)));
    progressGroups=g;

    const oldG=$("progressGroup").value;
    $("progressGroup").innerHTML=Object.keys(g).map(k=>`<option>${esc(k)}</option>`).join("");
    if(g[oldG])$("progressGroup").value=oldG;

    fillProgressExercises();
}

/* ----- utilidades ----- */
let progPeriod="4",progressGroups={},progSel=[],progSelInit=false;

const wlabel=t=>String(t||"Outros").replace(/^\s*Treino\s*[A-Za-z0-9]+\s*[:\-–—|]\s*/i,"").trim()||"Outros";
const num=v=>{const n=parseFloat(String(v).replace(",","."));return Number.isFinite(n)?n:0;};
const est1rm=(w,r)=>r>0?w*(1+Math.min(r,12)/30):w;
const hDate=h=>new Date(h.date);
const fmtInt=v=>Math.round(v).toLocaleString("pt-BR");
const fmt1=v=>(Math.round(v*10)/10).toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1});
const fmtVol=v=>v>=10000?(v/1000).toLocaleString("pt-BR",{maximumFractionDigits:1})+" t":fmtInt(v)+" kg";
const plannedPerWeek=()=>state.workouts.filter(w=>w.exercises.length).length||6;
function effWeek(start){
    const w=state.workouts.slice(0,7),
        sw=((state.prefs||{}).swaps||{})[waterKey(start)]||[];
    sw.forEach(p=>{const a=p[0],b=p[1];if(w[a]&&w[b])[w[a],w[b]]=[w[b],w[a]];});
    return w;
}
const plannedUpToToday=()=>effWeek(wkStart(new Date())).slice(0,todayIndex()+1).filter(w=>w.exercises.length).length;
const themeNow=()=>THEMES[activeProfile]||THEMES.friend;

function progWindow(){
    const cur=wkStart(new Date());
    let weeks;
    if(progPeriod==="all"){
        const first=state.history.reduce((m,h)=>Math.min(m,hDate(h).getTime()),Infinity);
        weeks=Number.isFinite(first)?Math.min(52,Math.max(4,Math.round((cur-wkStart(first))/604800000)+1)):4;
    }else weeks=+progPeriod;
    const start=new Date(cur);
    start.setDate(start.getDate()-7*(weeks-1));
    return {weeks,start,cur};
}

function aggregate(start,weeks){
    const W=Array.from({length:weeks},(_,i)=>{
        const s=new Date(start);s.setDate(s.getDate()+7*i);
        return {start:s,done:0,part:0,volume:0,sets:0,skipped:0,time:0};
    });
    state.history.forEach(h=>{
        const i=Math.round((wkStart(hDate(h))-start)/604800000);
        if(i<0||i>=weeks)return;
        const w=W[i],p=h.percent||0;
        if(p>=100){w.done++;w.time+=h.duration||0;}
        else if(p>0)w.part++;
        (h.sets||[]).forEach(s=>{
            if(s.done){w.sets++;w.volume+=num(s.weight)*num(s.reps);}
            else if(s.skipped)w.skipped++;
        });
    });
    return W;
}

function exSessions(name){
    return state.history.map(h=>{
        const ss=(h.sets||[]).filter(s=>s.name===name&&s.done&&num(s.weight)>0);
        if(!ss.length)return null;
        return {
            date:hDate(h),
            maxW:Math.max(...ss.map(s=>num(s.weight))),
            rm:Math.max(...ss.map(s=>est1rm(num(s.weight),num(s.reps)))),
            vol:ss.reduce((a,s)=>a+num(s.weight)*num(s.reps),0)
        };
    }).filter(Boolean).sort((a,b)=>a.date-b.date);
}

function weightedNames(){
    const n=new Set();
    state.history.forEach(h=>(h.sets||[]).forEach(s=>{if(s.done&&num(s.weight)>0)n.add(s.name);}));
    return [...n];
}

function muscleCounts(from){
    const byId={},byName={};
    allExercises().forEach(e=>{byId[e.id]=grp(e.muscle);byName[e.name]=grp(e.muscle);});
    const c={};
    state.history.forEach(h=>{
        if(hDate(h)<from)return;
        (h.sets||[]).forEach(s=>{
            if(!s.done)return;
            const m=s.muscle?grp(s.muscle):(byId[s.exerciseId]||byName[s.name]||"Outros");
            c[m]=(c[m]||0)+1;
        });
    });
    return c;
}

function weeklyStreak(){
    const cur=wkStart(new Date()),start=new Date(cur);
    start.setDate(start.getDate()-7*51);
    const W=aggregate(start,52);
    let n=0,i=51;
    if(W[i].done<3)i--;
    while(i>=0&&W[i].done>=3){n++;i--;}
    return n;
}

/* ----- alertas e insights ----- */
function buildAlerts(){
    const A=[],H=state.history;

    if(!H.length)return [{lvl:"info",ic:"✿",t:"Comece a registrar",x:"Finalize seu primeiro treino para liberar indicadores, gráficos e alertas."}];

    const today=new Date();today.setHours(0,0,0,0);
    const dayMs=86400000;

    /* dias sem treinar */
    const last=Math.max(...H.map(h=>new Date(h.updatedAt||h.date).getTime()));
    const ld=new Date(last);ld.setHours(0,0,0,0);
    const days=Math.round((today-ld)/dayMs);
    if(days>=7)A.push({lvl:"bad",ic:"⏰",t:`${days} dias sem treinar`,x:"Retome hoje com o treino do dia. Mesmo um treino mais curto já mantém o hábito."});
    else if(days>=4)A.push({lvl:"warn",ic:"⏰",t:`${days} dias sem treinar`,x:"Falta pouco para perder o ritmo. Escolha um treino na tela inicial."});

    /* ritmo da semana */
    const t=todayIndex(),cur=wkStart(new Date());
    const expected=effWeek(cur).slice(0,t).filter(w=>w.exercises.length).length;
    const doneWeek=H.filter(h=>(h.percent||0)>=100&&inWeek(h,cur)).length;
    if(expected-doneWeek>=2)A.push({lvl:"warn",ic:"📅",t:`${expected-doneWeek} treinos atrás da semana`,x:`Você concluiu ${doneWeek} de ${expected} treinos que já deveriam ter acontecido esta semana.`});
    else if(t>=3&&doneWeek>=expected&&doneWeek>0)A.push({lvl:"good",ic:"✅",t:"Semana em dia",x:`${doneWeek} treino(s) concluído(s) até agora.`});

    /* aderência nas últimas 4 semanas */
    const s4=new Date(cur);s4.setDate(s4.getDate()-21);
    const W4=aggregate(s4,4),d4=W4.reduce((a,w)=>a+w.done,0),
        pl4=plannedPerWeek()*3+plannedUpToToday(),adh=pl4?Math.min(100,Math.round(d4/pl4*100)):0;
    if(adh<60)A.push({lvl:"warn",ic:"📉",t:`Aderência de ${adh}% nas últimas 4 semanas`,x:`${d4} de ${pl4} treinos planejados. Se a ficha está pesada, a administradora pode ajustar os dias.`});
    else if(adh>=85)A.push({lvl:"good",ic:"🔥",t:`Aderência de ${adh}% nas últimas 4 semanas`,x:"Constância excelente. É ela que gera resultado."});

    /* séries não realizadas */
    const sk=W4.reduce((a,w)=>a+w.skipped,0),dn=W4.reduce((a,w)=>a+w.sets,0);
    if(sk+dn>=10&&sk/(sk+dn)>=0.2){
        const cnt={};
        H.filter(h=>hDate(h)>=s4).forEach(h=>(h.sets||[]).forEach(s=>{if(s.skipped)cnt[s.name]=(cnt[s.name]||0)+1;}));
        const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,2).map(e=>`${e[0]} (${e[1]})`).join(", ");
        A.push({lvl:"warn",ic:"✕",t:`${Math.round(sk/(sk+dn)*100)}% das séries ficaram sem realizar`,x:top?`Mais puladas: ${top}. Vale revisar carga, equipamento ou ordem dos exercícios.`:"Vale revisar carga e duração dos treinos."});
    }

    /* recordes, queda de carga e estagnação */
    const prs=[],drops=[],stag=[],inFicha=new Set(allExercises().map(e=>e.name));
    weightedNames().forEach(name=>{
        const S=exSessions(name),n=S.length;
        if(n<2)return;
        const lastS=S[n-1],ageDays=(today-lastS.date)/dayMs;
        const prevMax=Math.max(...S.slice(0,n-1).map(s=>s.maxW));
        if(lastS.maxW>prevMax&&ageDays<=7)prs.push(`${name} ${fmt1(lastS.maxW)} kg`);
        if(ageDays<=14&&lastS.maxW<S[n-2].maxW*0.9)drops.push(`${name}: ${fmt1(S[n-2].maxW)} → ${fmt1(lastS.maxW)} kg`);
        if(n>=4&&ageDays<=21&&inFicha.has(name)){
            let run=-1,idx=-1;
            S.forEach((s,i)=>{if(s.maxW>run){run=s.maxW;idx=i;}});
            const st=n-1-idx;
            if(st>=3)stag.push({name,st,w:run});
        }
    });
    if(prs.length)A.push({lvl:"good",ic:"🏆",t:prs.length>1?`${prs.length} novos recordes de carga`:"Novo recorde de carga",x:prs.slice(0,3).join(" • ")+(prs.length>3?` e mais ${prs.length-3}`:"")});
    if(drops.length)A.push({lvl:"warn",ic:"↘",t:"Carga menor que no treino anterior",x:drops.slice(0,3).join(" • ")+". Pode ser cansaço, sono ou técnica; observe nos próximos treinos."});
    if(stag.length){
        stag.sort((a,b)=>b.st-a.st);
        A.push({lvl:"info",ic:"⏸",t:"Cargas estagnadas",x:stag.slice(0,3).map(s=>`${s.name} (${fmt1(s.w)} kg, ${s.st} treinos)`).join(" • ")+". Tente +1 a 2 kg ou mais repetições."});
    }

    /* grupos musculares sem estímulo (14 dias) */
    const first=Math.min(...H.map(h=>hDate(h).getTime()));
    if(today-first>14*dayMs&&days<14){
        const d14=new Date(today);d14.setDate(d14.getDate()-14);
        const mc=muscleCounts(d14),
            miss=[...new Set(allExercises().map(e=>grp(e.muscle)))].filter(m=>!mc[m]);
        if(miss.length)A.push({lvl:"warn",ic:"🎯",t:"Grupos sem treino há 14 dias",x:miss.slice(0,4).join(", ")+(miss.length>4?` e mais ${miss.length-4}`:"")+"."});
    }

    /* água (últimos 7 dias) */
    const goal=state.prefs.waterGoal||2000;
    let wsum=0,wdays=0;
    for(let i=0;i<7;i++){
        const d=new Date(today);d.setDate(d.getDate()-i);
        const v=waterTotal(waterKey(d));
        if(v>0)wdays++;
        wsum+=v;
    }
    if(wdays>0){
        const avg=wsum/7;
        if(avg<goal*0.7)A.push({lvl:"warn",ic:"💧",t:"Hidratação abaixo da meta",x:`Média de ${fmt1(avg/1000)} L/dia nos últimos 7 dias (meta ${fmt1(goal/1000)} L). Use o lembrete na aba Água.`});
        else if(avg>=goal)A.push({lvl:"good",ic:"💧",t:"Meta de água batida",x:`Média de ${fmt1(avg/1000)} L/dia nos últimos 7 dias.`});
    }

    /* medidas semanais */
    const md=Object.keys(state.measures||{}).sort();
    if(md.length){
        const d=Math.round((today-keyToDate(md[md.length-1]))/dayMs);
        if(d>=8)A.push({lvl:"info",ic:"📏",t:"Hora de medir de novo",x:`Última medição há ${d} dias. A evolução fica mais clara com registro semanal.`});
    }

    /* sequência */
    const st=weeklyStreak();
    if(st>=2)A.push({lvl:"good",ic:"🔥",t:`${st} semanas seguidas treinando`,x:"Semanas com 3 ou mais treinos concluídos."});

    const order={bad:0,warn:1,info:2,good:3};
    A.sort((a,b)=>order[a.lvl]-order[b.lvl]);
    return A.slice(0,8);
}

function renderAlerts(){
    $("progAlerts").innerHTML=buildAlerts().map(a=>
        `<div class="alert ${a.lvl}"><span class="ai">${a.ic}</span><div><b>${esc(a.t)}</b><p>${esc(a.x)}</p></div></div>`
    ).join("");
}

/* ----- indicadores ----- */
function deltaTxt(cur,prev,unit){
    if(prev==null)return "";
    if(!prev&&!cur)return "";
    if(!prev)return `<em class="up">▲ novo</em>`;
    const p=Math.round((cur-prev)/prev*100);
    if(p===0)return `<em>= igual ao período anterior</em>`;
    return `<em class="${p>0?"up":"dn"}">${p>0?"▲":"▼"} ${Math.abs(p)}%${unit||""} vs período anterior</em>`;
}

/* ----- meta semanal de peso (quinta -> quarta; -1,5 kg por semana) ----- */
const WEEK_LOSS=1.5;

function thuStart(d){
    const x=new Date(d);x.setHours(0,0,0,0);
    x.setDate(x.getDate()-((x.getDay()-4+7)%7));
    return x;
}

 
function weekGoal(thu){

    const keys=Object.keys(state.weight||{}).sort(),
        tk=waterKey(thu),
        end=new Date(thu);

    end.setDate(end.getDate()+6);

    const prev=keys.filter(k=>
        k<=tk&&(thu-keyToDate(k))/86400000<=6
    ).pop();

    if(!prev)return {thu,end,none:true};

    const base=state.weight[prev],
        target=Math.round((base-WEEK_LOSS)*10)/10;

    const nt=new Date(thu);
    nt.setDate(nt.getDate()+7);

    const nk=waterKey(nt),
        inWin=keys.filter(k=>k>tk&&k<=nk);

    const finalKey=inWin.length?inWin[inWin.length-1]:null,
        cur=finalKey?state.weight[finalKey]:null,
        loss=cur==null?null:Math.round((base-cur)*10)/10;

    const today=new Date();
    today.setHours(0,0,0,0);

    let st="wait";

    if(loss!=null){
        st=loss>WEEK_LOSS+1e-9?"over":
           loss>=WEEK_LOSS-1e-9?"hit":"miss";
    }

    return {
        thu,end,base,bk:prev,
        approx:prev!==tk,
        target,cur,loss,st,
        viaNext:finalKey===nk,
        open:end>=today&&finalKey!==nk
    };
}


const goalLabel={
    miss:["Meta não atingida","✕"],
    hit:["Meta atingida","✓"],
    over:["Meta superada 🎉","★"],
    wait:["Aguardando novo registro","…"]
};
// TESTE TEMPORÁRIO
console.log("TESTE META SEMANAL", {
    semana: "26/11/2026",
    resultado: weekGoal(new Date(2026,10,26)),
    pesos: state.weight
});

function goalSub(g){
    if(g.loss==null)return "Registre seu peso ao longo da semana para acompanhar.";
    if(g.loss<0)return `Subiu ${fmt1(Math.abs(g.loss))} kg (peso atual ${fmt1(g.cur)} kg).`;
    if(g.st==="miss")return `Perdeu ${fmt1(g.loss)} kg de ${fmt1(WEEK_LOSS)} • faltam ${fmt1(WEEK_LOSS-g.loss)} kg (atual ${fmt1(g.cur)} kg).`;
    if(g.st==="over")return `Perdeu ${fmt1(g.loss)} kg • ${fmt1(g.loss-WEEK_LOSS)} kg além da meta (atual ${fmt1(g.cur)} kg).`;
    return `Perdeu ${fmt1(g.loss)} kg (atual ${fmt1(g.cur)} kg).`;
}

function goalCard(){
    const g=weekGoal(thuStart(new Date()));
    if(g.none){
        return `<article class="kpi wide"><span class="kl">Meta de peso da semana (quinta a quarta)</span><strong>—</strong><em>Registre seu peso na quinta-feira para definir a meta da semana (${fmt1(WEEK_LOSS)} kg a menos).</em></article>`;
    }
    const lb=goalLabel[g.st],cls=g.st==="miss"?"dn":(g.st==="hit"||g.st==="over")?"up":"";
    return `<article class="kpi wide goal"><span class="kl">Meta de peso da semana • ${fmtDM(g.thu)} a ${fmtDM(g.end)} (qui a qua)</span>
        <strong>${fmt1(g.target)} kg</strong>
        <em>Base: ${fmt1(g.base)} kg ${g.approx?"(último registro antes da quinta)":"(registro de quinta)"} − ${fmt1(WEEK_LOSS)} kg</em>
        <b class="gst ${cls}">${lb[1]} ${lb[0]}</b>
        <em>${goalSub(g)}${g.viaNext?" Fechada pela pesagem da quinta seguinte.":""}${g.open?" Semana em andamento, vai até quarta "+fmtDM(g.end)+".":""}</em></article>`;
}

function renderGoals(){
    const today=thuStart(new Date());
    let rows="";
    for(let i=0;i<6;i++){
        const t=new Date(today);t.setDate(t.getDate()-7*i);
        const g=weekGoal(t);
        if(g.none)continue;
        const lb=goalLabel[g.st],cls=g.st==="miss"?"dn":(g.st==="hit"||g.st==="over")?"up":"";
        rows+=`<div class="goalrow"><div><b>${fmtDM(g.thu)} a ${fmtDM(g.end)}</b><span>base ${fmt1(g.base)} • meta ${fmt1(g.target)} • ${g.cur!=null?"final "+fmt1(g.cur):"sem novo registro"}</span></div><div class="gst ${cls}">${lb[1]} ${g.loss!=null?(g.loss>0?"−":g.loss<0?"+":"")+fmt1(Math.abs(g.loss)):""}</div></div>`;
    }
    $("progGoals").innerHTML=rows||`<p class="muted">Registre seu peso na quinta-feira (aba Peso) para começar a acompanhar as metas semanais.</p>`;
}

function renderKpis(win,W){
    const per=plannedPerWeek(),sum=(a,k)=>a.reduce((s,w)=>s+w[k],0),
        plan=a=>a.reduce((s,w)=>s+(w.start.getTime()===win.cur.getTime()?plannedUpToToday():per),0);

    let P=null;
    if(progPeriod!=="all"&&state.history.some(h=>hDate(h)<win.start)){
        const ps=new Date(win.start);ps.setDate(ps.getDate()-7*win.weeks);
        P=aggregate(ps,win.weeks);
    }

    const done=sum(W,"done"),pl=plan(W),adh=pl?Math.min(100,Math.round(done/pl*100)):0,
        padh=P?Math.min(100,Math.round(sum(P,"done")/(per*win.weeks)*100)):null,
        sets=sum(W,"sets"),sk=sum(W,"skipped"),
        avgMin=done?Math.round(sum(W,"time")/done/60000):0;

    const today=new Date();today.setHours(0,0,0,0);
    let ws=0;
    for(let i=0;i<7;i++){const d=new Date(today);d.setDate(d.getDate()-i);ws+=waterTotal(waterKey(d));}
    const goalW=state.prefs.waterGoal||2000;

    const K=[
        ["Treinos concluídos",done,deltaTxt(done,P?sum(P,"done"):null)],
        ["Aderência ao plano",adh+"%",P?`<em class="${adh>=padh?"up":"dn"}">${adh>=padh?"▲":"▼"} ${Math.abs(adh-padh)} pontos vs anterior</em>`:`<em>${done} de ${pl} planejados</em>`],
        ["Séries feitas",sets,sk?`<em class="dn">✕ ${sk} não realizada(s)</em>`:deltaTxt(sets,P?sum(P,"sets"):null)],
        ["Tempo médio / treino",avgMin?avgMin+" min":"—","<em>só treinos concluídos</em>"],
        ["Sequência",weeklyStreak()+" sem.","<em>semanas com 3+ treinos</em>"],
        ["Água (média 7 dias)",fmt1(ws/7/1000)+" L",`<em>meta ${fmt1(goalW/1000)} L/dia</em>`]
    ];

    $("progKpis").innerHTML=goalCard()+K.map(k=>`<article class="kpi"><span class="kl">${k[0]}</span><strong>${k[1]}</strong>${k[2]}</article>`).join("");
}

/* ----- mapa de constância (12 semanas) ----- */
function renderHeat(){
    const cur=wkStart(new Date()),weeks=12,start=new Date(cur);
    start.setDate(start.getDate()-7*(weeks-1));

    const map={};
    state.history.forEach(h=>{
        const k=waterKey(hDate(h)),v=(h.percent||0)>=100?2:(h.percent||0)>0?1:0;
        map[k]=Math.max(map[k]||0,v);
    });

    const now=new Date(),todayK=waterKey(now);
    let cells="";
    for(let w=0;w<weeks;w++)for(let d=0;d<7;d++){
        const day=new Date(start);day.setDate(day.getDate()+w*7+d);
        const k=waterKey(day),
            cls=day>now&&k!==todayK?"fut":map[k]===2?"l2":map[k]===1?"l1":"l0";
        cells+=`<i class="hc ${cls} ${k===todayK?"today":""}" title="${day.toLocaleDateString("pt-BR")}"></i>`;
    }

    $("progHeat").innerHTML=`<div class="heat-days">${["S","T","Q","Q","S","S","D"].map(x=>`<i>${x}</i>`).join("")}</div><div class="heat">${cells}</div>`;
}

/* ----- gráficos ----- */
function cvSize(id,W,H){
    const c=$(id),r=devicePixelRatio||1,x=c.getContext("2d");
    c.style.width=W+"px";c.style.height=H+"px";
    c.width=W*r;c.height=H*r;
    x.setTransform(r,0,0,r,0,0);
    x.clearRect(0,0,W,H);
    return x;
}

function weekLabels(W,x,pad,bw,H){
    const k=Math.ceil(W.length/6);
    x.fillStyle="#887780";x.font="10px sans-serif";x.textAlign="center";
    W.forEach((a,i)=>{
        if(i%k===0||i===W.length-1)x.fillText(fmtDM(a.start),pad+i*bw+bw/2,H-8);
    });
}

function drawWeeklyChart(W){
    const w=$("chWeekly").clientWidth||320,H=190,x=cvSize("chWeekly",w,H),th=themeNow(),
        pad=30,top=18,base=H-24,planned=plannedPerWeek(),
        max=Math.max(planned,...W.map(a=>a.done+a.part))+1,
        y=v=>base-v/max*(base-top),bw=(w-pad-6)/W.length;

    x.strokeStyle=th.border;x.lineWidth=1;
    x.beginPath();x.moveTo(pad,top-6);x.lineTo(pad,base);x.lineTo(w-4,base);x.stroke();

    x.fillStyle="#887780";x.font="10px sans-serif";x.textAlign="right";
    x.fillText("0",pad-5,base);x.fillText(String(max-1),pad-5,y(max-1)+3);

    x.setLineDash([4,4]);x.strokeStyle=th.dark;x.beginPath();
    x.moveTo(pad,y(planned));x.lineTo(w-4,y(planned));x.stroke();x.setLineDash([]);
    x.fillStyle=th.dark;x.textAlign="left";x.fillText("meta "+planned,pad+4,y(planned)-4);

    W.forEach((a,i)=>{
        const bx=pad+i*bw+bw*0.15,bwid=bw*0.7;
        x.fillStyle=th.primary;
        x.fillRect(bx,y(a.done),bwid,base-y(a.done));
        if(a.part){x.fillStyle=th.secondary+"99";x.fillRect(bx,y(a.done+a.part),bwid,y(a.done)-y(a.done+a.part));}
        if(bw>=16&&a.done){x.fillStyle="#332a30";x.textAlign="center";x.fillText(a.done,bx+bwid/2,y(a.done+a.part)-4);}
    });

    weekLabels(W,x,pad,bw,H);
}

function drawGoalChart(win){
    const w=$("chGoal").clientWidth||320,H=200,x=cvSize("chGoal",w,H),th=themeNow(),
        pad=36,top=24,bottom=H-26,t0=thuStart(new Date()),
        wk=Object.keys(state.weight||{}).sort(),
        sinceFirst=wk.length?Math.round((t0-thuStart(keyToDate(wk[0])))/604800000)+1:0,
        n=Math.max(4,win.weeks,sinceFirst);

    const G=Array.from({length:n},(_,i)=>{
        const t=new Date(t0);t.setDate(t.getDate()-7*(n-1-i));
        return weekGoal(t);
    });

    if(!G.some(g=>!g.none&&g.loss!=null)){
        x.fillStyle="#887780";x.font="13px sans-serif";x.textAlign="center";
        x.fillText("Registre seu peso na quinta e depois na semana",w/2,H/2-6);
        x.fillText("para ver se a meta foi cumprida.",w/2,H/2+14);
        return;
    }

    const vals=G.map(g=>g.loss==null?0:g.loss),
        mx=Math.max(WEEK_LOSS,...vals)+0.6,mn=Math.min(0,...vals)-(Math.min(0,...vals)<0?0.4:0),
        y=v=>bottom-(v-mn)/(mx-mn)*(bottom-top),bw=(w-pad-6)/n,
        col={miss:"#c0556f",hit:"#2f8f5b",over:"#3f74bf",wait:"#cfc3de"};

    x.strokeStyle=th.border;x.lineWidth=1;
    x.beginPath();x.moveTo(pad,top-8);x.lineTo(pad,bottom);x.stroke();
    x.beginPath();x.moveTo(pad,y(0));x.lineTo(w-4,y(0));x.stroke();

    x.fillStyle="#887780";x.font="10px sans-serif";x.textAlign="right";
    x.fillText("0",pad-5,y(0)+3);

    x.setLineDash([4,4]);x.strokeStyle=th.dark;x.beginPath();
    x.moveTo(pad,y(WEEK_LOSS));x.lineTo(w-4,y(WEEK_LOSS));x.stroke();x.setLineDash([]);
    x.fillStyle=th.dark;x.textAlign="left";
    x.fillText("meta "+fmt1(WEEK_LOSS)+" kg",pad+4,y(WEEK_LOSS)-4);

    G.forEach((g,i)=>{
        const bx=pad+i*bw+bw*0.15,bwid=bw*0.7,v=g.loss==null?0:g.loss,yy=y(v);
        x.fillStyle=g.none?"transparent":col[g.st];
        if(g.none||g.loss==null){
            if(!g.none)x.fillRect(bx,y(0)-2,bwid,3);
        }else{
            x.fillRect(bx,Math.min(y(0),yy),bwid,Math.max(2,Math.abs(y(0)-yy)));
            if(bw>=22){
                x.fillStyle="#332a30";x.textAlign="center";x.font="10px sans-serif";
                x.fillText((v>0?"−":v<0?"+":"")+fmt1(Math.abs(v)),bx+bwid/2,v>=0?yy-4:yy+12);
                if(bw>=40&&v>=0&&(g.st==="over"||g.st==="hit"||g.st==="miss")){
                    x.fillStyle=col[g.st];x.font="bold 9px sans-serif";
                    x.fillText(g.st==="over"?"★ superada":g.st==="hit"?"✓ cumprida":"não cumprida",bx+bwid/2,yy-16);
                }
            }
        }
    });

    const k=Math.ceil(n/6);
    x.fillStyle="#887780";x.font="10px sans-serif";x.textAlign="center";
    G.forEach((g,i)=>{if(i%k===0||i===n-1)x.fillText(fmtDM(g.thu),pad+i*bw+bw/2,H-8);});
}

/* ----- séries por grupo muscular ----- */
function renderMuscle(win){
    const c=muscleCounts(win.start),
        all=[...new Set([...allExercises().map(e=>grp(e.muscle)),...Object.keys(c)])],
        rows=all.map(m=>({m,avg:(c[m]||0)/win.weeks})).sort((a,b)=>b.avg-a.avg);

    if(!rows.some(r=>r.avg>0)){
        $("progMuscle").innerHTML=`<p class="muted">Conclua séries nos treinos para ver a distribuição por músculo.</p>`;
        return;
    }

    const mx=Math.max(24,...rows.map(r=>r.avg))*1.05;

    $("progMuscle").innerHTML=rows.map(r=>{
        const cls=r.avg===0?"zero":r.avg<10?"low":r.avg<=20?"ok":"high",
            txt=r.avg===0?"sem séries":r.avg<10?"abaixo":r.avg<=20?"ideal":"alto";
        return `<div class="mrow"><div class="mhead"><b>${esc(r.m)}</b><span class="${cls}">${fmt1(r.avg)}/sem • ${txt}</span></div>
            <div class="mtrack"><div class="mband" style="left:${10/mx*100}%;width:${10/mx*100}%"></div><div class="mfill ${cls}" style="width:${Math.max(r.avg>0?2:0,r.avg/mx*100)}%"></div></div></div>`;
    }).join("");
}

/* ----- recordes ----- */
function renderPRs(){
    const best={};
    state.history.forEach(h=>(h.sets||[]).forEach(s=>{
        if(!s.done||num(s.weight)<=0)return;
        const w=num(s.weight),r=num(s.reps),b=best[s.name];
        if(!b||w>b.w||(w===b.w&&r>b.r))best[s.name]={name:s.name,w,r,date:hDate(h)};
    }));

    const list=Object.values(best).sort((a,b)=>b.date-a.date).slice(0,8);

    if(!list.length){
        $("progPRs").innerHTML=`<p class="muted">Registre cargas durante os treinos para ver seus recordes.</p>`;
        return;
    }

    const now=Date.now();
    $("progPRs").innerHTML=list.map(p=>
        `<div class="pr"><div><b>${esc(p.name)}</b><span>${fmt1(p.w)} kg${p.r?` × ${p.r}`:""}</span></div>
        <div class="pr-d">${fmtDM(p.date)}${now-p.date<14*86400000?"<i>NOVO</i>":""}</div></div>`
    ).join("");
}

/* ----- evolução por exercício (vários no mesmo gráfico) ----- */
const PCOL=()=>[themeNow().dark,"#e3a03a","#2f8f5b","#5a8fd6","#c0556f","#8e5bd0","#13a8a8","#d9622b","#7a8b2f","#c2478f","#4c6ef5","#8d6e4b"];
const PROG_MAX=12;

function fillProgressExercises(){
    const names=[...(progressGroups[$("progressGroup").value]||[])];
    if(!progSelInit&&names.length){progSel=[names[0]];progSelInit=true;}
    renderExChips(names);
    drawChart();
}

function renderExChips(names){
    const cols=PCOL();
    $("exSelected").innerHTML=progSel.length?progSel.map((n,i)=>
        `<span class="selchip" style="--c:${cols[i%cols.length]}"><i></i>${esc(n)}<button type="button" data-rm="${esc(n)}" aria-label="Remover">×</button></span>`
    ).join(""):`<span class="muted">Nenhum exercício escolhido.</span>`;

    $("exChips").innerHTML=names.map(n=>
        `<button type="button" class="exchip ${progSel.includes(n)?"on":""}" data-n="${esc(n)}">${esc(n)}</button>`
    ).join("");
}

$("progressGroup").onchange=fillProgressExercises;

$("exChips").onclick=e=>{
    const b=e.target.closest("[data-n]");
    if(!b)return;
    const n=b.dataset.n;
    if(progSel.includes(n))progSel=progSel.filter(x=>x!==n);
    else{
        if(progSel.length>=PROG_MAX){toast(`Máximo de ${PROG_MAX} exercícios no mesmo gráfico`);return;}
        progSel.push(n);
    }
    progSelInit=true;
    fillProgressExercises();
};

$("exSelected").onclick=e=>{
    const b=e.target.closest("[data-rm]");
    if(!b)return;
    progSel=progSel.filter(x=>x!==b.dataset.rm);
    progSelInit=true;
    fillProgressExercises();
};

$("progPeriod").onclick=e=>{
    const b=e.target.closest("button");
    if(!b)return;
    progPeriod=b.dataset.p;
    renderProgress();
};

function drawChart(){
    const th=themeNow(),wrap=$("chWrap"),cols=PCOL(),win=progWindow();

    const series=progSel.map((name,i)=>{
        const all=exSessions(name);
        let run=-Infinity;
        all.forEach((s,k)=>{s.pr=k>0&&s.maxW>run+1e-9;run=Math.max(run,s.maxW);});
        const pts=progPeriod==="all"?all:all.filter(s=>s.date>=win.start);
        return {name,col:cols[i%cols.length],all,pts,i};
    });

    const dayKeys=[...new Set(series.flatMap(s=>s.pts.map(p=>waterKey(p.date))))].sort(),
        step=50,pad=38,H=230,
        W=Math.max(wrap.clientWidth||300,pad+dayKeys.length*step+10),
        x=cvSize("progressChart",W,H);

    if(!dayKeys.length){
        $("chartNote").textContent=progSel.length?"Sem cargas registradas neste período para o(s) exercício(s) escolhido(s).":"Escolha um ou mais exercícios acima.";
        return;
    }

    const vs=series.flatMap(s=>s.pts.map(p=>p.maxW)),mn=Math.min(...vs),mx=Math.max(...vs),
        sp=(mx-mn)||Math.max(2,mx*0.1),lo=Math.max(0,mn-sp*0.3),hi=mx+sp*0.3,
        top=22,base=H-34,y=v=>base-(v-lo)/(hi-lo)*(base-top),
        px=k=>pad+step*(dayKeys.indexOf(k)+.5);

    x.strokeStyle=th.border;x.lineWidth=1;
    x.beginPath();x.moveTo(pad,top-8);x.lineTo(pad,base);x.lineTo(W-6,base);x.stroke();

    x.font="10px sans-serif";x.fillStyle="#887780";x.textAlign="right";
    x.fillText(fmt1(hi),pad-4,top);x.fillText(fmt1(lo),pad-4,base);
    x.textAlign="center";
    dayKeys.forEach(k=>x.fillText(fmtDM(keyToDate(k)),px(k),H-14));

    series.forEach(s=>{
        x.strokeStyle=s.col;x.lineWidth=3;x.lineJoin="round";x.beginPath();
        s.pts.forEach((p,i)=>{const k=waterKey(p.date);i?x.lineTo(px(k),y(p.maxW)):x.moveTo(px(k),y(p.maxW));});
        x.stroke();
    });

    series.forEach(s=>s.pts.forEach(p=>{
        const k=waterKey(p.date),cx=px(k),cy=y(p.maxW);
        if(p.pr){x.strokeStyle="#e3a03a";x.lineWidth=2.5;x.beginPath();x.arc(cx,cy,8,0,7);x.stroke();}
        x.fillStyle=s.col;x.beginPath();x.arc(cx,cy,4.5,0,7);x.fill();
        if(series.length<=4||p===s.pts[s.pts.length-1]){x.fillStyle="#332a30";x.fillText(fmt1(p.maxW),cx,s.i%2===0?cy-12:cy+18);}
    }));

    wrap.scrollLeft=wrap.scrollWidth;

    /* leitura automática de cada exercício */
    $("chartNote").innerHTML=series.map(s=>{
        if(!s.pts.length)return `<b>${esc(s.name)}</b>: sem cargas no período`;
        const f=s.pts[0].maxW,l=s.pts[s.pts.length-1].maxW,d=l-f,n=s.all.length,parts=[];
        parts.push(`${fmt1(f)} → ${fmt1(l)} kg (${d>0?"+":d<0?"−":""}${fmt1(Math.abs(d))})`);
        if(n>=2){
            let r=-1,idx=-1;
            s.all.forEach((q,i)=>{if(q.maxW>r){r=q.maxW;idx=i;}});
            if(s.all[n-1].pr)parts.push("🏆 último treino foi recorde");
            if(n>=4&&n-1-idx>=3)parts.push(`⚠ sem aumento há ${n-1-idx} treinos`);
            if(s.all[n-1].maxW<s.all[n-2].maxW*0.9)parts.push("↘ carga caiu no último treino");
        }
        return `<b style="color:${s.col}">${esc(s.name)}</b>: ${parts.join(" • ")}`;
    }).join("<br>")+`<br><span style="font-size:11px">Anel dourado = recorde de carga.</span>`;
}

/* =========================================
   ÁGUA 💧
   ========================================= */

const waterKey=(d=new Date())=>
    `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;

/* ----- lembretes de água ----- */
const remCfg=()=>state.prefs.waterRem||(state.prefs.waterRem={on:false,every:60,from:"08:00",to:"22:00"});
let remLast=Date.now();

function fillRem(){
    const c=remCfg();
    $("remOn").checked=!!c.on;
    $("remEvery").value=String(c.every);
    $("remFrom").value=c.from;
    $("remTo").value=c.to;
    $("remNote").textContent=
        !("Notification"in window)?"Este aparelho não permite notificações; o aviso aparecerá dentro do app.":
        Notification.permission==="denied"?"As notificações estão bloqueadas nas configurações do navegador; o aviso aparecerá só dentro do app.":
        "O aviso funciona enquanto o app estiver aberto ou em segundo plano. Com o app totalmente fechado, o celular pode não avisar.";
}

function bindRem(){
    const upd=()=>{
        const c=remCfg();
        c.on=$("remOn").checked;
        c.every=+$("remEvery").value;
        c.from=$("remFrom").value||"08:00";
        c.to=$("remTo").value||"22:00";
        remLast=Date.now();
        save();
    };

    $("remOn").onchange=async()=>{
        if($("remOn").checked&&"Notification"in window&&Notification.permission==="default"){
            try{await Notification.requestPermission();}catch(e){}
        }
        upd();fillRem();
        toast($("remOn").checked?"Lembrete de água ligado 💧":"Lembrete desligado");
    };

    ["remEvery","remFrom","remTo"].forEach(id=>$(id).onchange=upd);

    $("remTest").onclick=async()=>{
        if("Notification"in window&&Notification.permission==="default"){
            try{await Notification.requestPermission();}catch(e){}
            fillRem();
        }
        remFire();
    };
}

async function remFire(){
    const msg="Hora de beber água 💧";
    toast(msg);
    if("vibrate"in navigator)navigator.vibrate([300,150,300]);

    if("Notification"in window&&Notification.permission==="granted"){
        try{
            const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();
            if(reg)reg.showNotification("Meu Treino",{body:msg,icon:"icon-192.png",tag:"agua",renotify:true,vibrate:[300,150,300]});
            else new Notification("Meu Treino",{body:msg});
        }catch(e){}
    }
}

function remTick(){
    const c=state.prefs.waterRem;
    if(!c||!c.on)return;

    const n=new Date(),hm=n.getHours()*60+n.getMinutes(),
        tm=s=>{const p=String(s).split(":");return +p[0]*60+(+p[1]||0);};

    if(hm<tm(c.from)||hm>tm(c.to))return;
    if(Date.now()-remLast<c.every*60000)return;
    if(waterTotal(waterKey())>=(state.prefs.waterGoal||2000))return;

    remLast=Date.now();
    remFire();
}

setInterval(remTick,30000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)remTick();});

const waterTotal=key=>(state.water[key]||[]).reduce((a,b)=>a+b,0);

/* Liga os botões da aba Água (o HTML está no index.html) */
let waterSel=null;

function bindWater(){
    if(!$("water"))return;

    waterSel=waterKey();

    $("waterPrev").onclick=()=>{
        const d=keyToDate(waterSel);d.setDate(d.getDate()-1);
        waterSel=waterKey(d);renderWater();
    };
    $("waterNext").onclick=()=>{
        if(waterSel>=waterKey())return;
        const d=keyToDate(waterSel);d.setDate(d.getDate()+1);
        waterSel=waterKey(d);renderWater();
    };
    $("waterWeek").onclick=ev=>{
        const b=ev.target.closest("[data-wd]");
        if(b){waterSel=b.dataset.wd;renderWater();}
    };
    $("waterSetTotal").onclick=()=>{
        const cur=waterTotal(waterSel),
            raw=prompt(`Total de água de ${keyBR(waterSel)} (em ml, ex.: 3000):`,cur||"");
        if(raw===null)return;
        const v=Math.round(+String(raw).replace(",","."));
        if(!(v>=0&&v<=20000)){toast("Informe um total entre 0 e 20000 ml");return;}
        if(v===0)delete state.water[waterSel];
        else state.water[waterSel]=[v];
        save().then(renderWater);
        toast(`Água de ${keyBR(waterSel)}: ${v} ml`);
    };

    document.querySelectorAll("[data-water]").forEach(b=>
        b.onclick=()=>addWater(+b.dataset.water)
    );

    $("waterAddCustom").onclick=()=>{
        addWater(+$("waterCustom").value);
        $("waterCustom").value="";
    };

    $("waterUndo").onclick=()=>{
        const key=waterSel,
            list=state.water[key]||[];

        if(!list.length){toast("Nada para desfazer");return;}

        const removed=list.pop();
        if(!list.length)delete state.water[key];

        save().then(renderWater);
        toast(`-${removed} ml removidos`);
    };

    $("waterGoalBtn").onclick=()=>{
        const v=+prompt("Meta diária de água (ml):",state.prefs.waterGoal||2000);
        if(!(v>=500&&v<=10000)){
            if(v)toast("Informe uma meta entre 500 e 10000 ml");
            return;
        }
        state.prefs.waterGoal=Math.round(v);
        save().then(renderWater);
        toast("Meta atualizada 🎯");
    };
}

function addWater(ml){
    ml=Math.round(+ml);

    if(!(ml>0)||ml>5000){
        toast("Informe uma quantidade entre 1 e 5000 ml");
        return;
    }

    const key=waterSel||waterKey();
    (state.water[key]=state.water[key]||[]).push(ml);

    save().then(renderWater);

    const goal=state.prefs.waterGoal||2000;
    toast(waterTotal(key)>=goal?"Meta do dia batida! 🎉":`+${ml} ml registrados`);
}

function renderWater(){
    if(!$("water"))return;

    if(!waterSel||waterSel>waterKey())waterSel=waterKey();

    const tk=waterKey(),yd=new Date();
    yd.setDate(yd.getDate()-1);
    $("waterDayLabel").textContent=waterSel===tk?"Hoje":waterSel===waterKey(yd)?"Ontem":
        keyToDate(waterSel).toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"2-digit"});
    $("waterNext").disabled=waterSel>=tk;

    const goal=state.prefs.waterGoal||2000,
        total=waterTotal(waterSel),
        pct=Math.round(total/goal*100);

    $("waterTotal").textContent=total;
    $("waterPct").textContent=pct+"%";
    $("waterFill").style.height=Math.min(100,pct)+"%";

    $("waterGoalText").textContent=total>=goal?
        `Meta de ${goal} ml atingida! 🎉`:
        `Faltam ${goal-total} ml para a meta de ${goal} ml`;

    let html="";

    for(let i=6;i>=0;i--){
        const d=new Date();
        d.setDate(d.getDate()-i);

        const kd=waterKey(d),t=waterTotal(kd),
            h=Math.min(100,Math.round(t/goal*100));

        html+=`
            <div class="water-day ${t>=goal?"goal":""} ${kd===waterSel?"sel":""}" data-wd="${kd}" title="${t} ml">
                <div class="col"><i style="height:${h}%"></i></div>
                ${SHORT[(d.getDay()+6)%7]}
                <b>${t>=1000?(t/1000).toFixed(1)+"L":t}</b>
            </div>
        `;
    }

    $("waterWeek").innerHTML=html;
    fillRem();
}

/* =========================================
   PESO ⚖
   ========================================= */

const fmtKg=v=>(Math.round(v*10)/10).toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1});
const parseKg=t=>parseFloat(String(t).replace(",","."));
const keyToDate=k=>{const p=k.split("-");return new Date(+p[0],+p[1]-1,+p[2]);};
const keyBR=k=>keyToDate(k).toLocaleDateString("pt-BR");

let weightSel=null,
    weightView=(()=>{const d=new Date();return {y:d.getFullYear(),m:d.getMonth()};})();

function bindWeight(){
    if(!$("weight"))return;

    weightSel=waterKey();

    $("weightPrev").onclick=()=>{
        weightView.m--;
        if(weightView.m<0){weightView.m=11;weightView.y--;}
        renderWeight();
    };

    $("weightNext").onclick=()=>{
        const now=new Date();
        if(weightView.y===now.getFullYear()&&weightView.m>=now.getMonth())return;
        weightView.m++;
        if(weightView.m>11){weightView.m=0;weightView.y++;}
        renderWeight();
    };

    $("weightCal").onclick=ev=>{
        const b=ev.target.closest("[data-day]");
        if(!b||b.disabled)return;
        weightSel=b.dataset.day;
        renderWeight();
    };

    $("weightList").onclick=ev=>{
        const e=ev.target.closest("[data-wedit]"),d=ev.target.closest("[data-wdel]");
        if(e){
            const k=e.dataset.wedit,dt=keyToDate(k);
            weightSel=k;
            weightView={y:dt.getFullYear(),m:dt.getMonth()};
            renderWeight();
            $("weightInput").scrollIntoView({behavior:"smooth",block:"center"});
            $("weightInput").focus();
        }else if(d){
            const k=d.dataset.wdel;
            if(!confirm(`Excluir o peso de ${keyBR(k)} (${fmtKg(state.weight[k])} kg)?`))return;
            delete state.weight[k];
            save().then(renderWeight);
            toast("Peso excluído");
        }
    };

    $("weightSave").onclick=()=>{
        const v=parseKg($("weightInput").value);

        if(!(v>=20&&v<=400)){
            toast("Informe um peso válido (ex.: 62,5)");
            return;
        }

        state.weight[weightSel]=Math.round(v*10)/10;
        save().then(renderWeight);
        toast(`Peso de ${keyBR(weightSel)} salvo ♡`);
    };

    $("weightRemove").onclick=()=>{
        if(state.weight[weightSel]==null){toast("Não há peso neste dia");return;}
        delete state.weight[weightSel];
        save().then(renderWeight);
        toast("Registro removido");
    };

    $("weightGoalBtn").onclick=()=>{
        const cur=state.prefs.weightGoal;
        const raw=prompt("Meta de peso (kg):",cur?fmtKg(cur):"");
        if(raw===null)return;

        if(raw.trim()===""){
            delete state.prefs.weightGoal;
        }else{
            const v=parseKg(raw);
            if(!(v>=20&&v<=400)){toast("Informe uma meta válida (ex.: 58,0)");return;}
            state.prefs.weightGoal=Math.round(v*10)/10;
        }

        save().then(renderWeight);
        toast("Meta de peso atualizada");
    };
}

function renderWeight(){
    if(!$("weight"))return;

    const keys=Object.keys(state.weight).sort(),
        goal=state.prefs.weightGoal;

    /* ----- resumo e meta ----- */
    if(!keys.length){
        $("weightCurrent").textContent="—";
        $("weightSince").textContent="Registre seu peso no calendário abaixo.";
        $("weightGoalText").textContent=goal?`Meta: ${fmtKg(goal)} kg`:"Defina uma meta para acompanhar.";
        $("weightBar").style.width="0%";
    }else{
        const first=keys[0],
            last=keys[keys.length-1],
            start=state.weight[first],
            cur=state.weight[last],
            diff=cur-start;

        $("weightCurrent").textContent=fmtKg(cur);

        $("weightSince").textContent=keys.length>1?
            `${diff>0?"+":diff<0?"−":""}${fmtKg(Math.abs(diff))} kg desde ${keyBR(first)}`:
            `Primeiro registro em ${keyBR(first)}`;

        if(!goal){
            $("weightGoalText").textContent="Defina uma meta para ver quanto falta.";
            $("weightBar").style.width="0%";
        }else{
            const left=cur-goal,
                total=Math.abs(start-goal),
                moved=start>goal?start-cur:cur-start;

            let pct=total<0.05?(Math.abs(left)<0.05?100:0):Math.round(Math.max(0,Math.min(1,moved/total))*100);

            if(Math.abs(left)<0.05){
                $("weightGoalText").textContent=`Meta de ${fmtKg(goal)} kg atingida! 🎉`;
                pct=100;
            }else{
                $("weightGoalText").textContent=
                    `Faltam ${fmtKg(Math.abs(left))} kg para a meta de ${fmtKg(goal)} kg`;
            }

            $("weightBar").style.width=pct+"%";
        }
    }

    /* ----- calendário ----- */
    const {y,m}=weightView,
        now=new Date(),
        todayKey=waterKey(now),
        offset=(new Date(y,m,1).getDay()+6)%7,
        days=new Date(y,m+1,0).getDate();

    $("weightMonth").textContent=
        new Date(y,m,1).toLocaleDateString("pt-BR",{month:"long",year:"numeric"});

    $("weightNext").disabled=(y===now.getFullYear()&&m>=now.getMonth());

    let html=["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"].map(d=>`<em>${d}</em>`).join("");

    for(let i=0;i<offset;i++)html+="<span></span>";

    for(let d=1;d<=days;d++){
        const k=waterKey(new Date(y,m,d)),
            w=state.weight[k],
            future=k>todayKey;

        html+=`<button type="button" class="cal-day ${w!=null?"has":""} ${k===weightSel?"sel":""} ${k===todayKey?"today":""}" data-day="${k}" ${future?"disabled":""}>
            <b>${d}</b><i>${w!=null?fmtKg(w):""}</i>
        </button>`;
    }

    $("weightCal").innerHTML=html;

    /* ----- dia selecionado ----- */
    $("weightDayLabel").textContent=
        weightSel===todayKey?"Hoje • "+keyBR(weightSel):keyBR(weightSel);

    $("weightInput").value=state.weight[weightSel]!=null?fmtKg(state.weight[weightSel]):"";

    drawWeightChart();
    renderWeightList();
    renderMeasures();
}

function renderWeightList(){
    if(!$("weightList"))return;
    const keys=Object.keys(state.weight||{}).sort().reverse();
    $("weightList").innerHTML=keys.length?keys.map(k=>
        `<div class="meas-item"><div><b>${keyToDate(k).toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"})}</b><span>${fmtKg(state.weight[k])} kg</span></div><div class="wr-btn" style="display:flex;gap:6px"><button type="button" class="soft" data-wedit="${k}" aria-label="Editar">✎ Editar</button><button type="button" class="soft" data-wdel="${k}" aria-label="Excluir">🗑</button></div></div>`
    ).join(""):`<p class="muted">Nenhum peso registrado ainda.</p>`;
}

function drawWeightChart(){
    const wrap=$("wChartWrap"),cv=$("weightChart"),ctx=cv.getContext("2d"),
        keys=Object.keys(state.weight).sort(),goal=state.prefs.weightGoal,
        th=THEMES[activeProfile]||THEMES.friend,
        H=220,ratio=devicePixelRatio||1,step=46,pad=36;

    const W=Math.max(wrap.clientWidth||300,pad+keys.length*step+10);
    cv.style.width=W+"px";
    cv.width=W*ratio;
    cv.height=H*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,W,H);

    if(!keys.length){
        $("weightChartNote").textContent="Registre seu peso no calendário para ver o gráfico.";
        return;
    }

    const vals=keys.map(k=>state.weight[k]),
        all=goal?[...vals,goal]:vals,
        lo=Math.min(...all)-2,hi=Math.max(...all)+2,
        top=20,base=H-34,
        y=v=>base-(v-lo)/(hi-lo)*(base-top);

    ctx.strokeStyle=th.border;
    ctx.lineWidth=1;
    ctx.beginPath();
    ctx.moveTo(pad,top-6);ctx.lineTo(pad,base);ctx.lineTo(W-6,base);
    ctx.stroke();

    ctx.font="10px sans-serif";
    ctx.fillStyle="#887780";
    ctx.textAlign="right";
    ctx.fillText(fmtKg(hi),pad-4,top);
    ctx.fillText(fmtKg(lo),pad-4,base);
    ctx.textAlign="center";

    keys.forEach((k,i)=>{
        const x=pad+step*(i+.5);
        if(goal){
            ctx.fillStyle=th.secondary+"99";
            ctx.fillRect(x-12,y(goal),24,base-y(goal));
        }
        ctx.fillStyle="#887780";
        ctx.fillText(k.slice(8)+"/"+k.slice(5,7),x,H-18);
    });

    ctx.strokeStyle=th.dark;
    ctx.lineWidth=3;
    ctx.lineJoin="round";
    ctx.beginPath();
    keys.forEach((k,i)=>{
        const x=pad+step*(i+.5),yy=y(state.weight[k]);
        i?ctx.lineTo(x,yy):ctx.moveTo(x,yy);
    });
    ctx.stroke();

    keys.forEach((k,i)=>{
        const x=pad+step*(i+.5),yy=y(state.weight[k]);
        ctx.fillStyle=th.dark;
        ctx.beginPath();ctx.arc(x,yy,4.5,0,7);ctx.fill();
        ctx.fillStyle="#332a30";
        ctx.fillText(fmtKg(state.weight[k]),x,yy-9);
    });

    $("weightChartNote").textContent=
        `${goal?`Colunas = meta (${fmtKg(goal)} kg) • `:""}Linha = peso registrado • ${keys.length} registro(s)`;

    wrap.scrollLeft=wrap.scrollWidth;
}

function render(){
    renderHome();
    if($("workouts").classList.contains("active"))renderWorkouts();
    if($("history").classList.contains("active"))renderHistory();
    if($("progress").classList.contains("active"))renderProgress();
    if($("water")&&$("water").classList.contains("active"))renderWater();
    if($("weight")&&$("weight").classList.contains("active"))renderWeight();
}

/* =========================================
   SESSÃO DE TREINO
   ========================================= */

/* série pertence ao exercício só se id E nome batem (a ficha nova reaproveita ids antigos) */
const sameEx=(s,e)=>s.exerciseId===e.id&&(!s.name||s.name===e.name);

/* última carga: dia mais recente com série feita; no mesmo dia vale a maior carga */
function lastLoad(name){
    let best=null;
    state.history.forEach(h=>{
        if(session&&h.id===session.historyId)return;
        const k=waterKey(hDate(h));
        (h.sets||[]).forEach(s=>{
            if(s.name!==name||!s.done)return;
            const w=num(s.weight),r=num(s.reps);
            if(w<=0&&r<=0)return;
            if(!best||k>best.k||(k===best.k&&(w>best.w||(w===best.w&&r>best.r))))best={k,w,r};
        });
    });
    return best;
}

function startWorkout(id,fromId){
    let w=state.workouts.find(x=>x.id===id);
    if(!w||!w.exercises.length)return;

    let h=fromId?state.history.find(x=>x.id===fromId):null;

    if(!h&&!fromId){
        const e=bestEntry(w,wkStart(new Date()));
        if(e&&(e.percent||0)<100&&confirm(`Você já começou este treino (${e.percent}% feito).\n\nOK = continuar de onde parou\nCancelar = começar do zero`))h=e;
    }

    session={
        workoutId:id,
        title:w.title,
        day:w.day,
        index:0,
        start:Date.now(),
        logs:{},
        historyId:h?h.id:null,
        prevDuration:h?(h.duration||0):0,
        extraSets:[]
    };

    w.exercises.forEach(e=>{
        const saved=h?(h.sets||[]).filter(s=>sameEx(s,e)):[];
        session.logs[e.id]=Array.from({length:Math.max(e.sets,saved.length)},(_,i)=>
            saved[i]?{weight:saved[i].weight,reps:saved[i].reps,done:!!saved[i].done,skipped:!!saved[i].skipped}:{weight:"",reps:"",done:false,skipped:false}
        );
    });

    if(h){
        session.extraSets=(h.sets||[]).filter(s=>!w.exercises.some(e=>sameEx(s,e)));
        const first=w.exercises.findIndex(e=>session.logs[e.id].some(s=>!s.done));
        session.index=Math.max(0,first);
    }

    page("session");
    renderSession();
}

function sessionStatus(){
    if(!session)return;
    const w=state.workouts.find(x=>x.id===session.workoutId);
    let total=0,marked=0;
    w.exercises.forEach(e=>(session.logs[e.id]||[]).forEach(s=>{total++;if(s.done||s.skipped)marked++;}));
    (session.extraSets||[]).forEach(s=>{total++;if(s.done||s.skipped)marked++;});
    $("sessionCount").textContent=`Exercício ${session.index+1} de ${w.exercises.length} • séries marcadas ${marked}/${total}`+(marked>=total&&total?" • treino completo ✓":"");
    $("sessionProgress").style.width=(total?marked/total*100:0)+"%";
}

function renderSession(){
    let w=state.workouts.find(x=>x.id===session.workoutId);

    let e=w.exercises[session.index],
        logs=session.logs[e.id];

    $("sessionDay").textContent=session.day.toUpperCase();
    $("sessionTitle").textContent=session.title;

    $("exerciseSession").innerHTML=`
        <div class="session-exercise">
            <small>${esc(e.muscle)}</small>
            <h3>${esc(e.name)}</h3>
            <p class="exercise-meta">${esc(e.equipment)} • ${e.sets} séries • ${esc(e.reps)} repetições</p>
            ${(()=>{const L=lastLoad(e.name);return L?`<p class="lastload">⏱ Última vez: <b>${L.w>0?fmt1(L.w)+" kg":"sem carga"}${L.r?` × ${L.r} reps`:""}</b> • ${keyBR(L.k)}</p>`:`<p class="lastload none">Primeira vez neste exercício</p>`;})()}

            <div class="set-row">
                <label>Série</label>
                <label>Carga (kg)</label>
                <label>Reps</label>
                <span class="set-head"><i>✓</i><i>✕</i></span>
            </div>

            ${logs.map((s,i)=>`
                <div class="set-row ${s.done?"done":s.skipped?"skipped":""}">
                    <label>${i+1}</label>
                    <input type="number" min="0" step="0.5" placeholder="0" value="${esc(s.weight)}" data-weight="${i}" enterkeyhint="next">
                    <input type="number" min="0" placeholder="—" value="${esc(s.reps)}" data-reps="${i}" enterkeyhint="next">
                    <div class="set-btns"><button type="button" class="sb ok ${s.done?"on":""}" data-done="${i}" aria-label="Feito" title="Feito">${s.done?"✓":""}</button><button type="button" class="sb no ${s.skipped?"on":""}" data-skip="${i}" aria-label="Não realizado" title="Não realizado">${s.skipped?"✕":""}</button></div>
                </div>
            `).join("")}

            <button class="soft" style="width:100%;margin-top:10px" id="finishSession">✓ Finalizar treino</button>
        </div>
    `;

    $("prevExercise").disabled=session.index===0;

    $("nextExercise").textContent=
        session.index===w.exercises.length-1?"Concluir →":"Próximo →";

    $("exerciseSession").querySelectorAll("[data-weight]").forEach(el=>
        el.oninput=()=>logs[+el.dataset.weight].weight=el.value
    );

    $("exerciseSession").querySelectorAll("[data-reps]").forEach(el=>
        el.oninput=()=>logs[+el.dataset.reps].reps=el.value
    );

    const paint=el=>{
        const i=+(el.dataset.done||el.dataset.skip),row=el.closest(".set-row"),s=logs[i];
        row.classList.toggle("done",!!s.done);
        row.classList.toggle("skipped",!!s.skipped);
        const ok=row.querySelector(".ok"),no=row.querySelector(".no");
        ok.classList.toggle("on",!!s.done);ok.textContent=s.done?"✓":"";
        no.classList.toggle("on",!!s.skipped);no.textContent=s.skipped?"✕":"";
        sessionStatus();
    };

    $("exerciseSession").querySelectorAll("[data-done]").forEach(el=>
        el.onclick=()=>{
            const s=logs[+el.dataset.done];
            s.done=!s.done;
            if(s.done)s.skipped=false;
            paint(el);
            if(s.done&&state.prefs.autoRest)startTimer(state.prefs.rest);
        }
    );

    $("exerciseSession").querySelectorAll("[data-skip]").forEach(el=>
        el.onclick=()=>{
            const s=logs[+el.dataset.skip];
            s.skipped=!s.skipped;
            if(s.skipped)s.done=false;
            paint(el);
        }
    );

    sessionStatus();

    $("finishSession").onclick=finishSession;
}

$("prevExercise").onclick=()=>{
    if(session.index>0){
        session.index--;
        renderSession();
    }
};

$("nextExercise").onclick=()=>{
    let w=state.workouts.find(x=>x.id===session.workoutId);

    if(session.index<w.exercises.length-1){
        session.index++;
        renderSession();
    }else{
        finishSession();
    }
};

function finishSession(){
    if(!session)return;

    let w=state.workouts.find(x=>x.id===session.workoutId);

    let sets=[
        ...w.exercises.flatMap(e=>
            session.logs[e.id].map(s=>({...s,name:e.name,muscle:e.muscle,exerciseId:e.id}))
        ),
        ...session.extraSets
    ];

    let done=sets.filter(s=>s.done||s.skipped).length,
        percent=Math.round(done/Math.max(1,sets.length)*100),
        duration=(session.prevDuration||0)+Date.now()-session.start,
        old=session.historyId?state.history.find(x=>x.id===session.historyId):null;

    if(old){
        Object.assign(old,{
            title:w.title,day:w.day,workoutId:w.id,duration,
            exerciseCount:w.exercises.length,sets,percent,updatedAt:Date.now()
        });
    }else{
        state.history.push({
            id:uid(),
            date:new Date().toISOString(),
            workoutId:w.id,
            title:w.title,
            day:w.day,
            duration,
            exerciseCount:w.exercises.length,
            sets,
            percent
        });
    }

    session=null;

    save().then(()=>{
        page("history");
        toast(percent>=100?"Treino pago! 👍":"Progresso salvo — você pode continuar depois ♡");
    });
}

$("exitSession").onclick=()=>{
    const any=Object.values(session.logs).some(l=>l.some(s=>s.done||s.weight||s.reps));

    if(any&&confirm("Salvar o que você já fez para continuar depois (de tarde ou à noite)?\n\nOK = salvar e sair\nCancelar = mais opções")){
        finishSession();
        return;
    }

    if(any&&!confirm("Sair SEM salvar? O que foi preenchido nesta sessão será perdido."))return;

    session=null;
    page("workouts");
};

/* FILTROS */

["search","fDay","fMuscle","fWorkout","fEquip","fStatus"].forEach(id=>
    $(id).addEventListener(id==="search"?"input":"change",renderWorkouts)
);

$("clearFilters").onclick=()=>{
    ["search","fDay","fMuscle","fWorkout","fEquip","fStatus"].forEach(id=>$(id).value="");
    renderWorkouts();
};

/* EDITAR FICHA (somente administradora) */

const grp=m=>String(m||"Outros").split("/")[0].trim()||"Outros";
let exEditing=null;

function openEx(id){
    if(activeProfile!=="admin"){toast("Somente a administradora pode alterar a ficha.");return;}
    exEditing=id;
    const e=id==="new"?null:findExercise(id);

    $("exTitle").textContent=e?"Editar exercício":"Novo exercício";
    $("exWorkout").innerHTML=state.workouts.map(w=>
        `<option value="${esc(w.id)}">${esc(w.day)} • ${esc(w.title)}</option>`
    ).join("");
    $("exWorkout").value=e?e.workoutId:pickedWorkout||state.workouts[0].id;
    $("exName").value=e?e.name:"";
    $("exMuscle").value=e?e.muscle:"";
    $("exEquip").value=e?e.equipment:"";
    $("exSets").value=e?e.sets:3;
    $("exReps").value=e?e.reps:"12 a 15";
    $("muscleList").innerHTML=[...new Set(allExercises().map(x=>grp(x.muscle)))].sort().map(m=>`<option value="${esc(m)}">`).join("");
    $("exDelete").style.display=e?"":"none";
    $("exModal").classList.remove("hidden");
}

const closeEx=()=>$("exModal").classList.add("hidden");
$("exClose").onclick=closeEx;
$("addExercise").onclick=()=>openEx("new");

$("exSave").onclick=()=>{
    const name=$("exName").value.trim();
    if(!name){toast("Informe o nome do exercício");return;}

    const data={
        name,
        muscle:$("exMuscle").value.trim()||"Musculação",
        equipment:$("exEquip").value.trim()||"Peso livre",
        sets:Math.max(1,Math.min(10,+$("exSets").value||3)),
        reps:$("exReps").value.trim()||"12 a 15"
    };

    const target=state.workouts.find(w=>w.id===$("exWorkout").value);

    if(exEditing==="new"){
        target.exercises.push({id:uid(),...data,favorite:false,custom:true});
    }else{
        const from=state.workouts.find(w=>w.exercises.some(x=>x.id===exEditing)),
            ex=from.exercises.find(x=>x.id===exEditing);
        Object.assign(ex,data);
        if(from!==target){
            from.exercises=from.exercises.filter(x=>x!==ex);
            target.exercises.push(ex);
        }
    }

    save().then(()=>{closeEx();render();toast("Ficha atualizada ♡");});
};

$("exDelete").onclick=()=>{
    if(!confirm("Remover este exercício da ficha? O histórico já registrado continua guardado."))return;
    state.workouts.forEach(w=>w.exercises=w.exercises.filter(x=>x.id!==exEditing));
    save().then(()=>{closeEx();render();toast("Exercício removido da ficha");});
};

/* GRÁFICO */


/* EXPORTAR BACKUP */

$("exportData").onclick=()=>{
    let blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
    let a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download="meu-treino-"+activeProfile+"-backup.json";
    a.click();
    URL.revokeObjectURL(a.href);
};

/* IMPORTAR BACKUP */

$("importData").onchange=async ev=>{
    let f=ev.target.files[0];
    if(!f)return;

    try{
        let data=JSON.parse(await f.text());

        if(!data.workouts||!data.history)throw Error();

        if(confirm("Importar backup e substituir a ficha e os dados atuais?")){
            state=data;
            ensureState();
            await save();
            render();
            toast("Backup restaurado");
        }
    }catch(e){
        alert("Arquivo JSON inválido.");
    }

    ev.target.value="";
};

/* RESTAURAR FICHA ORIGINAL */

$("resetData").onclick=()=>{
    if(activeProfile!=="admin"){
        toast("Somente a administradora pode restaurar a ficha.");
        return;
    }

    if(confirm("Restaurar a ficha original? Seu histórico, água e peso serão preservados.")){
        let del=state.deleted,
            hist=state.history,
            water=state.water,
            weight=state.weight,
            meas=state.measures,
            wGoal=state.prefs.weightGoal,
            goal=state.prefs.waterGoal;

        state=initial();
        state.deleted=del||[];
        state.history=hist;
        state.water=water;
        state.prefs.waterGoal=goal||2000;
        state.weight=weight||{};
        state.measures=meas||{};
        if(wGoal)state.prefs.weightGoal=wGoal;

        save().then(render);
        toast("Ficha original restaurada");
    }
};

/* CRONÔMETRO */

function showTimer(){
    $("timerModal").classList.remove("hidden");
    updateTimer();
}

function updateTimer(){
    $("timerDisplay").textContent=
        `${String(Math.floor(timer.left/60)).padStart(2,"0")}:${String(timer.left%60).padStart(2,"0")}`;
    $("timerStart").textContent=timer.running?"Pausar":"Iniciar";
}

function startTimer(sec=timer.left){
    timer.left=Math.max(0,sec);
    timer.running=true;
    timer.end=Date.now()+timer.left*1000;

    if(timerInterval)clearInterval(timerInterval);

    timerInterval=setInterval(()=>{
        timer.left=Math.max(0,Math.ceil((timer.end-Date.now())/1000));
        updateTimer();

        if(timer.left<=0){
            clearInterval(timerInterval);
            timer.running=false;
            timerInterval=null;
            timerDone();
        }
    },250);

    updateTimer();
}

function timerDone(){
    timer.running=false;
    updateTimer();
    toast("Descanso concluído! ♡");
    if("vibrate"in navigator)navigator.vibrate([200,100,200]);
}

function stopTimer(){
    if(timerInterval)clearInterval(timerInterval);
    timerInterval=null;
    timer.running=false;
}

$("sessionTimer").onclick=showTimer;

$("closeTimer").onclick=()=>$("timerModal").classList.add("hidden");

$("timerStart").onclick=()=>{
    timer.running?(stopTimer(),updateTimer()):startTimer();
};

$("timerReset").onclick=()=>{
    stopTimer();
    timer.left=timer.seconds;
    updateTimer();
};

$("timerPlus").onclick=()=>{
    timer.left+=15;
    timer.seconds+=15;
    if(timer.running)timer.end+=15000;
    updateTimer();
};

$("timerMinus").onclick=()=>{
    timer.left=Math.max(0,timer.left-15);
    timer.seconds=Math.max(15,timer.seconds-15);
    if(timer.running)timer.end-=15000;
    updateTimer();
};

document.querySelectorAll("[data-time]").forEach(b=>
    b.onclick=()=>{
        stopTimer();
        timer.seconds=timer.left=+b.dataset.time;
        state.prefs.rest=timer.seconds;
        save();
        updateTimer();
    }
);

$("autoRest").checked=state.prefs.autoRest;

$("autoRest").onchange=()=>{
    state.prefs.autoRest=$("autoRest").checked;
    save();
};

/* ESTILIZAÇÃO DO HISTÓRICO */

(function addHistoryDeleteStyles(){
    if(document.getElementById("historyDeleteStyles"))return;

    const style=document.createElement("style");
    style.id="historyDeleteStyles";
    style.textContent=`
        .history-head{display:flex;justify-content:space-between;align-items:center;gap:12px}
        .delete-history{flex:0 0 38px;width:38px;height:38px;border:0;border-radius:10px;background:var(--softer);color:var(--deep);font-size:17px;cursor:pointer;transition:transform .2s,background .2s}
        .delete-history:hover{transform:scale(1.05)}
        .history-info{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0;font-size:.85em}
        .history-progress{height:6px;overflow:hidden;border-radius:99px;background:var(--track);margin:8px 0}
        .history-progress>div{height:100%;border-radius:99px;background:linear-gradient(90deg,var(--pink),var(--accent))}
        .history-empty{text-align:center;padding:28px 16px;color:inherit}
    `;
    document.head.appendChild(style);
})();

/* FUNÇÃO DE SEGURANÇA PARA TEXTOS */

function esc(s){
    return String(s??"").replace(/[&<>"']/g,c=>({
        "&":"&amp;",
        "<":"&lt;",
        ">":"&gt;",
        '"':"&quot;",
        "'":"&#39;"
    }[c]));
}

/* =========================================
   MEDIDAS CORPORAIS 📏
   ========================================= */

const MFIELDS=[
    {g:"Tronco",items:[
        ["pescoco","Pescoço","abaixo do pomo de adão"],
        ["ombros","Ombros","contorno na parte mais larga"],
        ["torax","Tórax / busto","altura dos mamilos, sem apertar"],
        ["cintura","Cintura","parte mais estreita do tronco"],
        ["abdomen","Abdômen","na altura do umbigo"],
        ["quadril","Quadril","parte mais larga do bumbum"]
    ]},
    {g:"Braços",items:[
        ["bracoD","Braço direito","meio do braço, relaxado"],
        ["bracoE","Braço esquerdo","meio do braço, relaxado"],
        ["antebracoD","Antebraço direito","parte mais grossa"],
        ["antebracoE","Antebraço esquerdo","parte mais grossa"]
    ]},
    {g:"Pernas",items:[
        ["coxaD","Coxa direita","parte mais grossa, perto do quadril"],
        ["coxaE","Coxa esquerda","parte mais grossa, perto do quadril"],
        ["panturrilhaD","Panturrilha direita","parte mais grossa"],
        ["panturrilhaE","Panturrilha esquerda","parte mais grossa"]
    ]},
    {g:"Composição (opcional)",items:[
        ["gordura","% de gordura","se você tiver bioimpedância ou adipômetro"]
    ]}
];

const MALL=MFIELDS.flatMap(g=>g.items),
    mLabel=k=>(MALL.find(x=>x[0]===k)||[k,k])[1],
    mUnit=k=>k==="gordura"?"%":"cm";

let measSel=null,measToken="";

function measOk(k,v){
    return k==="gordura"?(v>=2&&v<=70):(v>=5&&v<=300);
}

function bindMeasures(){
    if(!$("measForm"))return;

    measSel=waterKey();
    $("measDate").max=measSel;
    $("measDate").value=measSel;

    $("measForm").innerHTML=MFIELDS.map(g=>`
        <h4>${esc(g.g)}</h4>
        <div class="meas-grid">${g.items.map(i=>`
            <label class="fl">${esc(i[1])} (${mUnit(i[0])})<span class="tip">${esc(i[2])}</span>
                <input type="text" inputmode="decimal" id="m_${i[0]}" placeholder="ex.: 70,5">
            </label>`).join("")}
        </div>`).join("");

    $("measDate").onchange=()=>{
        if(!$("measDate").value)return;
        measSel=$("measDate").value>waterKey()?waterKey():$("measDate").value;
        $("measDate").value=measSel;
        measToken="";
        renderMeasures();
    };

    $("measSave").onclick=()=>{
        const entry={};
        let bad=null;

        MALL.forEach(i=>{
            const raw=$("m_"+i[0]).value.trim();
            if(!raw)return;
            const v=parseKg(raw);
            if(!measOk(i[0],v))bad=bad||i[1];
            else entry[i[0]]=Math.round(v*10)/10;
        });

        if(bad){toast(`Valor inválido em: ${bad}`);return;}
        if(!Object.keys(entry).length){toast("Preencha pelo menos uma medida");return;}

        state.measures[measSel]=entry;
        measToken="";
        save().then(renderMeasures);
        toast(`Medidas de ${keyBR(measSel)} salvas ♡`);
    };

    $("measRemove").onclick=()=>{
        if(!state.measures[measSel]){toast("Não há medidas nesta data");return;}
        if(!confirm(`Remover as medidas de ${keyBR(measSel)}?`))return;
        delete state.measures[measSel];
        measToken="";
        save().then(renderMeasures);
        toast("Registro removido");
    };

    $("measCopy").onclick=()=>{
        const prev=Object.keys(state.measures).sort().filter(k=>k<measSel).pop()||
            Object.keys(state.measures).sort().filter(k=>k!==measSel).pop();
        if(!prev){toast("Ainda não há medidas anteriores");return;}
        MALL.forEach(i=>{
            const v=state.measures[prev][i[0]];
            $("m_"+i[0]).value=v!=null?fmtKg(v):"";
        });
        toast(`Valores de ${keyBR(prev)} copiados — ajuste e salve`);
    };

    $("measField").onchange=drawMeasChart;

    $("measHistory").onclick=ev=>{
        const b=ev.target.closest("[data-mdate]");
        if(!b)return;
        measSel=b.dataset.mdate;
        $("measDate").value=measSel;
        measToken="";
        renderMeasures();
        $("measForm").scrollIntoView({behavior:"smooth",block:"start"});
    };
}

function renderMeasures(){
    if(!$("measForm"))return;

    const dates=Object.keys(state.measures).sort(),
        todayKey=waterKey();

    /* status semanal */
    if(!dates.length){
        $("measStatus").textContent="Nenhuma medição ainda. Faça a primeira hoje e repita a cada 7 dias.";
    }else{
        const last=dates[dates.length-1],
            days=Math.round((keyToDate(todayKey)-keyToDate(last))/86400000),
            next=keyToDate(last);
        next.setDate(next.getDate()+7);

        $("measStatus").textContent=days>=7?
            `Última medição em ${keyBR(last)} (há ${days} dias). Já passou de 1 semana: hora de medir de novo!`:
            `Última medição em ${keyBR(last)}. Próxima sugerida: ${next.toLocaleDateString("pt-BR")} (em ${7-days} dia(s)). ${dates.length} registro(s) no total.`;
    }

    /* formulário (só recarrega quando muda a data ou os dados) */
    const token=activeProfile+"|"+measSel+"|"+JSON.stringify(state.measures[measSel]||null);
    if(token!==measToken){
        measToken=token;
        $("measDate").value=measSel;
        MALL.forEach(i=>{
            const v=(state.measures[measSel]||{})[i[0]];
            $("m_"+i[0]).value=v!=null?fmtKg(v):"";
        });
    }

    /* seletor de medida para o gráfico */
    const withData=MALL.filter(i=>dates.some(d=>state.measures[d][i[0]]!=null)),
        old=$("measField").value;

    $("measField").innerHTML=withData.length?
        withData.map(i=>`<option value="${i[0]}">${esc(i[1])} (${mUnit(i[0])})</option>`).join(""):
        `<option value="">Sem medidas ainda</option>`;

    if(withData.some(i=>i[0]===old))$("measField").value=old;
    else if(withData.some(i=>i[0]==="cintura"))$("measField").value="cintura";

    drawMeasChart();

    /* comparativo */
    if(!withData.length){
        $("measTable").innerHTML=`<p class="muted">Salve a primeira medição para ver o comparativo.</p>`;
    }else{
        const delta=(a,b,k)=>{
            if(a==null||b==null)return "—";
            const d=Math.round((a-b)*10)/10;
            if(d===0)return "0";
            return `<span class="${d<0?"dn":"up"}">${d<0?"▼":"▲"} ${fmtKg(Math.abs(d))}</span>`;
        };

        $("measTable").innerHTML=`<table class="meas-table">
            <tr><th>Medida</th><th>Primeira</th><th>Anterior</th><th>Atual</th><th>vs anterior</th><th>vs primeira</th></tr>
            ${withData.map(i=>{
                const vals=dates.filter(d=>state.measures[d][i[0]]!=null).map(d=>state.measures[d][i[0]]),
                    first=vals[0],cur=vals[vals.length-1],prev=vals.length>1?vals[vals.length-2]:null;
                return `<tr><td>${esc(i[1])}</td><td>${fmtKg(first)}</td><td>${prev!=null?fmtKg(prev):"—"}</td><td><b>${fmtKg(cur)}</b></td><td>${delta(cur,prev)}</td><td>${vals.length>1?delta(cur,first):"—"}</td></tr>`;
            }).join("")}
        </table>`;
    }

    /* histórico semanal */
    $("measHistory").innerHTML=dates.length?
        [...dates].reverse().map(d=>{
            const m=state.measures[d],
                sum=["cintura","abdomen","quadril"].filter(k=>m[k]!=null).map(k=>`${mLabel(k)} ${fmtKg(m[k])}`).join(" • ");
            return `<div class="meas-item"><div><b>${keyToDate(d).toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"})}</b><span>${Object.keys(m).length} medida(s)${sum?" • "+esc(sum):""}</span></div><button type="button" class="soft" data-mdate="${d}">✎ Ver / editar</button></div>`;
        }).join(""):
        `<p class="muted">Nenhum registro ainda.</p>`;
}

function drawMeasChart(){
    const k=$("measField").value,wrap=$("measChartWrap"),cv=$("measChart"),ctx=cv.getContext("2d"),
        th=THEMES[activeProfile]||THEMES.friend,H=200,ratio=devicePixelRatio||1,step=56,pad=38;

    const pts=Object.keys(state.measures).sort()
        .filter(d=>k&&state.measures[d][k]!=null)
        .map(d=>({d,v:state.measures[d][k]}));

    const W=Math.max(wrap.clientWidth||300,pad+pts.length*step+10);
    cv.style.width=W+"px";
    cv.width=W*ratio;
    cv.height=H*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,W,H);

    if(!pts.length){
        $("measChartNote").textContent="Salve suas medidas para ver a evolução semana a semana.";
        return;
    }

    const vs=pts.map(p=>p.v),mn=Math.min(...vs),mx=Math.max(...vs),sp=(mx-mn)||2,
        lo=mn-sp*.3,hi=mx+sp*.3,top=22,base=H-32,
        y=v=>base-(v-lo)/(hi-lo)*(base-top);

    ctx.strokeStyle=th.border;ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(pad,top-8);ctx.lineTo(pad,base);ctx.lineTo(W-6,base);ctx.stroke();

    ctx.font="10px sans-serif";ctx.fillStyle="#887780";
    ctx.textAlign="right";
    ctx.fillText(fmtKg(hi),pad-4,top);
    ctx.fillText(fmtKg(lo),pad-4,base);
    ctx.textAlign="center";

    pts.forEach((p,i)=>ctx.fillText(p.d.slice(8)+"/"+p.d.slice(5,7),pad+step*(i+.5),H-14));

    ctx.strokeStyle=th.dark;ctx.lineWidth=3;ctx.lineJoin="round";
    ctx.beginPath();
    pts.forEach((p,i)=>{const x=pad+step*(i+.5);i?ctx.lineTo(x,y(p.v)):ctx.moveTo(x,y(p.v));});
    ctx.stroke();

    pts.forEach((p,i)=>{
        const x=pad+step*(i+.5);
        ctx.fillStyle=th.dark;
        ctx.beginPath();ctx.arc(x,y(p.v),4.5,0,7);ctx.fill();
        ctx.fillStyle="#332a30";
        ctx.fillText(fmtKg(p.v),x,y(p.v)-9);
    });

    const diff=Math.round((vs[vs.length-1]-vs[0])*10)/10;
    $("measChartNote").textContent=
        `${pts.length} registro(s)`+(pts.length>1?` • ${diff>0?"+":diff<0?"−":""}${fmtKg(Math.abs(diff))} ${mUnit(k)} desde ${keyBR(pts[0].d)}`:"");

    wrap.scrollLeft=wrap.scrollWidth;
}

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

const DUMBBELL='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>';

$("exerciseSession").addEventListener("keydown",e=>{
    if(e.key!=="Enter"||!e.target.matches("input[data-weight],input[data-reps]"))return;
    e.preventDefault();
    const list=[...$("exerciseSession").querySelectorAll("input[data-weight],input[data-reps]")],
        i=list.indexOf(e.target);
    if(i>=0&&i<list.length-1){
        list[i+1].focus();
        if(list[i+1].select)list[i+1].select();
    }else e.target.blur();
});

/* INICIALIZAÇÃO DO APLICATIVO */

(async()=>{
    bindWater();
    bindWeight();
    bindRem();
    bindMeasures();
    bindSwap();

    $("workoutPicker").onchange=()=>{pickedWorkout=$("workoutPicker").value;cardioDay=null;renderHome();};
    $("weekSelect").onchange=()=>{weekOffset=+$("weekSelect").value;cardioDay=null;renderHome();};
    $("weekPrev").onclick=()=>{weekOffset=Math.min(26,weekOffset+1);renderHome();};
    $("weekNext").onclick=()=>{weekOffset=Math.max(0,weekOffset-1);renderHome();};

    if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});

    try{
        await openDB();

        try{
            activeProfile=localStorage.getItem("meuTreinoPerfilAtivo")||"admin";
        }catch(e){
            activeProfile="admin";
        }

        await load();
        ownState=state;
        fichaSig=fsig(state.workouts);
    }catch(e){
        toast("Armazenamento local indisponível");
    }

    ensureState();

    timer.seconds=timer.left=state.prefs.rest||60;

    ownState=state;
    updateProfileUI();
    bindCloud();
    render();
    openProfilePicker();
    syncNow();

    if("serviceWorker"in navigator&&location.protocol!=="file:"){
        const hadController=!!navigator.serviceWorker.controller;
        navigator.serviceWorker.addEventListener("controllerchange",()=>{if(hadController)location.reload();});
        navigator.serviceWorker.register("service-worker.js").catch(()=>{});
    }
})();

console.log("MEUTREINO TESTE OK");
