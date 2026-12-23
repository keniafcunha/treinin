/* 07-progresso.js — progresso, gráficos, metas e recordes */
/* =========================================
   PROGRESSO E GRÁFICOS
   ========================================= */

function renderProgress(){
    document.querySelectorAll("#progPeriod button").forEach(b=>b.classList.toggle("on",b.dataset.p===progPeriod));

    const win=progWindow(),W=aggregate(win.start,win.weeks);

    renderAlerts();
    renderKpis(win,W);
    renderGoals();
    renderHeat();
    drawWeeklyChart(W);
    drawGoalChart(win);
    renderMuscle(win);
    renderPRs();

    /* evolução por exercício: treino do dia -> exercício */
    const g={},addG=(k,n)=>{(g[k]=g[k]||new Set()).add(n);}
    state.workouts.forEach(w=>w.exercises.forEach(e=>addG(wlabel(w.title),e.name)));
    state.history.forEach(h=>(h.sets||[]).forEach(s=>addG(wlabel(h.title),s.name)));
    progressGroups=g;

    const oldG=$("progressGroup").value;
    $("progressGroup").innerHTML=Object.keys(g).map(k=>`<option>${esc(k)}</option>`).join("");
    if(g[oldG])$("progressGroup").value=oldG;

    fillProgressExercises();
}

/* ----- utilidades ----- */
let progPeriod="4",progressGroups={},progSel=[],progSelInit=false;

const wlabel=t=>String(t||"Outros").replace(/^\s*Treino\s*[A-Za-z0-9]+\s*[:\-–—|]\s*/i,"").trim()||"Outros";
const num=v=>{const n=parseFloat(String(v).replace(",","."));return Number.isFinite(n)?n:0;};
const est1rm=(w,r)=>r>0?w*(1+Math.min(r,12)/30):w;
const hDate=h=>new Date(h.date);
const fmtInt=v=>Math.round(v).toLocaleString("pt-BR");
const fmt1=v=>(Math.round(v*10)/10).toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1});
const fmtVol=v=>v>=10000?(v/1000).toLocaleString("pt-BR",{maximumFractionDigits:1})+" t":fmtInt(v)+" kg";
const plannedPerWeek=()=>state.workouts.filter(w=>w.exercises.length).length||6;
function effWeek(start){
    const w=state.workouts.slice(0,7),
        sw=((state.prefs||{}).swaps||{})[waterKey(start)]||[];
    sw.forEach(p=>{const a=p[0],b=p[1];if(w[a]&&w[b])[w[a],w[b]]=[w[b],w[a]];});
    return w;
}
const plannedUpToToday=()=>effWeek(wkStart(new Date())).slice(0,todayIndex()+1).filter(w=>w.exercises.length).length;
const themeNow=()=>THEMES[activeProfile]||THEMES.friend;

function progWindow(){
    const cur=wkStart(new Date());
    let weeks;
    if(progPeriod==="all"){
        const first=state.history.reduce((m,h)=>Math.min(m,hDate(h).getTime()),Infinity);
        weeks=Number.isFinite(first)?Math.min(52,Math.max(4,Math.round((cur-wkStart(first))/604800000)+1)):4;
    }else weeks=+progPeriod;
    const start=new Date(cur);
    start.setDate(start.getDate()-7*(weeks-1));
    return {weeks,start,cur};
}

function aggregate(start,weeks){
    const W=Array.from({length:weeks},(_,i)=>{
        const s=new Date(start);s.setDate(s.getDate()+7*i);
        return {start:s,done:0,part:0,volume:0,sets:0,skipped:0,time:0};
    });
    state.history.forEach(h=>{
        const i=Math.round((wkStart(hDate(h))-start)/604800000);
        if(i<0||i>=weeks)return;
        const w=W[i],p=h.percent||0;
        if(p>=100){w.done++;w.time+=h.duration||0;}
        else if(p>0)w.part++;
        (h.sets||[]).forEach(s=>{
            if(s.done){w.sets++;w.volume+=num(s.weight)*num(s.reps);}
            else if(s.skipped)w.skipped++;
        });
    });
    return W;
}

function exSessions(name){
    return state.history.map(h=>{
        const ss=(h.sets||[]).filter(s=>s.name===name&&s.done&&num(s.weight)>0);
        if(!ss.length)return null;
        return {
            date:hDate(h),
            maxW:Math.max(...ss.map(s=>num(s.weight))),
            rm:Math.max(...ss.map(s=>est1rm(num(s.weight),num(s.reps)))),
            vol:ss.reduce((a,s)=>a+num(s.weight)*num(s.reps),0)
        };
    }).filter(Boolean).sort((a,b)=>a.date-b.date);
}

