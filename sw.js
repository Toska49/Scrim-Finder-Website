// Minimal service worker: makes the site installable. Always prefers the network so updates show right away.
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(function(r){
    if(r.ok&&e.request.mode==="navigate"){var c=r.clone();caches.open("sf1").then(function(ch){ch.put("./",c)})}
    return r;
  }).catch(function(){return caches.match(e.request).then(function(m){return m||caches.match("./")})}));
});
