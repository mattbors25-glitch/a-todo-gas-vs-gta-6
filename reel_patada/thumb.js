// node thumb.js original.mp4 [salida.png]
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),fs=require('fs');
const [,,V,O='miniatura_patada.png']=process.argv;
const fr=(t,vf)=>'data:image/png;base64,'+execFileSync('ffmpeg',['-v','error','-ss',t,'-i',V,'-frames:v','1','-vf',vf,'-f','image2pipe','-c:v','png','-'],{maxBuffer:1e8}).toString('base64');
const I=[fr('14.5','crop=400:458:500:1010,scale=1080:-2:flags=lanczos,eq=gamma=1.75:contrast=1.2:saturation=1.75,unsharp=7:7:0.8'),
 fr('17.3','crop=420:276:10:0,scale=1080:-2:flags=lanczos,eq=gamma=1.12:contrast=1.08:saturation=1.2,unsharp=5:5:0.5')];
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+__dirname+'/scene.html');
const d=await p.evaluate(async I=>{await document.fonts.load('40px An','¿Ñ');const [g,f]=await Promise.all(I.map(async s=>{const i=new Image();i.src=s;await i.decode();return i}));
 X.setTransform(1,0,0,1,0,0);X.drawImage(g,0,-30);
 // lineas de velocidad desde la patada
 const cx=530,cy=720;X.save();X.globalAlpha=.6;X.fillStyle='#fff';for(let i=0;i<46;i++){let a=i/46*6.283+Math.sin(i*9)*.05,r=500+Math.abs(Math.sin(i*5.3))*160,w=.008+.012*Math.abs(Math.sin(i*3.1));X.beginPath();X.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);X.lineTo(cx+Math.cos(a-w)*1500,cy+Math.sin(a-w)*1500);X.lineTo(cx+Math.cos(a+w)*1500,cy+Math.sin(a+w)*1500);X.fill()}X.restore();
 // cara
 X.drawImage(f,0,1205,1080,1080*f.height/f.width+8);
 // estallido
 X.save();X.translate(210,590);X.rotate(-.18);X.beginPath();for(let i=0;i<24;i++){let a=i/24*6.283,r=i%2?125:205;X.lineTo(Math.cos(a)*r*1.05,Math.sin(a)*r*.8)}X.closePath();X.lineJoin='round';X.lineWidth=22;X.strokeStyle='#000';X.stroke();X.fillStyle='#ff2338';X.fill();X.restore();T('¡PUM!',210,590,112,'#fff',{r:-.18});
 // bocadillo
 X.lineJoin='round';const bub=()=>{X.beginPath();X.roundRect(330,255,690,170,60);X.moveTo(890,400);X.lineTo(760,400);X.lineTo(765,650);X.closePath()};bub();X.lineWidth=22;X.strokeStyle='#000';X.stroke();X.fillStyle='#fff';X.fill();X.fillRect(752,385,146,38);X.font=F(122);X.textAlign='center';X.textBaseline='middle';X.fillStyle='#111';X.fillText('¡MI COCHEEE!',675,344);
 // titular
 X.save();X.translate(540,1130);X.rotate(-.035);X.shadowColor='#000';X.shadowBlur=36;X.fillStyle='#ffd600';X.fillRect(-600,-105,1200,210);X.shadowBlur=0;X.fillStyle='#0b0b12';X.fillRect(-600,-95,1200,5);X.fillRect(-600,90,1200,5);let z=190;X.font=F(z);z*=980/X.measureText('SOLO QUERÍA SU COCHE').width;X.font=F(Math.min(z,170));X.fillText('SOLO QUERÍA SU COCHE',0,6);X.restore();
 T('😂',935,1400,190,'#fff',{r:.2});T('💀',130,1420,170,'#fff',{r:-.2});
 return c.toDataURL('image/png')},I);
fs.writeFileSync(O,Buffer.from(d.split(',')[1],'base64'));await b.close()})();