function weightedNames(){
    const n=new Set();
    state.history.forEach(h=>(h.sets||[]).forEach(s=>{if(s.done&&num(s.weight)>0)n.add(s.name);}));
    return [...n];
}

function muscleCounts(from){
    const byId={},byName={};
    allExercises().forEach(e=>{byId[e.id]=grp(e.muscle);byName[e.name]=grp(e.muscle);});
    const c={};
    state.history.forEach(h=>{
        if(hDate(h)<from)return;
        (h.sets||[]).forEach(s=>{
            if(!s.done)return;
            const m=s.muscle?grp(s.muscle):(byId[s.exerciseId]||byName[s.name]||"Outros");
            c[m]=(c[m]||0)+1;
        });
    });
    return c;
}

function weeklyStreak(){
    const cur=wkStart(new Date()),start=new Date(cur);
    start.setDate(start.getDate()-7*51);
    const W=aggregate(start,52);
    let n=0,i=51;
    if(W[i].done<3)i--;
    while(i>=0&&W[i].done>=3){n++;i--;}
    return n;
}

/* ----- alertas e insights ----- */
function buildAlerts(){
    const A=[],H=state.history;

    if(!H.length)return [{lvl:"info",ic:"✿",t:"Comece a registrar",x:"Finalize seu primeiro treino para liberar indicadores, gráficos e alertas."}];

    const today=new Date();today.setHours(0,0,0,0);
    const dayMs=86400000;

    /* dias sem treinar */
    const last=Math.max(...H.map(h=>new Date(h.updatedAt||h.date).getTime()));
    const ld=new Date(last);ld.setHours(0,0,0,0);
    const days=Math.round((today-ld)/dayMs);
    if(days>=7)A.push({lvl:"bad",ic:"⏰",t:`${days} dias sem treinar`,x:"Retome hoje com o treino do dia. Mesmo um treino mais curto já mantém o hábito."});
    else if(days>=4)A.push({lvl:"warn",ic:"⏰",t:`${days} dias sem treinar`,x:"Falta pouco para perder o ritmo. Escolha um treino na tela inicial."});

    /* ritmo da semana */
    const t=todayIndex(),cur=wkStart(new Date());
    const expected=effWeek(cur).slice(0,t).filter(w=>w.exercises.length).length;
    const doneWeek=H.filter(h=>(h.percent||0)>=100&&inWeek(h,cur)).length;
    if(expected-doneWeek>=2)A.push({lvl:"warn",ic:"📅",t:`${expected-doneWeek} treinos atrás da semana`,x:`Você concluiu ${doneWeek} de ${expected} treinos que já deveriam ter acontecido esta semana.`});
    else if(t>=3&&doneWeek>=expected&&doneWeek>0)A.push({lvl:"good",ic:"✅",t:"Semana em dia",x:`${doneWeek} treino(s) concluído(s) até agora.`});

    /* aderência nas últimas 4 semanas */
    const s4=new Date(cur);s4.setDate(s4.getDate()-21);
    const W4=aggregate(s4,4),d4=W4.reduce((a,w)=>a+w.done,0),
        pl4=plannedPerWeek()*3+plannedUpToToday(),adh=pl4?Math.min(100,Math.round(d4/pl4*100)):0;
    if(adh<60)A.push({lvl:"warn",ic:"📉",t:`Aderência de ${adh}% nas últimas 4 semanas`,x:`${d4} de ${pl4} treinos planejados. Se a ficha está pesada, a administradora pode ajustar os dias.`});
    else if(adh>=85)A.push({lvl:"good",ic:"🔥",t:`Aderência de ${adh}% nas últimas 4 semanas`,x:"Constância excelente. É ela que gera resultado."});

    /* séries não realizadas */
    const sk=W4.reduce((a,w)=>a+w.skipped,0),dn=W4.reduce((a,w)=>a+w.sets,0);
    if(sk+dn>=10&&sk/(sk+dn)>=0.2){
        const cnt={};
        H.filter(h=>hDate(h)>=s4).forEach(h=>(h.sets||[]).forEach(s=>{if(s.skipped)cnt[s.name]=(cnt[s.name]||0)+1;}));
        const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,2).map(e=>`${e[0]} (${e[1]})`).join(", ");
        A.push({lvl:"warn",ic:"✕",t:`${Math.round(sk/(sk+dn)*100)}% das séries ficaram sem realizar`,x:top?`Mais puladas: ${top}. Vale revisar carga, equipamento ou ordem dos exercícios.`:"Vale revisar carga e duração dos treinos."});
    }

    /* recordes, queda de carga e estagnação */
    const prs=[],drops=[],stag=[],inFicha=new Set(allExercises().map(e=>e.name));
    weightedNames().forEach(name=>{
        const S=exSessions(name),n=S.length;
        if(n<2)return;
        const lastS=S[n-1],ageDays=(today-lastS.date)/dayMs;
        const prevMax=Math.max(...S.slice(0,n-1).map(s=>s.maxW));
        if(lastS.maxW>prevMax&&ageDays<=7)prs.push(`${name} ${fmt1(lastS.maxW)} kg`);
        if(ageDays<=14&&lastS.maxW<S[n-2].maxW*0.9)drops.push(`${name}: ${fmt1(S[n-2].maxW)} → ${fmt1(lastS.maxW)} kg`);
        if(n>=4&&ageDays<=21&&inFicha.has(name)){
            let run=-1,idx=-1;
            S.forEach((s,i)=>{if(s.maxW>run){run=s.maxW;idx=i;}});
            const st=n-1-idx;
            if(st>=3)stag.push({name,st,w:run});
        }
    });
    if(prs.length)A.push({lvl:"good",ic:"🏆",t:prs.length>1?`${prs.length} novos recordes de carga`:"Novo recorde de carga",x:prs.slice(0,3).join(" • ")+(prs.length>3?` e mais ${prs.length-3}`:"")});
    if(drops.length)A.push({lvl:"warn",ic:"↘",t:"Carga menor que no treino anterior",x:drops.slice(0,3).join(" • ")+". Pode ser cansaço, sono ou técnica; observe nos próximos treinos."});
    if(stag.length){
        stag.sort((a,b)=>b.st-a.st);
        A.push({lvl:"info",ic:"⏸",t:"Cargas estagnadas",x:stag.slice(0,3).map(s=>`${s.name} (${fmt1(s.w)} kg, ${s.st} treinos)`).join(" • ")+". Tente +1 a 2 kg ou mais repetições."});
    }

    /* grupos musculares sem estímulo (14 dias) */
    const first=Math.min(...H.map(h=>hDate(h).getTime()));
    if(today-first>14*dayMs&&days<14){
        const d14=new Date(today);d14.setDate(d14.getDate()-14);
        const mc=muscleCounts(d14),
            miss=[...new Set(allExercises().map(e=>grp(e.muscle)))].filter(m=>!mc[m]);
        if(miss.length)A.push({lvl:"warn",ic:"🎯",t:"Grupos sem treino há 14 dias",x:miss.slice(0,4).join(", ")+(miss.length>4?` e mais ${miss.length-4}`:"")+"."});
    }

    /* água (últimos 7 dias) */
    const goal=state.prefs.waterGoal||2000;
    let wsum=0,wdays=0;
    for(let i=0;i<7;i++){
        const d=new Date(today);d.setDate(d.getDate()-i);
        const v=waterTotal(waterKey(d));
        if(v>0)wdays++;
        wsum+=v;
    }
    if(wdays>0){
        const avg=wsum/7;
        if(avg<goal*0.7)A.push({lvl:"warn",ic:"💧",t:"Hidratação abaixo da meta",x:`Média de ${fmt1(avg/1000)} L/dia nos últimos 7 dias (meta ${fmt1(goal/1000)} L). Use o lembrete na aba Água.`});
        else if(avg>=goal)A.push({lvl:"good",ic:"💧",t:"Meta de água batida",x:`Média de ${fmt1(avg/1000)} L/dia nos últimos 7 dias.`});
    }

    /* medidas mensais */
    const md=Object.keys(state.measures||{}).sort();
    if(md.length){
        const d=Math.round((today-keyToDate(md[md.length-1]))/dayMs);
        if(d>=30)A.push({lvl:"info",ic:"📏",t:"Hora de medir de novo",x:`Última medição há ${d} dias. A evolução fica mais clara com registro mensal.`});
    }

    /* sequência */
    const st=weeklyStreak();
    if(st>=2)A.push({lvl:"good",ic:"🔥",t:`${st} semanas seguidas treinando`,x:"Semanas com 3 ou mais treinos concluídos."});

    const order={bad:0,warn:1,info:2,good:3};
    A.sort((a,b)=>order[a.lvl]-order[b.lvl]);
    return A.slice(0,8);
}

