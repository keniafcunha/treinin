/* 10-sessao.js — render geral e sessão de treino */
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
    const norm=s=>String(s||"").trim().toLowerCase();
    const target=norm(name);
    let best=null;
    state.history.forEach(h=>{
        if(session&&h.id===session.historyId)return;
        const k=waterKey(hDate(h));
        (h.sets||[]).forEach(s=>{
            if(norm(s.name)!==target||s.skipped)return;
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
            ${(()=>{const L=lastLoad(e.name);return L?`<p class="lastload">⏱ Última vez: <b>${L.w>0?fmt1(L.w)+" kg":"sem carga"}${L.r?` × ${L.r} reps`:""}</b> • ${keyBR(L.k)}</p>`:`<p class="lastload none">Primeira vez nestexercício</p>`;})()}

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
