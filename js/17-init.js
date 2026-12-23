/* 17-init.js — inicialização do app */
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
