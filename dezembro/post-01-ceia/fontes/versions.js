const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
const R='/home/user/lugarcerto-midia/dezembro/post-01-ceia/';
const b64=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64');
const QR=fs.readFileSync('qr.js','utf8'), CH=fs.readFileSync('chars.js','utf8');
const FONTS=`<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Geist:wght@500;600;700&display=swap" rel="stylesheet">`;
const css=`*{box-sizing:border-box}body{margin:0;font-family:Geist}.ic{display:inline-flex;vertical-align:middle}`;
function story(src,{tag,cta}){ // 1080x1920 · Stories / TikTok modo foto
 return `<!doctype html><html><head><meta charset=utf-8>${FONTS}<style>${css}
 .c{width:1080px;height:1920px;background:#022c22;position:relative;overflow:hidden}
 .c:before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#065f46,transparent 70%)}
 .top{position:absolute;top:150px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:16px;color:#fff;font-weight:700;font-size:36px}
 .tag{position:absolute;top:212px;left:0;right:0;text-align:center;color:#F5B83D;font-family:'Bricolage Grotesque';font-weight:800;font-size:30px;letter-spacing:1px}
 img{position:absolute;left:54px;top:300px;width:972px;height:1215px;border-radius:36px;box-shadow:0 30px 60px -20px #000}
 .b{position:absolute;top:1550px;left:0;right:0;text-align:center;color:#fff}
 .b .l{display:inline-block;background:#F5B83D;color:#022c22;font-family:'Bricolage Grotesque';font-weight:800;font-size:40px;padding:14px 34px;border-radius:999px}
 .b .s{font-size:24px;color:#a7f3d0;margin-top:14px;font-weight:600}</style></head><body><div class=c>
 <div class=top><span class=ic id=ic></span>Lugar Certo</div><div class=tag>${tag}</div>
 <img src="${src}"><div class=b><div class=l>${cta}</div><div class=s>lugarcerto.tec.br/baixar · Android abre a Play Store; iPhone, o site</div></div>
 </div><script>${CH};document.getElementById('ic').innerHTML='<svg width=52 height=52>'+brandIcon(0,0,52)+'</svg>'</script></body></html>`;}
function pin(src,{title,sub}){ // 1000x1500 · Pinterest
 return `<!doctype html><html><head><meta charset=utf-8>${FONTS}<style>${css}
 .c{width:1000px;height:1500px;background:#FFF6E5;position:relative;overflow:hidden}
 .h{position:absolute;top:0;left:0;right:0;height:250px;background:#022c22;color:#fff;padding:34px 48px}
 .h .t{font-family:'Bricolage Grotesque';font-weight:800;font-size:58px;line-height:1.02}.h .t em{font-style:normal;color:#F5B83D}
 .h .s{font-size:26px;color:#a7f3d0;margin-top:12px;font-weight:600;display:flex;gap:12px;align-items:center}
 img{position:absolute;left:0;top:250px;width:1000px;height:1250px}
 .u{position:absolute;right:28px;top:1418px;background:#022c22;color:#fff;font-weight:700;font-size:26px;padding:12px 22px;border-radius:999px;display:flex;gap:10px;align-items:center}</style></head><body><div class=c>
 <div class=h><div class=t>${title}</div><div class=s><span class=ic id=ic></span> ${sub}</div></div><img src="${src}">
 </div><script>${CH};document.getElementById('ic').innerHTML='<svg width=34 height=34>'+brandIcon(0,0,34)+'</svg>'</script></body></html>`;}
(async()=>{
 const br=await chromium.launch();
 const out=(d)=>{fs.mkdirSync(d,{recursive:true});return d};
 async function shot(html,w,h,f){const pg=await br.newPage();await pg.setViewportSize({width:w,height:h});await pg.setContent(html,{waitUntil:'networkidle'});await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:f,type:f.endsWith('.jpg')?'jpeg':'png',quality:f.endsWith('.jpg')?94:undefined});await pg.close();}
 const S=out('v/stories'), P=out('v/pinterest');
 const img=b64(R+'imagem-passas-na-farofa.png');
 await shot(story(img,{tag:'NATAL 2026 · ENQUETE NO STORY',cta:'Toque no link e monte sua lista'}),1080,1920,S+'/imagem-passas-9x16.png');
 await shot(pin(img,{title:'Lista da ceia <em>compartilhada</em>: cada um vê tudo na hora',sub:'Lugar Certo · lugarcerto.tec.br'}),1000,1500,P+'/pin-passas-na-farofa.png');
 for(let i=1;i<=8;i++){ const s=b64(R+`carrossel-seu-juvenal/slide-${i}.png`);
  await shot(story(s,{tag:`PASSO A PASSO · ${i}/8`,cta:i==8?'Toque no link e comece grátis':'Lista da ceia no app'}),1080,1920,S+`/carrossel-${i}-9x16.png`);}
 await shot(pin(b64(R+'carrossel-seu-juvenal/slide-1.png'),{title:'Lista de compras da <em>ceia de Natal</em> no app, passo a passo',sub:'Lugar Certo · lugarcerto.tec.br'}),1000,1500,P+'/pin-ceia-passo-a-passo.png');
 await shot(pin(b64(R+'carrossel-seu-juvenal/slide-8.png'),{title:'Lista de compras <em>grátis</em> ou Premium: o que muda',sub:'Lugar Certo · lugarcerto.tec.br'}),1000,1500,P+'/pin-gratis-ou-premium.png');
 await br.close(); console.log('ok');
})();
