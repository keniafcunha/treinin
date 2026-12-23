/* 09-peso.js — peso e medidas de peso */
/* =========================================
   PESO ⚖
   ========================================= */

const fmtKg=v=>(Math.round(v*10)/10).toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1});
const parseKg=t=>parseFloat(String(t).replace(",","."));
const keyToDate=k=>{const p=k.split("-");return new Date(+p[0],+p[1]-1,+p[2]);};
const keyBR=k=>keyToDate(k).toLocaleDateString("pt-BR");

let weightSel=null,
    weightView=(()=>{const d=new Date();return {y:d.getFullYear(),m:d.getMonth()};})();

function bindWeight(){
    if(!$("weight"))return;

    weightSel=waterKey();

    $("weightPrev").onclick=()=>{
        weightView.m--;
        if(weightView.m<0){weightView.m=11;weightView.y--;}
        eight();
    };

    $("weightNext").onclick=()=>{
        const now=new Date();
        if(weightView.y===now.getFullYear()&&weightView.m>=now.getMonth())return;
        weightView.m++;
        if(weightView.m>11){weightView.m=0;weightView.y++;}
        renderWeight();
    };

    $("weightCal").onclick=ev=>{
        const b=ev.target.closest("[data-day]");
        if(!b||b.disabled)return;
        weightSel=b.dataset.day;
        renderWeight();
    };

    $("weightList").onclick=ev=>{
        const e=ev.target.closest("[data-wedit]"),d=ev.target.closest("[data-wdel]");
        if(e){
            const k=e.dataset.wedit,dt=keyToDate(k);
            weightSel=k;
            weightView={y:dt.getFullYear(),m:dt.getMonth()};
            renderWeight();
            $("weightInput").scrollIntoView({behavior:"smooth",block:"center"});
            $("weightInput").focus();
        }else if(d){
            const k=d.dataset.wdel;
            if(!confirm(`Excluir o peso de ${keyBR(k)} (${fmtKg(state.weight[k])} kg)?`))return;
            delete state.weight[k];
            save().then(renderWeight);
            toast("Peso excluído");
        }
    };

    $("weightSave").onclick=()=>{
        const v=parseKg($("weightInput").value);

        if(!(v>=20&&v<=400)){
            toast("Informe um peso válido (ex.: 62,5)");
            return;
        }

        state.weight[weightSel]=Math.round(v*10)/10;
        save().then(renderWeight);
        toast(`Peso de ${keyBR(weightSel)} salvo ♡`);
    };

    $("weightRemove").onclick=()=>{
        if(state.weight[weightSel]==null){toast("Não há peso neste dia");return;}
        delete state.weight[weightSel];
        save().then(renderWeight);
        toast("Registro removido");
    };

    $("weightGoalBtn").onclick=()=>{
        const cur=state.prefs.weightGoal;
        const raw=prompt("Meta de peso (kg):",cur?fmtKg(cur):"");
        if(raw===null)return;

        if(raw.trim()===""){
            delete state.prefs.weightGoal;
        }else{
            const v=parseKg(raw);
            if(!(v>=20&&v<=400)){toast("Informe uma meta válida (ex.: 58,0)");return;}
            state.prefs.weightGoal=Math.round(v*10)/10;
        }

        save().then(renderWeight);
        toast("Meta de peso atualizada");
    };
}

function renderWeight(){
    if(!$("weight"))return;

    const keys=Object.keys(state.weight).sort(),
        goal=state.prefs.weightGoal;

    /* ----- resumo e meta ----- */
    if(!keys.length){
        $("weightCurrent").textContent="—";
        $("weightSince").textContent="Registre seu peso no calendário abaixo.";
        $("weightGoalText").textContent=goal?`Meta: ${fmtKg(goal)} kg`:"Defina uma meta para acompanhar.";
        $("weightBar").style.width="0%";
    }else{
        const first=keys[0],
            last=keys[keys.length-1],
            start=state.weight[first],
            cur=state.weight[last],
            diff=cur-start;

        $("weightCurrent").textContent=fmtKg(cur);

        $("weightSince").textContent=keys.length>1?
            `${diff>0?"+":diff<0?"−":""}${fmtKg(Math.abs(diff))} kg desde ${keyBR(first)}`:
            `Primeiro registro em ${keyBR(first)}`;

        if(!goal){
            $("weightGoalText").textContent="Defina uma meta para ver quanto falta.";
            $("weightBar").style.width="0%";
        }else{
            const left=cur-goal,
                total=Math.abs(start-goal),
                moved=start>goal?start-cur:cur-start;

            let pct=total<0.05?(Math.abs(left)<0.05?100:0):Math.round(Math.max(0,Math.min(1,moved/total))*100);

            if(Math.abs(left)<0.05){
                $("weightGoalText").textContent=`Meta de ${fmtKg(goal)} kg atingida! 🎉`;
                pct=100;
            }else{
                $("weightGoalText").textContent=
                    `Faltam ${fmtKg(Math.abs(left))} kg para a meta de ${fmtKg(goal)} kg`;
            }

            $("weightBar").style.width=pct+"%";
        }
    }

    /* ----- calendário ----- */
    const {y,m}=weightView,
        now=new Date(),
        todayKey=waterKey(now),
        offset=(new Date(y,m,1).getDay()+6)%7,
        days=new Date(y,m+1,0).getDate();

    $("weightMonth").textContent=
        new Date(y,m,1).toLocaleDateString("pt-BR",{month:"long",year:"numeric"});

    $("weightNext").disabled=(y===now.getFullYear()&&m>=now.getMonth());

    let html=["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"].map(d=>`<em>${d}</em>`).join("");

    for(let i=0;i<offset;i++)html+="<span></span>";

    for(let d=1;d<=days;d++){
        const k=waterKey(new Date(y,m,d)),
            w=state.weight[k],
            future=k>todayKey;

        html+=`<button type="button" class="cal-day ${w!=null?"has":""} ${k===weightSel?"sel":""} ${k===todayKey?"today":""}" data-day="${k}" ${future?"disabled":""}>
            <b>${d}</b><i>${w!=null?fmtKg(w):""}</i>
        </button>`;
    }

    $("weightCal").innerHTML=html;

    /* ----- dia selecionado ----- */
    $("weightDayLabel").textContent=
        weightSel===todayKey?"Hoje • "+keyBR(weightSel):keyBR(weightSel);

    $("weightInput").value=state.weight[weightSel]!=null?fmtKg(state.weight[weightSel]):"";

    drawWeightChart();
    renderWeightList();
    renderMeasures();
}

