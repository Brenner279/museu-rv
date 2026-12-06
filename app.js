const $ = (selector) => document.querySelector(selector);
const stage = $("#stage");
const statusEl = $("#app-status");
const voiceButton = $("#voice-button");
const voiceLabel = $("#voice-button-label");
const recognized = $("#recognized-text");
const help = $("#voice-help");
const panel = $("#planet-panel");
const welcome = $("#welcome");
const solarSystem = $("#solar-system");
const titleEl = $("#planet-title");
const descEl = $("#planet-description");
const factEl = $("#planet-fact");
const planetArt = $("#planet-art");

const planets = {
  sol: {name:"Sol", description:"O Sol é a estrela central do Sistema Solar. Sua gravidade mantém os planetas em órbita.", fact:"ESTRELA · CENTRO DO SISTEMA", color:"radial-gradient(circle at 35% 30%,#fffbd0,#ffd34a 34%,#ff8521 65%,#db3a0a)"},
  mercurio: {name:"Mercúrio", description:"Mercúrio é o planeta mais próximo do Sol e também o menor dos oito planetas.", fact:"PLANETA ROCHOSO · MAIS PRÓXIMO DO SOL", color:"radial-gradient(circle at 35% 30%,#ddd,#888 65%,#333)"},
  venus: {name:"Vênus", description:"Vênus é o segundo planeta a partir do Sol e possui uma atmosfera muito densa, rica em dióxido de carbono.", fact:"PLANETA ROCHOSO · ATMOSFERA DENSA", color:"radial-gradient(circle at 35% 30%,#fff0b2,#c68a45 70%,#70451f)"},
  terra: {name:"Terra", description:"A Terra é o nosso planeta. É o único mundo em que a vida foi confirmada até agora.", fact:"PLANETA ROCHOSO · NOSSA CASA", color:"radial-gradient(circle at 35% 30%,#8beaff 0 25%,#38a16d 26% 48%,#1357a5 52% 78%,#051a59)"},
  marte: {name:"Marte", description:"Marte é conhecido como planeta vermelho por causa dos minerais ricos em óxido de ferro em sua superfície.", fact:"PLANETA ROCHOSO · PLANETA VERMELHO", color:"radial-gradient(circle at 35% 30%,#ffc08b,#c64e32 70%,#61231d)"},
  jupiter: {name:"Júpiter", description:"Júpiter é o maior planeta do Sistema Solar. É um gigante gasoso com faixas de nuvens e uma grande tempestade chamada Grande Mancha Vermelha.", fact:"GIGANTE GASOSO · MAIOR PLANETA", color:"repeating-linear-gradient(0deg,#bd8058 0 8px,#f0d2a2 9px 16px,#9e5e42 17px 24px)"},
  saturno: {name:"Saturno", description:"Saturno é um gigante gasoso famoso por seu amplo sistema de anéis, formado principalmente por partículas de gelo e rocha.", fact:"GIGANTE GASOSO · SISTEMA DE ANÉIS", color:"radial-gradient(circle at 35% 30%,#fff0be,#c59a59 72%)"},
  urano: {name:"Urano", description:"Urano é um gigante de gelo com coloração azul-esverdeada. Seu eixo de rotação é extremamente inclinado.", fact:"GIGANTE DE GELO · EIXO INCLINADO", color:"radial-gradient(circle at 35% 30%,#c9ffff,#65cbd0 65%,#287b92)"},
  netuno: {name:"Netuno", description:"Netuno é um gigante de gelo azul, muito distante do Sol. Seus ventos estão entre os mais velozes do Sistema Solar.", fact:"GIGANTE DE GELO · PLANETA MAIS DISTANTE", color:"radial-gradient(circle at 35% 30%,#9abaff,#315fd1 65%,#142d83)"}
};
const sequence = ["mercurio","venus","terra","marte","jupiter","saturno","urano","netuno"];
let current = -1;
let recognition = null;
let listening = false;

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
}
function showPlanet(key) {
  const p = planets[key];
  if (!p) return;
  current = sequence.indexOf(key);
  welcome.hidden = true;
  panel.classList.remove("hidden");
  titleEl.textContent = p.name;
  descEl.textContent = p.description;
  factEl.textContent = p.fact;
  planetArt.style.background = p.color;
  recognized.textContent = "Exibindo " + p.name;
  document.querySelectorAll(".planet").forEach(el => el.classList.toggle("selected", el.dataset.planet === key));
}
function showAll() {
  panel.classList.add("hidden");
  welcome.hidden = false;
  document.querySelectorAll(".planet").forEach(el => el.classList.remove("selected"));
  current = -1;
  recognized.textContent = "Visão geral do Sistema Solar";
}
function nextPlanet() {
  current = (current + 1) % sequence.length;
  showPlanet(sequence[current]);
}
function executeCommand(raw) {
  const text = normalize(raw);
  recognized.textContent = raw;
  if (!text) return;
  if (text.includes("modo de configuracao") || text.includes("sair da projecao") || text.includes("fechar modo projecao")) { document.body.classList.remove("projection-mode"); recognized.textContent = "Modo de configuração"; return; }
  if (text.includes("voltar") || text.includes("inicio") || text.includes("comecar de novo")) { showAll(); return; }
  if (text.includes("pausar") || text.includes("parar animacao")) { stage.classList.add("paused"); recognized.textContent = "Animação pausada"; return; }
  if (text.includes("continuar") || text.includes("retomar") || text.includes("voltar animacao")) { stage.classList.remove("paused"); recognized.textContent = "Animação retomada"; return; }
  if (text.includes("proximo") || text.includes("seguinte")) { nextPlanet(); return; }
  if (text.includes("sistema solar") || text.includes("todos os planetas") || text === "mostrar todos") { showAll(); return; }
  const aliases = {mercurio:["mercurio"],venus:["venus"],terra:["terra"],marte:["marte"],jupiter:["jupiter"],saturno:["saturno"],urano:["urano"],netuno:["netuno"],sol:["sol","estrela central"]};
  for (const [key, words] of Object.entries(aliases)) {
    if (words.some(word => text.includes(word))) { showPlanet(key); return; }
  }
  recognized.textContent = "Não reconheci. Tente “mostrar Terra” ou “próximo planeta”.";
}
document.querySelectorAll("[data-command]").forEach(button => button.addEventListener("click", () => executeCommand(button.dataset.command)));
$("#projection-toggle").addEventListener("click", () => {
  document.body.classList.toggle("projection-mode");
  recognized.textContent = document.body.classList.contains("projection-mode") ? "Modo projeção ativado" : "Modo de configuração";
});
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "pt-BR";
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.onstart = () => {
    listening = true;
    voiceButton.classList.add("listening");
    voiceLabel.textContent = "OUVINDO… TOQUE PARA PARAR";
    statusEl.textContent = "MICROFONE ATIVO";
    help.textContent = "Estou ouvindo. Diga, por exemplo, “mostrar Saturno” ou “próximo planeta”.";
  };
  recognition.onresult = event => {
    let finalText = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      recognized.textContent = transcript;
      if (event.results[i].isFinal) finalText += transcript + " ";
    }
    if (finalText.trim()) executeCommand(finalText.trim());
  };
  recognition.onerror = event => {
    help.textContent = "O reconhecimento informou: " + event.error + ". Verifique a permissão do microfone e o serviço de voz do Android.";
  };
  recognition.onend = () => {
    listening = false;
    voiceButton.classList.remove("listening");
    voiceLabel.textContent = "ATIVAR COMANDO DE VOZ";
    statusEl.textContent = "SISTEMA PRONTO";
  };
  voiceButton.addEventListener("click", async () => {
    try {
      if (listening) recognition.stop();
      else recognition.start();
    } catch (error) {
      help.textContent = "Não foi possível iniciar o microfone. Aguarde e tente novamente.";
    }
  });
} else {
  voiceButton.disabled = true;
  voiceLabel.textContent = "VOZ NÃO DISPONÍVEL";
  help.textContent = "Este navegador não oferece reconhecimento de voz. Os controles de teste continuam disponíveis.";
}
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
