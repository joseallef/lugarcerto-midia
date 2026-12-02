// Personagens da temporada de festas — Lugar Certo (dezembro)
// Cada função devolve uma string SVG <g> desenhada com origem no pescoço (0,0).
// Cabeça centrada em (0,-150). Corpo até ~y=320, pernas até ~y=560.

const PAL = {
  emerald900:'#022c22', emerald800:'#064e3b', emerald700:'#065f46', primary:'#047857', brand:'#059669', mint:'#d1fae5',
  cream:'#FFF6E5', gold:'#F5B83D', goldDeep:'#D9931A', red:'#E5484D', redDeep:'#B4232A', ink:'#0f172a', white:'#ffffff'
};

function shade(hex, amt){ // amt -1..1
  let c = hex.replace('#',''); if(c.length===3) c=c.split('').map(x=>x+x).join('');
  const n=parseInt(c,16); let r=n>>16, g=(n>>8)&255, b=n&255;
  const f=(v)=>Math.max(0,Math.min(255, Math.round(amt<0? v*(1+amt) : v+(255-v)*amt)));
  return '#'+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,'0')).join('');
}

// ---------- rosto ----------
function face(o){
  const R=o.R||112, s=o.skin, d=shade(s,-0.22);
  const eyes = o.eyes||'open', mouth=o.mouth||'smile';
  const eyL = o.eyeL==null?1:o.eyeL, eyR=o.eyeR==null?1:o.eyeR;
  const look = o.look||[0,0];
  const brow = o.brow||0; // + = bravo, - = preocupado/surpreso
  const browY = o.browY||0;
  let g='';
  // orelhas
  g+=`<circle cx="${-R*0.96}" cy="12" r="24" fill="${d}"/><circle cx="${R*0.96}" cy="12" r="24" fill="${d}"/>`;
  g+=`<circle cx="${-R*0.96}" cy="12" r="12" fill="${shade(s,-0.35)}" opacity=".5"/><circle cx="${R*0.96}" cy="12" r="12" fill="${shade(s,-0.35)}" opacity=".5"/>`;
  // cabeça
  g+=`<ellipse cx="0" cy="0" rx="${R}" ry="${R*1.04}" fill="${s}"/>`;
  g+=`<ellipse cx="0" cy="${R*0.55}" rx="${R*0.86}" ry="${R*0.5}" fill="${d}" opacity=".18"/>`;
  g+=`<ellipse cx="${-R*0.35}" cy="${-R*0.55}" rx="${R*0.32}" ry="${R*0.16}" fill="#fff" opacity=".10"/>`;
  // bochechas
  g+=`<ellipse cx="-64" cy="34" rx="20" ry="12" fill="#ff7a7a" opacity="${o.blush==null?.28:o.blush}"/><ellipse cx="64" cy="34" rx="20" ry="12" fill="#ff7a7a" opacity="${o.blush==null?.28:o.blush}"/>`;
  if(o.freckles){ for(const [x,y] of [[-70,22],[-58,30],[-76,34],[-62,16],[70,22],[58,30],[76,34],[62,16],[-8,24],[8,26]]) g+=`<circle cx="${x}" cy="${y}" r="2.6" fill="${shade(s,-0.4)}" opacity=".7"/>`; }
  // olhos
  const eye=(x,sc,side)=>{
    if(eyes==='happy') return `<path d="M${x-18} ${4} Q${x} ${-18} ${x+18} ${4}" stroke="${PAL.ink}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    if(eyes==='closed') return `<path d="M${x-18} ${-2} Q${x} ${12} ${x+18} ${-2}" stroke="${PAL.ink}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    const wide = eyes==='wide';
    const ry=(wide?30:24)*sc, rx=wide?23:20, pr=wide?8:11;
    if(ry<4) return `<path d="M${x-18} 0 L${x+18} 0" stroke="${PAL.ink}" stroke-width="7" stroke-linecap="round"/>`;
    const px=x+look[0]*7, py=look[1]*7;
    return `<g><ellipse cx="${x}" cy="0" rx="${rx}" ry="${ry}" fill="#fff"/>`+
      `<clipPath id="ec${side}${o.id||''}"><ellipse cx="${x}" cy="0" rx="${rx}" ry="${ry}"/></clipPath>`+
      `<g clip-path="url(#ec${side}${o.id||''})"><circle cx="${px}" cy="${py+2}" r="${pr}" fill="${o.iris||'#2a1a10'}"/><circle cx="${px}" cy="${py+2}" r="${pr*0.55}" fill="${PAL.ink}"/><circle cx="${px+4}" cy="${py-3}" r="${pr*0.36}" fill="#fff"/></g>`+
      `<ellipse cx="${x}" cy="0" rx="${rx}" ry="${ry}" fill="none" stroke="${shade(s,-0.45)}" stroke-width="2.5" opacity=".5"/></g>`;
  };
  g+=eye(-40,eyL,'L')+eye(40,eyR,'R');
  // sobrancelhas
  const bc=o.browColor||'#2a1a10', bw=o.browW||9;
  g+=`<path d="M-62 ${-40+browY-brow*4} Q-42 ${-52+browY} -20 ${-42+browY+brow*8}" stroke="${bc}" stroke-width="${bw}" fill="none" stroke-linecap="round"/>`;
  g+=`<path d="M62 ${-40+browY-brow*4} Q42 ${-52+browY} 20 ${-42+browY+brow*8}" stroke="${bc}" stroke-width="${bw}" fill="none" stroke-linecap="round"/>`;
  // nariz
  g+=`<path d="M-6 14 Q0 28 10 22" stroke="${shade(s,-0.38)}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  // boca
  const my=52;
  const mo=o.mouthOpen==null?0:o.mouthOpen;
  if(mouth==='smile') g+=`<path d="M-28 ${my-4} Q0 ${my+22} 28 ${my-4}" stroke="${PAL.ink}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  else if(mouth==='flat') g+=`<path d="M-20 ${my+4} L20 ${my+2}" stroke="${PAL.ink}" stroke-width="7" stroke-linecap="round"/>`;
  else if(mouth==='worry') g+=`<path d="M-24 ${my+8} Q-12 ${my} 0 ${my+6} Q12 ${my+12} 24 ${my+4}" stroke="${PAL.ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  else if(mouth==='o') g+=`<ellipse cx="0" cy="${my+6}" rx="${12+mo*6}" ry="${15+mo*10}" fill="#5a1414"/>`;
  else if(mouth==='grin') g+=`<path d="M-36 ${my-8} Q0 ${my+34} 36 ${my-8} Z" fill="#5a1414"/><path d="M-32 ${my-6} L32 ${my-6} L28 ${my+4} L-28 ${my+4} Z" fill="#fff"/><ellipse cx="0" cy="${my+16}" rx="14" ry="6" fill="#e06a6a"/>`;
  else if(mouth==='open'||mouth==='talk'){ const h=10+ (mouth==='talk'? mo*22 : 22); g+=`<path d="M-26 ${my-4} Q0 ${my-8} 26 ${my-4} Q22 ${my+h} 0 ${my+h+4} Q-22 ${my+h} -26 ${my-4} Z" fill="#5a1414"/><ellipse cx="0" cy="${my+h-2}" rx="12" ry="${Math.max(2,h*0.22)}" fill="#e06a6a"/>`; }
  else if(mouth==='shout') g+=`<path d="M-40 ${my-10} Q0 ${my-18} 40 ${my-10} L30 ${my+46} Q0 ${my+56} -30 ${my+46} Z" fill="#5a1414"/><path d="M-36 ${my-10} L36 ${my-10} L34 ${my-2} L-34 ${my-2} Z" fill="#fff"/><ellipse cx="0" cy="${my+40}" rx="18" ry="8" fill="#e06a6a"/>`;
  return g;
}

// braço em 2 segmentos. a1/a2 em graus (0 = para baixo, positivo = para fora/frente do lado)
function arm(sx, sy, a1, a2, side, sleeve, skin, opt={}){
  const L1=opt.L1||120, L2=opt.L2||110, W=opt.W||40;
  const r=(a)=>a*Math.PI/180;
  const s=side; // -1 esquerda, +1 direita
  const ex=sx+Math.sin(r(a1))*L1*s, ey=sy+Math.cos(r(a1))*L1;
  const hx=ex+Math.sin(r(a1+a2))*L2*s, hy=ey+Math.cos(r(a1+a2))*L2;
  const lowerColor = opt.shortSleeve? skin : sleeve;
  let g=`<path d="M${sx} ${sy} L${ex} ${ey}" stroke="${sleeve}" stroke-width="${W}" stroke-linecap="round"/>`;
  g+=`<path d="M${ex} ${ey} L${hx} ${hy}" stroke="${lowerColor}" stroke-width="${W-4}" stroke-linecap="round"/>`;
  g+=`<circle cx="${hx}" cy="${hy}" r="${W*0.55}" fill="${skin}"/>`;
  return {svg:g, hand:[hx,hy], elbow:[ex,ey]};
}

function legs(pants, shoe, sep=46, kick=0){
  let g='';
  for(const s of [-1,1]){
    const k = s===1? kick:0;
    g+=`<path d="M${s*sep} 300 L${s*sep+k*0.4} 520" stroke="${pants}" stroke-width="64" stroke-linecap="round"/>`;
    g+=`<ellipse cx="${s*sep+k*0.4+s*14}" cy="548" rx="50" ry="22" fill="${shoe}"/>`;
  }
  return g;
}

function torso(color, opts={}){
  const w=opts.w||128, h=opts.h||310;
  return `<path d="M${-w*0.78} 10 Q0 -14 ${w*0.78} 10 Q${w} 40 ${w} 140 L${w*0.92} ${h} Q0 ${h+26} ${-w*0.92} ${h} L${-w} 140 Q${-w} 40 ${-w*0.78} 10 Z" fill="${color}"/>`;
}

// ---------------- VAL ----------------
// opts: eyes, mouth, mouthOpen, brow, eyeL, eyeR, armL:[a1,a2], armR:[a1,a2], phone(bool), shades(0..1 visible), shadesY, look, sweat, legsOn, kick
function val(o={}){
  const skin='#7b4a2c', hair='#1d1311';
  let g='';
  if(o.legsOn!==false) g+=legs('#2b3a55','#E5484D',46,o.kick||0);
  // braço de trás
  const aL=arm(-112,40,(o.armL||[18,8])[0],(o.armL||[18,8])[1],-1,'#E5484D',skin,{shortSleeve:true});
  const aR=arm(112,40,(o.armR||[18,8])[0],(o.armR||[18,8])[1],1,'#E5484D',skin,{shortSleeve:true});
  g+=torso('#E5484D');
  // avental
  g+=`<path d="M-80 70 Q0 56 80 70 L92 312 Q0 334 -92 312 Z" fill="#059669"/>`;
  g+=`<path d="M-80 70 L-58 -4 M80 70 L58 -4" stroke="#059669" stroke-width="12" stroke-linecap="round"/>`;
  g+=`<rect x="-50" y="190" width="100" height="62" rx="14" fill="#047857"/>`;
  g+=`<rect x="-54" y="92" width="108" height="44" rx="10" fill="#fff"/><text x="0" y="124" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="30" fill="#065f46">VAL</text>`;
  g+=aL.svg+aR.svg;
  // pescoço
  g+=`<rect x="-26" y="-34" width="52" height="46" rx="18" fill="${shade(skin,-0.12)}"/>`;
  // cabeça
  g+=`<g transform="translate(0,-150) rotate(${o.tilt||0})">`;
  // coque afro
  g+=`<circle cx="0" cy="-138" r="78" fill="${hair}"/><circle cx="-30" cy="-160" r="26" fill="#2c1d19"/><circle cx="26" cy="-118" r="20" fill="#2c1d19" opacity=".7"/>`;
  g+=face({R:112,skin,eyes:o.eyes,mouth:o.mouth,mouthOpen:o.mouthOpen,brow:o.brow,browY:o.browY,eyeL:o.eyeL,eyeR:o.eyeR,look:o.look,id:'val'+(o.id||''),browColor:hair});
  // linha do cabelo
  g+=`<path d="M-112 -10 Q-118 -96 -40 -112 Q0 -118 40 -112 Q118 -96 112 -10 Q96 -70 40 -84 Q0 -90 -40 -84 Q-96 -70 -112 -10 Z" fill="${hair}"/>`;
  // laço vermelho + estrela
  g+=`<path d="M0 -92 L-46 -118 L-40 -70 Z M0 -92 L46 -118 L40 -70 Z" fill="#E5484D" stroke="#B4232A" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="-92" r="13" fill="#B4232A"/>`;
  g+=`<path d="M46 -196 l8 16 18 3 -13 12 3 18 -16 -9 -16 9 3 -18 -13 -12 18 -3z" fill="#F5B83D"/>`;
  // brincos
  g+=`<circle cx="-110" cy="46" r="17" fill="none" stroke="#F5B83D" stroke-width="6"/><circle cx="110" cy="46" r="17" fill="none" stroke="#F5B83D" stroke-width="6"/>`;
  if(o.sweat) g+=`<path d="M92 -60 q14 26 0 34 q-14 -8 0 -34z" fill="#9ad8ff" opacity="${o.sweat}"/>`;
  if(o.shades){
    const y=(o.shadesY||0);
    g+=`<g transform="translate(0,${y})" opacity="${o.shades}"><path d="M-82 -18 L82 -18 L78 -6 L72 20 Q60 34 38 32 Q14 30 10 6 L-10 6 Q-14 30 -38 32 Q-60 34 -72 20 L-78 -6 Z" fill="#0b0f19"/>`+
      `<path d="M-64 -10 L-50 -10 L-62 14 Z M40 -10 L54 -10 L42 14 Z" fill="#fff" opacity=".45"/></g>`;
  }
  g+=`</g>`;
  if(o.phone){ const [hx,hy]=aR.hand; g+=`<g transform="translate(${hx-30},${hy-92}) rotate(${o.phoneRot||-8})"><rect width="64" height="118" rx="12" fill="#111827"/><rect x="6" y="8" width="52" height="100" rx="6" fill="${o.phoneGlow||'#34d399'}"/></g><circle cx="${hx}" cy="${hy}" r="22" fill="${skin}"/>`; }
  return g;
}

// ---------------- MARINA ----------------
function marina(o={}){
  const skin='#b47648', hair='#2b1a12';
  let g='';
  // cabelo de trás (cachos longos)
  for(const [x,y,r] of [[-120,-90,62],[120,-90,62],[-132,-10,56],[132,-10,56],[-118,70,50],[118,70,50],[-96,128,40],[96,128,40]]) g+=`<circle cx="${x}" cy="${y-150+150}" r="${r}" fill="${hair}"/>`;
  if(o.legsOn) g+=legs('#1e293b','#0f172a');
  const aL=arm(-112,40,(o.armL||[16,6])[0],(o.armL||[16,6])[1],-1,'#E5484D',skin);
  const aR=arm(112,40,(o.armR||[16,6])[0],(o.armR||[16,6])[1],1,'#E5484D',skin);
  g+=torso('#E5484D');
  // faixa de suéter natalino
  g+=`<rect x="-124" y="120" width="248" height="46" fill="#fff"/>`;
  let zz='M-124 143'; for(let i=0;i<=12;i++) zz+=` L${-124+i*20.6} ${i%2?128:158}`; g+=`<path d="${zz}" stroke="#E5484D" stroke-width="7" fill="none"/>`;
  g+=`<rect x="-124" y="200" width="248" height="10" fill="#fff" opacity=".9"/>`;
  g+=aL.svg+aR.svg;
  g+=`<rect x="-26" y="-34" width="52" height="46" rx="18" fill="${shade(skin,-0.12)}"/>`;
  g+=`<g transform="translate(0,-150) rotate(${o.tilt||0})">`;
  g+=face({R:110,skin,eyes:o.eyes,mouth:o.mouth,mouthOpen:o.mouthOpen,brow:o.brow,eyeL:o.eyeL,eyeR:o.eyeR,look:o.look,id:'mar'+(o.id||''),browColor:hair});
  // franja cacheada
  for(const [x,y,r] of [[-84,-84,40],[-40,-108,42],[8,-114,42],[54,-102,40],[92,-74,36],[-104,-40,30],[106,-36,30]]) g+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${hair}"/>`;
  g+=`<path d="M-112 46 l7 14 15 2 -11 10 3 15 -14 -8 -14 8 3 -15 -11 -10 15 -2z" fill="#F5B83D"/>`;
  g+=`<path d="M112 46 l7 14 15 2 -11 10 3 15 -14 -8 -14 8 3 -15 -11 -10 15 -2z" fill="#F5B83D"/>`;
  g+=`</g>`;
  if(o.prop==='passas'){ const [hx,hy]=aR.hand; g+=passasBox(hx-46,hy-120,o.propRot||-10); g+=`<circle cx="${hx}" cy="${hy}" r="22" fill="${skin}"/>`; }
  return g;
}