function renderWeightList(){
    if(!$("weightList"))return;
    const keys=Object.keys(state.weight||{}).sort().reverse();
    $("weightList").innerHTML=keys.length?keys.map(k=>
        `<div class="meas-item"><div><b>${keyToDate(k).toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"})}</b><span>${fmtKg(state.weight[k])} kg</span></div><div class="wr-btn" style="display:flex;gap:6px"><button type="button" class="soft" data-wedit="${k}" aria-label="Editar">✎ Editar</button><button type="button" class="soft" data-wdel="${k}" aria-label="Excluir">🗑</button></div></div>`
    ).join(""):`<p class="muted">Nenhum peso registrado ainda.</p>`;
}

function drawWeightChart(){
    const wrap=$("wChartWrap"),cv=$("weightChart"),ctx=cv.getContext("2d"),
        keys=Object.keys(state.weight).sort(),goal=state.prefs.weightGoal,
        th=THEMES[activeProfile]||THEMES.friend,
        H=220,ratio=devicePixelRatio||1,step=46,pad=36;

    const W=Math.max(wrap.clientWidth||300,pad+keys.length*step+10);
    cv.style.width=W+"px";
    cv.width=W*ratio;
    cv.height=H*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,W,H);

    if(!keys.length){
        $("weightChartNote").textContent="Registre seu peso no calendário para ver o gráfico.";
        return;
    }

    const vals=keys.map(k=>state.weight[k]),
        all=goal?[...vals,goal]:vals,
        lo=Math.min(...all)-2,hi=Math.max(...all)+2,
        top=20,base=H-34,
        y=v=>base-(v-lo)/(hi-lo)*(base-top);

    ctx.strokeStyle=th.border;
    ctx.lineWidth=1;
    ctx.beginPath();
    ctx.moveTo(pad,top-6);ctx.lineTo(pad,base);ctx.lineTo(W-6,base);
    ctx.stroke();

    ctx.font="10px sans-serif";
    ctx.fillStyle="#887780";
    ctx.textAlign="right";
    ctx.fillText(fmtKg(hi),pad-4,top);
    ctx.fillText(fmtKg(lo),pad-4,base);
    ctx.textAlign="center";

    keys.forEach((k,i)=>{
        const x=pad+step*(i+.5);
        if(goal){
            ctx.fillStyle=th.secondary+"99";
            ctx.fillRect(x-12,y(goal),24,base-y(goal));
        }
        ctx.fillStyle="#887780";
        ctx.fillText(k.slice(8)+"/"+k.slice(5,7),x,H-18);
    });

    ctx.strokeStyle=th.dark;
    ctx.lineWidth=3;
    ctx.lineJoin="round";
    ctx.beginPath();
    keys.forEach((k,i)=>{
        const x=pad+step*(i+.5),yy=y(state.weight[k]);
        i?ctx.lineTo(x,yy):ctx.moveTo(x,yy);
    });
    ctx.stroke();

    keys.forEach((k,i)=>{
        const x=pad+step*(i+.5),yy=y(state.weight[k]);
        ctx.fillStyle=th.dark;
        ctx.beginPath();ctx.arc(x,yy,4.5,0,7);ctx.fill();
        ctx.fillStyle="#332a30";
        ctx.fillText(fmtKg(state.weight[k]),x,yy-9);
    });

    $("weightChartNote").textContent=
        `${goal?`Colunas = meta (${fmtKg(goal)} kg) • `:""}Linha = peso registrado • ${keys.length} registro(s)`;

    wrap.scrollLeft=wrap.scrollWidth;
}
