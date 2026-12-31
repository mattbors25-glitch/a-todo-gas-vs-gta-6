// node obs/build.js  → genera las escenas (html + png) a partir de plantilla.html
const {chromium}=require('playwright'),fs=require('fs'),D=__dirname;
const S=[['1_empezamos','empezamos','EMPEZAMOS YA','EL DIRECTO ARRANCA EN',5],['2_jugando','jugando','MATTBORS','',0],
['3_reaccion','reaccion','REACCIONANDO','¿QUÉ OPINÁIS EN EL CHAT?',0],['4_charla','charla','CHARLANDO','SALUDA EN EL CHAT Y DALE A SEGUIR',0],
['5_volvemos','volvemos','AHORA VOLVEMOS','NO TE VAYAS, ES UN MOMENTO',0],['6_final','final','¡GRACIAS POR VENIR!','SÍGUEME PARA NO PERDERTE EL PRÓXIMO',0]];
(async()=>{const P=fs.readFileSync(D+'/plantilla.html','utf8'),f=fs.readFileSync(D+'/../fonts/anton-latin-400-normal.woff2','base64');fs.mkdirSync(D+'/png',{recursive:true});
const b=await chromium.launch();for(const[n,e,t,s,m]of S){const h=P.replace('__FUENTE__',f).replace('__ESCENA__',e).replace('__TEXTO__',t).replace('__SUB__',s).replace('__MIN__',m);fs.writeFileSync(`${D}/${n}.html`,h);
const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',x=>console.log(n,x.message));await p.goto(`file://${D}/${n}.html`);await p.waitForFunction('window.LISTO');
const ms=await p.evaluate(()=>{window.PARADO=1;const a=performance.now();for(let i=0;i<30;i++)pinta(i);X.getImageData(0,0,1,1);return(performance.now()-a)/30});console.log(n,ms.toFixed(1)+' ms/fotograma');
// en el PNG fijo no tiene sentido un reloj parado
await p.evaluate(()=>{if(MINUTOS>0){const o=T;T=(s,...a)=>{if(/^\d+:\d\d$/.test(s))o('ENSEGUIDA',...a);else if(s!==SUBTEXTO)o(s,...a)}}pinta(3)});
await p.screenshot({path:`${D}/png/${n}.png`,omitBackground:true});await p.close()}await b.close()})();
