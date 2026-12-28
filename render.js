const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');
(async()=>{const one=process.argv[2]&&process.argv[2]!='all'?process.argv[2].split(',').map(Number):null;
fs.mkdirSync('o',{recursive:true});
const run=async(k,n)=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/scene.html');await p.evaluate(()=>Promise.all([document.fonts.load('40px An','¿A'),document.fonts.load('600 24px Inter')]));
const g=async(t,f)=>{const d=await p.evaluate(t=>{draw(t);return c.toDataURL('image/png')},t);fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'))};
if(one){for(const t of one)await g(t,`o/t${String(t).padStart(5,'0')}.png`)}else for(let i=k;i<900;i+=n)await g(i/30,`o/f${String(i).padStart(4,'0')}.png`);await b.close()};
if(one)await run(0,1);else await Promise.all([0,1,2,3].map(k=>run(k,4)));})()
