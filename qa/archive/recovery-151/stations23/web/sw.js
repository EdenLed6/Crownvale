const version='crownvale-0e2b0454879c',assets=["archive.js","art.js","atlas.css","atlas.js","audio.js","bestiary.js","biomes.js","buildings.js","chambers.js","cinzel-LICENSE.txt","cinzel.woff2","civic.js","domain-ui.js","dungeon.js","expanse.js","ferry.mp3","game.css","game.js","game.webmanifest","guide.js","hall.css","hall.js","hero.css","hero.js","horizon.js","hunt.js","icon.png","index.html","landmarks.js","legends.js","marches.js","metal.mp3","nunito-LICENSE.txt","nunito.woff2","panorama.js","progress.js","puzzles.css","puzzles.js","realm.css","realm.js","roaming.css","rules.js","sagas.css","sagas.js","small.png","splash.webp","THREE-LICENSE.txt","three.min.js","town.css","town.js","travel.css","travel.js","valley.mp3","vaults.js","wild.js","world.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('crownvale-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.open(version).then(c=>c.match(e.request.mode==='navigate'?'index.html':e.request)).then(hit=>hit||fetch(e.request)));
});