function renderAlerts(){
    $("progAlerts").innerHTML=buildAlerts().map(a=>
        `<div class="alert ${a.lvl}"><span class="ai">${a.ic}</span><div><b>${esc(a.t)}</b><p>${esc(a.x)}</p></div></div>`
    ).join("");
}

/* ----- indicadores ----- */
function deltaTxt(cur,prev,unit){
    if(prev==null)return "";
    if(!prev&&!cur)return "";
    if(!prev)return `<em class="up">▲ novo</em>`;
    const p=Math.round((cur-prev)/prev*100);
    if(p===0)return `<em>= igual ao período anterior</em>`;
    return `<em class="${p>0?"up":"dn"}">${p>0?"▲":"▼"} ${Math.abs(p)}%${unit||""} vs período anterior</em>`;
}

/* ----- meta semanal de peso (quinta -> quarta; -1,5 kg por semana) ----- */
const WEEK_LOSS=1.5;

function thuStart(d){
    const x=new Date(d);x.setHours(0,0,0,0);
    x.setDate(x.getDate()-((x.getDay()-4+7)%7));
    return x;
}

function weekGoal(thu){
    const keys=Object.keys(state.weight||{}).sort(),tk=waterKey(thu),
        end=new Date(thu);
    end.setDate(end.getDate()+6);

    let bk=keys.includes(tk)?tk:null,approx=false;
    if(!bk){
        const prev=keys.filter(k=>k<tk&&(thu-keyToDate(k))/86400000<=6).pop();
        if(prev){bk=prev;approx=true;}
    }
    if(!bk)return {thu,end,none:true};

    const base=state.weight[bk],target=Math.round((base-WEEK_LOSS)*10)/10,
        ek=waterKey(end),inWin=keys.filter(k=>k>tk&&k<=ek);

    /* sem registro até quarta: a pesagem da quinta seguinte fecha a semana (é o histórico de quinta em quinta) */
    const nt=new Date(thu);nt.setDate(nt.getDate()+7);
    const nk=waterKey(nt);
    let viaNext=false;
    if(!inWin.length&&state.weight[nk]!=null){inWin.push(nk);viaNext=true;}

    const cur=inWin.length?state.weight[inWin[inWin.length-1]]:null,
        loss=cur==null?null:Math.round((base-cur)*10)/10,
        today=new Date();today.setHours(0,0,0,0);

    let st="wait";
    if(loss!=null)st=loss>WEEK_LOSS+1e-9?"over":loss>=WEEK_LOSS-1e-9?"hit":"miss";

    return {thu,end,base,bk,approx,target,cur,loss,st,viaNext,open:end>=today&&!viaNext};
}

