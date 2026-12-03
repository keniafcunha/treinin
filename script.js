<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#d878a5"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="Meu Treino">
<link rel="manifest" href="manifest.json"><link rel="apple-touch-icon" href="icon-192.png"><link rel="stylesheet" href="style.css?v=21">
<title>Meu Treino • Fitness</title>
</head>
<body>
<header class="top"><div><small>SEU ESPAÇO FITNESS</small><h1>Oi, linda! <span>♡</span></h1><p id="todayLabel">Vamos cuidar de você hoje.</p></div></header>
<div class="viewbar" id="viewBar"><div class="seg"><button type="button" data-view="self" class="on">Meus dados</button><button type="button" data-view="other" id="viewOtherBtn">Dados da Naty</button></div><span id="syncBadge" class="sync-badge">☁ sincronização desligada</span><p id="viewNote" class="view-note" hidden></p></div>
<main id="app">
<section id="home" class="page active">
<button class="profile-switch-card" id="profileSwitchHome"><span class="profile-mini">♡</span><span>Treinando como <b id="activeProfileLabel">Kenia</b></span><span class="switch-link">Trocar</span></button><div class="hero"><div class="eyebrow">TREINO DO DIA</div><h2 id="todayWorkout">Carregando...</h2><p id="todayMeta"></p><select id="workoutPicker" class="picker" aria-label="Escolher o treino"></select><button class="primary" id="startToday">♡ Iniciar treino</button><button type="button" class="textbtn hero-link" id="swapBtn">💤 Descanso / trocar dias da semana</button></div>
<div class="section-head"><h3>Sua semana</h3><span id="weekCount">0/6 concluídos</span></div><div class="week-filter"><button type="button" class="soft" id="weekPrev" aria-label="Semana anterior">‹</button><select id="weekSelect" aria-label="Escolher semana"></select><button type="button" class="soft" id="weekNext" aria-label="Próxima semana">›</button></div><div class="week-strip" id="weekStrip"></div>
<div class="stats one"><article><strong id="totalSessions">0</strong><span>Treinos feitos</span></article></div>
<div class="quote">“Pequenos passos também te levam longe.” <span>✿</span></div>
<details class="opts"><summary>⚙ Opções e backup</summary><div class="settings">
<div class="sync-box"><b>☁ Sincronização entre aparelhos</b>
<p class="muted">Use os mesmos 3 dados em todos os aparelhos (celular e computador) para ver tudo em tempo real.</p>
<input id="cloudProject" placeholder="ID do projeto Firebase" autocapitalize="off" autocomplete="off">
<input id="cloudKey" placeholder="Chave da API (apiKey)" autocapitalize="off" autocomplete="off">
<input id="cloudSecret" placeholder="Código secreto do grupo (8+ letras/números)" autocapitalize="off" autocomplete="off">
<div class="water-actions"><button type="button" class="soft" id="cloudSave">Salvar e sincronizar</button><button type="button" class="soft" id="cloudOff">Desligar</button></div>
<p class="muted" id="cloudStatus"></p><p class="muted" id="appVer"></p></div><button class="setting" id="snapOpen">🕘 Pontos de restauração (voltar para uma data)</button>
<button class="setting" id="fixNaty">🛠 Corrigir peso e medidas da Naty (rodar de novo)</button>
<button class="setting" id="fixDup">🧹 Corrigir dados duplicados da outra pessoa</button>
<button class="setting" id="exportData">⇩ Exportar backup JSON</button><label class="setting file-setting">⇧ Importar backup JSON<input type="file" id="importData" accept=".json,application/json"></label><button class="setting" id="resetData">↻ Restaurar ficha original</button><p class="muted">Restaurar a ficha não apaga seu histórico nem sua água.</p></div></details>
</section>
<section id="workouts" class="page">
<div class="section-head"><h2>Minha ficha</h2><button class="soft" id="addExercise">＋ Exercício</button></div>
<div class="filters">
<input id="search" placeholder="⌕ Buscar exercício, músculo ou equipamento">
<div class="filter-grid"><select id="fDay"><option value="">Todos os dias</option></select><select id="fMuscle"><option value="">Todos os músculos</option></select><select id="fWorkout"><option value="">Todos os treinos</option></select><select id="fEquip"><option value="">Todos equipamentos</option></select><select id="fStatus"><option value="">Todos os status</option><option value="done">Concluídos</option><option value="pending">Pendentes</option><option value="fav">Favoritos</option><option value="custom">Personalizados</option></select></div>
<div class="filter-foot"><span id="filterInfo">Todos os exercícios</span><button class="textbtn" id="clearFilters">Limpar filtros</button></div>
</div><div id="workoutList"></div>
</section>
<section id="water" class="page">
<h2>Hidratação</h2><p class="muted">Registre a água que você bebeu. Use as setas para registrar ou corrigir dias anteriores.</p>
<div class="water-card">
<div class="cal-head"><button type="button" class="soft" id="waterPrev" aria-label="Dia anterior">‹</button><b id="waterDayLabel"></b><button type="button" class="soft" id="waterNext" aria-label="Próximo dia">›</button></div>
<div class="water-glass"><div class="water-fill" id="waterFill"></div><span id="waterPct">0%</span></div>
<div class="water-total"><span id="waterTotal">0</span> ml</div>
<p class="muted" id="waterGoalText"></p>
<div class="water-quick"><button type="button" data-water="200">+200 ml</button><button type="button" data-water="300">+300 ml</button><button type="button" data-water="500">+500 ml</button><button type="button" data-water="1000">+1 L</button></div>
<div class="water-custom"><input type="number" id="waterCustom" min="1" max="5000" step="50" placeholder="Outra quantidade (ml)"><button type="button" class="primary" id="waterAddCustom">Adicionar</button></div>
<div class="water-actions"><button type="button" class="soft" id="waterUndo">↶ Desfazer último</button><button type="button" class="soft" id="waterGoalBtn">◎ Alterar meta</button></div>
<div class="water-actions" style="margin-top:8px"><button type="button" class="soft" id="waterSetTotal">✎ Ajustar total do dia</button></div>
</div>
<h3>Lembrete de água</h3>
<div class="water-card remind">
<label class="switch-row"><span>Me avisar para beber água</span><input type="checkbox" id="remOn"></label>
<div class="rem-grid"><label>A cada<select id="remEvery"><option value="30">30 min</option><option value="60">1 hora</option><option value="90">1h30</option><option value="120">2 horas</option><option value="180">3 horas</option></select></label><label>Das<input type="time" id="remFrom" value="08:00"></label><label>Até<input type="time" id="remTo" value="22:00"></label></div>
<button type="button" class="soft" id="remTest">🔔 Testar alerta</button>
<p class="muted" id="remNote"></p>
</div>
<h3>Últimos 7 dias</h3>
<div class="water-card"><div class="water-week" id="waterWeek"></div></div>
</section>
<section id="weight" class="page">
<h2>Peso</h2><p class="muted">Registre seu peso dia a dia e acompanhe sua meta.</p>
<div class="water-card">
<small>PESO ATUAL</small>
<div class="weight-big"><span id="weightCurrent">—</span> <em>kg</em></div>
<p class="muted" id="weightSince"></p>
<div class="progress-track"><div id="weightBar"></div></div>
<p class="muted weight-goal-text" id="weightGoalText"></p>
<button type="button" class="soft" id="weightGoalBtn">◎ Definir meta</button>
</div>
<div class="water-card"><small>EVOLUÇÃO DO PESO</small><div class="wchart-wrap" id="wChartWrap"><canvas id="weightChart" height="220"></canvas></div><p class="muted" id="weightChartNote"></p></div>
<div class="water-card">
<div class="cal-head"><button type="button" class="soft" id="weightPrev" aria-label="Mês anterior">‹</button><b id="weightMonth"></b><button type="button" class="soft" id="weightNext" aria-label="Próximo mês">›</button></div>
<div class="cal-grid" id="weightCal"></div>
</div>
<div class="water-card weight-write">
<small>PESO DO DIA</small>
<h3 id="weightDayLabel" class="weight-day"></h3>
<div class="water-custom"><input type="text" inputmode="decimal" id="weightInput" placeholder="Ex.: 62,5 kg"><button type="button" class="primary" id="weightSave">Salvar</button></div>
<button type="button" class="soft" id="weightRemove">🗑 Excluir peso deste dia</button>
</div>
<div class="water-card"><small>REGISTROS DE PESO</small><p class="muted" style="margin:6px 0 0">Toque em Editar para corrigir qualquer dia, inclusive os já passados.</p><div id="weightList"></div></div>
<h2 class="meas-title">Medidas corporais</h2>
<p class="muted">Meça 1 vez por semana, no mesmo dia e horário (de preferência em jejum), com a fita sem apertar a pele.</p>
<div class="water-card"><small>ACOMPANHAMENTO SEMANAL</small><p class="meas-status" id="measStatus"></p></div>
<div class="water-card meas-card">
<small>REGISTRO DE MEDIDAS</small>
<label class="fl">Data da medição<input type="date" id="measDate"></label>
<div id="measForm"></div>
<div class="water-actions"><button type="button" class="soft" id="measCopy">↻ Copiar a última</button><button type="button" class="soft" id="measRemove">Remover registro</button></div>
<button type="button" class="primary" id="measSave" style="width:100%;margin-top:10px">Salvar medidas</button>
</div>
<div class="water-card"><small>EVOLUÇÃO POR MEDIDA</small><select id="measField" aria-label="Escolher medida"></select><div class="wchart-wrap" id="measChartWrap"><canvas id="measChart" height="200"></canvas></div><p class="muted" id="measChartNote"></p></div>
<div class="water-card"><small>COMPARATIVO (cm)</small><div class="meas-table-wrap" id="measTable"></div></div>
<div class="water-card"><small>HISTÓRICO SEMANAL</small><div id="measHistory"></div></div>
</section>
<section id="history" class="page"><h2>Histórico</h2><p class="muted">Suas sessões ficam guardadas neste aparelho.</p><div id="historyList"></div></section>
<section id="progress" class="page"><h2>Seu progresso</h2>
<div class="chips" id="progPeriod"><button type="button" data-p="4" class="on">4 semanas</button><button type="button" data-p="12">12 semanas</button><button type="button" data-p="26">6 meses</button><button type="button" data-p="all">Tudo</button></div>
<h3 class="prog-h">Alertas e insights</h3><div id="progAlerts"></div>
<h3 class="prog-h">Indicadores do período</h3><div class="kpis" id="progKpis"></div>
<div class="chart-card"><h3>Metas semanais de peso</h3><p class="muted">Semana de quinta a quarta • meta: 1,5 kg a menos que o peso registrado na quinta</p><div id="progGoals"></div></div>
<div class="chart-card"><h3>Constância</h3><p class="muted">Últimas 12 semanas, dia a dia</p><div class="heat-wrap" id="progHeat"></div><p class="muted heat-leg"><i class="hc l2"></i> treino completo <i class="hc l1"></i> parcial <i class="hc l0"></i> sem treino</p></div>
<div class="chart-card"><h3>Treinos por semana</h3><p class="muted">Concluídos (colunas) e parciais (claro) × meta do plano</p><canvas id="chWeekly" height="190"></canvas></div>
<div class="chart-card"><h3>Meta de peso por semana</h3><p class="muted">Quanto você perdeu em cada semana (quinta a quarta) × meta de 1,5 kg. A última coluna é a semana atual.</p><canvas id="chGoal" height="200"></canvas><p class="muted goal-leg"><i style="background:#c0556f"></i> não cumprida <i style="background:#2f8f5b"></i> cumprida <i style="background:#3f74bf"></i> superada <i style="background:#cfc3de"></i> sem registro</p></div>
<div class="chart-card"><h3>Séries por grupo muscular</h3><p class="muted">Média por semana. Faixa de referência: 10 a 20 séries.</p><div id="progMuscle"></div></div>
<div class="chart-card"><h3>Recordes recentes</h3><div id="progPRs"></div></div>
<div class="chart-card"><h3>Evolução por exercício</h3><p class="muted">Compare até 5 exercícios no mesmo gráfico (ex.: Leg Press e Agachamento).</p>
<div class="selected" id="exSelected"></div>
<label class="field-label">Treino do dia (escolha os exercícios abaixo)</label><select id="progressGroup"></select>
<div class="exchips" id="exChips"></div>
<div class="wchart-wrap" id="chWrap"><canvas id="progressChart" height="230"></canvas></div><p id="chartNote" class="muted"></p></div>
</section>
<section id="session" class="page session-page"><div class="session-top"><button class="back" id="exitSession">‹</button><div><small id="sessionDay">TREINO</small><h2 id="sessionTitle">Treino</h2></div><button class="round" id="sessionTimer">⏱</button></div><div class="progress-track"><div id="sessionProgress"></div></div><p class="muted" id="sessionCount"></p><div id="exerciseSession"></div><div class="session-nav"><button class="soft" id="prevExercise">← Anterior</button><button class="primary" id="nextExercise">Próximo →</button></div></section>
<section id="timerModal" class="modal hidden"><div class="modal-card"><button class="close" id="closeTimer">×</button><small>DESCANSO</small><div class="timer" id="timerDisplay">01:00</div><div class="timer-presets"><button data-time="30">30s</button><button data-time="45">45s</button><button data-time="60">60s</button><button data-time="90">90s</button><button data-time="120">120s</button></div><div class="timer-controls"><button class="soft" id="timerMinus">−15s</button><button class="primary" id="timerStart">Iniciar</button><button class="soft" id="timerPlus">＋15s</button></div><button class="textbtn" id="timerReset">Reiniciar</button><label class="auto"><input type="checkbox" id="autoRest"> Iniciar descanso ao concluir série</label></div></section>
<section id="exModal" class="modal hidden"><div class="modal-card edit-card"><button class="close" id="exClose">×</button><small>FICHA</small><h3 id="exTitle">Exercício</h3>
<label class="fl">Treino<select id="exWorkout"></select></label>
<label class="fl">Nome<input id="exName"></label>
<label class="fl">Grupo muscular<input id="exMuscle" list="muscleList"></label><datalist id="muscleList"></datalist>
<label class="fl">Equipamento<input id="exEquip"></label>
<div class="two"><label class="fl">Séries<input type="number" id="exSets" min="1" max="10"></label><label class="fl">Repetições<input id="exReps"></label></div>
<button class="primary" id="exSave" style="width:100%;margin-top:12px">Salvar</button><button class="textbtn" id="exDelete">🗑 Remover da ficha</button></div></section>
<section id="snapModal" class="modal hidden"><div class="modal-card edit-card"><button class="close" id="snapClose">×</button><small>PONTOS DE RESTAURAÇÃO</small><h3>Voltar para uma data</h3><p class="muted">O app guarda uma cópia por dia neste aparelho (a primeira abertura de cada dia, antes de sincronizar). Restaurar remove, em todos os aparelhos, o que foi registrado depois.</p><div id="snapListBody"></div></div></section>
<section id="swapModal" class="modal hidden"><div class="modal-card edit-card"><button class="close" id="swapClose">×</button><small>ESTA SEMANA</small><h3>Descanso e troca de dias</h3>
<p class="muted">Escolha o dia em que vai descansar e para qual dia o treino dele será movido. Vale só para a semana atual.</p>
<label class="fl">Dia de descanso<select id="swapRest"></select></label>
<label class="fl">Mover o treino para<select id="swapTo"></select></label>
<p class="muted" id="swapPreview"></p>
<button class="primary" id="swapApply" style="width:100%">Aplicar</button><button class="textbtn" id="swapReset">↺ Desfazer trocas desta semana</button></div></section>
</main>
<nav class="bottom-nav"><button data-page="home" class="nav active"><span>⌂</span>Início</button><button data-page="workouts" class="nav"><span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg></span>Treinos</button><button data-page="water" class="nav"><span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2c3.6 4.3 6 7.3 6 10.4a6 6 0 0 1-12 0c0-3.1 2.4-6.1 6-10.4z"/></svg></span>Água</button><button data-page="weight" class="nav"><span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15.5M8 19.5h8M5 7.5h14"/><path d="M5 7.5 2.8 14M5 7.5 7.2 14M2.8 14a2.2 2.2 0 0 0 4.4 0zM19 7.5 16.8 14M19 7.5 21.2 14M16.8 14a2.2 2.2 0 0 0 4.4 0z"/></svg></span>Peso</button><button data-page="history" class="nav"><span>▤</span>Histórico</button><button data-page="progress" class="nav"><span>↗</span>Progresso</button></nav>
<section id="profilePicker" class="profile-picker hidden" aria-label="Selecionar perfil">
  <div class="picker-card">
    <small>MEU TREINO FITNESS</small>
    <h2>Quem vai treinar hoje?</h2>
    <p class="muted">Escolha seu perfil para separar histórico, cargas e evolução.</p>
    <button class="profile-choice" data-profile="admin"><span class="choice-avatar">♡</span><span><b>Kenia</b><small>Administradora</small></span><span class="choice-arrow">›</span></button>
    <button class="profile-choice" data-profile="friend"><span class="choice-avatar friend">♡</span><span><b>Naty</b><small>Usuária</small></span><span class="choice-arrow">›</span></button>
  </div>
</section>
<div id="toast" role="status"></div>
<script src="script.js?v=21"></script>
</body></html>
