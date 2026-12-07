const fs=require("node:fs");
const vm=require("node:vm");
const {execFileSync}=require("node:child_process");
const methodsFile="public/methods.js", activityFile="public/activity.js";
const methodsText=fs.readFileSync(methodsFile,"utf8");
const activityText=fs.readFileSync(activityFile,"utf8");
function extract(text,pattern,label){const match=text.match(pattern);if(!match)throw new Error(label+" topilmadi");return match[1]}
const methods=vm.runInNewContext("("+extract(methodsText,/const methods=(\[[\s\S]*?\]);\s*const icons=/,"Metodlar ro‘yxati")+")");
const groups=vm.runInNewContext("("+extract(activityText,/const groups=({[\s\S]*?});\s*const descriptions=/,"Metod engine xaritasi")+")");
const descriptions=vm.runInNewContext("("+extract(activityText,/const descriptions=({[\s\S]*?});\s*const labels=/,"Engine tavsiflari")+")");
const defaults=vm.runInNewContext("("+extract(activityText,/const defaults=({[\s\S]*?});\s*let data=/,"Engine shablonlari")+")");
if(methods.length!==76)throw new Error("Katalogda 76 ta emas, "+methods.length+" ta metod bor");
const names=methods.map(x=>x[0]);
if(new Set(names).size!==names.length)throw new Error("Metod nomlari takrorlangan");
const mapped=Object.values(groups).flat();
if(mapped.length!==76||new Set(mapped).size!==76)throw new Error("Engine xaritasida metodlar soni yoki takrorlanish xatosi");
const missing=names.filter(n=>!mapped.includes(n));
const unknown=mapped.filter(n=>!names.includes(n));
if(missing.length||unknown.length)throw new Error("Mos kelmagan metodlar: "+JSON.stringify({missing,unknown}));
for(const key of Object.keys(groups)){if(!descriptions[key]||!defaults[key]||!Array.isArray(defaults[key].items)||!defaults[key].items.length)throw new Error("Engine shabloni to‘liq emas: "+key)}
execFileSync(process.execPath,["--check",activityFile],{stdio:"inherit"});
execFileSync(process.execPath,["--check",methodsFile],{stdio:"inherit"});
console.log("BAO QA OK: 76 metod, 76 ta yagona engine mapping, barcha engine shablonlari va JS sintaksisi tekshirildi.");
