const $=s=>document.querySelector(s);
let mode="chat", messages=JSON.parse(localStorage.getItem("ismailAIHistory")||"[]");
const box=$("#messages"), prompt=$("#prompt"), output=$("#toolOutput");
function save(){localStorage.setItem("ismailAIHistory",JSON.stringify(messages.slice(-80)))}
function draw(){box.innerHTML="";if(!messages.length){box.innerHTML='<div class="welcome"><div class="biglogo">✦</div><h1>Merhaba, ben ismail AI.</h1><p>Bugün ne yapmak istersin?</p><div class="suggestions"><button data-prompt="Bana uzay hakkında ilginç bilgiler ver.">Uzayı keşfet</button><button data-prompt="Bana bir web oyunu fikri bul.">Oyun fikri bul</button><button data-prompt="Elektronik alanında bir proje öner.">Proje geliştir</button></div></div>';return}
messages.forEach(m=>{let d=document.createElement("div");d.className="bubble "+m.role;d.textContent=m.content;box.append(d)});box.scrollTop=box.scrollHeight}
function add(role,content){messages.push({role,content});save();draw()}
function setMode(m){mode=m;$("#modeTitle").textContent=({chat:"Sohbet",image:"Görsel oluştur",video:"Video oluştur",voice:"Sesli yanıt"})[m];document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.mode===m));prompt.placeholder=({chat:"ismail AI'ye mesaj yaz...",image:"Oluşturmak istediğin görseli anlat...",video:"Oluşturmak istediğin videoyu anlat...",voice:"Seslendirmek istediğin metni yaz..."})[m];$("#hint").textContent=m==="video"?"Video sağlayıcısı entegrasyonu gerektirir.":"Enter ile gönder · Shift+Enter yeni satır";output.classList.add("hidden")}
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
$("#newChat").onclick=()=>{messages=[];save();draw();output.classList.add("hidden")};
$("#menu").onclick=()=>$(".sidebar").classList.toggle("open");
document.addEventListener("click",e=>{if(e.target.dataset.prompt){prompt.value=e.target.dataset.prompt;prompt.focus()}});
async function api(path,data){let r=await fetch(path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});let j=await r.json();if(!r.ok)throw Error(j.error||"İstek başarısız");return j}
$("#composer").onsubmit=async e=>{e.preventDefault();let text=prompt.value.trim();if(!text)return;prompt.value="";
if(mode==="chat"){add("user",text);add("assistant","Yanıt hazırlanıyor…");let idx=messages.length-1;try{let j=await api("/api/chat",{messages:messages.slice(0,-1)});messages[idx].content=j.text;save();draw()}catch(err){messages[idx].content="Hata: "+err.message;save();draw()}return}
output.classList.remove("hidden");output.textContent="İşleniyor…";
try{if(mode==="image"){let j=await api("/api/image",{prompt:text});output.innerHTML="";let img=document.createElement("img");img.src=j.image;img.alt=text;output.append(img)}
else if(mode==="voice"){let j=await api("/api/speech",{text});output.innerHTML="";let a=document.createElement("audio");a.controls=true;a.src=j.audio;output.append(a)}
else {let j=await api("/api/video",{prompt:text});output.textContent=j.error}}
catch(err){output.textContent="Bilgi: "+err.message}
};
prompt.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("#composer").requestSubmit()}});
draw();