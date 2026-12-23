/* 12-backup.js — exportar, importar e restaurar ficha */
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
