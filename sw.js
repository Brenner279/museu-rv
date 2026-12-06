const CACHE_NAME="holotech-voice-v4";
const MODEL_CACHE="holotech-model-pt-v1";
const APP_FILES=["./","./index.html","./style.css","./app.js","./manifest.webmanifest","./icon.svg"];
const VOSK_URL="https://cdn.jsdelivr.net/npm/vosk-browser@0.0.5/dist/vosk.js";
const MODEL_PATH=new URL("./models/vosk-model-small-pt-0.3.tar.gz",self.registration.scope).href;
const MODEL_SOURCE="https://raw.githubusercontent.com/lichess-org/vosk-browser/master/examples/react/public/models/vosk-model-small-pt-0.3.tar.gz";
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE_NAME);
 await cache.addAll(APP_FILES);
 try{const response=await fetch(VOSK_URL,{mode:"cors"});if(response.ok)await cache.put(VOSK_URL,response.clone())}catch(e){console.warn("Biblioteca Vosk será carregada quando houver conexão",e)}
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith("holotech-")&&k!==CACHE_NAME&&k!==MODEL_CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const url=new URL(event.request.url);
 if(url.href===MODEL_PATH){
  event.respondWith((async()=>{
   const cache=await caches.open(MODEL_CACHE);
   const saved=await cache.match(event.request);
   if(saved)return saved;
   const response=await fetch(MODEL_SOURCE,{mode:"cors"});
   if(!response.ok)throw new Error("Download do modelo Vosk falhou: HTTP "+response.status);
   try{await cache.put(event.request,response.clone())}catch(e){console.warn("Não foi possível guardar o modelo para uso offline",e)}
   return response;
  })());return;
 }
 if(url.href===VOSK_URL){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE_NAME);
   const saved=await cache.match(VOSK_URL);
   if(saved)return saved;
   const response=await fetch(event.request);
   if(response.ok)try{await cache.put(VOSK_URL,response.clone())}catch(e){}
   return response;
  })());return;
 }
 if(url.origin===self.location.origin){
  event.respondWith(caches.match(event.request).then(saved=>saved||fetch(event.request).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy))}
   return response;
  }).catch(()=>caches.match("./index.html"))));
 }
});
