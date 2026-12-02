const { chromium } = require('playwright'); const fs=require('fs');
const bg='data:image/png;base64,'+fs.readFileSync('bgcapa.png').toString('base64');
const CH=fs.readFileSync('chars.js','utf8');
const html=`<!doctype html><html><head><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Geist:wght@600;700&display=swap" rel="stylesheet"><style>
body{margin:0}.c{width:1080px;height:1920px;position:relative;background:url(${bg});font-family:Geist}
.band{position:absolute;left:0;right:0;top:1150px;height:470px;background:linear-gradient(transparent,#022c22 22%)}
.t{position:absolute;left:60px;right:60px;top:1250px;text-align:center;font-family:'Bricolage Grotesque';font-weight:800;font-size:96px;line-height:1;color:#fff}
.t em{font-style:normal;background:#F5B83D;color:#022c22;padding:0 16px;border-radius:18px}
.b{position:absolute;top:1500px;left:0;right:0;display:flex;justify-content:center;gap:14px;align-items:center;color:#a7f3d0;font-weight:700;font-size:34px}
</style></head><body><div class=c><div class=band></div><div class=t>Este ano a Val<br><em>tem plano.</em></div><div class=b><span id=ic></span>Lugar Certo · Natal 2026</div></div>
<script>${CH};document.getElementById('ic').innerHTML='<svg width=48 height=48>'+brandIcon(0,0,48)+'</svg>'</script></body></html>`;
(async()=>{const br=await chromium.launch();const pg=await br.newPage();await pg.setViewportSize({width:1080,height:1920});await pg.setContent(html,{waitUntil:'networkidle'});await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:'capa.jpg',type:'jpeg',quality:94});await br.close();})();
