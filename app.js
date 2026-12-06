const $ = s => document.querySelector(s);
const stage=$("#stage"), statusEl=$("#app-status"), voiceButton=$("#voice-button"), voiceLabel=$("#voice-button-label");
const prepareButton=$("#prepare-voice"), prepareLabel=$("#prepare-label"), recognized=$("#recognized-text"), help=$("#voice-help");
const panel=$("#planet-panel"), welcome=$("#welcome"), titleEl=$("#planet-title"), descEl=$("#planet-description"), factEl=$("#planet-fact"), planetArt=$("#planet-art");
const MODEL_PATH=new URL("./models/vosk-model-small-pt-0.3.tar.gz",document.baseURI).href;
const planets={
 sol:{name:"Sol",description:"O Sol é a estrela central do Sistema Solar. Sua gravidade mantém os planetas em órbita.",fact:"ESTRELA · CENTRO DO SISTEMA",color:"radial-gradient(circle at 35% 30%,#fffbd0,#ffd34a 34%,#ff8521 65%,#db3a0a)"},
 mercurio:{name:"Mercúrio",description:"Mercúrio é o planeta mais próximo do Sol e também o menor dos oito planetas.",fact:"PLANETA ROCHOSO · MAIS PRÓXIMO DO SOL",color:"radial-gradient(circle at 35% 30%,#ddd,#888 65%,#333)"},
 venus:{name:"Vênus",description:"Vênus é o segundo planeta a partir do Sol e possui uma atmosfera muito densa, rica em dióxido de carbono.",fact:"PLANETA ROCHOSO · ATMOSFERA DENSA",color:"radial-gradient(circle at 35% 30%,#fff0b2,#c68a45 70%,#70451f)"},
 terra:{name:"Terra",description:"A Terra é o nosso planeta. É o único mundo em que a vida foi confirmada até agora.",fact:"PLANETA ROCHOSO · NOSSA CASA",color:"radial-gradient(circle at 35% 30%,#8beaff 0 25%,#38a16d 26% 48%,#1357a5 52% 78%,#051a59)"},
 marte:{name:"Marte",description:"Marte é conhecido como planeta vermelho por causa dos minerais ricos em óxido de ferro em sua superfície.",fact:"PLANETA ROCHOSO · PLANETA VERMELHO",color:"radial-gradient(circle at 35% 30%,#ffc08b,#c64e32 70%,#61231d)"},
 jupiter:{name:"Júpiter",description:"Júpiter é o maior planeta do Sistema Solar. É um gigante gasoso com faixas de nuvens e uma grande tempestade chamada Grande Mancha Vermelha.",fact:"GIGANTE GASOSO · MAIOR PLANETA",color:"repeating-linear-gradient(0deg,#bd8058 0 8px,#f0d2a2 9px 16px,#9e5e42 17px 24px)"},
 saturno:{name:"Saturno",description:"Saturno é um gigante gasoso famoso por seu amplo sistema de anéis, formado principalmente por partículas de gelo e rocha.",fact:"GIGANTE GASOSO · SISTEMA DE ANÉIS",color:"radial-gradient(circle at 35% 30%,#fff0be,#c59a59 72%)"},
 urano:{name:"Urano",description:"Urano é um gigante de gelo com coloração azul-esverdeada. Seu eixo de rotação é extremamente inclinado.",fact:"GIGANTE DE GELO · EIXO INCLINADO",color:"radial-gradient(circle at 35% 30%,#c9ffff,#65cbd0 65%,#287b92)"},
 netuno:{name:"Netuno",description:"Netuno é um gigante de gelo azul, muito distante do Sol. Seus ventos estão entre os mais velozes do Sistema Solar.",fact:"GIGANTE DE GELO · PLANETA MAIS DISTANTE",color:"radial-gradient(circle at 35% 30%,#9abaff,#315fd1 65%,#142d83)"}
};
const sequence=["mercurio","venus","terra","marte","jupiter","saturno","urano","netuno"];
let current=-1, model=null, recognizer=null, audioContext=null, mediaStream=null, audioSource=null, processor=null, modelObjectUrl=null, isListening=false;

