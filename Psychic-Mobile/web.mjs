import fs from 'node:fs'
import {createHash} from 'node:crypto'
fs.mkdirSync("web",{recursive:true})
const html=fs.readFileSync("game/dist/index.html","utf8").replace("</head>",'<link rel="manifest" href="./manifest.webmanifest"><link rel="apple-touch-icon" href="./icon.png"></head>').replace("</body>",'<script>if("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js")</script></body>')
fs.writeFileSync("web/index.html",html)
fs.copyFileSync("icon.png","web/icon.png")
fs.writeFileSync("web/manifest.webmanifest",JSON.stringify({name:"Psychic",short_name:"Psychic",start_url:"./index.html",display:"standalone",background_color:"#080e12",theme_color:"#080e12",icons:[{src:"icon.png",sizes:"1024x1024",type:"image/png"},{src:"icon192.png",sizes:"192x192",type:"image/png"},{src:"icon512.png",sizes:"512x512",type:"image/png"}]}))
const id=createHash("sha256").update(html).digest("hex").slice(0,12)
fs.writeFileSync("web/sw.js",`
const name='psychic-'+self.registration.scope+'-${id}'
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./index.html','./icon.png','./icon192.png','./icon512.png','./manifest.webmanifest']))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('psychic-'+self.registration.scope+'-')&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(name).then(async c=>(await c.match(e.request.mode==='navigate'?'./index.html':e.request))||fetch(e.request)))})
`)
