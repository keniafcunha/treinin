/* 11-filtros-ficha.js — filtros da lista e edição da ficha */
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