const goalLabel={
    miss:["Meta não atingida","✕"],
    hit:["Meta atingida","✓"],
    over:["Meta superada 🎉","★"],
    wait:["Aguardando novo registro","…"]
};

function goalSub(g){
    if(g.loss==null)return "Registre seu peso ao longo da semana para acompanhar.";
    if(g.loss<0)return `Subiu ${fmt1(Math.abs(g.loss))} kg (peso atual ${fmt1(g.cur)} kg).`;
    if(g.st==="miss")return `Perdeu ${fmt1(g.loss)} kg de ${fmt1(WEEK_LOSS)} • faltam ${fmt1(WEEK_LOSS-g.loss)} kg (atual ${fmt1(g.cur)} kg).`;
    if(g.st==="over")return `Perdeu ${fmt1(g.loss)} kg • ${fmt1(g.loss-WEEK_LOSS)} kg além da meta (atual ${fmt1(g.cur)} kg).`;
    return `Perdeu ${fmt1(g.loss)} kg (atual ${fmt1(g.cur)} kg).`;
}

function goalCard(){
    const g=weekGoal(thuStart(new Date()));
    if(g.none){
        return `<article class="kpi wide"><span class="kl">Meta de peso da semana (quinta a quarta)</span><strong>—</strong><em>Registre seu peso na quinta-feira para definir a meta da semana (${fmt1(WEEK_LOSS)} kg a menos).</em></article>`;
    }
    const lb=goalLabel[g.st],cls=g.st==="miss"?"dn":(g.st==="hit"||g.st==="over")?"up":"";
    return `<article class="kpi wide goal"><span class="kl">Meta de peso da semana • ${fmtDM(g.thu)} a ${fmtDM(g.end)} (qui a qua)</span>
        <strong>${fmt1(g.target)} kg</strong>
        <em>Base: ${fmt1(g.base)} kg ${g.approx?"(último registro antes da quinta)":"(registro de quinta)"} − ${fmt1(WEEK_LOSS)} kg</em>
        <b class="gst ${cls}">${lb[1]} ${lb[0]}</b>
        <em>${goalSub(g)}${g.viaNext?" Fechada pela pesagem da quinta seguinte.":""}${g.open?" Semana em andamento, vai até quarta "+fmtDM(g.end)+".":""}</em></article>`;
}

function renderGoals(){
    const today=thuStart(new Date());
    let rows="";
    for(let i=0;i<6;i++){
        const t=new Date(today);t.setDate(t.getDate()-7*i);
        const g=weekGoal(t);
        if(g.none)continue;
        const lb=goalLabel[g.st],cls=g.st==="miss"?"dn":(g.st==="hit"||g.st==="over")?"up":"";
        rows+=`<div class="goalrow"><div><b>${fmtDM(g.thu)} a ${fmtDM(g.end)}</b><span>base ${fmt1(g.base)} • meta ${fmt1(g.target)} • ${g.cur!=null?"final "+fmt1(g.cur):"sem novo registro"}</span></div><div class="gst ${cls}">${lb[1]} ${g.loss!=null?(g.loss>0?"−":g.loss<0?"+":"")+fmt1(Math.abs(g.loss)):""}</div></div>`;
    }
    $("progGoals").innerHTML=rows||`<p class="muted">Registre seu peso na quinta-feira (aba Peso) para começar a acompanhar as metas semanais.</p>`;
}

