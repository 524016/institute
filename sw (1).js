self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(clients.claim())});
self.addEventListener('fetch',function(e){if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(function(){return new Response('<meta charset=utf-8><body dir=rtl style="font-family:sans-serif;padding:2em">لا يوجد اتصال بالإنترنت.</body>',{headers:{'Content-Type':'text/html; charset=utf-8'}})}))}});