// ---------------- TETÊ ----------------
function tete(o={}){
  const skin='#f2c9a6', hair='#c4572a';
  let g='';
  if(o.legsOn) g+=legs('#334155','#0f172a');
  const aL=arm(-112,40,(o.armL||[16,6])[0],(o.armL||[16,6])[1],-1,'#047857',skin);
  const aR=arm(112,40,(o.armR||[16,6])[0],(o.armR||[16,6])[1],1,'#047857',skin);
  g+=torso('#047857');
  // flocos
  for(const [x,y] of [[-60,90],[40,70],[-20,160],[70,180],[-80,230],[20,250]]) g+=`<g transform="translate(${x},${y})" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M-12 0 L12 0 M0 -12 L0 12 M-8 -8 L8 8 M8 -8 L-8 8"/></g>`;
  g+=aL.svg+aR.svg;
  g+=`<rect x="-26" y="-34" width="52" height="46" rx="18" fill="${shade(skin,-0.12)}"/>`;
  g+=`<g transform="translate(0,-150) rotate(${o.tilt||0})">`;
  // chanel ruivo (atrás)
  g+=`<path d="M-124 -20 Q-130 -126 0 -130 Q130 -126 124 -20 L128 70 Q110 86 92 70 L-92 70 Q-110 86 -128 70 Z" fill="${hair}"/>`;
  g+=face({R:108,skin,eyes:o.eyes,mouth:o.mouth,mouthOpen:o.mouthOpen,brow:o.brow,eyeL:o.eyeL,eyeR:o.eyeR,look:o.look,id:'tet'+(o.id||''),browColor:'#8a3415',freckles:true,iris:'#3a6b3f'});
  // franja reta
  g+=`<path d="M-108 -30 Q-112 -112 0 -118 Q112 -112 108 -30 Q90 -56 60 -58 L-60 -58 Q-90 -56 -108 -30 Z" fill="${hair}"/>`;
  // óculos redondos
  g+=`<g fill="none" stroke="#064e3b" stroke-width="7"><circle cx="-40" cy="0" r="32"/><circle cx="40" cy="0" r="32"/><path d="M-8 -2 Q0 -8 8 -2 M-72 -4 L-104 -12 M72 -4 L104 -12"/></g>`;
  // tiara de rena
  g+=`<path d="M-100 -96 Q0 -150 100 -96" stroke="#7c4a1e" stroke-width="10" fill="none"/>`;
  g+=`<g stroke="#8B5A2B" stroke-width="12" stroke-linecap="round" fill="none"><path d="M-70 -122 L-96 -196 M-86 -166 L-124 -182 M-92 -186 L-74 -214"/><path d="M70 -122 L96 -196 M86 -166 L124 -182 M92 -186 L74 -214"/></g>`;
  g+=`</g>`;
  if(o.prop==='nope'){ const [hx,hy]=aR.hand; g+=`<circle cx="${hx}" cy="${hy}" r="24" fill="${skin}"/><rect x="${hx-8}" y="${hy-60}" width="16" height="46" rx="8" fill="${skin}"/>`; }
  return g;
}