function renderKpis(win,W){
    const per=plannedPerWeek(),sum=(a,k)=>a.reduce((s,w)=>s+w[k],0),
        plan=a=>a.reduce((s,w)=>s+(w.start.getTime()===win.cur.getTime()?plannedUpToToday():per),0);

    let P=null;
    if(progPeriod!=="all"&&state.history.some(h=>hDate(h)<win.start)){
        const ps=new Date(win.start);ps.setDate(ps.getDate()-7*win.weeks);
        P=aggregate(ps,win.weeks);
    }

    const done=sum(W,"done"),pl=plan(W),adh=pl?Math.min(100,Math.round(done/pl*100)):0,
        padh=P?Math.min(100,Math.round(sum(P,"done")/(per*win.weeks)*100)):null,
        sets=sum(W,"sets"),sk=sum(W,"skipped"),
        avgMin=done?Math.round(sum(W,"time")/done/60000):0;

    const today=new Date();today.setHours(0,0,0,0);
    let ws=0;
    for(let i=0;i<7;i++){const d=new Date(today);d.setDate(d.getDate()-i);ws+=waterTotal(waterKey(d));}
    const goalW=state.prefs.waterGoal||2000;

    const K=[
        ["Treinos concluídos",done,deltaTxt(done,P?sum(P,"done"):null)],
        ["Aderência ao plano",adh+"%",P?`<em class="${adh>=padh?"up":"dn"}">${adh>=padh?"▲":"▼"} ${Math.abs(adh-padh)} pontos vs anterior</em>`:`<em>${done} de ${pl} planejados</em>`],
        ["Séries feitas",sets,sk?`<em class="dn">✕ ${sk} não realizada(s)</em>`:deltaTxt(sets,P?sum(P,"sets"):null)],
        ["Tempo médio / treino",avgMin?avgMin+" min":"—","<em>só treinos concluídos</em>"],
        ["Sequência",weeklyStreak()+" sem.","<em>semanas com 3+ treinos</em>"],
        ["Água (média 7 dias)",fmt1(ws/7/1000)+" L",`<em>meta ${fmt1(goalW/1000)} L/dia</em>`]
    ];

    $("progKpis").innerHTML=goalCard()+K.map(k=>`<article class="kpi"><span class="kl">${k[0]}</span><strong>${k[1]}</strong>${k[2]}</article>`).join("");
}

/* ----- mapa de constância (12 semanas) ----- */
function renderHeat(){
    const cur=wkStart(new Date()),weeks=12,start=new Date(cur);
    start.setDate(start.getDate()-7*(weeks-1));

    const map={};
    state.history.forEach(h=>{
        const k=waterKey(hDate(h)),v=(h.percent||0)>=100?2:(h.percent||0)>0?1:0;
        map[k]=Math.max(map[k]||0,v);
    });

    const now=new Date(),todayK=waterKey(now);
    let cells="";
    for(let w=0;w<weeks;w++)for(let d=0;d<7;d++){
        const day=new Date(start);day.setDate(day.getDate()+w*7+d);
        const k=waterKey(day),
            cls=day>now&&k!==todayK?"fut":map[k]===2?"l2":map[k]===1?"l1":"l0";
        cells+=`<i class="hc ${cls} ${k===todayK?"today":""}" title="${day.toLocaleDateString("pt-BR")}"></i>`;
    }

    $("progHeat").innerHTML=`<div class="heat-days">${["S","T","Q","Q","S","S","D"].map(x=>`<i>${x}</i>`).join("")}</div><div class="heat">${cells}</div>`;
}

/* ----- gráficos ----- */
function cvSize(id,W,H){
    const c=$(id),r=devicePixelRatio||1,x=c.getContext("2d");
    c.style.width=W+"px";c.style.height=H+"px";
    c.width=W*r;c.height=H*r;
    x.setTransform(r,0,0,r,0,0);
    x.clearRect(0,0,W,H);
    return x;
}

function weekLabels(W,x,pad,bw,H){
    const k=Math.ceil(W.length/6);
    x.fillStyle="#887780";x.font="10px sans-serif";x.textAlign="center";
    W.forEach((a,i)=>{
        if(i%k===0||i===W.length-1)x.fillText(fmtDM(a.start),pad+i*bw+bw/2,H-8);
    });
}

