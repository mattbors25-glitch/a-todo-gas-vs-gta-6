// node thumb.js original.mp4 [salida.png]
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),fs=require('fs');
const [,,V,O='miniatura.png']=process.argv;
const fr=(t,vf)=>'data:image/png;base64,'+execFileSync('ffmpeg',['-v','error','-ss',t,'-i',V,'-frames:v','1','-vf',vf,'-f','image2pipe','-c:v','png','-'],{maxBuffer:1e8}).toString('base64');
const game=fr('0.86','crop=954:800:0:592,scale=1080:-2:flags=lanczos,eq=gamma=2.1:contrast=1.2:saturation=1.7,unsharp=7:7:0.9');
const cam=fr('18.1','crop=857:488:0:0,scale=1080:-2:flags=lanczos,eq=contrast=1.08:saturation=1.15,unsharp=5:5:0.7');
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log(e.message));
await p.goto('file://'+__dirname+'/scene.html');
const d=await p.evaluate(async([game,cam])=>{
 await document.fonts.load('40px An','¿A');
 const im=async s=>{const i=new Image();i.src=s;await i.decode();return i},g=await im(game),k=await im(cam);
 const poly=(...q)=>{X.beginPath();q.forEach(([x,y],i)=>i?X.lineTo(x,y):X.moveTo(x,y));X.closePath()};
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,1080,1920);
 // GTA 6
 X.drawImage(g,-130,-5,1210,1210*g.height/g.width);glow(820,560,420,'rgba(255,110,30,.55)');glow(330,300,380,'rgba(90,120,255,.35)');X.fillStyle=lg(0,0,0,260,[0,'rgba(5,3,20,.7)'],[1,'rgba(5,3,20,0)']);X.fillRect(0,0,1080,260);
 // A Todo Gas
 X.save();poly([0,800],[1080,690],[1080,1340],[0,1340]);X.clip();X.translate(0,720);
 X.save();X.translate(0,40);sky(1);tower(800,400,120,1,0,.35,5);tower(-190,330,30,-1,0,.35,2);X.restore();
 shards(150,330,.35,90,1,0,200);
 for(let i=1;i<7;i++){X.globalAlpha=.1;at(520-i*34,395+i*7,-.12,2,()=>car(9));X.globalAlpha=1}
 at(540,385,-.12,2,()=>{beam();car(1)});X.restore();
 // reaccion
 X.save();poly([0,1290],[1080,1350],[1080,1920],[0,1920]);X.clip();X.drawImage(k,0,1290,1080,1080*k.height/k.width+15);X.restore();
 const line=(a,b,c,d,col,w)=>{X.strokeStyle=col;X.lineWidth=w;X.beginPath();X.moveTo(a,b);X.lineTo(c,d);X.stroke()};
 line(-20,1289,1100,1351,'#fff',16);line(-20,802,1100,688,'#ffd23e',16);
 // rotulos
 const tag=(s,x,y,r,bg,sz)=>at(x,y,r,1,()=>{X.font=sz+'px An';const w=X.measureText(s).width+56;X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=24;X.fillStyle=bg;X.fillRect(-w/2,-sz*.68,w,sz*1.36);X.shadowBlur=0;txt(s,0,4,sz,'#fff')});
 tag('GTA 6',895,325,.05,'#8b3dff',112);tag('A TODO GAS 7',745,1238,-.03,'#ff4a1c',84);
 at(540,745,-.1,1,()=>{X.shadowColor='rgba(0,0,0,.7)';X.shadowBlur=30;txt('¿ES COPIA?',0,0,232,'#ffd23e','center',44);X.shadowBlur=0});
 return c.toDataURL('image/png')},[game,cam]);
fs.writeFileSync(O,Buffer.from(d.split(',')[1],'base64'));await b.close()})();