function normalize(t){return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim()}
function showPlanet(key){
 const p=planets[key];if(!p)return;current=sequence.indexOf(key);welcome.hidden=true;panel.classList.remove("hidden");
 titleEl.textContent=p.name;descEl.textContent=p.description;factEl.textContent=p.fact;planetArt.style.background=p.color;
 recognized.textContent="Exibindo "+p.name;document.querySelectorAll(".planet").forEach(el=>el.classList.toggle("selected",el.dataset.planet===key));
}
function showAll(){panel.classList.add("hidden");welcome.hidden=false;document.querySelectorAll(".planet").forEach(el=>el.classList.remove("selected"));current=-1;recognized.textContent="Visão geral do Sistema Solar"}
function nextPlanet(){current=(current+1)%sequence.length;showPlanet(sequence[current])}
function executeCommand(raw){
 const t=normalize(raw);recognized.textContent=raw;if(!t)return;
 if(t.includes("voltar")||t.includes("inicio")||t.includes("comecar de novo")){showAll();return}
 if(t.includes("modo de configuracao")||t.includes("sair da projecao")){document.body.classList.remove("projection-mode");recognized.textContent="Modo de configuração";return}
 if(t.includes("pausar")||t.includes("parar animacao")){stage.classList.add("paused");recognized.textContent="Animação pausada";return}
 if(t.includes("continuar")||t.includes("retomar")){stage.classList.remove("paused");recognized.textContent="Animação retomada";return}
 if(t.includes("proximo")||t.includes("seguinte")){nextPlanet();return}
 if(t.includes("sistema solar")||t.includes("todos os planetas")||t==="mostrar todos"){showAll();return}
 const aliases={mercurio:["mercurio"],venus:["venus"],terra:["terra"],marte:["marte"],jupiter:["jupiter"],saturno:["saturno"],urano:["urano"],netuno:["netuno"],sol:["sol","estrela central"]};
 for(const [key,words] of Object.entries(aliases)){if(words.some(w=>t.includes(w))){showPlanet(key);return}}
 recognized.textContent="Não reconheci. Tente “mostrar Terra” ou “próximo planeta”.";
}
document.querySelectorAll("[data-command]").forEach(b=>b.addEventListener("click",()=>executeCommand(b.dataset.command)));
$("#projection-toggle").addEventListener("click",()=>{document.body.classList.toggle("projection-mode");recognized.textContent=document.body.classList.contains("projection-mode")?"Modo projeção ativado":"Modo de configuração"});