function drawWeeklyChart(W){
    const w=$("chWeekly").clientWidth||320,H=190,x=cvSize("chWeekly",w,H),th=themeNow(),
        pad=30,top=18,base=H-24,planned=plannedPerWeek(),
        max=Math.max(planned,...W.map(a=>a.done+a.part))+1,
        y=v=>base-v/max*(base-top),bw=(w-pad-6)/W.length;

    x.strokeStyle=th.border;x.lineWidth=1;
    x.beginPath();x.moveTo(pad,top-6);x.lineTo(pad,base);x.lineTo(w-4,base);x.stroke();

    x.fillStyle="#887780";x.font="10px sans-serif";x.textAlign="right";
    x.fillText("0",pad-5,base);x.fillText(String(max-1),pad-5,y(max-1)+3);

    x.setLineDash([4,4]);x.strokeStyle=th.dark;x.beginPath();
    x.moveTo(pad,y(planned));x.lineTo(w-4,y(planned));x.stroke();x.setLineDash([]);
    x.fillStyle=th.dark;x.textAlign="left";x.fillText("meta "+planned,pad+4,y(planned)-4);

    W.forEach((a,i)=>{
        const bx=pad+i*bw+bw*0.15,bwid=bw*0.7;
        x.fillStyle=th.primary;
        x.fillRect(bx,y(a.done),bwid,base-y(a.done));
        if(a.part){x.fillStyle=th.secondary+"99";x.fillRect(bx,y(a.done+a.part),bwid,y(a.done)-y(a.done+a.part));}
        if(bw>=16&&a.done){x.fillStyle="#332a30";x.textAlign="center";x.fillText(a.done,bx+bwid/2,y(a.done+a.part)-4);}
    });

    weekLabels(W,x,pad,bw,H);
}

function drawGoalChart(win){
    const w=$("chGoal").clientWidth||320,H=200,x=cvSize("chGoal",w,H),th=themeNow(),
        pad=36,top=24,bottom=H-26,t0=thuStart(new Date()),
        wk=Object.keys(state.weight||{}).sort(),
        sinceFirst=wk.length?Math.round((t0-thuStart(keyToDate(wk[0])))/604800000)+1:0,
        n=Math.min(26,Math.max(4,win.weeks,sinceFirst));

    const G=Array.from({length:n},(_,i)=>{
        const t=new Date(t0);t.setDate(t.getDate()-7*(n-1-i));
        return weekGoal(t);
    });

    if(!G.some(g=>!g.none&&g.loss!=null)){
        x.fillStyle="#887780";x.font="13px sans-serif";x.textAlign="center";
        x.fillText("Registre seu peso na quinta e depois na semana",w/2,H/2-6);
        x.fillText("para ver se a meta foi cumprida.",w/2,H/2+14);
        return;
    }

    const vals=G.map(g=>g.loss==null?0:g.loss),
        mx=Math.max(WEEK_LOSS,...vals)+0.6,mn=Math.min(0,...vals)-(Math.min(0,...vals)<0?0.4:0),
        y=v=>bottom-(v-mn)/(mx-mn)*(bottom-top),bw=(w-pad-6)/n,
        col={miss:"#c0556f",hit:"#2f8f5b",over:"#3f74bf",wait:"#cfc3de"};

    x.strokeStyle=th.border;x.lineWidth=1;
    x.beginPath();x.moveTo(pad,top-8);x.lineTo(pad,bottom);x.stroke();
    x.beginPath();x.moveTo(pad,y(0));x.lineTo(w-4,y(0));x.stroke();

    x.fillStyle="#887780";x.font="10px sans-serif";x.textAlign="right";
    x.fillText("0",pad-5,y(0)+3);

    x.setLineDash([4,4]);x.strokeStyle=th.dark;x.beginPath();
    x.moveTo(pad,y(WEEK_LOSS));x.lineTo(w-4,y(WEEK_LOSS));x.stroke();x.setLineDash([]);
    x.fillStyle=th.dark;x.textAlign="left";
    x.fillText("meta "+fmt1(WEEK_LOSS)+" kg",pad+4,y(WEEK_LOSS)-4);

    G.forEach((g,i)=>{
        const bx=pad+i*bw+bw*0.15,bwid=bw*0.7,v=g.loss==null?0:g.loss,yy=y(v);
        x.fillStyle=g.none?"transparent":col[g.st];
        if(g.none||g.loss==null){
            if(!g.none)x.fillRect(bx,y(0)-2,bwid,3);
        }else{
            x.fillRect(bx,Math.min(y(0),yy),bwid,Math.max(2,Math.abs(y(0)-yy)));
            if(bw>=22){
                x.fillStyle="#332a30";x.textAlign="center";x.font="10px sans-serif";
                x.fillText((v>0?"−":v<0?"+":"")+fmt1(Math.abs(v)),bx+bwid/2,v>=0?yy-4:yy+12);
                if(bw>=40&&v>=0&&(g.st==="over"||g.st==="hit"||g.st==="miss")){
                    x.fillStyle=col[g.st];x.font="bold 9px sans-serif";
                    x.fillText(g.st==="over"?"★ superada":g.st==="hit"?"✓ cumprida":"não cumprida",bx+bwid/2,yy-16);
                }
            }
        }
    });

    const k=Math.ceil(n/6);
    x.fillStyle="#887780";x.font="10px sans-serif";x.textAlign="center";
    G.forEach((g,i)=>{if(i%k===0||i===n-1)x.fillText(fmtDM(g.thu),pad+i*bw+bw/2,H-8);});
}

