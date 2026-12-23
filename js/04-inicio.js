/* 04-inicio.js — página inicial e estatísticas do mês */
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
        numCss=`font-family:${ns.fontFamily};font-size:${ns.fontSize};fonight:${ns.fontWeight};color:${ns.color};line-height:1.1`,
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
    if(wDay==null)wDay=t;
    SHORT.forEach((d,i)=>{
        const day=new Date(start);day.setDate(day.getDate()+i);
        const wo=effShown[i],
            en=wo&&wo.exercises.length?bestEntry(wo,start):null,
            histDone=!!en&&(en.percent||0)>=100,
            mk=workMark(waterKey(day)),
            skip=mk==="n",
            done=!skip&&histDone,
            part=!skip&&!done&&!!en&&(en.percent||0)>0,
            rest=!skip&&(!wo||!wo.exercises.length);
        if(done&&wo&&wo.exercises.length)doneCount++;
        strip+=`<div class="week-day ${weekOffset===0&&i===t?"today":""} ${i===wDay?"sel":""} ${done?"done":""} ${part?"part":""} ${rest?"rest":""} ${skip?"skip":""}" data-wday="${i}">${d}<b>${day.getDate()}</b>${rest?`<span class="wk zz">💤<i>Descanso</i></span>`:`<span class="wk">${skip?"✕":done?"✓":part?"◐":""}</span>`}</div>`;
    });

    $("weekStrip").innerHTML=strip;
    $("weekStrip").onclick=e=>{
        const c=e.target.closest("[data-wday]");
        if(!c)return;
        wDay=+c.dataset.wday;
        renderHome();
    };
    let wm=$("weekMarks");
    if(!wm){
        wm=document.createElement("div");
        wm.id="weekMarks";
        wm.className="cs-btns week-marks";
    }
    if($("weekStrip").nextElementSibling!==wm)$("weekStrip").insertAdjacentElement("afterend",wm);
    const selDay=new Date(start);selDay.setDate(selDay.getDate()+wDay);
    const selKey=waterKey(selDay),selSt=workMark(selKey);
    wm.innerHTML='<button type="button" class="soft'+(selSt==="n"?' on-n':'')+'" data-wm="n">✕ Treino não feito</button><button type="button" class="soft" data-swaprest="1">💤 Descanso</button>';
    wm.onclick=e=>{
        const btn=e.target.closest("[data-wm],[data-swaprest]");
        if(!btn||viewing)return;
        if(btn.dataset.swaprest){
            const curW=effWeek(start),wo=curW[wDay];
            if(!wo||!wo.exercises.length){toast("Este dia já é descanso 💤");return;}
            const r=curW.findIndex(w=>w&&!w.exercises.length);
            if(r<0){toast("Nenhum dia de descanso nesta semana");return;}
            const swapK=waterKey(start),sw=(state.prefs.swaps=state.prefs.swaps||{});
            (sw[swapK]=sw[swapK]||[]).push([wDay,r]);
            pickedFor="";
            save().then(()=>{render();toast("Descanso aplicado 💤 — treino foi para "+DAYS[r]);});
            return;
        }
        const c=(state.prefs.workMark=state.prefs.workMark||{});
        if(c[selKey]==="n")delete c[selKey];else c[selKey]="n";
        save().then(render);
        toast(c[selKey]==="n"?"Treino marcado como não feito":"Marcação removida");
    };
    renderCardio(idx,start);
    $("weekCount").textContent=`${doneCount}/${plannedPerWeek()} concluídos`;
    $("totalSessions").textContent=state.history.filter(h=>(h.percent||0)>=100).length;
    renderMonthStats();
    if($("weekStrip").nextElementSibling!==wm)$("weekStrip").insertAdjacentElement("afterend",wm);
}
