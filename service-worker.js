/* Troque o número da versão sempre que atualizar os arquivos do app */
const CACHE="meu-treino-v23";
const ASSETS=["./","index.html","style.css","script.js","workout-plan-update.js","workout-plan-lock.js","manifest.json","icon-192.png","icon-512.png"];

async function addPlanUpdater(response){
    if(!response||!response.headers.get("content-type")?.includes("text/html"))return response;
    let html=await response.text();
    if(!html.includes("workout-plan-update.js"))html=html.replace(/<\/body>/i,'<script src="workout-plan-update.js?v=1"></script></body>');
    if(!html.includes("workout-plan-lock.js"))html=html.replace(/<\/body>/i,'<script src="workout-plan-lock.js?v=1"></script></body>');
    return new Response(html,{status:response.status,statusText:response.statusText,headers:response.headers});
}

self.addEventListener("install",e=>{
    self.skipWaiting();
    e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).catch(()=>{}));
});

self.addEventListener("activate",e=>{
    e.waitUntil(
        caches.keys()
            .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
            .then(()=>self.clients.claim())
    );
});

/* Rede primeiro; aplica o complemento da ficha ao HTML e usa cache sem internet. */
self.addEventListener("fetch",e=>{
    const req=e.request;
    if(req.method!=="GET"||new URL(req.url).origin!==location.origin)return;

    e.respondWith(
        fetch(req,{cache:"no-cache"}).then(async res=>{
            const out=req.destination==="document"?await addPlanUpdater(res):res;
            caches.open(CACHE).then(c=>c.put(req,out.clone()));
            return out;
        }).catch(async()=>{
            const cached=await caches.match(req)||await caches.match("index.html");
            return req.destination==="document"?addPlanUpdater(cached):cached;
        })
    );
});

self.addEventListener("notificationclick",e=>{
    e.notification.close();
    e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow("./")));
});