/* ----- séries por grupo muscular ----- */
function renderMuscle(win){
    const c=muscleCounts(win.start),
        all=[...new Set([...allExercises().map(e=>grp(e.muscle)),...Object.keys(c)])],
        rows=all.map(m=>({m,avg:(c[m]||0)/win.weeks})).sort((a,b)=>b.avg-a.avg);

    if(!rows.some(r=>r.avg>0)){
        $("progMuscle").innerHTML=`<p class="muted">Conclua séries nos treinos para ver a distribuição por músculo.</p>`;
        return;
    }

    const mx=Math.max(24,...rows.map(r=>r.avg))*1.05;

    $("progMuscle").innerHTML=rows.map(r=>{
        const cls=r.avg===0?"zero":r.avg<10?"low":r.avg<=20?"ok":"high",
            txt=r.avg===0?"sem séries":r.avg<10?"abaixo":r.avg<=20?"ideal":"alto";
        return `<div class="mrow"><div class="mhead"><b>${esc(r.m)}</b><span class="${cls}">${fmt1(r.avg)}/sem • ${txt}</span></div>
            <div class="mtrack"><div class="mband" style="left:${10/mx*100}%;width:${10/mx*100}%"></div><div class="mfill ${cls}" style="width:${Math.max(r.avg>0?2:0,r.avg/mx*100)}%"></div></div></div>`;
    }).join("");
}

/* ----- recordes ----- */
function renderPRs(){
    const best={};
    state.history.forEach(h=>(h.sets||[]).forEach(s=>{
        if(!s.done||num(s.weight)<=0)return;
        const w=num(s.weight),r=num(s.reps),b=best[s.name];
        if(!b||w>b.w||(w===b.w&&r>b.r))best[s.name]={name:s.name,w,r,date:hDate(h)};
    }));

    const list=Object.values(best).sort((a,b)=>b.date-a.date).slice(0,8);

    if(!list.length){
        $("progPRs").innerHTML=`<p class="muted">Registre cargas durante os treinos para ver seus recordes.</p>`;
        return;
    }

    const now=Date.now();
    $("progPRs").innerHTML=list.map(p=>
        `<div class="pr"><div><b>${esc(p.name)}</b><span>${fmt1(p.w)} kg${p.r?` × ${p.r}`:""}</span></div>
        <div class="pr-d">${fmtDM(p.date)}${now-p.date<14*86400000?"<i>NOVO</i>":""}</div></div>`
    ).join("");
}

/* ----- evolução por exercício (vários no mesmo gráfico) ----- */
const PCOL=()=>[themeNow().dark,"#e3a03a","#2f8f5b","#5a8fd6","#c0556f","#8e5bd0","#13a8a8","#d9622b","#7a8b2f","#c2478f","#4c6ef5","#8d6e4b"];
const PROG_MAX=12;

function fillProgressExercises(){
    const names=[...(progressGroups[$("progressGroup").value]||[])];
    if(!progSelInit&&names.length){progSel=[names[0]];progSelInit=true;}
    renderExChips(names);
    drawChart();
}

function renderExChips(names){
    const cols=PCOL();
    $("exSelected").innerHTML=progSel.length?progSel.map((n,i)=>
       `<span class="selchip" style="--c:${cols[i%cols.length]}"><i></i>${esc(n)}<button type="button" data-rm="${esc(n)}" aria-label="Remover">×</button></span>`
    ).join(""):`<span class="muted">Nenhum exercício escolhido.</span>`;

    $("exChips").innerHTML=names.map(n=>
        `<button type="button" class="exchip ${progSel.includes(n)?"on":""}" data-n="${esc(n)}">${esc(n)}</button>`
    ).join("");
}

$("progressGroup").onchange=fillProgressExercises;

$("exChips").onclick=e=>{
    const b=e.target.closest("[data-n]");
    if(!b)return;
    const n=b.dataset.n;
    if(progSel.includes(n))progSel=progSel.filter(x=>x!==n);
    else{
        if(progSel.length>=PROG_MAX){toast(`Máximo de ${PROG_MAX} exercícios no mesmo gráfico`);return;}
        progSel.push(n);
    }
    progSelInit=true;
    fillProgressExercises();
};

