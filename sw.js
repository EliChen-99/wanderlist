"use strict";
const VERSION="wanderlist-pages-v2-swipe-quickadd";
const CACHE_KEY=VERSION+"-"+self.registration.scope;
const urls=["./","./index.html","./styles.css","./app.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener("install",event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE_KEY);await cache.addAll(urls.map(url=>new Request(url,{cache:"reload"})));await self.skipWaiting()})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith("wanderlist-pages-")&&key.endsWith(self.registration.scope)&&key!==CACHE_KEY)await caches.delete(key)}await self.clients.claim()})()));
self.addEventListener("fetch",event=>{
 const req=event.request,u=new URL(req.url);if(req.method!=="GET"||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 if(req.mode==="navigate"){event.respondWith((async()=>{const cache=await caches.open(CACHE_KEY);try{const result=await fetch(req,{signal:AbortSignal.timeout(2500)});if(result.ok)return result}catch{}return await cache.match(urls[1])||Response.error()})());return}
 if(urls.includes(u.href)){event.respondWith((async()=>{const cache=await caches.open(CACHE_KEY);return await cache.match(req)||fetch(req)})())}
});
