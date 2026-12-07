(()=>{"use strict";
const $=s=>document.querySelector(s), esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const params=new URLSearchParams(location.search),name=params.get("method")||"Yangi metod";
const groups={
quiz:["Test sinovi","To‘g‘ri yoki noto‘g‘ri","Zakovat","Viktorina","Kim millioner?","Balli o‘yin","Ochiq savol","Ko‘p javobli test","Tezkor test","Teskari viktorina"],
puzzle:["Krossvord","So‘z qidirish","Rebus","Shifrlangan savol","Mantiqiy zanjir","Ortiqchasini top","Xatoni top","Sirli raqam","Escape Room"],
random:["Baraban","Tasodifiy ishtirokchi","Tasodifiy savol","Sirli quti","Konvert tanlash","Raqam tanlash","Bonus tanlash"],
matching:["Savol-javobni moslashtirish","Atama va ta’rif","Rasm va nom","Juftliklarni topish","Ketma-ketlikni tiklash","Xronologiya","Guruhlarga ajratish","Jadvalni to‘ldirish","Venn diagrammasi"],
competition:["Buzzer Battle","Intellektual duel","Savollar estafetasi","Bir daqiqalik bellashuv","Kapitanlar bellashuvi","Turnir jadvali","Bilimlar marafoni","Ballar auksioni"],
workshop:["Debat","Case Study","Aqliy hujum","SWOT tahlil","Fishbone tahlil","Klaster","Muammoli vaziyat","Loyiha himoyasi","Ekspert baholash","Tushunchalar xaritasi","Flash kartalar","Ilmiy gipoteza","Prognozlash topshirig‘i","Jamoaviy loyiha","Portfolio baholash","Refleksiya","Nutq va taqdimot","Aqliy xarita"],
media:["Rasm orqali topish","Xiralashgan rasm","Video savol","Audio savol","Grafik tahlili","Xarita bilan ishlash"],
simulation:["Biznes simulyatsiya","Bozor simulyatsiyasi","Investitsiya strategiyasi","Inqiroz boshqaruvi","Muzokara simulyatsiyasi","Virtual laboratoriya","Sud simulyatsiyasi","Strategik qarorlar","Rolga asoslangan simulyatsiya"]
};
const descriptions={
quiz:"Savollar, javob variantlari, to‘g‘ri javob, vaqt va ballarni sozlang.",
puzzle:"Topishmoq, kalit so‘z, ishora va yechimlarni kiriting.",
random:"Tanlov ro‘yxatini tuzing, tasodifiy natijani ishga tushiring.",
matching:"Mos juftliklar, toifalar yoki tartiblanadigan elementlarni yarating.",
competition:"Jamoalar, raundlar, vaqt va ball berish qoidalarini belgilang.",
workshop:"Muhokama bosqichlari, vazifalar va baholash mezonlarini tayyorlang.",
media:"Media manzili, ko‘rsatma va unga tegishli savollarni kiriting.",
simulation:"Vaziyatlar, qaror variantlari va ularning oqibatlarini yarating."
};
const engine=Object.keys(groups).find(k=>groups[k].includes(name))||"workshop";
const storageKey="bao-activity-"+name;
const defaults={
quiz:{items:[{prompt:"Savol matnini kiriting",options:["Birinchi javob","Ikkinchi javob","Uchinchi javob","To‘rtinchi javob"],correct:0,explanation:"Izoh kiriting"}]},
puzzle:{items:[{prompt:"Topshiriq yoki savolni yozing",answer:"Javob",hint:"Ishora"}]},
random:{items:[{prompt:"Ishtirokchi yoki tanlov nomi",answer:""},{prompt:"Ikkinchi variant",answer:""},{prompt:"Uchinchi variant",answer:""}]},
matching:{items:[{left:"Atama 1",right:"Ta’rif 1"},{left:"Atama 2",right:"Ta’rif 2"},{left:"Atama 3",right:"Ta’rif 3"}]},
competition:{items:[{prompt:"1-raund topshirig‘i",points:100,time:30},{prompt:"2-raund topshirig‘i",points:200,time:30}],teams:["1-jamoa","2-jamoa","3-jamoa"]},
workshop:{items:[{title:"1-bosqich",prompt:"Vazifa va yo‘riqnomani yozing",criteria:"Baholash mezonlarini yozing"}]},
media:{items:[{prompt:"Rasm/video/audio uchun savol",url:"https://",answer:"Javob"}]},
simulation:{items:[{scenario:"Vaziyatni tasvirlang",choices:["1-qaror","2-qaror","3-qaror"],effects:["Ijobiy natija","Neytral natija","Salbiy natija"]}]}
};
let data={title:name,engine,settings:{level:"all",difficulty:"medium",duration:30,points:100,shuffle:false,showResults:true},...structuredClone(defaults[engine])};
try{const saved=JSON.parse(localStorage.getItem(storageKey));if(saved&&saved.engine===engine)data=saved}catch{}
const labels={quiz:"Savollar banki",puzzle:"Boshqotirmalar",random:"Tanlov ro‘yxati",matching:"Moslashtirish elementlari",competition:"Musobaqa raundlari",workshop:"Mashg‘ulot bosqichlari",media:"Media topshiriqlar",simulation:"Vaziyatlar va qarorlar"};
$("#methodTitle").textContent=name;$("#activityTitle").value=data.title||name;$("#methodDescription").textContent=descriptions[engine];$("#engineLabel").textContent=engine.toUpperCase();$("#builderHeading").textContent=labels[engine];$("#tipText").textContent=descriptions[engine];
for(const key of ["level","difficulty","duration","points","shuffle","showResults"]){const el=$("#"+key);el.type==="checkbox"?el.checked=!!data.settings[key]:el.value=data.settings[key]}
function save(silent=false){data.title=$("#activityTitle").value.trim()||name;for(const key of ["level","difficulty","duration","points","shuffle","showResults"]){const el=$("#"+key);data.settings[key]=el.type==="checkbox"?el.checked:Number.isNaN(+el.value)?el.value:el.type==="number"?Math.max(0,+el.value):el.value}localStorage.setItem(storageKey,JSON.stringify(data));$("#saveState").textContent="Saqlandi ✓";if(!silent)toast("Metod ushbu qurilmada saqlandi")}
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2000)}
function field(label,key,value,opts={}){const tag=opts.textarea?"textarea":"input";const type=opts.type||"text";return '<label class="'+(opts.full?"full":"")+'">'+label+'<'+tag+' data-key="'+key+'" '+(tag==="input"?'type="'+type+'"':'')+' '+(opts.min!==undefined?'min="'+opts.min+'"':'')+'>'+esc(value)+'</'+tag+'></label>'}
function render(){const host=$("#items");host.innerHTML=data.items.length?data.items.map((item,i)=>'<article class="item" data-index="'+i+'"><div class="item-head"><b>'+labels[engine].replace(/s$/,"")+' '+(i+1)+'</b><button data-remove="'+i+'">O‘chirish</button></div><div class="item-grid">'+itemFields(item,i)+'</div></article>').join(""):'<div class="empty">Hozircha material yo‘q. “Qo‘shish” tugmasini bosing.</div>';host.querySelectorAll("[data-key]").forEach(el=>{el.addEventListener("input",()=>{const i=+el.closest("[data-index]").dataset.index;const key=el.dataset.key;let v=el.type==="number"?Number(el.value):el.value;if(key.includes(".")){const [parent,sub]=key.split(".");data.items[i][parent][sub]=v}else data.items[i][key]=v;$("#saveState").textContent="O‘zgarishlar saqlanmagan"})});host.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{data.items.splice(+b.dataset.remove,1);render()})}
function itemFields(x,i){switch(engine){
case"quiz":return field("Savol","prompt",x.prompt,{textarea:true,full:true})+x.options.map((o,j)=>field("Variant "+String.fromCharCode(65+j),"options."+j,o)).join("")+field("To‘g‘ri javob indeksi (0–"+(x.options.length-1)+")","correct",x.correct,{type:"number",min:0})+field("Izoh","explanation",x.explanation,{textarea:true,full:true});
case"puzzle":return field("Topshiriq","prompt",x.prompt,{textarea:true,full:true})+field("To‘g‘ri javob / kalit so‘z","answer",x.answer)+field("Ishora","hint",x.hint);
case"random":return field("Variant / ishtirokchi","prompt",x.prompt,{full:true})+field("Qo‘shimcha izoh","answer",x.answer,{full:true});
case"matching":return field("Chap element","left",x.left)+field("Mos o‘ng element","right",x.right);
case"competition":return field("Raund topshirig‘i","prompt",x.prompt,{textarea:true,full:true})+field("Ball","points",x.points,{type:"number",min:0})+field("Vaqt (soniya)","time",x.time,{type:"number",min:0});
case"workshop":return field("Bosqich nomi","title",x.title)+field("Topshiriq / yo‘riqnoma","prompt",x.prompt,{textarea:true,full:true})+field("Baholash mezonlari","criteria",x.criteria,{textarea:true,full:true});
case"media":return field("Savol / ko‘rsatma","prompt",x.prompt,{textarea:true,full:true})+field("Media URL manzili","url",x.url,{full:true})+field("Javob / kutilgan natija","answer",x.answer);
case"simulation":return field("Vaziyat","scenario",x.scenario,{textarea:true,full:true})+x.choices.map((v,j)=>field("Qaror "+(j+1),"choices."+j,v)).join("")+x.effects.map((v,j)=>field("Qaror "+(j+1)+" oqibati","effects."+j,v)).join("");
}}
function addItem(){const x=structuredClone(defaults[engine].items[0]);if(engine==="quiz")x.prompt="Yangi savol";if(engine==="matching"){x.left="Yangi atama";x.right="Yangi ta’rif"}data.items.push(x);render()}
$("#addItem").onclick=$("#addItemBottom").onclick=addItem;$("#saveBtn").onclick=()=>save();$("#activityTitle").oninput=()=>{$("#saveState").textContent="O‘zgarishlar saqlanmagan";data.title=$("#activityTitle").value};for(const key of ["level","difficulty","duration","points","shuffle","showResults"])$("#"+key).onchange=()=>{$("#saveState").textContent="O‘zgarishlar saqlanmagan"};
$("#resetBtn").onclick=()=>{if(confirm("Ushbu metoddagi barcha kiritilgan materiallar o‘chirilsinmi?")){data.items=[];render()}};
$("#exportBtn").onclick=()=>{save(true);const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=(name.replace(/[^a-z0-9-_]/gi,"_")||"bao-metod")+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$("#importFile").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(d.engine!==engine||!Array.isArray(d.items)||!d.settings)throw Error();data=d;$("#activityTitle").value=data.title||name;for(const k of ["level","difficulty","duration","points","shuffle","showResults"]){const el=$("#"+k);el.type==="checkbox"?el.checked=!!data.settings[k]:el.value=data.settings[k]}render();toast("Fayl muvaffaqiyatli yuklandi")}catch{toast("Fayl formati yoki metod turi mos emas")}e.target.value=""};
function preview(){save(true);$("#previewTitle").textContent=data.title;const body=$("#previewBody");let index=0,score=0;const shuffled=data.settings.shuffle?[...data.items].sort(()=>Math.random()-.5):[...data.items];function draw(){const item=shuffled[index];if(!item){body.innerHTML='<div class="result">Mashg‘ulot yakunlandi. To‘plangan ball: '+score+'</div>';return}if(engine==="quiz"){body.innerHTML='<div class="play-card"><small>SAVOL '+(index+1)+' / '+shuffled.length+'</small><h3>'+esc(item.prompt)+'</h3><div class="play-options">'+item.options.map((o,j)=>'<button data-answer="'+j+'">'+esc(o)+'</button>').join("")+'</div><button class="play-action" id="checkAnswer" disabled>Javobni tekshirish</button><div id="feedback"></div></div>';let choice=null;body.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{choice=+b.dataset.answer;body.querySelectorAll("[data-answer]").forEach(x=>x.classList.toggle("chosen",x===b));$("#checkAnswer").disabled=false});$("#checkAnswer").onclick=()=>{const ok=choice===Number(item.correct);if(ok)score+=Number(data.settings.points||100);$("#feedback").innerHTML='<div class="result">'+(ok?"To‘g‘ri!":"Noto‘g‘ri.")+' '+esc(item.explanation||"")+'<br>Ball: '+score+'</div><button class="play-action" id="next">Keyingi</button>';$("#next").onclick=()=>{index++;draw()}}}
else if(engine==="random"){body.innerHTML='<div class="play-card"><h3>Tasodifiy tanlov</h3><p>Variantlar soni: '+shuffled.length+'</p><button class="play-action" id="draw">Tasodifiy tanlash</button><div id="picked"></div></div>';$("#draw").onclick=()=>{const pick=shuffled[Math.floor(Math.random()*shuffled.length)];$("#picked").innerHTML='<div class="result">Tanlandi: <b>'+esc(pick.prompt)+'</b></div>';$("#draw").disabled=true}}
else if(engine==="matching"){const pool=[...shuffled].sort(()=>Math.random()-.5);body.innerHTML='<div class="play-card"><h3>Mos juftlikni toping</h3><div class="play-options">'+pool.map((x,i)=>'<button data-pair="'+i+'">'+esc(x.left)+' — '+esc(x.right)+'</button>').join("")+'</div><div id="feedback"></div></div>';body.querySelectorAll("[data-pair]").forEach(b=>b.onclick=()=>{b.disabled=true;b.classList.add("chosen");$("#feedback").textContent="Juftlik belgilandi."})}
else{body.innerHTML='<div class="play-card"><small>TOPSHIRIQ '+(index+1)+' / '+shuffled.length+'</small><h3>'+esc(item.prompt||item.title||item.scenario||"Topshiriq")+'</h3><p>'+esc(item.criteria||item.hint||"Vazifani bajaring va javobingizni izohlang.")+'</p><button class="play-action" id="done">Bajarildi — keyingisi</button></div>';$("#done").onclick=()=>{index++;draw()}}}
draw();$("#preview").classList.remove("hidden")}
$("#previewBtn").onclick=preview;$("#closePreview").onclick=()=>$("#preview").classList.add("hidden");document.addEventListener("keydown",e=>{if(e.key==="Escape")$("#preview").classList.add("hidden")});
render();
})();