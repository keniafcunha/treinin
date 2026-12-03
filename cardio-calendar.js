/* Calendário de cardio com registro e troca de dia de descanso, independente dos treinos. */
(()=>{
    const cardio=[
        {day:"Segunda-feira",label:"Segunda",type:"Escada",details:"15 a 20 min • alternar velocidades 3, 4 e 5"},
        {day:"Terça-feira",label:"Terça",type:"Bike",details:"15 min"},
        {day:"Quarta-feira",label:"Quarta",type:"Funcional",details:"Polichinelo — 3 × 40\nAgachamento com Salto — 3 × 15\nSkipping Joelho Alto — 3 × 45 s"},
        {day:"Quinta-feira",label:"Quinta",type:"Escada",details:"15 a 20 min • alternar velocidades 3, 4 e 5"},
        {day:"Sexta-feira",label:"Sexta",type:"Bike",details:"15 min"},
        {day:"Sábado",label:"Sábado",type:"Funcional",details:"Polichinelo — 3 × 40\nAgachamento com Salto — 3 × 15\nSkipping Joelho Alto — 3 × 45 s\n\nPolichinelo — 3 × 30–45 s\nAgachamento com Salto — 3 × 10–12\nSkipping Joelho Alto — 3 × 30–45 s"},
        null
    ];
    const labels=["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"];
    let offset=0,selected=0;
    const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    const monday=d=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x;};
    const dateFor=(start,i)=>{const d=new Date(start);d.setDate(d.getDate()+i);return d;};
    const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
    const fmt=d=>d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"});
    const startOfWeek=()=>{const d=monday(new Date());d.setDate(d.getDate()+offset*7);return d;};
    const effectiveCardio=start=>{
        const plan=[...cardio],weekKey=key(start),swaps=(state?.prefs?.cardioSwaps||{})[weekKey]||[];
        swaps.forEach(([a,b])=>{if(plan[a]!==undefined&&plan[b]!==undefined)[plan[a],plan[b]]=[plan[b],plan[a]];});
        return plan;
    };
    const isReadOnly=()=>typeof viewing!=="undefined"&&viewing;

    function bindSection(){
        let section=document.getElementById("cardioPlan");
        if(!section){
            const quote=document.querySelector("#home .quote");
            if(!quote)return null;
            section=document.createElement("section");section.id="cardioPlan";section.className="cardio-plan";
            quote.insertAdjacentElement("afterend",section);
        }
        if(section.dataset.calendarBound)return section;
        section.dataset.calendarBound="true";
        section.addEventListener("click",event=>{
            const target=event.target.closest("[data-cardio-action],[data-cardio-day],[data-cardio-mark]");
            if(!target)return;
            const action=target.dataset.cardioAction;
            if(action==="prev"){offset=Math.min(0,offset+1);selected=0;render();return;}
            if(action==="next"){offset=Math.max(-26,offset-1);selected=0;render();return;}
            if(action==="select-day"){selected=+target.dataset.cardioDay;render();return;}
            if(action==="open-swap"){if(!isReadOnly()&&offset===0){section.querySelector("[data-cardio-swap-modal]").hidden=false;updatePreview();}return;}
            if(action==="close-swap"){section.querySelector("[data-cardio-swap-modal]").hidden=true;return;}
            if(action==="apply-swap"){
                if(isReadOnly()||offset!==0)return;
                const rest=+section.querySelector("[data-cardio-rest]").value,to=+section.querySelector("[data-cardio-to]").value;
                if(rest===to){toast("Escolha dias diferentes para descanso e cardio.");return;}
                state.prefs=state.prefs||{};state.prefs.cardioSwaps=state.prefs.cardioSwaps||{};
                const weekKey=key(monday(new Date()));
                (state.prefs.cardioSwaps[weekKey]=state.prefs.cardioSwaps[weekKey]||[]).push([rest,to]);
                section.querySelector("[data-cardio-swap-modal]").hidden=true;
                selected=rest;
                save().then(render);render();toast("Cardio da semana atualizado ♡");return;
            }
            if(action==="reset-swap"){
                if(isReadOnly()||offset!==0)return;
                const weekKey=key(monday(new Date()));
                if(!state.prefs?.cardioSwaps?.[weekKey]){toast("Nenhuma troca de cardio nesta semana.");return;}
                delete state.prefs.cardioSwaps[weekKey];
                save().then(render);render();toast("Trocas de cardio desfeitas.");return;
            }
            if(target.hasAttribute("data-cardio-day")){selected=+target.dataset.cardioDay;render();return;}
            if(target.hasAttribute("data-cardio-mark")){
                if(isReadOnly())return;
                const d=dateFor(startOfWeek(),selected),dayKey=key(d),value=target.dataset.cardioMark;
                state.prefs=state.prefs||{};state.prefs.cardioLog=state.prefs.cardioLog||{};
                if(value==="clear"||state.prefs.cardioLog[dayKey]===value)delete state.prefs.cardioLog[dayKey];
                else state.prefs.cardioLog[dayKey]=value;
                save().then(render);render();
            }
        });
        section.addEventListener("change",event=>{
            if(event.target.matches("[data-cardio-rest],[data-cardio-to]"))updatePreview();
        });
        return section;
    }

    function updatePreview(){
        const section=document.getElementById("cardioPlan"),preview=section?.querySelector("[data-cardio-preview]");
        if(!preview)return;
        const plan=effectiveCardio(monday(new Date())),rest=+(section.querySelector("[data-cardio-rest]")?.value||0),to=+(section.querySelector("[data-cardio-to]")?.value||0);
        if(rest===to){preview.textContent="Escolha dois dias diferentes.";return;}
        const moved=plan[rest],destination=plan[to];
        preview.textContent=destination?`O cardio de ${labels[rest]} (${moved.type}) vai para ${labels[to]}, e o cardio de ${labels[to]} (${destination.type}) vem para ${labels[rest]}.`:`${labels[rest]} será descanso e o cardio de ${labels[to]} (${moved?.type||"cardio"}) será movido para ${labels[rest]}.`;
    }

    function render(){
        const section=bindSection();if(!section||typeof state==="undefined")return;
        const start=startOfWeek(),today=key(new Date()),log=state.prefs?.cardioLog||{},plan=effectiveCardio(start),entry=plan[selected],date=dateFor(start,selected),dayKey=key(date),status=log[dayKey]||"",readOnly=isReadOnly();
        const strip=labels.map((label,i)=>{
            const d=dateFor(start,i),k=key(d),s=log[k]||"",item=plan[i];
            return `<button type="button" class="cardio-cal-day ${selected===i?"sel":""} ${s==="done"?"done":""} ${s==="skipped"?"skipped":""} ${k===today?"today":""} ${!item?"rest":""}" data-cardio-day="${i}" aria-label="${label} ${fmt(d)}${s?", "+(s==="done"?"realizado":"não realizado"):""}"><span>${label}</span><b>${d.getDate()}</b><i>${s==="done"?"✓":s==="skipped"?"×":item?"○":"—"}</i></button>`;
        }).join("");
        const statusText=status==="done"?"Realizado ✓":status==="skipped"?"Não realizado ×":"Ainda sem registro";
        const detail=entry?`<article class="cardio-detail"><small>${esc(entry.type.toUpperCase())} • ${fmt(date)}</small><h3>${esc(labels[selected])} • ${esc(entry.type)}</h3><p>${esc(entry.details).replace(/\n/g,"<br>")}</p><b class="cardio-status ${status}">${statusText}</b><div class="cardio-actions"><button type="button" class="soft" data-cardio-mark="done" ${readOnly?"disabled":""}>✓ Realizado</button><button type="button" class="soft" data-cardio-mark="skipped" ${readOnly?"disabled":""}>× Não realizado</button></div>${status?`<button type="button" class="textbtn" data-cardio-mark="clear" ${readOnly?"disabled":""}>Limpar marcação</button>`:""}</article>`:`<article class="cardio-detail"><h3>${esc(labels[selected])} • descanso</h3><p>Não há cardio planejado para este dia.</p></article>`;
        const weekKey=key(monday(new Date())),hasSwaps=!!state.prefs?.cardioSwaps?.[weekKey];
        const options=labels.map((label,i)=>`<option value="${i}">${label} • ${esc(cardio[i]?.type||"Descanso")}</option>`).join("");
        section.innerHTML=`<div class="section-head"><h3>Cardio da semana</h3><span>${offset===0?"Esta semana":`${Math.abs(offset)} sem. atrás`}</span></div><div class="cardio-calendar-head"><button type="button" class="soft" data-cardio-action="prev" aria-label="Semana anterior">‹</button><b>${fmt(start)} – ${fmt(dateFor(start,6))}</b><button type="button" class="soft" data-cardio-action="next" aria-label="Próxima semana" ${offset===0?"disabled":""}>›</button></div><div class="cardio-calendar">${strip}</div>${detail}<button type="button" class="soft cardio-swap-open" data-cardio-action="open-swap" ${readOnly||offset!==0?"disabled":""}>⚙ Descanso e troca de dias</button><div class="cardio-swap-modal" data-cardio-swap-modal hidden><div class="cardio-swap-card"><button type="button" class="close" data-cardio-action="close-swap" aria-label="Fechar">×</button><small>ESTA SEMANA</small><h3>Descanso e troca de cardio</h3><p class="muted">Escolha o dia de descanso e para qual dia o cardio dele será movido. Se os dois dias tiverem cardio, eles trocam de dia.</p><label class="fl">Dia de descanso<select data-cardio-rest>${options}</select></label><label class="fl">Mover cardio para<select data-cardio-to>${options}</select></label><p class="muted" data-cardio-preview></p><button type="button" class="primary" data-cardio-action="apply-swap" style="width:100%">Aplicar</button><button type="button" class="textbtn" data-cardio-action="reset-swap">↺ Desfazer trocas desta semana</button></div></div>`;
        if(hasSwaps){
            const prev=state.prefs.cardioSwaps[weekKey][state.prefs.cardioSwaps[weekKey].length-1];
            section.querySelector("[data-cardio-rest]").value=String(prev[0]);
            section.querySelector("[data-cardio-to]").value=String(prev[1]);
        }else{
            section.querySelector("[data-cardio-rest]").value="6";
            section.querySelector("[data-cardio-to]").value=String((new Date().getDay()+6)%7);
        }
        updatePreview();
    }

    const style=document.createElement("style");
    style.textContent='.cardio-plan{margin:18px 0 24px}.cardio-calendar-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:10px 0}.cardio-calendar-head b{font-size:12px;color:var(--muted)}.cardio-calendar-head button{width:38px;padding:5px;font-size:20px}.cardio-calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}.cardio-cal-day{min-width:0;background:#fff;border:1px solid var(--line);border-radius:12px;padding:7px 2px;color:var(--muted);display:flex;flex-direction:column;align-items:center;gap:3px}.cardio-cal-day span{font-size:9px}.cardio-cal-day b{font-size:13px}.cardio-cal-day i{font-style:normal;font-size:12px;font-weight:800;min-height:15px}.cardio-cal-day.sel{outline:2px solid var(--pink)}.cardio-cal-day.today{border-color:var(--pink)}.cardio-cal-day.done{background:#e8f6ed;color:#2f8f5b}.cardio-cal-day.skipped{background:#fdecef;color:#c0556f}.cardio-cal-day.rest{opacity:.55}.cardio-detail{background:#fff;border:1px solid var(--line);border-radius:18px;padding:15px;margin-top:10px;box-shadow:var(--shadow)}.cardio-detail h3{margin:5px 0;font-size:16px}.cardio-detail p{white-space:normal;line-height:1.55;font-size:13px;margin:8px 0;color:var(--muted)}.cardio-status{display:block;color:var(--muted);font-size:12px;margin:10px 0}.cardio-status.done{color:#2f8f5b}.cardio-status.skipped{color:#c0556f}.cardio-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cardio-actions button{font-size:12px;padding:10px 5px}.cardio-detail [data-cardio-mark="clear"]{width:100%;margin-top:5px}.cardio-actions button:disabled,.cardio-detail [data-cardio-mark="clear"]:disabled{opacity:.45}.cardio-swap-open{width:100%;margin-top:10px}.cardio-swap-modal{position:fixed;inset:0;z-index:90;background:#33212c70;display:grid;place-items:center;padding:20px}.cardio-swap-modal[hidden]{display:none}.cardio-swap-card{position:relative;width:min(100%,400px);max-height:90vh;overflow:auto;background:#fff;border-radius:22px;padding:22px}.cardio-swap-card .close{position:absolute;right:12px;top:8px;background:transparent;font-size:25px;color:var(--muted)}.cardio-swap-card h3{margin:7px 0}.cardio-swap-card .textbtn{width:100%;margin-top:8px}';
    document.head.appendChild(style);render();setInterval(render,1000);
})();
