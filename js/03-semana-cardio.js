/* 03-semana-cardio.js — troca de dias, semanas e cardio */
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
    if($("swapBtn"))$("swapBtn").onclick=openSwap;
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
let wDay=null;
const workMark=k=>(((state.prefs||{}).workMark)||{})[k]||"";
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