$("exSelected").onclick=e=>{
    const b=e.target.closest("[data-rm]");
    if(!b)return;
    progSel=progSel.filter(x=>x!==b.dataset.rm);
    progSelInit=true;
    fillProgressExercises();
};

$("progPeriod").onclick=e=>{
    const b=e.target.closest("button");
    if(!b)return;
    progPeriod=b.dataset.p;
    renderProgress();
};

function drawChart(){
    const th=themeNow(),wrap=$("chWrap"),cols=PCOL(),win=progWindow();

    const series=progSel.map((name,i)=>{
        const all=exSessions(name);
        let run=-Infinity;
        all.forEach((s,k)=>{s.pr=k>0&&s.maxW>run+1e-9;run=Math.max(run,s.maxW);});
        const pts=progPeriod==="all"?all:all.filter(s=>s.date>=win.start);
        return {name,col:cols[i%cols.length],all,pts,i};
    });

    const dayKeys=[...new Set(series.flatMap(s=>s.pts.map(p=>waterKey(p.date))))].sort(),
        step=50,pad=38,H=230,
        W=Math.max(wrap.clientWidth||300,pad+dayKeys.length*step+10),
        x=cvSize("progressChart",W,H);

    if(!dayKeys.length){
        $("chartNote").textContent=progSel.length?"Sem cargas registradas neste período para o(s) exercício(s) escolhido(s).":"Escolha um ou mais exercícios acima.";
        return;
    }

    const vs=series.flatMap(s=>s.pts.map(p=>p.maxW)),mn=Math.min(...vs),mx=Math.max(...vs),
        sp=(mx-mn)||Math.max(2,mx*0.1),lo=Math.max(0,mn-sp*0.3),hi=mx+sp*0.3,
        top=22,base=H-34,y=v=>base-(v-lo)/(hi-lo)*(base-top),
        px=k=>pad+step*(dayKeys.indexOf(k)+.5);

    x.strokeStyle=th.border;x.lineWidth=1;
    x.beginPath();x.moveTo(pad,top-8);x.lineTo(pad,base);x.lineTo(W-6,base);x.stroke();

    x.font="10px sans-serif";x.fillStyle="#887780";x.textAlign="right";
    x.fillText(fmt1(hi),pad-4,top);x.fillText(fmt1(lo),pad-4,base);
    x.textAlign="center";
    dayKeys.forEach(k=>x.fillText(fmtDM(keyToDate(k)),px(k),H-14));

    series.forEach(s=>{
        x.strokeStyle=s.col;x.lineWidth=3;x.lineJoin="round";x.beginPath();
        s.pts.forEach((p,i)=>{const k=waterKey(p.date);i?x.lineTo(px(k),y(p.maxW)):x.moveTo(px(k),y(p.maxW));});
        x.stroke();
    });

    series.forEach(s=>s.pts.forEach(p=>{
        const k=waterKey(p.date),cx=px(k),cy=y(p.maxW);
        if(p.pr){x.strokeStyle="#e3a03a";x.lineWidth=2.5;x.beginPath();x.arc(cx,cy,8,0,7);x.stroke();}
        x.fillStyle=s.col;x.beginPath();x.arc(cx,cy,4.5,0,7);x.fill();
        if(series.length<=4||p===s.pts[s.pts.length-1]){x.fillStyle="#332a30";x.fillText(fmt1(p.maxW),cx,s.i%2===0?cy-12:cy+18);}
    }));

    wrap.scrollLeft=wrap.scrollWidth;

    /* leitura automática de cada exercício */
    $("chartNote").innerHTML=series.map(s=>{
        if(!s.pts.length)return `<b>${esc(s.name)}</b>: sem cargas no período`;
        const f=s.pts[0].maxW,l=s.pts[s.pts.length-1].maxW,d=l-f,n=s.all.length,parts=[];
        parts.push(`${fmt1(f)} → ${fmt1(l)} kg (${d>0?"+":d<0?"−":""}${fmt1(Math.abs(d))})`);
        if(n>=2){
            let r=-1,idx=-1;
            s.all.forEach((q,i)=>{if(q.maxW>r){r=q.maxW;idx=i;}});
            if(s.all[n-1].pr)parts.push("🏆 último treino foi recorde");
            if(n>=4&&n-1-idx>=3)parts.push(`⚠ sem aumento há ${n-1-idx} treinos`);
            if(s.all[n-1].maxW<s.all[n-2].maxW*0.9)parts.push("↘ carga caiu no último treino");
        }
        return `<b style="color:${s.col}">${esc(s.name)}</b>: ${parts.join(" • ")}`;
    }).join("<br>")+`<br><span style="font-size:11px">Anel dourado = recorde de carga.</span>`;
}
