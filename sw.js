const CACHE="ampulheta-zen-v3-audio";
const FILES=["./", "./index.html", "./style.css?v=3", "./game.js?v=3", "./manifest.webmanifest", "./assets/azul.png", "./assets/brilho.png", "./assets/cavalo.png", "./assets/concha.png", "./assets/cosmico.webp", "./assets/cristal.png", "./assets/cristal_rosa.png", "./assets/estrela.png", "./assets/flor.png", "./assets/flor_lilas.png", "./assets/folha.png", "./assets/galaxia.png", "./assets/icon-192.png", "./assets/icon-512.png", "./assets/iridescente.png", "./assets/lotus.png", "./assets/medusa.png", "./assets/medusa_rosa.png", "./assets/oceano.webp", "./assets/perola.png", "./assets/sakura.webp", "./assets/turquesa.png", "./assets/violeta.png", "./assets/ocean-waves-v3.mp3"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ampulheta-zen-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Media elements may request byte ranges. Serve them from the cached recording.
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(req.mode==='navigate'){try{const live=await fetch(req);if(live.ok)return live;}catch{}return (await cache.match('./index.html'))||Response.error();}
    const cached=await cache.match(req);
    if(cached){
      const range=req.headers.get('range');
      if(range&&url.pathname.endsWith('/assets/ocean-waves-v3.mp3')){
        const bytes=await cached.arrayBuffer(),total=bytes.byteLength;
        const m=/^bytes=(\d*)-(\d*)$/.exec(range);
        let start=0,end=total-1;
        if(!m||(!m[1]&&!m[2]))return new Response(null,{status:416,headers:{'Content-Range':`bytes */${total}`}});
        if(!m[1])start=Math.max(0,total-Number(m[2]));
        else{start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]));}
        if(start>=total||start>end)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${total}`}});
        return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${total}`,'Content-Length':String(end-start+1)}});
      }
      return cached;
    }
    try{return await fetch(req);}catch{return req.mode==='navigate'?(await caches.match('./index.html')||Response.error()):Response.error();}
  })());
});