// ---------------- SEU JUVENAL ----------------
function juvenal(o={}){
  const skin='#c88a5f', hair='#e9e6e1';
  let g='';
  if(o.legsOn) g+=legs('#3f4a5a','#3b2416');
  const aL=arm(-114,40,(o.armL||[16,8])[0],(o.armL||[16,8])[1],-1,'#2f5d8a',skin);
  const aR=arm(114,40,(o.armR||[16,8])[0],(o.armR||[16,8])[1],1,'#2f5d8a',skin);
  // camisa xadrez
  g+=`<defs><pattern id="xadrez${o.id||''}" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#2f5d8a"/><rect width="18" height="44" fill="#4a7fb5" opacity=".9"/><rect width="44" height="14" fill="#e8eef6" opacity=".35"/><rect x="26" width="4" height="44" fill="#e8eef6" opacity=".5"/></pattern></defs>`;
  g+=torso(`url(#xadrez${o.id||''})`,{w:132});
  // suspensórios
  g+=`<path d="M-66 0 L-56 312 M66 0 L56 312" stroke="#7a4a22" stroke-width="18"/>`;
  g+=`<circle cx="-62" cy="120" r="7" fill="#F5B83D"/><circle cx="62" cy="120" r="7" fill="#F5B83D"/>`;
  // bolso com lápis
  g+=`<rect x="22" y="66" width="56" height="54" rx="6" fill="#244a70"/><rect x="34" y="34" width="10" height="44" rx="3" fill="#F5B83D"/><path d="M34 34 L39 22 L44 34Z" fill="#f2d2a9"/>`;
  g+=aL.svg+aR.svg;
  g+=`<rect x="-26" y="-34" width="52" height="46" rx="18" fill="${shade(skin,-0.12)}"/>`;
  g+=`<g transform="translate(0,-150) rotate(${o.tilt||0})">`;
  // cabelo lateral branco
  for(const [x,y,r] of [[-104,-26,30],[-112,4,26],[104,-26,30],[112,4,26]]) g+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${hair}"/>`;
  g+=face({R:110,skin,eyes:o.eyes,mouth:o.mouth,mouthOpen:o.mouthOpen,brow:o.brow==null?0.5:o.brow,eyeL:o.eyeL,eyeR:o.eyeR,look:o.look,id:'juv'+(o.id||''),browColor:hair,browW:14,blush:.18});
  // rugas
  g+=`<path d="M-30 -74 Q0 -80 30 -74 M-24 -62 Q0 -66 24 -62" stroke="${shade(skin,-0.3)}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`;
  // bigode
  g+=`<path d="M-58 46 Q-40 18 0 32 Q40 18 58 46 Q40 54 18 44 Q0 54 -18 44 Q-40 54 -58 46 Z" fill="${hair}" stroke="#cfcac2" stroke-width="2"/>`;
  // boina
  g+=`<path d="M-118 -54 Q-112 -140 0 -140 Q118 -140 124 -60 Q60 -84 -118 -54 Z" fill="#5b6470"/><path d="M-118 -54 Q20 -86 150 -56 Q110 -40 -118 -46 Z" fill="#454d58"/><circle cx="0" cy="-138" r="10" fill="#454d58"/>`;
  // óculos de leitura na ponta do nariz
  if(o.readers!==false) g+=`<g fill="none" stroke="#7a4a22" stroke-width="5"><rect x="-58" y="6" width="44" height="26" rx="10"/><rect x="14" y="6" width="44" height="26" rx="10"/><path d="M-14 14 Q0 8 14 14"/></g>`;
  g+=`</g>`;
  if(o.prop==='trena'){ const [hx,hy]=aR.hand; g+=`<g transform="translate(${hx},${hy})"><rect x="-34" y="-40" width="68" height="64" rx="16" fill="#F5B83D" stroke="#b07d12" stroke-width="5"/><circle cx="0" cy="-8" r="16" fill="#b07d12"/><rect x="30" y="0" width="${o.tape||140}" height="18" fill="#ffe08a" stroke="#b07d12" stroke-width="3"/></g><circle cx="${hx}" cy="${hy+10}" r="22" fill="${skin}"/>`; }
  if(o.prop==='calc'){ const [hx,hy]=aR.hand; g+=`<g transform="translate(${hx-40},${hy-110}) rotate(-8)"><rect width="88" height="120" rx="12" fill="#1f2937"/><rect x="10" y="10" width="68" height="28" rx="5" fill="#bde5c8"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${10+c*24}" y="${46+r*22}" width="18" height="16" rx="4" fill="#9ca3af"/>`).join('')).join('')}</g><circle cx="${hx}" cy="${hy}" r="22" fill="${skin}"/>`; }
  return g;
}

function passasBox(x,y,rot){
  return `<g transform="translate(${x},${y}) rotate(${rot})"><rect width="92" height="118" rx="10" fill="#7a2c8f"/><rect x="8" y="34" width="76" height="52" rx="8" fill="#fff"/><text x="46" y="58" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="19" fill="#7a2c8f">UVA</text><text x="46" y="78" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="17" fill="#7a2c8f">PASSA</text>${[[20,14],[40,20],[62,12],[74,100],[22,100],[48,104]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="7" fill="#3b1240"/>`).join('')}</g>`;
}

// ícone da marca: carrinho Lucide em branco sobre quadrado emerald (raio 16/64)
function brandIcon(x,y,size){
  const s=size/64;
  return `<g transform="translate(${x},${y}) scale(${s})"><rect width="64" height="64" rx="16" fill="#059669"/><g transform="translate(12,12) scale(1.666)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></g></g>`;
}

// varal de luzes
function garland(t, y=60, w=1080, n=11, sag=46, seed=0){
  let g=`<path d="M-20 ${y} `; const pts=[];
  for(let i=0;i<=n;i++){ const x=-20+(w+40)*i/n; const yy=y+Math.sin(Math.PI*i/n*2*1.0)*0+ (i%2? sag:0); pts.push([x,yy]); }
  let d=`M${pts[0][0]} ${pts[0][1]}`; for(let i=1;i<pts.length;i++){ const [x0,y0]=pts[i-1],[x1,y1]=pts[i]; d+=` Q${(x0+x1)/2} ${Math.max(y0,y1)+sag*0.6} ${x1} ${y1}`; }
  g=`<path d="${d}" stroke="#0b2a1f" stroke-width="5" fill="none"/>`;
  const cols=['#F5B83D','#E5484D','#34d399','#fff3c4'];
  for(let i=0;i<pts.length-1;i++){
    for(const f of [0.33,0.66]){
      const [x0,y0]=pts[i],[x1,y1]=pts[i+1]; const cx=(x0+x1)/2, cy=Math.max(y0,y1)+sag*0.6;
      const x=(1-f)*(1-f)*x0+2*(1-f)*f*cx+f*f*x1, yv=(1-f)*(1-f)*y0+2*(1-f)*f*cy+f*f*y1;
      const k=(i*2+(f>0.5?1:0)+seed); const c=cols[k%4];
      const on=0.55+0.45*Math.sin(t*5+k*1.7);
      g+=`<circle cx="${x}" cy="${yv+18}" r="${26}" fill="${c}" opacity="${0.18*on}"/><rect x="${x-6}" y="${yv}" width="12" height="10" rx="2" fill="#244"/><ellipse cx="${x}" cy="${yv+20}" rx="10" ry="14" fill="${c}" opacity="${0.55+0.45*on}"/>`;
    }
  }
  return g;
}

if(typeof module!=='undefined') module.exports={PAL,shade,face,arm,val,marina,tete,juvenal,brandIcon,garland,passasBox};
