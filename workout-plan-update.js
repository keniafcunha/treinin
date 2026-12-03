/* Atualização não destrutiva da ficha e seção de cardio da página inicial. */
(()=>{
    const plans=[
        {
            day:"Segunda-feira",title:"Segunda | Quadríceps + glúteos",muscle:"Quadríceps e glúteos",
            exercises:[
                ["Agachamento no Smith","Quadríceps","Smith",3,"10–12"],
                ["Leg Press 45","Quadríceps","Leg press 45°",3,"10–12"],
                ["Cadeira Extensora","Quadríceps","Máquina",3,"12–15"],
                ["Abdução de Quadril na Polia","Glúteos","Polia",3,"12–15"],
                ["Cadeira Adutora","Adutores","Máquina",3,"12–15"],
                ["Agachamento Hack Vertical Reverso na Máquina","Quadríceps/Glúteos","Máquina hack vertical",3,"10–12"],
                ["Abdominal Supra no Solo","Abdominal","Peso corporal/solo",3,"12–15"]
            ]
        },
        {
            day:"Terça-feira",title:"Terça | Costas + ombros",muscle:"Costas e ombros",
            exercises:[
                ["Puxada Aberta (Pegada Pronada)","Costas","Polia alta",3,"10–12"],
                ["Remada Baixa Sentada (Pegada Neutra)","Costas","Polia baixa",3,"10–12"],
                ["Remada Cavalinho","Costas","Máquina/cavalinho",3,"10–12"],
                ["Puxada com Triângulo (Pegada Neutra)","Costas","Polia alta/triângulo",3,"10–12"],
                ["Desenvolvimento Sentado com Halteres","Ombros","Halteres",3,"10–12"],
                ["Elevação Lateral com Halteres","Ombros","Halteres",3,"12–15"],
                ["Prancha Frontal","Abdominal","Peso corporal",3,"30–45 s"]
            ]
        },
        {
            day:"Quarta-feira",title:"Quarta | Posteriores + glúteos",muscle:"Posteriores e glúteos",
            exercises:[
                ["Stiff com Barra","Posteriores/Glúteos","Barra",3,"10–12"],
                ["Mesa Flexora","Posteriores","Máquina",3,"12–15"],
                ["Flexão de Joelho em Pé","Posteriores","Máquina",3,"12–15"],
                ["Elevação Pélvica na Máquina","Glúteos","Máquina",3,"10–12"],
                ["Agachamento Sumô com Kettlebell no Step","Glúteos/Posteriores","Kettlebell e step",3,"10–12"],
                ["Panturrilha no Hack","Panturrilhas","Máquina hack",4,"15–20"],
                ["Flexão Lateral de Tronco no Banco Romano","Abdominal/Oblíquos","Banco romano",3,"12–15"]
            ]
        },
        {
            day:"Quinta-feira",title:"Quinta | Tríceps + peito + bíceps",muscle:"Tríceps, peito e bíceps",
            exercises:[
                ["Crucifixo Peitoral na Máquina","Peito","Máquina",3,"12–15"],
                ["Supino Inclinado na Máquina","Peito","Máquina",3,"10–12"],
                ["Tríceps na Polia com Barra Reta","Tríceps","Polia/barra reta",3,"10–12"],
                ["Tríceps Francês na Polia com Corda","Tríceps","Polia/corda",3,"10–12"],
                ["Rosca Direta na Polia Baixa com Barra Reta","Bíceps","Polia baixa/barra reta",3,"10–12"],
                ["Rosca Martelo na Polia com Corda","Bíceps","Polia/corda",3,"10–12"],
                ["Abdominal Canivete","Abdominal","Peso corporal",3,"12–15"]
            ]
        },
        {
            day:"Sexta-feira",title:"Sexta | Pernas completas",muscle:"Pernas completas",
            exercises:[
                ["Agachamento Hack na Máquina","Quadríceps/Glúteos","Máquina hack",3,"10–12"],
                ["Avanço","Quadríceps/Glúteos","Peso livre",3,"10–12"],
                ["Extensão de Quadril na Polia Baixa","Glúteos","Polia baixa",3,"12–15"],
                ["Cadeira Abdutora","Glúteos/Abdutores","Máquina",3,"15–20"],
                ["Leg Press Sentado","Quadríceps","Leg press sentado",3,"10–12"],
                ["Cadeira Flexora","Posteriores","Máquina",3,"12–15"],
                ["Panturrilha no Leg Press Horizontal","Panturrilhas","Leg press horizontal",4,"15–20"],
                ["Hiperextensão Lombar","Lombar/Posteriores","Banco romano",3,"12–15"]
            ]
        },
        {
            day:"Sábado",title:"Sábado | Superiores completos",muscle:"Superiores completos",
            exercises:[
                ["Remada Baixa Sentada (Pegada Pronada)","Costas","Polia baixa",3,"10–12"],
                ["Crucifixo Inverso na Máquina","Ombros/Costas","Máquina",3,"12–15"],
                ["Elevação Frontal com Halteres","Ombros","Halteres",3,"12–15"],
                ["Rosca Martelo com Halteres","Bíceps","Halteres",3,"10–12"],
                ["Rosca Alternada com Halteres","Bíceps","Halteres",3,"10–12"],
                ["Tríceps Testa Corda na Polia","Tríceps","Polia/corda",3,"10–12"],
                ["Tríceps Francês com Halter","Tríceps","Halter",3,"10–12"],
                ["Abdominal com Toque Alternado no Calcanhar","Abdominal","Peso corporal",3,"12–15 por lado"]
            ]
        },
        {day:"Domingo",title:"Descanso / Recuperação",muscle:"Recuperação",exercises:[]}
    ];

    const cardio=[
        ["Segunda-feira","Escada","15 a 20 min • alternar velocidades 3, 4 e 5"],
        ["Terça-feira","Bike","15 min"],
        ["Quarta-feira","Funcional","Polichinelo — 3 × 40<br>Agachamento com Salto — 3 × 15<br>Skipping Joelho Alto — 3 × 45 s"],
        ["Quinta-feira","Escada","15 a 20 min • alternar velocidades 3, 4 e 5"],
        ["Sexta-feira","Bike","15 min"],
        ["Sábado","Funcional","Polichinelo — 3 × 40<br>Agachamento com Salto — 3 × 15<br>Skipping Joelho Alto — 3 × 45 s<br><br>Polichinelo — 3 × 30–45 s<br>Agachamento com Salto — 3 × 10–12<br>Skipping Joelho Alto — 3 × 30–45 s"]
    ];

    function addCardio(){
        const home=document.getElementById("home");
        if(!home||document.getElementById("cardioPlan"))return;
        const quote=home.querySelector(".quote");
        if(!quote)return;
        const section=document.createElement("section");
        section.id="cardioPlan";
        section.className="cardio-plan";
        section.innerHTML='<div class="section-head"><h3>Cardio da semana</h3><span>♡</span></div>'+cardio.map(([day,type,details])=>`<article class="cardio-day"><b>${day}</b><span>${type}</span><p>${details}</p></article>`).join("");
        quote.insertAdjacentElement("afterend",section);
    }

    function updateWorkoutPlan(){
        if(typeof profileConfirmed==="undefined"||!profileConfirmed||typeof state==="undefined"||!state||!Array.isArray(state.workouts))return false;
        state.prefs=state.prefs||{};
        if(state.prefs.workoutPlanRevision>=3)return true;

        const byDay=new Map(state.workouts.map(w=>[w.day,w]));
        plans.forEach((plan,wi)=>{
            let workout=byDay.get(plan.day)||state.workouts[wi];
            if(!workout)return;
            const previous=workout.exercises||[],byName=new Map();
            previous.forEach(e=>{
                const key=String(e.name||"").trim().toLocaleLowerCase("pt-BR");
                if(!byName.has(key))byName.set(key,[]);
                byName.get(key).push(e);
            });
            const used=new Set();
            const requested=plan.exercises.map(([name,muscle,equipment,sets,reps],i)=>{
                const key=name.trim().toLocaleLowerCase("pt-BR"),old=(byName.get(key)||[]).find(e=>!used.has(e.id));
                if(old)used.add(old.id);
                return {
                    ...(old||{}),id:old?.id||uid(),name,muscle,equipment,sets,reps,
                    favorite:old?.favorite||false,custom:old?.custom||false
                };
            });
            const legacy=previous.filter(e=>!used.has(e.id));
            workout.title=plan.title;
            workout.muscle=plan.muscle;
            workout.exercises=[...requested,...legacy];
            workout.day=plan.day;
        });
        state.prefs.workoutPlanRevision=3;
        if(typeof save==="function")save().then(()=>{if(typeof render==="function")render();});
        return true;
    }

    const style=document.createElement("style");
    style.textContent='.cardio-plan{margin:18px 0 24px}.cardio-day{background:#fff;border:1px solid var(--line);border-radius:16px;padding:13px 15px;margin:9px 0;box-shadow:var(--shadow)}.cardio-day b{display:block;color:var(--deeper);font-size:14px}.cardio-day span{display:block;font-size:12px;font-weight:700;margin-top:3px}.cardio-day p{margin:6px 0 0;color:var(--muted);font-size:12px;line-height:1.55}';
    document.head.appendChild(style);
    addCardio();
    setInterval(()=>{addCardio();updateWorkoutPlan();},500);
})();
