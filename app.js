const $=id=>document.getElementById(id);
const CH=["Bab 1 Pendahuluan","Bab 2 Tinjauan Pustaka","Bab 3 Metodologi","Bab 4 Hasil & Pembahasan","Bab 5 Penutup","Seminar proposal","Sidang akhir"];
const ST=["Belum","Proses","Selesai"];
const AFF=["Draft jelek itu normal. Yang penting ada dulu 💪","Satu paragraf hari ini sudah menang 🩵","Kamu nggak perlu sempurna, cukup lanjut ✨","Beasiswa itu maraton, bukan sprint 👟","Revisi bukan tanda gagal, itu tanda maju 🎀","Pelan-pelan, tapi jangan berhenti 🌸"];
let S={eng:{versions:[]},sk:{title:"",ol:"",ch:{},colabs:[],logs:[],snaps:[]}};
try{const r=localStorage.getItem("studyhub");if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
function save(){try{localStorage.setItem("studyhub",JSON.stringify(S))}catch(e){alert("Gagal menyimpan: penyimpanan browser penuh atau diblokir.")}}
function esc(t){return String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function tab(t){["eng","sk","mu","ai","tg"].forEach(x=>{$(x).classList.toggle("hide",x!==t);$("t-"+x).classList.toggle("on",x===t)});if(t==="mu"&&!$("sp-box").firstChild)$("sp-box").innerHTML='<iframe src="https://open.spotify.com/embed/artist/4SpbR6yFEvexJuaBpgAU5p" height="352" allow="encrypted-media" loading="lazy" title="LE SSERAFIM on Spotify"></iframe>'}
function copyOut(id){navigator.clipboard.writeText($(id).textContent).then(()=>alert("Tersalin. Tempel ke chat Claude 💌"),()=>alert("Salin manual dari kotak."))}
function show(id,txt,cb){$(id).textContent=txt;$(id).classList.remove("hide");$(cb).classList.remove("hide");const a=$(cb.replace("copy","ai"));if(a)a.classList.remove("hide")}
function affirm(){$("aff").textContent="💌 "+AFF[Math.floor(Math.random()*AFF.length)]}

/* sparkles */
const sp=$("sparkles");["✨","🩵","🎀","⭐","👟","💎"].forEach((e,k)=>{for(let i=0;i<4;i++){const s=document.createElement("i");s.textContent=e;s.style.left=Math.random()*100+"%";s.style.fontSize=12+Math.random()*16+"px";s.style.animationDuration=14+Math.random()*16+"s";s.style.animationDelay=-Math.random()*20+"s";sp.appendChild(s)}});

/* English */
$("e-draft").addEventListener("input",()=>{$("e-count").textContent=$("e-draft").value.trim().split(/\s+/).filter(Boolean).length+" kata"});
function saveDraft(){const d=$("e-draft").value.trim();if(!d)return;S.eng.versions.unshift({t:new Date().toLocaleString("id-ID"),type:$("e-type").value,target:$("e-target").value,text:d});S.eng.versions=S.eng.versions.slice(0,30);save();renderEng()}
function renderEng(){$("e-vers").innerHTML=S.eng.versions.length?S.eng.versions.map((v,i)=>`<div class="item"><b>${esc(v.type)}</b> <small>${esc(v.t)} ${v.target?"· "+esc(v.target):""}</small><div class="row" style="margin-top:6px"><button class="g" onclick="loadV(${i})">Muat</button><button class="g" onclick="delV(${i})">Hapus</button></div></div>`).join(""):"Belum ada."}
function loadV(i){const v=S.eng.versions[i];$("e-draft").value=v.text;$("e-type").value=v.type;$("e-target").value=v.target;$("e-draft").dispatchEvent(new Event("input"));window.scrollTo(0,0)}
function delV(i){S.eng.versions.splice(i,1);save();renderEng()}
function engPrompt(k){
const d=$("e-draft").value.trim();if(!d){alert("Isi draft dulu ya 🎀");return}
const ty=$("e-type").value,tg=$("e-target").value||"a scholarship abroad";
const ask={grammar:"Please correct grammar, word choice, and clarity. Show the corrected text, then list my 5 most frequent mistakes so I can learn from them.",
score:"Act as a selection panel member. Score this out of 10 on: clarity, specificity, impact, motivation, and fit with the program. Give concrete reasons and the 3 changes that would raise the score most.",
rewrite:"Rewrite this to be more compelling and natural for an academic audience while keeping my own voice and facts. Do not invent achievements. Briefly explain the main changes."}[k];
show("e-out",`I am an Indonesian student applying to ${tg}. This is my ${ty}.\n\n${ask}\n\n---\n${d}`,"e-copy")}

/* Skripsi */
function renderSk(){
const s=S.sk;$("s-title").value=s.title;$("s-ol").value=s.ol;
$("s-ol-link").innerHTML=/^https?:\/\//.test(s.ol)?`<a href="${esc(s.ol)}" target="_blank" rel="noopener">Buka Overleaf ↗</a>`:"";
$("s-ch").innerHTML=CH.map((c,i)=>`<div class="ch"><span>${esc(c)}</span><select onchange="setCh(${i},this.value)">${ST.map((x,j)=>`<option value="${j}" ${(s.ch[i]||0)==j?"selected":""}>${x}</option>`).join("")}</select></div>`).join("");
const p=Math.round(CH.reduce((a,_,i)=>a+(s.ch[i]||0),0)/(CH.length*2)*100);
$("s-bar").style.width=p+"%";$("s-shoe").style.left=p+"%";$("s-pct").textContent=p+"% menuju sidang"+(p==100?" 🎓🎉":"");
$("s-colabs").innerHTML=s.colabs.map((c,i)=>`<div class="item"><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.name)}</a> <button class="g" onclick="rm('colabs',${i})">Hapus</button></div>`).join("");
$("s-logs").innerHTML=s.logs.map((l,i)=>`<div class="item"><small>${esc(l.t)}</small><br>${esc(l.text)} <button class="g" onclick="rm('logs',${i})">Hapus</button></div>`).join("");
$("s-snaps").innerHTML=s.snaps.map((l,i)=>`<div class="item"><small>${esc(l.t)} · ${l.text.length} karakter</small><div class="row" style="margin-top:6px"><button class="g" onclick="dlSnap(${i})">Unduh</button><button class="g" onclick="tgSnap(${i})">✈️ Kirim</button><button class="g" onclick="rm('snaps',${i})">Hapus</button></div></div>`).join("")}
["s-title","s-ol"].forEach(id=>$(id).addEventListener("change",()=>{S.sk.title=$("s-title").value;S.sk.ol=$("s-ol").value;save();renderSk()}));
function setCh(i,v){S.sk.ch[i]=+v;save();renderSk()}
function addColab(){const n=$("c-name").value.trim(),u=$("c-url").value.trim();if(!n||!/^https?:\/\//.test(u)){alert("Isi nama dan link yang diawali https://");return}S.sk.colabs.push({name:n,url:u});$("c-name").value=$("c-url").value="";save();renderSk()}
function addLog(){const t=$("s-log").value.trim();if(!t)return;S.sk.logs.unshift({t:new Date().toLocaleString("id-ID"),text:t});$("s-log").value="";save();renderSk()}
function addSnap(){const t=$("s-snap").value;if(!t.trim())return;S.sk.snaps.unshift({t:new Date().toLocaleString("id-ID"),text:t});$("s-snap").value="";save();renderSk()}
function rm(k,i){S.sk[k].splice(i,1);save();renderSk()}
function dlSnap(i){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([S.sk.snaps[i].text],{type:"text/plain"}));a.download="snapshot-"+(i+1)+".tex";a.click()}
function skPrompt(){
const q=$("s-q").value.trim();if(!q){alert("Tulis pertanyaan dulu 🩵");return}
const s=S.sk,prog=CH.map((c,i)=>c+": "+ST[s.ch[i]||0]).join("; ");
show("s-out",`I am an Indonesian undergraduate writing a computational thesis (LaTeX on Overleaf, experiments in Google Colab).\nTopic: ${s.title||"(belum diisi)"}\nProgress: ${prog}\nLatest note: ${s.logs[0]?s.logs[0].text:"(belum ada catatan)"}\n\nQuestion: ${q}\n\nPlease explain step by step and suggest what I should do next.`,"s-copy")}
function exportData(){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:"application/json"}));a.download="studyhub-backup.json";a.click()}
function importData(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{S=JSON.parse(r.result);save();renderSk();renderEng();alert("Berhasil diimpor 🩵")}catch(x){alert("File tidak valid.")}};r.readAsText(f)}