async function waitForController(){
 if(!("serviceWorker" in navigator))throw new Error("O navegador não oferece armazenamento offline por Service Worker.");
 if(navigator.serviceWorker.controller)return;
 await navigator.serviceWorker.ready;
 if(navigator.serviceWorker.controller)return;
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error("Atualize a página para ativar o modo offline e tente novamente.")),12000);navigator.serviceWorker.addEventListener("controllerchange",()=>{clearTimeout(timer);resolve()},{once:true})});
}
async function prepareVoice(){
 prepareButton.disabled=true;prepareLabel.textContent="PREPARANDO…";
 try{
  if(!window.Vosk||typeof Vosk.createModel!=="function")throw new Error("A biblioteca Vosk não foi carregada. Verifique a conexão e recarregue a página.");
  await waitForController();
  help.textContent="Baixando o modelo de português (aprox. 32,5 MB). Esta etapa exige internet e será necessária apenas uma vez.";
  const response=await fetch(MODEL_PATH);
  if(!response.ok)throw new Error("Falha no download do modelo. HTTP "+response.status);
  const blob=await response.blob();
  const modelCache=await caches.open("holotech-model-pt-v1");
  const cachedModel=await modelCache.match(MODEL_PATH);
  if(!cachedModel)throw new Error("O modelo foi baixado, mas não ficou salvo para uso offline. Verifique o espaço livre do navegador e tente novamente.");
  prepareLabel.textContent="INICIALIZANDO MODELO…";
  modelObjectUrl=URL.createObjectURL(blob);
  model=await Vosk.createModel(modelObjectUrl);
  // Algumas builds do Vosk-Browser não expõem setLogLevel na instância retornada.
  // A configuração de logs é opcional e não deve impedir o reconhecimento de voz.
  if (typeof model.setLogLevel === "function") {
   model.setLogLevel(-1);
  }
  prepareLabel.textContent="VOZ OFFLINE PREPARADA";prepareButton.classList.add("ready");
  voiceButton.disabled=false;statusEl.textContent="MODELO OFFLINE PRONTO";
  help.textContent="Modelo carregado neste aparelho. Ative o microfone; o reconhecimento será processado localmente.";
  recognized.textContent="Reconhecimento offline pronto";
 }catch(e){
  console.error(e);prepareLabel.textContent="TENTAR NOVAMENTE · MODELO 32 MB";prepareButton.disabled=false;
  help.textContent=e.message||"Não foi possível preparar a voz offline.";statusEl.textContent="FALHA AO PREPARAR";
 }
}
async function startMicrophone(){
 if(!model)return;
 try{
  if(!navigator.mediaDevices?.getUserMedia)throw new Error("O microfone exige HTTPS e permissão do navegador.");
  voiceButton.disabled=true;voiceLabel.textContent="ABRINDO MICROFONE…";
  audioContext=new(window.AudioContext||window.webkitAudioContext)();await audioContext.resume();
  mediaStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,channelCount:1},video:false});
  recognizer=new model.KaldiRecognizer(audioContext.sampleRate);recognizer.setWords(true);
  recognizer.on("result",m=>{const t=m?.result?.text||"";if(t.trim())executeCommand(t)});
  recognizer.on("partialresult",m=>{const t=m?.result?.partial||"";if(t.trim())recognized.textContent="Ouvindo: "+t});
  processor=audioContext.createScriptProcessor(4096,1,1);
  processor.onaudioprocess=e=>{try{recognizer.acceptWaveform(e.inputBuffer);for(let c=0;c<e.outputBuffer.numberOfChannels;c++)e.outputBuffer.getChannelData(c).fill(0)}catch(err){console.warn("Falha ao processar áudio",err)}};
  audioSource=audioContext.createMediaStreamSource(mediaStream);audioSource.connect(processor);processor.connect(audioContext.destination);
  isListening=true;voiceButton.disabled=false;voiceButton.classList.add("listening");voiceLabel.textContent="PARAR MICROFONE";
  statusEl.textContent="VOZ OFFLINE ATIVA";help.textContent="Microfone ativo. Fale um comando curto. Nenhum áudio é enviado a um servidor.";recognized.textContent="Estou ouvindo…";
 }catch(e){console.error(e);help.textContent=e.message||"Não foi possível iniciar o microfone.";stopMicrophone();statusEl.textContent="MICROFONE INDISPONÍVEL"}
}
function stopMicrophone(){
 if(processor){processor.disconnect();processor.onaudioprocess=null;processor=null}
 if(audioSource){audioSource.disconnect();audioSource=null}
 if(mediaStream){mediaStream.getTracks().forEach(t=>t.stop());mediaStream=null}
 if(audioContext){audioContext.close().catch(()=>{});audioContext=null}
 if(recognizer){recognizer.remove();recognizer=null}
 isListening=false;voiceButton.classList.remove("listening");voiceButton.disabled=!model;voiceLabel.textContent="INICIAR MICROFONE OFFLINE";
 statusEl.textContent=model?"MODELO OFFLINE PRONTO":"SISTEMA PRONTO";
}
prepareButton.addEventListener("click",prepareVoice);
voiceButton.addEventListener("click",()=>{if(isListening){stopMicrophone();help.textContent="Microfone desligado. O modelo permanece preparado.";recognized.textContent="Reconhecimento pausado"}else startMicrophone()});
window.addEventListener("beforeunload",()=>{stopMicrophone();if(model)model.terminate();if(modelObjectUrl)URL.revokeObjectURL(modelObjectUrl)});
if("serviceWorker" in navigator){window.addEventListener("load",async()=>{try{await navigator.serviceWorker.register("./sw.js");await navigator.serviceWorker.ready;if(navigator.serviceWorker.controller)statusEl.textContent="APLICATIVO PRONTO"}catch(e){help.textContent="Falha ao ativar armazenamento offline: "+e.message}})}
