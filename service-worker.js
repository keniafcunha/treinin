/* Troque o número da versão sempre que atualizar os arquivos do app */
const CACHE="meu-treino-v51";
const ASSETS=["./","index.html","style.css","js/01-dados.js","js/02-base.js","js/03-semana-cardio.js","js/04-inicio.js","js/05-treinos-filtros.js","js/06-historico.js","js/07-progresso.js","js/08-agua.js","js/09-peso.js","js/10-sessao.js","js/11-filtros-ficha.js","js/12-backup.js","js/13-cronometro.js","js/14-medidas.js","js/15-nuvem.js","js/16-snapshots.js","js/17-init.js","manifest.json","icon-192.png","icon-512.png"];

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

/* Rede primeiro (sempre pega a versão nova); cache só se estiver sem internet */
self.addEventListener("fetch",e=>{
    const req=e.request;
    if(req.method!=="GET"||new URL(req.url).origin!==location.origin)return;

    e.respondWith(
        fetch(req,{cache:"no-cache"}).then(res=>{
            const copy=res.clone();
            caches.open(CACHE).then(c=>c.put(req,copy));
            return res;
        }).catch(()=>caches.match(req).then(r=>r||caches.match("index.html")))
    );
});

self.addEventListener("notificationclick",e=>{
    e.notification.close();
    e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow("./")));
});
