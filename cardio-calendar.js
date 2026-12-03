/* Calendário semanal do cardio: registro independente dos treinos e histórico de musculação. */
(()=>{
    const cardio=[
        {day:"Segunda-feira",label:"Segunda",type:"Escada",details:"15 a 20 min • alternar velocidades 3, 4 e 5"},
        {day:"Terça-feira",label:"Terça",type:"Bike",details:"15 min"},
        {day:"Quarta-feira",label:"Quarta",type:"Funcional",details:"Polichinelo — 3 × 40\nAgachamento com Salto — 3 × 15\nSkipping Joelho Alto — 3 × 45 s"},
        {day:"Quinta-feira",label:"Quinta",type:"Escada",details:"15 a 20 min • alternar velocidades 3, 4 e 5"},
        {day:"Sexta-feira",label:"Sexta",type:"Bike",details:"15 min"},
        {day:"Sábado",label:"Sábado",type:"Funcional",details:"Polichinelo — 3 × 40\nAgachamento com Salto — 3 × 15\nSkipping Joelho Alto — 3 × 45 s\n\nPolichinelo — 3 × 30–45 s\nAgachamento com Salto — 3 × 10–12\nSkipping Joelho Alto — 3 × 30–45 s"}
    ];
    const days=["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"];
    let offset=0,selected=0;
    const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    const monday=d=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x;};
    const dateFor=(start,i)=>{const d=new Date(start);d.setDate(d.getDate()+i);return d;};
    const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
    const fmt=d=>d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"});
    const startOfWeek=()=>{const d=monday(new Date());d.setDate(d.getDate()+offset*7);return d;};

    function bindSection(){
        let section=document.getElementById("cardioPlan");
        if(!section){
            const home=document.getElementById("home"),quote=home?.querySelector(".quote");
            if(!quote)return null;
            section=document.createElement("section");section.id="cardioPlan";section.className="cardio-plan";
            quote.insertAdjacentElement("afterend",section);
        }
        if(section.dataset.calendarBound)return section;
        section.dataset.calendarBound="true";
        section.addEventListener("click",event=>{
            const prev=event.target.closest("[data-cardio-prev]"),next=event.target.closest("[data-cardio-next]"),day=event.target.closest("[data-cardio-day]"),mark=event.target.closest("[data-cardio-mark]");
            if(prev){offset=Math.min(0,offset+1);selected=0;render();return;}
            if(next){offset=Math.max(-26,offset-1);selected=0;render();return;}
            if(day){selected=+day.dataset.cardioDay;render();return;}
            if(mark){
                if(typeof viewing!=="undefined"&&viewing)return;
                const d=dateFor(startOfWeek(),selected),k=key(d),value=mark.dataset.cardioMark;
                state.prefs=state.prefs||{};state.prefs.cardioLog=state.prefs.cardioLog||{};
                if(state.prefs.cardioLog[k]===value)delete state.prefs.cardioLog[k];
                else state.prefs.cardioLog[k]=value;
                if(typeof save==="function")save().then(render);
                render();
            }
        });
        return section;
    }

    function render(){
        const section=bindSection();if(!section)return;
        const start=startOfWeek(),today=key(new Date()),log=(typeof state!=="undefined"&&state?.prefs?.cardioLog)||{},entry=cardio[selected],date=dateFor(start,selected),dayKey=key(date),status=log[dayKey]||"",readOnly=typeof viewing!=="undefined"&&viewing;
        const strip=days.map((label,i)=>{
            const d=dateFor(start,i),k=key(d),item=cardio[i],s=log[k]||"";
            return `<button type="button" class="cardio-cal-day ${selected===i?"sel":""} ${s==="done"?"done":""} ${s==="skipped"?"skipped":""} ${k===today?"today":""} ${!item?"rest":""}" data-cardio-day="${i}" aria-label="${label} ${fmt(d)}${s?", "+(s==="done"?"realizado":"não realizado"):""}"><span>${label}</span><b>${d.getDate()}</b><i>${s==="done"?"✓":s==="skipped"?"×":item?"○":"—"}</i></button>`;
        }).join("");
        const statusText=status==="done"?"Realizado ✓":status==="skipped"?"Não realizado ×":"Ainda sem registro";
        const detail=entry?`<article class="cardio-detail"><small>${esc(entry.type.toUpperCase())} • ${fmt(date)}</small><h3>${esc(entry.day)} • ${esc(entry.type)}</h3><p>${esc(entry.details).replace(/\n/g,"<br>")}</p><b class="cardio-status ${status==="done"?"done":status==="skipped"?"skipped":""}">${statusText}</b><div class="cardio-actions"><button type="button" class="soft" data-cardio-mark="done" ${readOnly?"disabled":""}>✓ Realizado</button><button type="button" class="soft" data-cardio-mark="skipped" ${readOnly?"disabled":""}>× Não realizado</button></div>${status?`<button type="button" class="textbtn" data-cardio-mark="clear" ${readOnly?"disabled":""}>Limpar marcação</button>`:""}</article>`:`<article class="cardio-detail"><h3>${esc(days[selected])} • descanso</h3><p>Não há cardio planejado para este dia.</p></article>`;
        section.innerHTML=`<div class="section-head"><h3>Cardio da semana</h3><span>${offset===0?"Esta semana":`${Math.abs(offset)} sem. atrás`}</span></div><div class="cardio-calendar-head"><button type="button" class="soft" data-cardio-prev aria-label="Semana anterior">‹</button><b>${fmt(start)} – ${fmt(dateFor(start,6))}</b><button type="button" class="soft" data-cardio-next aria-label="Próxima semana" ${offset===0?"disabled":""}>›</button></div><div class="cardio-calendar">${strip}</div>${detail}`;
    }

    const style=document.createElement("style");
    style.textContent='.cardio-plan{margin:18px 0 24px}.cardio-calendar-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:10px 0}.cardio-calendar-head b{font-size:12px;color:var(--muted)}.cardio-calendar-head button{width:38px;padding:5px;font-size:20px}.cardio-calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}.cardio-cal-day{min-width:0;background:#fff;border:1px solid var(--line);border-radius:12px;padding:7px 2px;color:var(--muted);display:flex;flex-direction:column;align-items:center;gap:3px}.cardio-cal-day span{font-size:9px}.cardio-cal-day b{font-size:13px}.cardio-cal-day i{font-style:normal;font-size:12px;font-weight:800;min-height:15px}.cardio-cal-day.sel{outline:2px solid var(--pink)}.cardio-cal-day.today{border-color:var(--pink)}.cardio-cal-day.done{background:#e8f6ed;color:#2f8f5b}.cardio-cal-day.skipped{background:#fdecef;color:#c0556f}.cardio-cal-day.rest{opacity:.55}.cardio-detail{background:#fff;border:1px solid var(--line);border-radius:18px;padding:15px;margin-top:10px;box-shadow:var(--shadow)}.cardio-detail h3{margin:5px 0;font-size:16px}.cardio-detail p{white-space:normal;line-height:1.55;font-size:13px;margin:8px 0;color:var(--muted)}.cardio-status{display:block;color:var(--muted);font-size:12px;margin:10px 0}.cardio-status.done{color:#2f8f5b}.cardio-status.skipped{color:#c0556f}.cardio-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cardio-actions button{font-size:12px;padding:10px 5px}.cardio-detail [data-cardio-mark="clear"]{width:100%;margin-top:5px}.cardio-actions button:disabled,.cardio-detail [data-cardio-mark="clear"]:disabled{opacity:.45}';
    document.head.appendChild(style);
    render();
    setInterval(render,1000);
})();
