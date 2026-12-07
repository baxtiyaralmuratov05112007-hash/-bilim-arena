const socket=io();
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let selectedTeam="1",roomCode=null,role=null,myTeam=null,timerInt=null;
let questions=[
{text:"O‘zbekistonning poytaxti qaysi shahar?",options:["Samarqand","Toshkent","Buxoro","Xiva"],correct:1,time:20,points:1000},
{text:"Bir kilometr necha metrga teng?",options:["100","500","1000","10000"],correct:2,time:15,points:1000},
{text:"Quyosh sistemasidagi eng katta sayyora qaysi?",options:["Mars","Yer","Saturn","Yupiter"],correct:3,time:20,points:1000}];
function show(id){$$(".screen").forEach(s=>s.classList.remove("active"));$("#"+id).classList.add("active")}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderEditor(){
 $("#questionEditor").innerHTML=questions.map((q,i)=>`<div class="question-card"><div class="question-card-head"><span>SAVOL ${i+1}</span><button class="remove-q secondary btn small" ${questions.length===1?"disabled":""}>O‘chirish</button></div><input class="q-text" placeholder="Savol matni" value="${esc(q.text)}"><div class="option-grid">${q.options.map((o,j)=>`<div class="option-row"><input type="radio" name="correct${i}" ${q.correct===j?"checked":""}><input class="q-option" data-opt="${j}" placeholder="${"ABCD"[j]} javobi" value="${esc(o)}"></div>`).join("")}</div><div class="question-settings"><label>VAQT (soniya)<input class="q-time" type="number" min="5" max="120" value="${q.time}"></label><label>ASOSIY BALL<input class="q-points" type="number" min="100" max="5000" step="100" value="${q.points}"></label></div></div>`).join("");
 $("#qCount").textContent=questions.length+" ta savol";
 $$("#questionEditor .question-card").forEach((card,i)=>{
 card.querySelector(".remove-q").onclick=()=>{questions.splice(i,1);renderEditor()};
 card.querySelector(".q-text").oninput=e=>questions[i].text=e.target.value;
 card.querySelectorAll(".q-option").forEach(inp=>inp.oninput=e=>questions[i].options[+e.target.dataset.opt]=e.target.value);
 card.querySelectorAll(`input[name="correct${i}"]`).forEach((r,j)=>r.onchange=()=>questions[i].correct=j);
 card.querySelector(".q-time").onchange=e=>questions[i].time=Math.max(5,Math.min(120,+e.target.value||20));
 card.querySelector(".q-points").onchange=e=>questions[i].points=Math.max(100,Math.min(5000,+e.target.value||1000));
 });
}
$("#hostMode").onclick=()=>{role="host";renderEditor();show("hostSetup")};
$("#playerMode").onclick=()=>{role="player";show("playerJoin")};
$$("[data-back]").forEach(b=>b.onclick=()=>show(b.dataset.back));
$("#addQuestion").onclick=()=>{questions.push({text:"",options:["","","",""],correct:0,time:20,points:1000});renderEditor()};
$("#sampleQuestions").onclick=()=>{questions=[
{text:"O‘zbekistonning poytaxti qaysi shahar?",options:["Samarqand","Toshkent","Buxoro","Xiva"],correct:1,time:20,points:1000},
{text:"Bir kilometr necha metr?",options:["100","500","1000","10000"],correct:2,time:15,points:1000},
{text:"Quyosh sistemasidagi eng katta sayyora qaysi?",options:["Mars","Yer","Saturn","Yupiter"],correct:3,time:20,points:1000}];renderEditor();toast("Namunaviy savollar yuklandi")};
$("#createGame").onclick=()=>{const valid=questions.filter(q=>q.text.trim()&&q.options.every(o=>o.trim()));if(!valid.length){toast("Kamida bitta to‘liq savol kiriting");return}socket.emit("createRoom",{questions:valid},res=>{if(!res?.ok)return toast("Xona yaratilmadi");roomCode=res.code;$("#hostCode").textContent=roomCode;show("hostRoom");toast("O‘yin xonasi yaratildi")})};
$$(".team-pick").forEach(b=>b.onclick=()=>{$$(".team-pick").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");selectedTeam=b.dataset.team});
$("#joinGame").onclick=()=>{const code=$("#roomCode").value.trim();socket.emit("joinGame",{code,teamId:selectedTeam,teamName:$("#teamName").value},res=>{if(!res?.ok){$("#joinError").textContent=res?.error||"Ulanishda xatolik";return}$("#joinError").textContent="";roomCode=code;myTeam=selectedTeam;$("#playerTeamName").textContent=res.teamName;show("playerRoom");renderState(res.state)})};
function renderTeams(s){$("#hostTeams").innerHTML=s.teams.map((t,i)=>`<div class="team-tile"><div class="team-title"><i class="team-dot ${["blue","orange","green"][i]}"></i>${esc(t.name)}</div><strong>${t.score.toLocaleString("uz-UZ")}</strong><small class="${t.player?"connected":""}">${t.player?"● Telefon ulandi":"○ Ulanish kutilmoqda"}</small></div>`).join("")}
function renderHost(s){
 const stage=$("#hostStage"),q=s.question;
 if(s.status==="lobby"){stage.innerHTML='<div class="waiting">Jamoalar ulanishi kutilmoqda… O‘yin boshlashga tayyor bo‘lsangiz tugmani bosing.</div>';$("#hostNext").textContent="Birinchi savolni boshlash →";$("#showAnswer").hidden=true;return}
 if(s.status==="finished"){show("finished");renderFinal(s);return}if(!q)return;
 stage.innerHTML=`<div class="question-meta"><span>SAVOL ${s.questionIndex+1} / ${s.total}</span><span>${q.points} BALL · ${q.time} SONIYA</span></div><div class="host-question">${esc(q.text)}</div><div class="host-options">${q.options.map((o,i)=>`<div class="host-option ${s.status==="reveal"&&i===q.correct?"correct":""}"><span>${"ABCD"[i]}</span>${esc(o)}</div>`).join("")}</div><div class="timer-line"><div class="timer-fill" id="hostTimer"></div></div><div style="color:var(--muted);font-size:12px">${s.status==="reveal"?"To‘g‘ri javob: "+esc(q.options[q.correct]):s.teams.filter(t=>t.answered).length+" / 3 jamoa javob berdi"}</div>`;
 $("#hostNext").textContent=s.status==="reveal"?(s.questionIndex===s.total-1?"Natijalarni ko‘rish →":"Keyingi savol →"):"Keyingi bosqich →";$("#showAnswer").hidden=s.status!=="question";if(s.status==="question")startTimer(q.time,s.remainingMs,"hostTimer");
}
function startTimer(total,remaining,id){clearInterval(timerInt);const el=$("#"+id);if(!el)return;const end=Date.now()+remaining;const tick=()=>{el.style.width=(Math.max(0,end-Date.now())/(total*1000)*100)+"%"};tick();timerInt=setInterval(()=>{tick();if(Date.now()>=end)clearInterval(timerInt)},150)}
function renderPlayer(s){
 const stage=$("#playerStage"),q=s.question,team=s.teams.find(t=>t.id===myTeam);$("#playerScore").textContent=(team?.score||0).toLocaleString("uz-UZ");
 if(s.status==="lobby"){stage.innerHTML='<div class="waiting">O‘qituvchi o‘yinni boshlashini kuting…</div>';return}
 if(s.status==="finished"){stage.innerHTML='<div class="waiting">O‘yin yakunlandi! Yakuniy natijalarni monitordan ko‘ring.</div>';return}if(!q)return;
 if(s.status==="reveal"){stage.innerHTML='<div class="waiting"><div style="font-size:28px">✓</div><b>Javoblar tekshirildi</b><p>Keyingi savolni kuting.</p></div>';return}
 stage.innerHTML=`<div class="question-meta"><span>SAVOL ${s.questionIndex+1} / ${s.total}</span><span>${q.points} BALL</span></div><div class="player-question">${esc(q.text)}</div><div class="timer-line"><div class="timer-fill" id="playerTimer"></div></div><div class="answer-grid">${q.options.map((o,i)=>`<button class="answer-btn" data-answer="${i}" ${team?.answered?"disabled":""}><b>${"ABCD"[i]}</b><br>${esc(o)}</button>`).join("")}</div>${team?.answered?'<p class="waiting">Javobingiz qabul qilindi. Natijani kuting…</p>':""}`;
 $$(".answer-btn").forEach(b=>b.onclick=()=>{ $$(".answer-btn").forEach(x=>x.disabled=true);socket.emit("submitAnswer",{answer:b.dataset.answer},res=>{if(!res?.ok){toast(res?.error||"Javob yuborilmadi");return}stage.innerHTML=`<div class="waiting"><div style="font-size:34px">${res.correct?"✓":"↗"}</div><b>${res.correct?"Javob qabul qilindi!":"Javob yuborildi"}</b><p>${res.correct?"Siz "+res.earned+" ball oldingiz.":"Keyingi savolni kuting."}</p></div>`})});
 startTimer(q.time,s.remainingMs,"playerTimer");
}
function renderFinal(s){const sorted=[...s.teams].sort((a,b)=>b.score-a.score);$("#finalScores").innerHTML=sorted.map((t,i)=>`<div class="final-row"><span class="rank">${["🥇","🥈","🥉"][i]}</span><b>${esc(t.name)}</b><strong>${t.score.toLocaleString("uz-UZ")}</strong></div>`).join("")}
function renderState(s){if(role==="host"){renderTeams(s);renderHost(s)}if(role==="player")renderPlayer(s)}
socket.on("state",s=>{if(roomCode&&s.code===roomCode)renderState(s)});
$("#hostNext").onclick=()=>socket.emit("startQuestion",{},res=>{if(res&&!res.ok)toast(res.error)});
$("#showAnswer").onclick=()=>socket.emit("revealAnswer");
$("#resetGame").onclick=()=>{if(confirm("O‘yinni boshidan boshlaysizmi?"))socket.emit("resetGame",{},()=>toast("O‘yin qayta boshlandi"))};
$("#backHome").onclick=()=>{roomCode=null;role=null;show("home")};
