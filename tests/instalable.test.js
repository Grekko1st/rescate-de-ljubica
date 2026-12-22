// Pruebas de instalación y uso sin conexión: node tests/instalable.test.js
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const RAIZ=path.join(__dirname,'..'),TIPO={'.html':'text/html','.js':'text/javascript','.png':'image/png','.webmanifest':'application/manifest+json'};
let extra='',roto=false;
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0].replace('/juego/','/');if(u==='/')u='/index.html';const f=path.join(RAIZ,u);
  if(roto){r.writeHead(500);return r.end('error');}
  if(!f.startsWith(RAIZ)||!fs.existsSync(f)){r.writeHead(404);return r.end();}
  let b=fs.readFileSync(f);if(u==='/index.html')b=Buffer.concat([b,Buffer.from(extra)]);r.writeHead(200,{'content-type':TIPO[path.extname(f)]||'text/plain'});r.end(b);});
let mal=0;const ok=(n,v)=>{if(!v)mal++;console.log((v?'ok    ':'FALLA ')+n);};
(async()=>{
  await new Promise(r=>srv.listen(0,r));const url=`http://localhost:${srv.address().port}/juego/`;
  const b=await chromium.launch(),c=await b.newContext({viewport:{width:844,height:390}}),p=await c.newPage(),errs=[],fuera=[];
  p.on('pageerror',e=>errs.push(e.message));p.on('request',r=>{if(!r.url().startsWith(url)&&!r.url().startsWith('data:'))fuera.push(r.url());});
  try{
    await p.goto(url);
    const m=await p.evaluate(async()=>{const l=document.querySelector('link[rel=manifest]');if(!l)return null;const j=await(await fetch(l.href)).json();
      const ic=await Promise.all(j.icons.map(async i=>{const b=await createImageBitmap(await(await fetch(i.src)).blob());return i.sizes===b.width+'x'+b.height;}));return{j,ic};});
    ok('manifiesto con nombre, pantalla completa y horizontal',m&&m.j.name==='El Rescate de Ljubica'&&m.j.display==='fullscreen'&&m.j.orientation==='landscape');
    ok('iconos del tamaño declarado, incluidos 192 y 512',m&&m.ic.every(Boolean)&&['192x192','512x512'].every(s=>m.j.icons.some(i=>i.sizes===s)));
    ok('icono para iPhone',await p.evaluate(async()=>{const l=document.querySelector('link[rel=apple-touch-icon]');return!!l&&(await createImageBitmap(await(await fetch(l.href)).blob())).width===180;}));
    ok('la letra del juego está incluida',await p.evaluate(async()=>(await document.fonts.load('8px "Press Start 2P"')).length>0));
    ok('nada se descarga de otros sitios',fuera.length===0);
    await p.evaluate(()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,n)=>setTimeout(()=>n(new Error('sin service worker')),4000))]));
    await p.evaluate(()=>localStorage.setItem('rescate-ljubica-v1',JSON.stringify({max:3})));
    await c.setOffline(true);await p.reload();
    ok('abre y juega sin conexión',await p.evaluate(async()=>{__G.startLevel(1,'andres');await new Promise(r=>setTimeout(r,300));return __G.S.st==='play'&&__G.S.t>5;}));
    ok('la partida guardada se conserva',await p.evaluate(()=>JSON.parse(localStorage.getItem('rescate-ljubica-v1')).max===3));
    await c.setOffline(false);roto=true;await p.reload();await p.waitForTimeout(300);await p.reload();ok('un error del servidor no daña la copia',await p.evaluate(()=>!!window.__G));roto=false;
    extra='<!--nueva--><script>window.NUEVA=1</script>';await p.reload();await p.waitForTimeout(500);await p.reload();ok('una versión nueva llega en la apertura siguiente',await p.evaluate(()=>window.NUEVA===1));
    ok('sin errores',errs.length===0);
  }catch(e){ok(e.message.split('\n')[0],false);}
  await b.close();srv.close();process.exit(mal?1:0);
})();
