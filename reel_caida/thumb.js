// node thumb.js original.mp4 [salida.png]
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),fs=require('fs');
const [,,V,O='miniatura_caida.png']=process.argv;
const fr=(t,vf)=>'data:image/png;base64,'+execFileSync('ffmpeg',['-v','error','-ss',t,'-i',V,'-frames:v','1','-vf',vf,'-f','image2pipe','-c:v','png','-'],{maxBuffer:1e8}).toString('base64');
const cara='scale=560:-2:flags=lanczos,eq=gamma=1.08:contrast=1.08:saturation=1.2,unsharp=5:5:0.5';
const I=[fr('10.767','crop=760:800:194:640,scale=1080:-2:flags=lanczos,eq=gamma=1.6:contrast=1.15:saturation=1.6,unsharp=5:5:0.6'),
 fr('10.767','crop=128:128:794:782,scale=640:-2:flags=lanczos,eq=gamma=1.55:contrast=1.25:saturation=1.9,unsharp=9:9:0.8'),
 fr('14.3','crop=247:320:0:130,'+cara),fr('19.5','crop=247:320:437:150,'+cara)];
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+__dirname+'/scene.html');
const d=await p.evaluate(async I=>{await document.fonts.load('40px An','¿Ñ');await document.fonts.load('bold 50px Inter');const [g,l,el,ella]=await Promise.all(I.map(async s=>{const i=new Image();i.src=s;await i.decode();return i}));
 const line=(a,b,c,d,w,k)=>{X.strokeStyle=k;X.lineWidth=w;X.beginPath();X.moveTo(a,b);X.lineTo(c,d);X.stroke()};
 X.setTransform(1,0,0,1,0,0);X.drawImage(g,0,0);X.drawImage(g,0,62,64,58,0,6,64,58); // tapa el marcador del juego
 // lupa
 const s=[943,300],m=[765,745],R=285,r=66;
 X.fillStyle='rgba(255,214,0,.38)';X.beginPath();X.moveTo(s[0]-r,s[1]+10);X.lineTo(m[0]-R*.93,m[1]-R*.36);X.lineTo(m[0]+R*.96,m[1]-R*.2);X.lineTo(s[0]+r,s[1]+10);X.fill();
 X.lineCap='round';X.strokeStyle='#000';X.lineWidth=22;X.beginPath();X.arc(s[0],s[1],r,0,7);X.stroke();X.strokeStyle='#ff2338';X.lineWidth=12;X.stroke();
 X.save();X.shadowColor='rgba(0,0,0,.8)';X.shadowBlur=50;X.fillStyle='#000';X.beginPath();X.arc(...m,R+18,0,7);X.fill();X.restore();
 X.save();X.beginPath();X.arc(...m,R,0,7);X.clip();X.drawImage(l,m[0]-R,m[1]-R,2*R,2*R);X.restore();
 X.strokeStyle='#ff2338';X.lineWidth=22;X.beginPath();X.arc(...m,R+4,0,7);X.stroke();
 T('¡¡AAAAH!!',800,505,120,'#ffd600',{r:-.06});
 // bocadillo de el
 X.lineJoin='round';const path=()=>{X.beginPath();X.roundRect(45,255,640,150,55);};
 const tail=()=>{X.beginPath();X.moveTo(300,380);X.lineTo(385,520);X.lineTo(420,380);X.closePath()};
 X.strokeStyle='#000';X.lineWidth=22;path();X.stroke();tail();X.stroke();X.fillStyle='#fff';path();X.fill();tail();X.fill();
 X.font=F(94);X.textAlign='center';X.textBaseline='middle';X.fillStyle='#111';X.fillText('¿HAS OÍDO ALGO?',365,334);
 // caras
 X.save();X.beginPath();X.moveTo(0,1180);X.lineTo(575,1180);X.lineTo(515,1920);X.lineTo(0,1920);X.clip();X.drawImage(el,-5,1175,585,758);X.restore();
 X.save();X.beginPath();X.moveTo(575,1180);X.lineTo(1080,1180);X.lineTo(1080,1920);X.lineTo(515,1920);X.clip();X.drawImage(ella,522,1195,560,726);X.restore();
 line(575,1180,515,1920,16,'#fff');
 // titular
 X.save();X.translate(540,1135);X.rotate(-.035);X.shadowColor='#000';X.shadowBlur=36;X.fillStyle='#ffd600';X.fillRect(-600,-105,1200,210);X.shadowBlur=0;X.fillStyle='#0b0b12';X.fillRect(-600,-95,1200,5);X.fillRect(-600,90,1200,5);X.font=F(190);let z=Math.min(180,190*980/X.measureText('¿POR QUÉ SE TIRA?').width);X.font=F(z);X.textAlign='center';X.textBaseline='middle';X.fillText('¿POR QUÉ SE TIRA?',0,6);X.restore();
 twitch(1845);
 return c.toDataURL('image/png')},I);
fs.writeFileSync(O,Buffer.from(d.split(',')[1],'base64'));await b.close()})();