/* Focus timer */
let tmI=null;
function timer(m){clearInterval(tmI);if(!m){$("tm").textContent="25:00";return}let s=m*60;const draw=()=>$("tm").textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");draw();tmI=setInterval(()=>{s--;draw();if(s<=0){clearInterval(tmI);alert(m==25?"Waktunya istirahat, kamu keren 🩵":"Yuk lanjut fokus 👟")}},1000)}
/* Deadline */
function addDl(){const n=$("d-name").value.trim(),d=$("d-date").value;if(!n||!d){alert("Isi nama dan tanggal ⏳");return}
(S.eng.deadlines=S.eng.deadlines||[]).push({n,d});S.eng.deadlines.sort((a,b)=>a.d.localeCompare(b.d));$("d-name").value="";save();renderDl()}
function renderDl(){const L=S.eng.deadlines||[];const t0=new Date();t0.setHours(0,0,0,0);
$("d-list").innerHTML=L.length?L.map((x,i)=>{const k=Math.round((new Date(x.d+"T00:00:00")-t0)/864e5);
const lb=k<0?"lewat "+(-k)+" hari":k==0?"HARI INI 🔥":k+" hari lagi";
return `<div class="item"><b>${esc(x.n)}</b> <small>${esc(x.d)}</small> · ${k<=7&&k>=0?"🚨 ":""}${lb} <button class="g" onclick="delDl(${i})">Hapus</button></div>`}).join(""):'<p class="tip">Belum ada deadline.</p>'}
function delDl(i){S.eng.deadlines.splice(i,1);save();renderDl()}

/* AI langsung */
const AI=()=>{try{return JSON.parse(localStorage.getItem("studyhub_ai")||"{}")}catch(e){return{}}};
function aiSaveCfg(){try{localStorage.setItem("studyhub_ai",JSON.stringify({key:$("ai-key").value.trim(),model:$("ai-model").value.trim()}));$("ai-st").textContent="Tersimpan 🩵"}catch(e){$("ai-st").textContent="Gagal menyimpan."}}
function aiFrom(id){$("ai-q").value=$(id).textContent;tab("ai");aiAsk()}
async function aiAsk(){
const c=AI(),q=$("ai-q").value.trim();if(!c.key){alert("Isi API key dulu 🤖");return}if(!q)return;
$("ai-out").classList.remove("hide");$("ai-out").textContent="Mikir dulu ya... ✨";
try{const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":c.key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:c.model||"claude-sonnet-5-5",max_tokens:2000,messages:[{role:"user",content:q}]})});
const j=await r.json();$("ai-out").textContent=j.error?"Gagal: "+j.error.message:j.content.map(b=>b.text||"").join("")}
catch(e){$("ai-out").textContent="Tidak bisa terhubung ke API. Cek koneksi atau pakai tombol Salin prompt."}}
function aiToTg(){const t=$("ai-out").textContent;if(!t||t.startsWith("Mikir"))return;tgSend("jawaban-ai.txt",t,"🤖 Jawaban AI")}

/* Telegram */
const TG=()=>{try{return JSON.parse(localStorage.getItem("studyhub_tg")||"{}")}catch(e){return{}}};
function tgSaveCfg(){try{localStorage.setItem("studyhub_tg",JSON.stringify({token:$("tg-token").value.trim(),chat:$("tg-chat").value.trim()}));$("tg-st").textContent="Tersimpan di browser ini 🩵"}catch(e){$("tg-st").textContent="Gagal menyimpan."}}
async function tgFind(){
const t=$("tg-token").value.trim();if(!t){alert("Isi token dulu.");return}
try{const j=await(await fetch(`https://api.telegram.org/bot${t}/getUpdates`)).json();
if(!j.ok){$("tg-st").textContent="Gagal: "+j.description;return}
const m=j.result.filter(u=>u.message).pop();
if(!m){$("tg-st").textContent="Belum ada pesan. Kirim pesan ke botmu dulu, lalu coba lagi.";return}
$("tg-chat").value=m.message.chat.id;tgSaveCfg()}catch(e){$("tg-st").textContent="Tidak bisa terhubung ke Telegram dari browser ini."}}
async function tgSend(name,text,caption){
const c=TG();if(!c.token||!c.chat){alert("Isi token dan Chat ID di tab Telegram dulu ✈️");tab("tg");return}
const fd=new FormData();fd.append("chat_id",c.chat);fd.append("caption",caption||"");fd.append("document",new Blob([text],{type:"text/plain"}),name);
try{const j=await(await fetch(`https://api.telegram.org/bot${c.token}/sendDocument`,{method:"POST",body:fd})).json();alert(j.ok?"Terkirim ke Telegram ✈️":"Gagal: "+j.description)}
catch(e){alert("Gagal terhubung. Coba tombol Bagikan.")}}
function tgTest(){tgSend("tes.txt","Halo dari Fearless Study Hub 🩵","Tes koneksi")}
function tgDraft(){const d=$("e-draft").value.trim();if(!d){alert("Draft masih kosong 🎀");return}
tgSend("draft-"+new Date().toISOString().slice(0,10)+".txt",d,"📝 "+$("e-type").value+($("e-target").value?" · "+$("e-target").value:""))}
function tgSnap(i){tgSend("snapshot-"+(i+1)+".tex",S.sk.snaps[i].text,"🗂️ Snapshot skripsi "+S.sk.snaps[i].t)}
function tgShare(){const d=$("e-draft").value.trim();if(!d){alert("Draft masih kosong 🎀");return}
window.open("https://t.me/share/url?url=%20&text="+encodeURIComponent(d.slice(0,3500)),"_blank","noopener")}
(()=>{const a=AI();$("ai-key").value=a.key||"";$("ai-model").value=a.model||"claude-sonnet-5-5"})();
(()=>{const c=TG();$("tg-token").value=c.token||"";$("tg-chat").value=c.chat||""})();
renderEng();renderSk();renderDl();
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
