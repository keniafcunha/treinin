/* 01-dados.js — dados: ficha padrão, schema, IndexedDB, salvar e carregar */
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
