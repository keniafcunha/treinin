/* 05-treinos-filtros.js — lista de treinos, filtros e busca de exercícios */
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
