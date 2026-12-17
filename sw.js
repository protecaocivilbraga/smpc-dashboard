/* O painel mudou para https://ccom-braga.github.io. Este service worker só apaga a cache antiga e desliga-se. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ccom-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll({type:'window'})).then(c=>Promise.all(c.filter(x=>!/antigo\.html/.test(x.url)).map(x=>x.navigate(x.url).catch(()=>{})))))});
