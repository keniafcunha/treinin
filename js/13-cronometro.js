/* 13-cronometro.js — cronômetro de descanso */
/* CRONÔMETRO */

function showTimer(){
    $("timerModal").classList.remove("hidden");
    updateTimer();
}

function updateTimer(){
    $("timerDisplay").textContent=
        `${String(Math.floor(timer.left/60)).padStart(2,"0")}:${String(timer.left%60).padStart(2,"0")}`;
    $("timerStart").textContent=timer.running?"Pausar":"Iniciar";
}

function startTimer(sec=timer.left){
    timer.left=Math.max(0,sec);
    timer.running=true;
    timer.end=Date.now()+timer.left*1000;

    if(timerInterval)clearInterval(timerInterval);

    timerInterval=setInterval(()=>{
        timer.left=Math.max(0,Math.ceil((timer.end-Date.now())/1000));
        updateTimer();

        if(timer.left<=0){
            clearInterval(timerInterval);
            timer.running=false;
            timerInterval=null;
            timerDone();
        }
    },250);

    updateTimer();
}

function timerDone(){
    timer.running=false;
    updateTimer();
    toast("Descanso concluído! ♡");
    if("vibrate"in navigator)navigator.vibrate([200,100,200]);
}

function stopTimer(){
    if(timerInterval)clearInterval(timerInterval);
    timerInterval=null;
    timer.running=false;
}

$("sessionTimer").onclick=showTimer;

$("closeTimer").onclick=()=>$("timerModal").classList.add("hidden");

$("timerStart").onclick=()=>{
    timer.running?(stopTimer(),updateTimer()):startTimer();
};

$("timerReset").onclick=()=>{
    stopTimer();
    timer.left=timer.seconds;
    updateTimer();
};

$("timerPlus").onclick=()=>{
    timer.left+=15;
    timer.seconds+=15;
    if(timer.running)timer.end+=15000;
    updateTimer();
};

$("timerMinus").onclick=()=>{
    timer.left=Math.max(0,timer.left-15);
    timer.seconds=Math.max(15,timer.seconds-15);
    if(timer.running)timer.end-=15000;
    updateTimer();
};

document.querySelectorAll("[data-time]").forEach(b=>
    b.onclick=()=>{
        stopTimer();
        timer.seconds=timer.left=+b.dataset.time;
        state.prefs.rest=timer.seconds;
        save();
        updateTimer();
    }
);

$("autoRest").checked=state.prefs.autoRest;

$("autoRest").onchange=()=>{
    state.prefs.autoRest=$("autoRest").checked;
    save();
};
