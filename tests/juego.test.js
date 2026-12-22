// Pruebas del juego en un navegador real: node tests/juego.test.js
const path=require('path'),{chromium}=require('playwright');
const URL='file://'+path.join(__dirname,'..','index.html');
const casos={
  'el puntaje vuelve al valor inicial al reiniciar':()=>{const G=__G;G.startLevel(1,'andres');G.S.score=9999;G.startLevel(1,'andres');return G.S.score===0||'puntaje '+G.S.score;},
  'el puntaje se conserva al pasar de nivel':()=>{const G=__G;G.startLevel(1,'andres');G.S.score=700;G.levelClear();G.startLevel(2,'andres');return G.S.score===700||'puntaje '+G.S.score;},
  'Start del mando pausa y reanuda':async()=>{const G=__G;G.startLevel(1,'andres');let on=false;const btn=i=>({pressed:on&&i===9});navigator.getGamepads=()=>[{axes:[0,0],buttons:[...Array(16).keys()].map(btn)}];
    const w=ms=>new Promise(r=>setTimeout(r,ms));await w(100);on=true;await w(150);const a=G.S.st;on=false;await w(100);on=true;await w(150);const b=G.S.st;return a==='pause'&&b==='play'||a+'/'+b;},
  'el empuje no incrusta enemigos en el muro':()=>{const G=__G;for(let n=0;n<7;n++){G.startLevel(n,'andres');const m=G.lvl.map;for(let x=2;x<G.lvl.w;x++)for(let y=4;y<16;y++)if(m[y][x]===1&&m[y][x-1]!==1&&m[y+1][x-1]===1){
      const e=G.mkEnemy('warrior',x-1,y+1);e.x=x*16-e.w;const y0=e.y;G.hitThing(e,1,e.x-20,true);if(G.solidRect(e.x,e.y,e.w,e.h))return'incrustado en nivel '+(n+1);if(e.y!==y0)return'salto';}}return true;},
  'los aldeanos liberados no caminan sobre el vacío':()=>{const G=__G;for(let n=0;n<7;n++){G.startLevel(n,'andres');G.ents.filter(e=>e.t==='enemy').forEach(e=>e.dead=true);G.player.inv=1e9;for(const c of G.ents.filter(e=>e.t==='cage'))G.hitThing(c,1,0,true);
      for(let i=0;i<110;i++){G.updWorld();for(const v of G.ents.filter(e=>e.t==='npc'))if(i>10&&!(G.groundAt(v.x+1,v.y+v.h+2)||G.groundAt(v.x+v.w-1,v.y+v.h+2)))return'nivel '+(n+1)+' cuadro '+i;}}return true;},
  'el agradecimiento nombra al héroe en uso':()=>{const G=__G;G.startLevel(2,'hijo1');G.hitThing(G.ents.find(e=>e.t==='cage'),1,0,true);return G.texts.some(t=>t.s.includes(G.NOMBRES.hijo1))||JSON.stringify(G.texts.map(t=>t.s));},
  'cada héroe alcanza a un lobo en el suelo':async()=>{const G=__G,w=ms=>new Promise(r=>setTimeout(r,ms));for(const h of['andres','hijo1','hijo2']){G.startLevel(1,h);G.ents.length=0;await w(300);const p=G.player,e=G.mkEnemy('wolf',0,13);e.x=p.x+p.w+12;e.y=p.y+p.h-e.h;p.inv=1e9;const hp=e.hp;e.d=Object.assign({},e.d,{sp:0});G.ents.push(e);
      dispatchEvent(new KeyboardEvent('keydown',{code:'KeyX'}));await w(40);dispatchEvent(new KeyboardEvent('keyup',{code:'KeyX'}));await w(350);if(e.hp>=hp)return h+' no alcanza';}return true;},
  'todos los jefes se pueden saltar':()=>{const G=__G;for(let n=0;n<7;n++){G.startLevel(n,'andres');const b=G.mkBoss();if(b.h>46)return'nivel '+(n+1)+' alto '+b.h;}return true;},
  'cada nivel se completa al vencer al jefe':async()=>{const G=__G,w=ms=>new Promise(r=>setTimeout(r,ms));for(let n=0;n<7;n++){G.startLevel(n,'andres');G.S.st='play';G.S.dlg=null;G.player.inv=1e9;G.player.x=(G.lvl.arenaX+8)*16;G.player.y=(G.lvl.ah-5)*16;
      for(let k=0;k<400&&!['clear','end'].includes(G.S.st);k++){if(G.boss)G.hitBoss(15);G.player.inv=1e9;if(G.S.st==='dlg')G.S.dlg.lines=G.S.dlg.lines.slice(0,1);dispatchEvent(new KeyboardEvent('keydown',{code:'Enter'}));await w(20);dispatchEvent(new KeyboardEvent('keyup',{code:'Enter'}));await w(20);}
      if(!['clear','end'].includes(G.S.st))return'nivel '+(n+1)+' en '+G.S.st;}return true;},
};
(async()=>{
  const b=await chromium.launch();let mal=0;
  await Promise.all(Object.entries(casos).map(async([n,f])=>{
    const c=await b.newContext({viewport:{width:480,height:270}}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.route(/fonts\.g/,r=>r.abort());await p.goto(URL);
    let r;try{r=await p.evaluate(f);}catch(e){r=e.message.split('\n')[0];}
    if(r===true&&errs.length)r=errs[0];
    if(r!==true)mal++;console.log((r===true?'ok    ':'FALLA ')+n+(r===true?'':' -> '+r));await c.close();
  }));
  await b.close();process.exit(mal?1:0);
})();
