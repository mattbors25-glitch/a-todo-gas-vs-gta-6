// node render.js carpeta_fotogramas_60fps [t1,t2,...]   (sin tiempos: todo a o/)
const {chromium}=require('playwright'),fs=require('fs');const [,,D,ts]=process.argv;const FPS=30,N=729,K=4;
const f=s=>fs.readFileSync(`${D}/${String(Math.max(1,Math.min(1798,Math.round(s*60)+1))).padStart(4,'0')}.jpg`).toString('base64');
fs.mkdirSync('o',{recursive:true});
(async()=>{const b=await chromium.launch(),list=ts?ts.split(',').map(Number):[...Array(N).keys()].map(i=>i/FPS);
await Promise.all([...Array(K).keys()].map(async k=>{const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+__dirname+'/scene.html');await p.evaluate(()=>document.fonts.load('40px An','¿Ñ'));
for(let i=k;i<list.length;i+=K){const t=list[i]+1e-6,[a,c]=await p.evaluate(t=>need(t),t);const A=f(a),B=a===c?null:f(c);
const d=await p.evaluate(async([t,A,B])=>{const g=async s=>{const i=new Image();i.src='data:image/jpeg;base64,'+s;await i.decode();return i};const x=await g(A);draw(t,x,B?await g(B):x);return c.toDataURL('image/jpeg',.95)},[t,A,B]);
fs.writeFileSync(`o/${ts?'t':'f'}${String(i).padStart(4,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}}));await b.close()})();
