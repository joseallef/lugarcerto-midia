const { chromium } = require('playwright');
(async()=>{
  const FPS=30, DUR=24, W=4; const total=FPS*DUR;
  const b=await chromium.launch();
  await Promise.all([...Array(W)].map(async(_,w)=>{
    const p=await b.newPage({viewport:{width:1080,height:1920}});
    await p.goto('file://'+require('path').resolve('video.html')); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(500);
    for(let i=w;i<total;i+=W){ await p.evaluate(t=>render(t),i/FPS); await p.screenshot({path:`frames/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:94}); }
  }));
  await b.close();
})();
