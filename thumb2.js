// node thumb2.js original.mp4 [salida.png]
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),fs=require('fs');
const [,,V,O='miniatura_2.png']=process.argv;
const fr=(t,vf)=>'data:image/png;base64,'+execFileSync('ffmpeg',['-v','error','-ss',t,'-i',V,'-frames:v','1','-vf',vf,'-f','image2pipe','-c:v','png','-'],{maxBuffer:1e8}).toString('base64');
const face='scale=580:-2:flags=lanczos,eq=contrast=1.08:saturation=1.15:gamma=1.05,unsharp=5:5:0.5';
const I=[fr('0.86','crop=954:800:0:592,scale=1000:-2:flags=lanczos,eq=gamma=2.35:contrast=1.25:saturation=1.7,unsharp=7:7:0.9'),
 fr('22.6','crop=290:430:0:60,'+face),fr('20.25','crop=290:430:500:40,'+face)];
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log(e.message));
await p.goto('file://'+__dirname+'/scene.html');
const d=await p.evaluate(async I=>{
 await document.fonts.load('40px An','¿A');
 const [g,her,him]=await Promise.all(I.map(async s=>{const i=new Image();i.src=s;await i.decode();return i}));
 const poly=(...q)=>{X.beginPath();q.forEach(([x,y],i)=>i?X.lineTo(x,y):X.moveTo(x,y));X.closePath()};
 const line=(a,b,c,d,col,w)=>{X.strokeStyle=col;X.lineWidth=w;X.lineCap='butt';X.beginPath();X.moveTo(a,b);X.lineTo(c,d);X.stroke()};
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,1080,1920);
 // izquierda: GTA 6 (el borde superior se prolonga en espejo)
 X.save();poly([0,0],[610,0],[470,1080],[0,1080]);X.clip();
 const gx=-232,gy=262;X.save();X.translate(0,gy);X.scale(1,-1);X.drawImage(g,gx,0);X.restore();X.drawImage(g,gx,gy);
 X.fillStyle=lg(0,0,0,340,[0,'#1c1040'],[.42,'#1f1645'],[1,'rgba(20,8,50,0)']);X.fillRect(0,0,1080,340);
 glow(300,900,480,'rgba(255,100,20,.75)');glow(60,450,360,'rgba(110,80,255,.5)');X.restore();
 // derecha: A Todo Gas 7
 X.save();poly([610,0],[1080,0],[1080,1080],[470,1080]);X.clip();
 X.save();X.translate(-80,-20);X.scale(1.5,1.5);sky(1);tower(640,300,190,1,0,.35,5);X.restore();
 shards(560,480,.4,70,1,0,200);for(let i=1;i<7;i++){X.globalAlpha=.1;at(800-i*24,500+i*6,-.2,1.24,()=>car(9));X.globalAlpha=1}
 at(805,495,-.2,1.24,()=>car(1));X.restore();
 line(612,-10,468,1090,'#fff',16);
 // caras
 X.save();poly([0,1040],[575,1040],[505,1920],[0,1920]);X.clip();X.drawImage(her,-20,1060,580,860);X.restore();
 X.save();poly([575,1040],[1080,1040],[1080,1920],[505,1920]);X.clip();X.drawImage(him,502,1060,580,860);X.restore();
 line(575,1040,505,1920,'#fff',16);
 X.fillStyle=lg(0,1050,0,1190,[0,'rgba(0,0,0,.75)'],[1,'rgba(0,0,0,0)']);X.fillRect(0,1050,1080,140);
 // signo igual
 X.shadowColor='rgba(0,0,0,.7)';X.shadowBlur=30;X.fillStyle='#fff';X.beginPath();X.arc(545,505,92,0,7);X.fill();X.shadowBlur=0;
 X.fillStyle='#e3132b';X.beginPath();X.arc(545,505,80,0,7);X.fill();X.fillStyle='#fff';X.fillRect(503,472,84,24);X.fillRect(503,514,84,24);
 const tag=(s,x,y,r,bg,sz)=>at(x,y,r,1,()=>{X.font=sz+'px An';const w=X.measureText(s).width+48;X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=24;X.fillStyle=bg;X.fillRect(-w/2,-sz*.68,w,sz*1.36);X.shadowBlur=0;txt(s,0,4,sz,'#fff')});
 tag('GTA 6',225,315,-.05,'#8b3dff',104);tag('A TODO GAS 7',835,315,.04,'#ff4a1c',72);
 // titular
 at(540,955,-.05,1,()=>{X.shadowColor='#000';X.shadowBlur=36;X.fillStyle='#ffd600';X.fillRect(-600,-128,1200,256);X.shadowBlur=0;X.fillStyle='#000';X.fillRect(-600,-116,1200,5);X.fillRect(-600,111,1200,5);fit('¿CASUALIDAD?',0,6,230,980,'#0b0b12')});
 return c.toDataURL('image/png')},I);
fs.writeFileSync(O,Buffer.from(d.split(',')[1],'base64'));await b.close()})();
