/* Atualiza a ficha para corresponder exatamente à lista enviada. O histórico permanece intacto. */
(()=>{
    const revision=5;
    const days=[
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

    function update(){
        if(typeof profileConfirmed==="undefined"||!profileConfirmed||typeof state==="undefined"||!state||viewing||!Array.isArray(state.workouts))return;
        state.prefs=state.prefs||{};
        if((state.prefs.workoutPlanRevision||0)>=revision)return;
        const byDay=new Map(state.workouts.map(w=>[w.day,w]));
        days.forEach((plan,wi)=>{
            const workout=byDay.get(plan.day)||state.workouts[wi];
            if(!workout)return;
            const oldByName=new Map();
            (workout.exercises||[]).forEach(e=>{
                const key=String(e.name||"").trim().toLocaleLowerCase("pt-BR");
                if(!oldByName.has(key))oldByName.set(key,[]);
                oldByName.get(key).push(e);
            });
            workout.title=plan.title;
            workout.muscle=plan.muscle;
            workout.day=plan.day;
            workout.exercises=plan.exercises.map(([name,muscle,equipment,sets,reps])=>{
                const key=name.trim().toLocaleLowerCase("pt-BR"),old=(oldByName.get(key)||[]).shift();
                return {...(old||{}),id:old?.id||uid(),name,muscle,equipment,sets,reps,favorite:old?.favorite||false,custom:false};
            });
        });
        state.prefs.workoutPlanRevision=revision;
        if(typeof save==="function")save().then(()=>{if(typeof render==="function")render();});
    }

    update();
    const timer=setInterval(()=>{
        if(typeof profileConfirmed!=="undefined"&&profileConfirmed&&typeof state!=="undefined"&&state?.prefs?.workoutPlanRevision>=revision){clearInterval(timer);return;}
        update();
    },500);
})();
