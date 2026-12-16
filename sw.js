var C='sci3t1-v14';
var F=["./", "./index.html", "./data.js", "./img0.js", "./img1.js", "./img2.js", "./img3.js", "./img4.js", "./img5.js", "./img6.js", "./img7.js", "./img8.js", "./img9.js", "./img10.js", "./img11.js", "./img12.js", "./img13.js", "./img14.js", "./img15.js", "./img16.js", "./img17.js"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(function(r){
    return r||fetch(e.request).then(function(res){
      var cp=res.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return res;
    }).catch(function(){return caches.match('./index.html')});
  }));
});
