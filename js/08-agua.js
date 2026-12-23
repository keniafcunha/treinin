/* 08-agua.js — água e lembretes */
/* =========================================
   ÁGUA 💧
   ========================================= */

const waterKey=(d=new Date())=>
    `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;

/* ----- lembretes de água ----- */
const remCfg=()=>state.prefs.waterRem||(state.prefs.waterRem={on:false,every:60,from:"08:00",to:"22:00"});
let remLast=Date.now();

function fillRem(){
    const c=remCfg();
    $("remOn").checked=!!c.on;
    $("remEvery").value=String(c.every);
    $("remFrom").value=c.from;
    $("remTo").value=c.to;
    $("remNote").textContent=
        !("Notification"in window)?"Este aparelho não permite notificações; o aviso aparecerá dentro do app.":
        Notification.permission==="denied"?"As notificações estão bloqueadas nas configurações do navegador; o aviso aparecerá só dentro do app.":
        "O aviso funciona enquanto o app estiver aberto ou em segundo plano. Com o app totalmente fechado, o celular pode não avisar.";
}

function bindRem(){
    const upd=()=>{
        const c=remCfg();
        c.on=$("remOn").checked;
        c.every=+$("remEvery").value;
        c.from=$("remFrom").value||"08:00";
        c.to=$("remTo").value||"22:00";
        remLast=Date.now();
        save();
    };

    $("remOn").onchange=async()=>{
        if($("remOn").checked&&"Notification"in window&&Notification.permission==="default"){
            try{await Notification.requestPermission();}catch(e){}
        }
        upd();fillRem();
        toast($("remOn").checked?"Lembrete de água ligado 💧":"Lembrete desligado");
    };

    ["remEvery","remFrom","remTo"].forEach(id=>$(id).onchange=upd);

    $("remTest").onclick=async()=>{
        if("Notification"in window&&Notification.permission==="default"){
            try{await Notification.requestPermission();}catch(e){}
            fillRem();
        }
        remFire();
    };
}

async function remFire(){
    const msg="Hora de beber água 💧";
    toast(msg);
    if("vibrate"in navigator)navigator.vibrate([300,150,300]);

    if("Notification"in window&&Notification.permission==="granted"){
        try{
            const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();
            if(reg)reg.showNotification("Meu Treino",{body:msg,icon:"icon-192.png",tag:"agua",renotify:true,vibrate:[300,150,300]});
            else new Notification("Meu Treino",{body:msg});
        }catch(e){}
    }
}

function remTick(){
    const c=state.prefs.waterRem;
    if(!c||!c.on)return;

    const n=new Date(),hm=n.getHours()*60+n.getMinutes(),
        tm=s=>{const p=String(s).split(":");return +p[0]*60+(+p[1]||0);};

    if(hm<tm(c.from)||hm>tm(c.to))return;
    if(Date.now()-remLast<c.every*60000)return;
    if(waterTotal(waterKey())>=(state.prefs.waterGoal||2000))return;

    remLast=Date.now();
    remFire();
}

setInterval(remTick,30000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)remTick();});

const waterTotal=key=>(state.water[key]||[]).reduce((a,b)=>a+b,0);

/* Liga os botões da aba Água (o HTML está no index.html) */
let waterSel=null;

function bindWater(){
    if(!$("water"))return;

    waterSel=waterKey();

    $("waterPrev").onclick=()=>{
        const d=keyToDate(waterSel);d.setDate(d.getDate()-1);
        waterSel=waterKey(d);renderWater();
    };
    $("waterNext").onclick=()=>{
        if(waterSel>=waterKey())return;
        const d=keyToDate(waterSel);d.setDate(d.getDate()+1);
        waterSel=waterKey(d);renderWater();
    };
    $("waterWeek").onclick=ev=>{
        const b=ev.target.closest("[data-wd]");
        if(b){waterSel=b.dataset.wd;renderWater();}
    };
    $("waterSetTotal").onclick=()=>{
        const cur=waterTotal(waterSel),
            raw=prompt(`Total de água de ${keyBR(waterSel)} (em ml, ex.: 3000):`,cur||"");
        if(raw===null)return;
        const v=Math.round(+String(raw).replace(",","."));
        if(!(v>=0&&v<=20000)){toast("Informe um total entre 0 e 20000 ml");return;}
        if(v===0)delete state.water[waterSel];
        else state.water[waterSel]=[v];
        save().then(renderWater);
        toast(`Água de ${keyBR(waterSel)}: ${v} ml`);
    };

    document.querySelectorAll("[data-water]").forEach(b=>
        b.onclick=()=>addWater(+b.dataset.water)
    );

    $("waterAddCustom").onclick=()=>{
        addWater(+$("waterCustom").value);
        $("waterCustom").value="";
    };

    $("waterUndo").onclick=()=>{
        const key=waterSel,
            list=state.water[key]||[];

        if(!list.length){toast("Nada para desfazer");return;}

        const removed=list.pop();
        if(!list.length)delete state.water[key];

        save().then(renderWater);
        toast(`-${removed} ml removidos`);
    };

    $("waterGoalBtn").onclick=()=>{
        const v=+prompt("Meta diária de água (ml):",state.prefs.waterGoal||2000);
        if(!(v>=500&&v<=10000)){
            if(v)toast("Informe uma meta entre 500 e 10000 ml");
            return;
        }
        state.prefs.waterGoal=Math.round(v);
        save().then(renderWater);
        toast("Meta atualizada 🎯");
    };
}

function addWater(ml){
    ml=Math.round(+ml);

    if(!(ml>0)||ml>5000){
        toast("Informe uma quantidade entre 1 e 5000 ml");
        return;
    }

    const key=waterSel||waterKey();
    (state.water[key]=state.water[key]||[]).push(ml);

    save().then(renderWater);

    const goal=state.prefs.waterGoal||2000;
    toast(waterTotal(key)>=goal?"Meta do dia batida! 🎉":`+${ml} ml registrados`);
}

function renderWater(){
    if(!$("water"))return;

    if(!waterSel||waterSel>waterKey())waterSel=waterKey();

    const tk=waterKey(),yd=new Date();
    yd.setDate(yd.getDate()-1);
    $("waterDayLabel").textContent=waterSel===tk?"Hoje":waterSel===waterKey(yd)?"Ontem":
        keyToDate(waterSel).toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"2-digit"});
    $("waterNext").disabled=waterSel>=tk;

    const goal=state.prefs.waterGoal||2000,
        total=waterTotal(waterSel),
        pct=Math.round(total/goal*100);

    $("waterTotal").textContent=total;
    $("waterPct").textContent=pct+"%";
    $("waterFill").style.height=Math.min(100,pct)+"%";

    $("waterGoalText").textContent=total>=goal?
        `Meta de ${goal} ml atingida! 🎉`:
        `Faltam ${goal-total} ml para a meta de ${goal} ml`;

    let html="";

    for(let i=6;i>=0;i--){
        const d=new Date();
        d.setDate(d.getDate()-i);

        const kd=waterKey(d),t=waterTotal(kd),
            h=Math.min(100,Math.round(t/goal*100));

        html+=`
            <div class="water-day ${t>=goal?"goal":""} ${kd===waterSel?"sel":""}" data-wd="${kd}" title="${t} ml">
                <div class="col"><i style="height:${h}%"></i></div>
                ${SHORT[(d.getDay()+6)%7]}
                <b>${t>=1000?(t/1000).toFixed(1)+"L":t}</b>
            </div>
        `;
    }

    $("waterWeek").innerHTML=html;
    fillRem();
}
