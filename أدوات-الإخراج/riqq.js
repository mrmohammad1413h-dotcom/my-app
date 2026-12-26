/* ===== هوية «الرق والحبر» — حلقة الرحمة. تُحمَّل بعد fajr.js فتستبدل الخلفية والنص والمكوّنات =====
   ورق أوف وايت، حبر بني، والكلمات المفتاحية وأركان الإطار والختم بالأحمر. الكابشن نسخ، والمفتاحية والعناوين رقعة. */
Object.assign(C,{gold:'#6B4A32',gold2:'#9C3D2E',ivory:'#3B2A1E',paper:'#F3EBDD',ink:'#3B2A1E',inkKey:'#9C3D2E'});
const RQ={bg:'#F3EBDD',ink:'#3B2A1E',key:'#9C3D2E',line:'#6B4A32',dim:'rgba(59,42,30,.62)',shade:'138,106,69'};
let PAPER=null;
function paperTile(){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  g.fillStyle=RQ.bg;g.fillRect(0,0,W,H);
  // حبيبات الورق والألياف
  const im=g.getImageData(0,0,W,H),d=im.data;let s=12345;
  for(let i=0;i<d.length;i+=4){s=(s*16807)%2147483647;const n=(s/2147483647-0.5)*13;d[i]+=n;d[i+1]+=n*0.9;d[i+2]+=n*0.75}
  g.putImageData(im,0,0);
  g.strokeStyle='rgba(110,80,45,.05)';for(let i=0;i<260;i++){s=(s*16807)%2147483647;const x=s%W;s=(s*16807)%2147483647;const y=s%H;s=(s*16807)%2147483647;const a=(s%628)/100;
    g.lineWidth=0.6+(i%3)*0.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*(20+i%40),y+Math.sin(a)*(20+i%40));g.stroke()}
  // ظلال الأطراف
  const v=g.createRadialGradient(W/2,H/2,H*0.3,W/2,H/2,H*0.78);v.addColorStop(0,'rgba(138,106,69,0)');v.addColorStop(1,'rgba(138,106,69,.30)');g.fillStyle=v;g.fillRect(0,0,W,H);
  // إطاران رفيعان
  g.strokeStyle=RQ.line;g.globalAlpha=0.55;g.lineWidth=2;g.strokeRect(44,44,W-88,H-88);g.globalAlpha=0.45;g.lineWidth=0.8;g.strokeRect(58,58,W-116,H-116);g.globalAlpha=1;
  return c}
function background(t,T){const z=1+0.012*(t/T);ctx.save();ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-W/2,-H/2);ctx.drawImage(PAPER,0,0);ctx.restore()}
function overlay(t,T){
  ctx.save();ctx.font=font(40,700,'Amiri');ctx.fillStyle=RQ.ink;ctx.globalAlpha=0.62;ctx.textAlign='center';ctx.direction='rtl';ctx.textBaseline='middle';
  ctx.fillText('الشيخ محمد بن مفلح المطيري – رحمه الله –',W/2,108);ctx.restore();
  const pr=clamp(t/T);ctx.save();ctx.fillStyle='rgba(59,42,30,.12)';ctx.fillRect(80,H-112,W-160,4);
  ctx.fillStyle=RQ.key;const w=(W-160)*pr;ctx.fillRect(W-80-w,H-112,w,4);ctx.restore();
}
/* الكابشن: نسخ بالحبر، والمفتاحية رقعة حمراء أكبر، بلا توهّج */
const RQ_SIZE=(base,k)=>k?Math.round(base*1.32):base;
function rqFont(k,fs){return k?font(fs,700,'Ruqaa'):font(fs,700,'Naskh')}
function drawBlock(words,t,cy,alpha,opt={}){
  const base=opt.size||66,lh=opt.lh||base*1.75;
  ctx.save();const lines=[];let line=[],lw=0;const sp=base*0.3,maxW=opt.maxW||880;
  for(const w of words){if(w.br){if(line.length){lines.push({items:line,w:lw});line=[];lw=0}continue}
    ctx.font=rqFont(w.k,RQ_SIZE(base,w.k));const ww=ctx.measureText(w.w).width;if(line.length&&lw+sp+ww>maxW){lines.push({items:line,w:lw});line=[];lw=0}line.push({w,ww});lw+=(line.length>1?sp:0)+ww}
  if(line.length)lines.push({items:line,w:lw});
  let y=cy-(lines.length-1)*lh/2;ctx.textBaseline='middle';ctx.direction='rtl';
  for(const L of lines){let x=W/2+L.w/2;
    for(const it of L.items){const w=it.w;const k=clamp((t-w.t0)/0.2);
      if(k>0){ctx.save();ctx.globalAlpha=alpha*eout(k);const fs=RQ_SIZE(base,w.k);
        ctx.translate(x-it.ww/2,y+(1-eout(k))*12);const o=fxPre(w,t,it.ww,fs,alpha*eout(k));const sc=pulse(t,w)*o.sc;ctx.translate(o.dx,o.dy);ctx.scale(sc,sc);
        ctx.font=rqFont(w.k,fs);ctx.fillStyle=w.k?RQ.key:(opt.color||RQ.ink);ctx.textAlign='center';ctx.fillText(w.w,0,0);
        if(w.k){const u=eout(clamp((t-w.t0-0.15)/0.4));ctx.strokeStyle=RQ.key;ctx.globalAlpha*=0.55;ctx.lineWidth=2.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(it.ww/2,fs*0.62);ctx.lineTo(it.ww/2-it.ww*u,fs*0.62);ctx.stroke()}
        ctx.restore()}
      x-=it.ww+sp}
    y+=lh}
  ctx.restore();
}
/* بطاقة الختام */
function endCard(t){const k=ease(t/0.5);ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
  ctx.drawImage(PAPER,0,0);
  ctx.font=font(64,700,'Ruqaa');ctx.fillStyle=RQ.line;ctx.fillText('كان خلقه القرآن',W/2,700);
  const y=800,h=380;ctx.strokeStyle=RQ.ink;ctx.lineWidth=2.2;ctx.strokeRect(230,y,620,h);ctx.strokeStyle=RQ.key;ctx.lineWidth=1.2;ctx.strokeRect(244,y+14,592,h-28);
  rqCorners(230,y,620,h,k);
  ctx.font=font(150,700,'Ruqaa');ctx.fillStyle=RQ.key;ctx.fillText(TL.episode||'الرحمة',W/2,y+h/2+10);ctx.restore()}
function rqCorners(x,y,w,h,k){ctx.save();ctx.strokeStyle=RQ.key;ctx.lineWidth=3;const L=36*eout(k),o=12;
  for(const [cx,cy,sx,sy] of [[x-o,y-o,1,1],[x+w+o,y-o,-1,1],[x-o,y+h+o,1,-1],[x+w+o,y+h+o,-1,-1]]){ctx.beginPath();ctx.moveTo(cx+sx*L,cy);ctx.lineTo(cx,cy);ctx.lineTo(cx,cy+sy*L);ctx.stroke();
    ctx.fillStyle=RQ.key;ctx.beginPath();ctx.arc(cx+sx*6,cy+sy*6,3,0,7);ctx.fill()}ctx.restore()}
function inkWord(txt,x,y,size,col,al,fam='Ruqaa',w=700){if(al<=0)return;ctx.save();ctx.globalAlpha=al;ctx.font=font(size,w,fam);ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.fillText(txt,x,y);ctx.restore()}
/* كلمة تُكتب بالقلم: مسح من اليمين لليسار */
function penWord(txt,x,y,size,col,k,al=1,fam='Ruqaa'){if(k<=0||al<=0)return;ctx.save();ctx.globalAlpha=al;ctx.font=font(size,700,fam);const ww=ctx.measureText(txt).width;
  ctx.beginPath();ctx.rect(x+ww/2-ww*eout(k)-8,y-size,ww*eout(k)+16,size*2);ctx.clip();ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.fillText(txt,x,y);ctx.restore();return ww}
/* بطاقات العلماء بنسخة الورق: بطاقة عاجية بإطار بني، والاسم رقعة حمراء، وأعمدة صوت الشيخ بالحبر */
CUES.scholarCards=(lt,D,c,a)=>{const names=c.names,F=c.marks.map(m=>m-c.t0),Z=640;
  const Pz=k=>k<0?-Z*1.6:k*Z*1.15-Z;let cam=Pz(-1);for(let k=0;k<F.length;k++){if(lt>=F[k]-0.9)cam=lerp(Pz(k-1),Pz(k),ease(clamp((lt-F[k]+0.9)/1.1)))}
  const order=names.map((n,k)=>k).sort((p,q)=>q-p);
  for(const k of order){const z=k*Z*1.15-cam;if(z<120)continue;const s=Z/z;const al=a*clamp((z-120)/260)*clamp(1.6-(s-1)*1.2);if(al<=0.01)continue;
    const x=540+(k%2?-1:1)*420*(1-s),y=(c.cy||0)-300*(1-s);const bl=Math.min(14,Math.abs(z-Z)/45);
    ctx.save();ctx.globalAlpha=al;if(bl>0.4)ctx.filter=`blur(${bl.toFixed(1)}px)`;ctx.translate(x-540,y);ctx.scale(s,s);
    const w=640,h=230;ctx.shadowColor='rgba(90,60,30,.25)';ctx.shadowBlur=30;ctx.shadowOffsetY=12;ctx.fillStyle='#FBF6EC';ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,14);ctx.fill();ctx.shadowColor='transparent';
    ctx.strokeStyle=RQ.line;ctx.lineWidth=2;ctx.stroke();ctx.strokeStyle=RQ.key;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(-w/2+12,-h/2+12,w-24,h-24,8);ctx.stroke();
    ctx.font=font(66,700,'Ruqaa');ctx.fillStyle=RQ.key;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.fillText(names[k],0,-30);
    const live=lt>=F[k]&&(k===F.length-1||lt<F[k+1]-0.6)&&Math.abs(z-Z)<120;
    const n=33,bw=440;for(let i=0;i<n;i++){const d=Math.abs(i-(n-1)/2)/((n-1)/2);const v=live?ENV(lt+c.t0-d*0.5):0;const hh=5+64*v*(1-d*0.35);
      ctx.fillStyle=i%2?RQ.line:RQ.key;ctx.globalAlpha=al*(live?0.85:0.3);ctx.beginPath();ctx.roundRect(-bw/2+i*(bw/(n-1))-3,60-hh/2,6,hh,3);ctx.fill()}
    ctx.restore()}};

/* ================= المجسّمات (three.js) ================= */
const R3S=1080/1080; // كانفس المجسّم مربّع 1080، يُلصق في وسط المشهد
function draw3D(y){if(!window.R3)return;R3.frame(1080,1080);const cv=R3.render();ctx.drawImage(cv,-540,y-540,1080,1080)}
/* ملء الشاشة العمودية (للكاميرا المتحركة): c مركز المشهد */
function draw3DFull(c){R3.frame(1080,1920);const cv=R3.render();ctx.drawImage(cv,-(c.x??540),-(c.y??720),1080,1920)}

/* المقطع ٠١ — أ: «صفة الرحمة»: الكلمة مستلقية على الورق، ثم تقوم مجسّمة حمراء وتلتفت للناظر، وظلها على الورق */
CUES.rahma3D=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;R3.hideAll();R3.obj('rahma','الرحمة',{height:1.25,depth:0.3,bevel:0.035});
  const up=settle(clamp((t-M[0]+0.25)/1.1)),pre=ease(clamp(t/0.9));
  const sway=Math.sin(t*0.9)*0.12*(1-0.6*up);
  R3.set('rahma',{x:0,y:lerp(-0.3,0.1,up),z:lerp(-0.45,0.2,up),rx:lerp(-1.35,-0.08,up),ry:sway+lerp(0.5,0,up)*0.6,rz:0,s:lerp(0.85,1,up),al:a*pre});
  R3.cam({z:lerp(7.6,6.6,ease(clamp(t/D))),y:0.15,x:Math.sin(t*0.35)*0.25});R3.shadow(0.22*a);draw3D(0)};

/* المقطع ٠١ — ب: ر ح م حروف مجسّمة تسقط على الورق واحداً واحداً، ثم تتلاصق «أصلٌ واحد»،
   ثم تتفرّع منها ثلاثة خطوط حبر إلى «الرقّة · العطف · الرأفة» */
const DROP=(t,at)=>{const u=t-at;if(u<=0)return{y:3.2,on:0};const f=2.1,z=0.42,w=2*Math.PI*f,wd=w*Math.sqrt(1-z*z);const e=Math.exp(-z*w*u);return{y:3.2*e*Math.cos(wd*u),on:1}};
CUES.root3D=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;R3.hideAll();
  const L=[['r','ر',0.9],['h','ح',1.25],['m','م',1.05]];for(const [n,ch,h] of L)R3.obj(n,ch,{height:h,depth:0.32,bevel:0.04});
  const join=ease(clamp((t-M[3]+0.2)/0.9)),lift=ease(clamp((t-M[4])/0.8));
  const X0=[1.35,0,-1.35],X1=[0.62,0,-0.6];
  L.forEach(([n],i)=>{const d=DROP(t,M[i]-0.15);const tilt=(1-clamp((t-M[i])/0.9))*(i-1)*0.5;
    R3.set(n,{x:lerp(X0[i],X1[i],join),y:0.55+d.y-0.35*lift,z:0,rx:-0.18,ry:(1-join)*(i-1)*-0.35,rz:tilt,s:1-0.18*lift,al:a*d.on});});
  R3.cam({z:6.8-0.3*join,y:0.25,x:Math.sin(t*0.4)*0.2});R3.shadow(0.24*a);draw3D(-120);
  // خطوط الحبر إلى المعاني الثلاثة
  const Y0=40,TX=[300,0,-300],TY=330,words=['الرقّة','العطف','الرأفة'];
  for(let i=0;i<3;i++){const k=clamp((t-M[5+i]+0.35)/0.55);if(k<=0)continue;const p=new Path2D();p.moveTo(0,Y0+60);p.bezierCurveTo(0,Y0+170,TX[i],TY-150,TX[i],TY-50);
    ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=RQ.line;ctx.lineWidth=2.2;ctx.lineCap='round';const LL=520;ctx.setLineDash([LL*eout(k),LL]);ctx.stroke(p);ctx.restore();
    const wk=clamp((t-M[5+i])/0.45);if(wk>0){ctx.save();ctx.globalAlpha=a*eout(wk);ctx.fillStyle=RQ.key;ctx.beginPath();ctx.arc(TX[i],TY-50,5,0,7);ctx.fill();ctx.restore();penWord(words[i],TX[i],TY+20,76,RQ.key,wk,a)}}
  // اسم ابن فارس فوق
  const nk=clamp((t-M[8])/0.5)*(1-clamp((t-M[3])/0.5));if(nk>0){inkWord('قال ابن فارس',0,-470,46,RQ.line,a*nk,'Ruqaa')}};

/* المقطع ٠١ — ج: الجوهري: بطاقة ثم «الرقّة · العطف» */
/* المقطع ٠١ — د: ابن القيم: «المنافع» و«المصالح» تسري على خط إلى نقطة (العبد)،
   ترتجف النقطة عند «كرهتها… وشقّت عليها»، ثم تهدأ ويتّسع حولها حبر دافئ */
CUES.qayyim=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;const DX=-190,DY=80;
  const P0=[360,-170],P1=[240,-320],P2=[60,DY+160],P3=[DX+90,DY];
  const bz=u=>{const m=1-u;return[m*m*m*P0[0]+3*m*m*u*P1[0]+3*m*u*u*P2[0]+u*u*u*P3[0],m*m*m*P0[1]+3*m*m*u*P1[1]+3*m*u*u*P2[1]+u*u*u*P3[1]]};
  // الخط المنقّط يُرسم
  const pk=ease(clamp((t-M[6])/1.0));if(pk>0){const path=new Path2D();path.moveTo(...P0);path.bezierCurveTo(...P1,...P2,...P3);
    ctx.save();ctx.globalAlpha=a*0.7;ctx.strokeStyle=RQ.line;ctx.lineWidth=2.4;ctx.setLineDash([2,14]);ctx.lineCap='round';ctx.lineDashOffset=-t*40;
    ctx.beginPath();ctx.rect(-600,-600,1200,1200);ctx.clip();ctx.stroke(path);ctx.restore()}
  // العبد: دائرة حبر، تمتلئ بما يصلها
  const got=clamp((t-M[0]-1.2)/0.4)*0.5+clamp((t-M[1]-1.2)/0.4)*0.5;
  const shake=clamp((t-M[2])/0.3)*(1-clamp((t-M[4])/0.6)),calm=clamp((t-M[4])/1.2);const jx=Math.sin(t*41)*9*shake,jy=Math.cos(t*37)*6*shake;
  const sq=1-0.16*shake,R0=lerp(64,74,got)+8*calm,X=DX+jx,Y=DY+jy,ap=a*clamp((t-M[6])/0.6);
  for(let i=0;i<4;i++){if(calm<=0)break;const l=((t-M[4])*0.4+i/4)%1;ctx.save();ctx.globalAlpha=a*calm*0.5*(1-l);ctx.strokeStyle=RQ.key;ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(X,Y,R0+l*170,0,7);ctx.stroke();ctx.restore()}
  ctx.save();ctx.globalAlpha=ap;ctx.translate(X,Y);ctx.scale(1/sq,sq);ctx.strokeStyle=RQ.ink;ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,R0,0,7);ctx.stroke();
  ctx.fillStyle=`rgba(156,61,46,${0.12+0.5*got})`;ctx.beginPath();ctx.arc(0,0,R0*lerp(0.25,0.86,got),0,7);ctx.fill();ctx.restore();
  inkWord('العبد',X,Y+R0+46,46,RQ.line,ap,'Naskh');
  // الكلمتان تسريان على الخط وتدخلان الدائرة
  [['المنافع',M[0]],['المصالح',M[1]]].forEach(([w,at])=>{const u=clamp((t-at+0.1)/1.3);if(u<=0||u>=1)return;const e=ease(u);const p=bz(e);
    const sz=lerp(78,30,clamp((e-0.7)/0.3));inkWord(w,p[0],p[1]-6,sz,RQ.key,a*clamp(u*5)*(1-clamp((e-0.9)/0.1)),'Ruqaa')});
  // «وشقّت عليها»: خطوط ضغط على جانبي الدائرة
  const sk=clamp((t-M[3])/0.3)*(1-clamp((t-M[4])/0.5));if(sk>0){ctx.save();ctx.globalAlpha=a*sk;ctx.strokeStyle=RQ.key;ctx.lineWidth=3;ctx.lineCap='round';
    for(const s of [-1,1])for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(X+s*(R0+24),Y+i*26);ctx.lineTo(X+s*(R0+64),Y+i*34);ctx.stroke()}ctx.restore()}
  // اسم ابن القيم
  const nk=clamp((t-M[5])/0.5)*(1-clamp((t-M[0]+0.6)/0.5));if(nk>0)inkWord('قال ابن القيم رحمه الله',0,-200,62,RQ.line,a*nk,'Ruqaa')};

/* المقطع ٠١ — هـ: «رقّةٌ ← تقتضي ← الإحسان للمرحوم» */
CUES.riqqaIhsan=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const k0=clamp((t-M[0])/0.5),k1=clamp((t-M[1]+0.2)/0.6),k2=clamp((t-M[2])/0.55);
  penWord('رقّة',270,0,110,RQ.key,k0,a);
  if(k1>0){ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=RQ.line;ctx.lineWidth=3;ctx.lineCap='round';const x0=150,x1=lerp(150,-90,eout(k1));ctx.beginPath();ctx.moveTo(x0,0);ctx.lineTo(x1,0);ctx.stroke();
    if(k1>0.9){ctx.beginPath();ctx.moveTo(-90,0);ctx.lineTo(-70,-14);ctx.moveTo(-90,0);ctx.lineTo(-70,14);ctx.stroke()}ctx.restore()}
  penWord('الإحسان',-260,0,100,RQ.key,k2,a);
  const k3=clamp((t-M[3])/0.5);if(k3>0){inkWord('للمرحوم',-260,95,46,RQ.line,a*eout(k3),'Naskh');
    for(let i=0;i<3;i++){const l=((t-M[3])*0.5+i/3)%1;ctx.save();ctx.globalAlpha=a*k3*0.4*(1-l);ctx.strokeStyle=RQ.key;ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(-260,0,150+l*80,70+l*40,0,0,7);ctx.stroke();ctx.restore()}}};


/* ================= إطار الآية بنسخة الورق =================
   مستطيل مزدوج بالحبر البني، أركان حمراء، النص بخط المصحف بالحبر والكلمة المفتاحية بالأحمر،
   وتحته «سورة … — الآية …» بالرقعة البنية */
function ayah(t,s,s0,s1){
  const fin=clamp((t-s0)/0.6),fout=s1<TL.dur?1-clamp((t-(s1-0.45))/0.45):1;const a=Math.min(fin,fout);if(a<=0)return;
  const words=grpWords(s.g);const fs=s.fs||70,F=font(fs,400,'AmiriQuran'),maxW=s.maxW||780,lh=fs*1.9;
  ctx.font=F;let nl=1,cw=0;for(const wd of words){if(wd.br){nl++;cw=0;continue}const ww=ctx.measureText(wd.w).width;if(cw&&cw+16+ww>maxW){nl++;cw=0}cw+=(cw?16:0)+ww}
  const cy=s.cy||1260,w=900,h=nl*lh+110,x0=W/2-w/2,y0=cy-h/2;
  const k=eout(clamp((t-s0)/1.0));
  ctx.save();ctx.globalAlpha=a;
  ctx.fillStyle='rgba(251,246,236,.82)';ctx.shadowColor='rgba(90,60,30,.18)';ctx.shadowBlur=26;ctx.shadowOffsetY=10;ctx.fillRect(x0,y0,w,h);ctx.shadowColor='transparent';
  const per=2*(w+h);ctx.strokeStyle=RQ.ink;ctx.lineWidth=2.2;ctx.setLineDash([per*k,per]);ctx.strokeRect(x0,y0,w,h);
  ctx.strokeStyle=RQ.key;ctx.lineWidth=1.1;ctx.globalAlpha=a*0.8;ctx.strokeRect(x0+14,y0+14,w-28,h-28);ctx.setLineDash([]);ctx.globalAlpha=a;
  rqCorners(x0,y0,w,h,clamp((t-s0-0.4)/0.6));
  // معيّن أحمر صغير وسط الحافة العليا
  const hk=clamp((t-s0-0.5)/0.6);if(hk>0){ctx.save();ctx.globalAlpha=a*hk;ctx.fillStyle='#F6EFE3';ctx.fillRect(W/2-30,y0-6,60,12);ctx.fillStyle=RQ.key;ctx.translate(W/2,y0);ctx.rotate(Math.PI/4);const r=11*eout(hk);ctx.fillRect(-r,-r,2*r,2*r);ctx.restore()}
  flowText(words,t,W/2,cy-(nl-1)*lh/2+6,maxW,lh,F,RQ.ink,RQ.key,null,true);
  const last=grp(s.g).slice(-1)[0];const ks=clamp((t-last.t0-0.3)/0.5);
  if(ks>0)inkWord(`سورة ${s.surah} — الآية ${AR(s.num)}`,W/2,y0+h+50,42,RQ.line,a*ks,'Ruqaa');
  ctx.restore();
}

/* ================= المقطع ٠٢: منشور الإطلاقات الأربعة =================
   منشور ورقي مجسّم: وجهه العلوي «إطلاقات الرحمة في القرآن»، ثم ينقلب للأمام،
   وكل إطلاق وجه يدور إليه المنشور بنابض عند ذكره، وظله على الورق */
const PRISM_FACES=[['الأرزاق','أرزاقُ الإنسان والحيوان','الأول'],['الغيث','قطراتُ ماء الغيث: المطر','الثاني'],
  ['العافية','العافيةُ من الابتلاء والامتحان','الثالث'],['النصرة','النصرةُ على أهل العدوان','الرابع']];
function prismFace(i,g,w,h){g.fillStyle='#F6EFE3';g.fillRect(0,0,w,h);
  let s=777+i*31;const im=g.getImageData(0,0,w,h),d=im.data;for(let j=0;j<d.length;j+=4){s=(s*16807)%2147483647;const n=(s/2147483647-0.5)*10;d[j]+=n;d[j+1]+=n*0.9;d[j+2]+=n*0.75}g.putImageData(im,0,0);
  g.strokeStyle=RQ.ink;g.lineWidth=5;g.strokeRect(22,22,w-44,h-44);g.strokeStyle=RQ.key;g.lineWidth=2;g.strokeRect(38,38,w-76,h-76);
  g.fillStyle=RQ.key;for(const [x,y] of [[38,38],[w-38,38],[38,h-38],[w-38,h-38]]){g.beginPath();g.arc(x,y,7,0,7);g.fill()}
  g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
  if(i===4){g.font=font(86,700,'Ruqaa');g.fillStyle=RQ.line;g.fillText('إطلاقات',w/2,h*0.30);g.font=font(190,700,'Ruqaa');g.fillStyle=RQ.key;g.fillText('الرحمة',w/2,h*0.52);
    g.font=font(74,700,'Naskh');g.fillStyle=RQ.ink;g.fillText('في القرآن',w/2,h*0.74);return}
  const [k,sub,ord]=PRISM_FACES[i];
  g.font=font(40,700,'Naskh');g.fillStyle=RQ.line;g.fillText('الإطلاق '+ord,w/2,h*0.2);
  g.font=font(150,700,'Ruqaa');g.fillStyle=RQ.key;g.fillText(k,w/2,h*0.5);
  g.font=font(50,700,'Naskh');g.fillStyle=RQ.ink;g.fillText(sub,w/2,h*0.8)}
CUES.itlaqat=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;R3.hideAll();R3.prism('itl',5,prismFace,{w:2.6,h:1.3});
  // مراحل: يظهر مستلقياً يُري وجهه العلوي، ثم ينقلب للأمام عند M0، ثم يدور إلى كل إطلاق عند M1..M3
  const show=ease(clamp(t/0.8)),tip=settle(clamp((t-M[0])/1.1));
  let ry=0;for(let i=1;i<=3;i++)ry-=settle(clamp((t-M[i])/1.2))*Math.PI/2;
  const fl=Math.sin(t*1.1)*0.05,wob=Math.sin(t*0.7)*0.06;
  R3.set('itl',{x:0,y:0.05+fl,z:0.78,rx:lerp(Math.PI/2-0.32,-0.1,tip),ry:ry+(wob-0.1)*tip,rz:0,s:lerp(0.74,0.9,show),al:a*show});
  R3.cam({z:lerp(7.6,7.2,ease(clamp(t/D))),y:lerp(0.35,-0.25,tip),x:Math.sin(t*0.3)*0.2});R3.sun(-1.6,2.6,9);R3.shadow(0.2*a);draw3D(0);R3.sun()};

/* ================= المقطع ٠٣: ورقة مصحف مجسّمة تنقلب =================
   ورقة ورقية بإطار مزدوج، تُكتب عليها الآية كلمةً كلمة مع صوت الشيخ،
   ثم تنقلب بانحناء حقيقي (الكعب يمين) فتظهر تحتها ورقة الآية الثانية */
const LW=1024,LH=1418;const LEAF={};
function leafBase(seed,surah){const c=document.createElement('canvas');c.width=LW;c.height=LH;const g=c.getContext('2d');
  g.fillStyle='#F7F0E4';g.fillRect(0,0,LW,LH);let s=seed;const im=g.getImageData(0,0,LW,LH),d=im.data;
  for(let j=0;j<d.length;j+=4){s=(s*16807)%2147483647;const n=(s/2147483647-0.5)*11;d[j]+=n;d[j+1]+=n*0.9;d[j+2]+=n*0.75}g.putImageData(im,0,0);
  const v=g.createLinearGradient(LW,0,LW-120,0);v.addColorStop(0,'rgba(120,85,50,.22)');v.addColorStop(1,'rgba(120,85,50,0)');g.fillStyle=v;g.fillRect(LW-120,0,120,LH);
  g.strokeStyle=RQ.ink;g.lineWidth=5;g.strokeRect(46,46,LW-92,LH-92);g.strokeStyle=RQ.key;g.lineWidth=2;g.strokeRect(64,64,LW-128,LH-128);
  g.fillStyle=RQ.key;for(const [x,y] of [[64,64],[LW-64,64],[64,LH-64],[LW-64,LH-64]]){g.beginPath();g.arc(x,y,8,0,7);g.fill()}
  // ترويسة السورة
  g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.strokeStyle=RQ.line;g.lineWidth=2;g.strokeRect(232,110,560,110);g.strokeStyle=RQ.key;g.lineWidth=1;g.strokeRect(244,122,536,86);
  g.font=font(62,700,'Ruqaa');g.fillStyle=RQ.key;g.fillText('سورة '+surah,LW/2,166);
  return c}
function leafDraw(name,gid,t,num,fs=108){const L=LEAF[name];const g=L.cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(L.base,0,0);
  const words=grpWords(gid);const F=font(fs,400,'AmiriQuran'),maxW=850,lh=fs*1.95;
  g.font=F;let nl=1,cw=0;for(const wd of words){const ww=g.measureText(wd.w).width;if(cw&&cw+16+ww>maxW){nl++;cw=0}cw+=(cw?16:0)+ww}
  const keep=ctx;ctx=g;try{flowText(words,t,LW/2,LH/2+20-(nl-1)*lh/2,maxW,lh,F,RQ.ink,RQ.key,null,true);
    const last=words[words.length-1];const k=clamp((t-last.t1-0.1)/0.5);
    if(k>0&&num){g.globalAlpha=k;g.font=font(58,700,'Ruqaa');g.fillStyle=RQ.line;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillText(`الآية ${AR(num)}`,LW/2,LH-150);
      g.strokeStyle=RQ.line;g.lineWidth=1.5;const Lk=120*eout(k);g.beginPath();g.moveTo(LW/2+110,LH-150);g.lineTo(LW/2+110+Lk,LH-150);g.moveTo(LW/2-110,LH-150);g.lineTo(LW/2-110-Lk,LH-150);g.stroke();g.globalAlpha=1}
  }finally{ctx=keep}}
/* صفحات: c.pages=[{g,num,surah,fs}] ، وc.marks أوقات القلب (قلبة بعد كل صفحة إلا الأخيرة) */
CUES.mushafLeaf=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt+c.t0;R3.hideAll();
  const pages=c.pages||[{g:c.g1,num:c.n1,surah:c.surah},{g:c.g2,num:c.n2,surah:c.surah}],N=pages.length;
  const nm=i=>'leaf'+c.t0.toFixed(2)+'_'+i;
  pages.forEach((p,i)=>{const n=nm(i);if(!LEAF[n]){const cv=document.createElement('canvas');cv.width=LW;cv.height=LH;LEAF[n]={cv,base:leafBase(91+i*82,p.surah)};R3.leaf(n,cv,{w:2.5,h:2.5*LH/LW})}});
  const up=settle(clamp((lt-0.1)/1.5));
  // قبل كل قلبة: الكتاب ينزاح حتى يصير الكعب في الوسط والكاميرا تبتعد، وبعدها ترجع الصفحة الجديدة للوسط
  let sh=0;for(let k=0;k<N-1&&k<M.length;k++){const op=ease(clamp((lt-M[k]+0.45)/0.8)),back=ease(clamp((lt-M[k]-2.0)/0.9));sh=Math.max(sh,op*(1-back))}
  const rx=lerp(-1.2,-0.2,up)-0.25*sh,fl=Math.sin(lt*0.8)*0.04,X=-1.25*sh*0.92,sc=lerp(0.86,1,up)*(1-0.2*sh);
  pages.forEach((p,i)=>{const n=nm(i);const tin=i===0?ease(clamp(lt/0.8)):clamp((lt-M[i-1]+0.1)/0.3);
    const tout=i<N-1&&i<M.length?1-clamp((lt-M[i]-1.85)/0.35):1;const al=a*tin*tout;
    if(al<=0.005){R3.set(n,{al:0});return}
    const th=i<N-1&&i<M.length?Math.PI*ease(clamp((lt-M[i]-0.35)/1.5)):0;
    leafDraw(n,p.g,t,p.num,p.fs||108);R3.leafUpdate(n,th);
    R3.set(n,{x:X,y:fl,z:0.02*(N-i),rx,ry:0,rz:0,s:sc,al})});
  R3.cam({z:lerp(6.7,6.3,ease(clamp(lt/D)))+2.6*sh,y:-0.3,x:Math.sin(lt*0.3)*0.15});R3.sun(-1.8,2.8,9);R3.shadow(0.2*a);draw3D(0);R3.sun()};

/* ================= ورقة الحديث المجسّمة =================
   ورقة مسطّرة بهامش أحمر، اسم الراوي في رأسها بالرقعة، ويُكتب الحديث بالنسخ على السطور مع صوت الشيخ،
   وعند «رواه …» يُختم عليها ختم أحمر مائل ينضغط على الورقة */
function hadithBase(seed){const c=document.createElement('canvas');c.width=LW;c.height=LH;const g=c.getContext('2d');
  g.fillStyle='#F8F2E6';g.fillRect(0,0,LW,LH);let s=seed;const im=g.getImageData(0,0,LW,LH),d=im.data;
  for(let j=0;j<d.length;j+=4){s=(s*16807)%2147483647;const n=(s/2147483647-0.5)*11;d[j]+=n;d[j+1]+=n*0.9;d[j+2]+=n*0.75}g.putImageData(im,0,0);
  g.strokeStyle='rgba(107,74,50,.28)';g.lineWidth=2;for(let y=330;y<LH-110;y+=118){g.beginPath();g.moveTo(70,y);g.lineTo(LW-70,y);g.stroke()}
  g.strokeStyle='rgba(156,61,46,.65)';g.lineWidth=3;g.beginPath();g.moveTo(LW-120,40);g.lineTo(LW-120,LH-40);g.moveTo(LW-132,40);g.lineTo(LW-132,LH-40);g.stroke();
  g.strokeStyle=RQ.ink;g.lineWidth=4;g.strokeRect(30,30,LW-60,LH-60);return c}
function stampDraw(G,x,y,k,txt){if(k<=0)return;const SC=window._STD||(window._STD=document.createElement('canvas'));SC.width=SC.height=700;const g=SC.getContext('2d');const X0=x,Y0=y;x=350;y=350;const e=Math.min(1,k*1.25),sc=lerp(1.9,1,eout(e)),al=clamp(k*3)*0.88;
  g.save();g.translate(x,y);g.rotate(-0.21);g.scale(sc,sc);g.globalAlpha=al;g.strokeStyle=RQ.key;g.fillStyle=RQ.key;
  g.lineWidth=7;g.beginPath();g.arc(0,0,150,0,7);g.stroke();g.lineWidth=3;g.beginPath();g.arc(0,0,128,0,7);g.stroke();
  for(let i=0;i<24;i++){const a=i*Math.PI/12;g.beginPath();g.arc(Math.cos(a)*139,Math.sin(a)*139,3,0,7);g.fill()}
  g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.font=font(54,700,'Ruqaa');g.fillText('رواه',0,-34);{let fz=64;g.font=font(fz,700,'Ruqaa');while(g.measureText(txt).width>220&&fz>36){fz-=2;g.font=font(fz,700,'Ruqaa')}g.fillText(txt,0,34)}
  // تآكل الحبر
  g.globalCompositeOperation='destination-out';let s=4242;for(let i=0;i<260;i++){s=(s*16807)%2147483647;const r=(s%1500)/10-150;s=(s*16807)%2147483647;const q=(s%1500)/10-150;s=(s*16807)%2147483647;g.globalAlpha=0.5;g.beginPath();g.arc(r,q,1+(s%4),0,7);g.fill()}
  g.restore();G.drawImage(SC,X0-350,Y0-350)}
CUES.hadithLeaf=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt+c.t0;R3.hideAll();const n='had'+c.t0.toFixed(2);const LHw=2.5*LH/LW;
  if(!LEAF[n]){const cv=document.createElement('canvas');cv.width=LW;cv.height=LH;LEAF[n]={cv,base:hadithBase(311)};R3.leaf(n,cv,{w:2.5,h:LHw,receive:true})}
  const L=LEAF[n],g=L.cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(L.base,0,0);
  const fs=c.fs||66,F=font(fs,700,'Naskh'),maxW=LW-228,BW=grpWords(c.g);
  const keep=ctx;ctx=g;try{
    flowText(grpWords(c.head),t,LW/2,170,820,100,font(66,700,'Ruqaa'),RQ.key,RQ.key,null,true);
    flowText(BW,t,(70+LW-158)/2,300,maxW,118,F,RQ.ink,RQ.key,null,false);
    stampDraw(g,300,LH-190,clamp((lt-M[0])/0.45),c.src);
  }finally{ctx=keep}
  // تتبّع السطر الذي يُكتب: نفس التقسيم الذي يستعمله flowText
  g.font=F;const starts=[];let cw=0;for(const w of BW){if(w.br)continue;const ww=g.measureText(w.w).width;if(!starts.length||cw+16+ww>maxW){starts.push(w.t0);cw=ww}else cw+=16+ww}
  const ty=yy=>(0.5-yy/LH)*LHw;let texY=170;texY+=(300-170)*ease(clamp((t-starts[0]+0.3)/0.8));for(let k=1;k<starts.length;k++)texY+=118*ease(clamp((t-starts[k]+0.25)/0.7));
  // المراحل: عام ← قريب يتبع الكتابة ← يبتعد للدعاء والختم
  const M1=mk(c,1),close=ease(clamp((lt-0.6)/1.4))*(1-ease(clamp((lt-M1+0.5)/1.1)));
  const up=settle(clamp((lt-0.1)/1.5)),hit=clamp((lt-M[0]-0.3)/0.5),bump=Math.sin(hit*Math.PI)*(1-hit);
  const rx=lerp(-1.2,-0.2,up)+0.12*close+0.05*bump,fl=Math.sin(lt*0.8)*0.035-0.05*bump,sc=lerp(0.86,1,up)*(1-0.015*bump);
  R3.leafUpdate(n,0);R3.set(n,{x:0,y:fl,z:0,rx,ry:0,rz:0.012*Math.sin(lt*0.5),s:sc,al:a*ease(clamp(lt/0.8))});
  const fy=ty(texY)*Math.cos(0.2)+fl;
  // «اللهم ارحمهما فإني أرحمهما»: شريط ورقي ينهض من الورقة نحو الناظر، يُكتب عليه الدعاء بالرقعة، وظله على الورقة
  const sn='hs'+c.t0.toFixed(2),SW=1024,SH=232;
  if(!LEAF[sn]){const cv=document.createElement('canvas');cv.width=SW;cv.height=SH;const b=document.createElement('canvas');b.width=SW;b.height=SH;const q=b.getContext('2d');
    q.fillStyle='#FBF6EC';q.fillRect(0,0,SW,SH);q.strokeStyle=RQ.key;q.lineWidth=3;q.strokeRect(14,14,SW-28,SH-28);q.lineWidth=1.2;q.strokeRect(26,26,SW-52,SH-52);
    LEAF[sn]={cv,base:b};R3.leaf(sn,cv,{w:2.4,h:2.4*SH/SW})}
  const lw=grp(c.g).slice(-1)[0].words,s0=lw[0].t0-c.t0;
  {const S_=LEAF[sn],q=S_.cv.getContext('2d');q.setTransform(1,0,0,1,0,0);q.drawImage(S_.base,0,0);const kp=ctx;ctx=q;try{flowText(lw,t,SW/2,SH/2+6,960,100,font(84,700,'Ruqaa'),RQ.ink,RQ.key,null,true)}finally{ctx=kp}}
  const r=settle(clamp((lt-s0+0.35)/1.1));
  const lineY=ty(300+118*(starts.length-1))*Math.cos(0.2);
  R3.leafUpdate(sn,0);R3.set(sn,{x:0.05*(1-r),y:lerp(lineY,-0.5,r)+fl,z:lerp(0.03,1.05,r),rx:lerp(-0.2,-0.04,r),ry:0,rz:lerp(0,-0.035,r),s:lerp(0.9,1.06,r),al:a*clamp(r*4)});
  const zc=lerp(lerp(6.8,6.3,ease(clamp(lt/D))),5.0,close),camY=lerp(-0.35,fy-0.15,close);
  R3.cam({z:zc,y:camY,ly:lerp(-0.25,fy,close),x:Math.sin(lt*0.3)*0.12});
  R3.sun(-1.8,2.8,9);R3.shadow(0.2*a);draw3DFull(c);R3.sun()};

/* ================= ورقة مطويّة تنفرد لوحاً لوحاً =================
   كل لوح دعاء: يظهر من خلف اللوح الذي فوقه وينفرد للأسفل على مفصله عند ذكره (أكورديون ورقي مجسّم)،
   واسم الراوي في الأعلى، والختم في الأسفل */
const FW=1024;
function foldTex(txt,keys,i){const PH=Math.round(FW*0.5/2.6),c=document.createElement('canvas');c.width=FW;c.height=PH;const g=c.getContext('2d');
  g.fillStyle=i%2?'#F6EEDF':'#FAF4E9';g.fillRect(0,0,FW,PH);let s=500+i*77;const im=g.getImageData(0,0,FW,PH),d=im.data;
  for(let j=0;j<d.length;j+=4){s=(s*16807)%2147483647;const n=(s/2147483647-0.5)*10;d[j]+=n;d[j+1]+=n*0.9;d[j+2]+=n*0.75}g.putImageData(im,0,0);
  g.strokeStyle='rgba(107,74,50,.35)';g.lineWidth=2;g.beginPath();g.moveTo(0,1);g.lineTo(FW,1);g.stroke();
  g.strokeStyle=RQ.key;g.lineWidth=2;g.beginPath();g.moveTo(40,0);g.lineTo(40,PH);g.moveTo(FW-40,0);g.lineTo(FW-40,PH);g.stroke();
  g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.font=font(112,700,'Ruqaa');
  const parts=txt.split(' ');let tw=0;const ws=parts.map(p=>{const w=g.measureText(p).width;tw+=w;return w});tw+=26*(parts.length-1);let x=FW/2+tw/2;
  parts.forEach((p,k)=>{g.fillStyle=keys.includes(p)?RQ.key:RQ.ink;g.fillText(p,x-ws[k]/2,PH/2+8);x-=ws[k]+26});
  g.font=font(40,700,'Naskh');g.fillStyle=RQ.line;g.fillText(AR(i+1),FW-90,PH/2);return c}
CUES.foldDua=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;R3.hideAll();const N=c.panels.length,PW=2.6,PHh=0.5;
  c.panels.forEach((txt,i)=>{const n='fd'+c.t0.toFixed(1)+i;if(!LEAF[n]){const cv=foldTex(txt,c.keys||[],i);LEAF[n]={cv};R3.leaf(n,cv,{w:PW,h:PHh,receive:true});R3.leafUpdate(n,0)}});
  // الراوي في الأعلى
  inkWord(c.head,0,-(c.y-330),62,RQ.key,a*ease(clamp(lt/0.6)),'Ruqaa');
  const tilt=-0.12,sway=Math.sin(lt*0.6)*0.05;let hy=1.25,hz=0,A=tilt;
  for(let i=0;i<N;i++){const n='fd'+c.t0.toFixed(1)+i;const st=M[i]-0.35;const u=settle(clamp((lt-st)/0.85));
    if(lt<st){R3.set(n,{al:0});continue}
    const rel=i===0?-(1-u)*1.4:-(1-u)*Math.PI*0.97;A+=rel;
    const cy=hy-PHh/2*Math.cos(A),cz=hz-PHh/2*Math.sin(A);
    R3.set(n,{x:0,y:cy,z:cz,rx:A,ry:sway,rz:0,s:1,al:a*clamp((lt-st)/0.25)});
    hy-=PHh*Math.cos(A);hz-=PHh*Math.sin(A);
    // التوهّج عند ذكر اللوح: يرتفع قليلاً نحو الناظر (يُحسب في الشكل لاحقاً)
  }
  R3.cam({z:6.4,y:-0.2,ly:-0.05,x:Math.sin(lt*0.3)*0.15});R3.sun(-1.8,2.8,9);R3.shadow(0.2*a);draw3DFull(c);R3.sun();
  // الختم
  const sk=clamp((lt-M[N])/0.45);if(sk>0){const sc=window._STC||(window._STC=document.createElement('canvas'));sc.width=sc.height=640;const q=sc.getContext('2d');stampDraw(q,320,320,sk,c.src);
    ctx.save();ctx.translate(0,c.stampY-c.y);ctx.scale(0.95,0.95);ctx.drawImage(sc,-320,-320);ctx.restore()}};

/* ================= لفافة الحديث =================
   لفافة ورقية بعمودين خشبيين: تنفتح للأسفل والحديث يُكتب عليها، والجزء الملفوف أسطوانة حقيقية تتدحرج،
   والكاميرا تقترب من السطر الأخير (قول النبي ﷺ) ثم يُختم أسفلها */
const SCW=1024,SCH=2048;
function scrollBase(seed){const c=document.createElement('canvas');c.width=SCW;c.height=SCH;const g=c.getContext('2d');
  g.fillStyle='#F7EFE1';g.fillRect(0,0,SCW,SCH);let s=seed;const im=g.getImageData(0,0,SCW,SCH),d=im.data;
  for(let j=0;j<d.length;j+=4){s=(s*16807)%2147483647;const n=(s/2147483647-0.5)*12;d[j]+=n;d[j+1]+=n*0.9;d[j+2]+=n*0.75}g.putImageData(im,0,0);
  const v=g.createLinearGradient(0,0,SCW,0);v.addColorStop(0,'rgba(120,85,50,.16)');v.addColorStop(0.08,'rgba(120,85,50,0)');v.addColorStop(0.92,'rgba(120,85,50,0)');v.addColorStop(1,'rgba(120,85,50,.16)');g.fillStyle=v;g.fillRect(0,0,SCW,SCH);
  g.strokeStyle=RQ.key;g.lineWidth=3;g.strokeRect(46,40,SCW-92,SCH-80);g.lineWidth=1.2;g.strokeRect(58,52,SCW-116,SCH-104);
  return c}
CUES.scrollHadith=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt+c.t0;R3.hideAll();const n='sc'+c.t0.toFixed(2),SH_=2.4*SCH/SCW;
  if(!LEAF[n]){const cv=document.createElement('canvas');cv.width=SCW;cv.height=SCH;LEAF[n]={cv,base:scrollBase(733)};R3.scroll(n,cv,{w:2.4,h:SH_})}
  const L_=LEAF[n],g=L_.cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(L_.base,0,0);
  const fs=68,F=font(fs,700,'Naskh'),maxW=SCW-190,LHt=122,Y0=330,BW=grpWords(c.g);
  const keep=ctx;ctx=g;try{
    flowText(grpWords(c.head),t,SCW/2,170,860,100,font(70,700,'Ruqaa'),RQ.key,RQ.key,null,true);
    g.strokeStyle=RQ.line;g.globalAlpha=ease(clamp(lt/1.5));g.lineWidth=1.5;g.beginPath();g.moveTo(SCW/2-200,240);g.lineTo(SCW/2+200,240);g.stroke();g.globalAlpha=1;
    flowText(BW,t,SCW/2,Y0,maxW,LHt,F,RQ.ink,RQ.key,null,false);
  }finally{ctx=keep}
  const SK=clamp((lt-M[0])/0.45);
  // أسطر النص وأوقات بدايتها
  g.font=F;const starts=[];let cw=0;for(const w of BW){if(w.br)continue;const ww=g.measureText(w.w).width;if(!starts.length||cw+16+ww>maxW){starts.push(w.t0-c.t0);cw=ww}else cw+=16+ww}
  const endY=Y0+LHt*(starts.length-1)+LHt*0.9;
  // مقدار الانفتاح: يسبق الكتابة بسطر
  // تنفتح قبل السطر بمسافة تكفي حتى لا تغطي الأسطوانة شيئاً من الكلام الذي يُكتب
  let need=300;need+=(Y0+190-300)*ease(clamp((lt-0.2)/1.2));for(let k=1;k<starts.length;k++)need+=LHt*ease(clamp((lt-starts[k]+1.3)/0.8));
  const fin=ease(clamp((lt-M[0]+1.2)/1.0));need=lerp(need,Math.min(SCH-60,endY+380),fin);
  if(SK>0)stampDraw(g,250,endY+190,SK,c.src);
  const Lw=need/SCH*SH_;R3.scrollUpdate(n,Lw);
  const yTop=SH_/2-0.25,sway=Math.sin(lt*0.7)*0.03;
  R3.set(n,{x:0,y:yTop,z:0,rx:-0.12,ry:sway,rz:0.01*Math.sin(lt*0.5),s:1,al:a*ease(clamp(lt/0.7))});
  // الكاميرا: تتبع منتصف الجزء المفتوح، ثم تقترب من آخر سطر عند قوله «لله أرحم…»
  const lastY=yTop-(Y0+LHt*(starts.length-1))/SCH*SH_;const push=ease(clamp((lt-starts[starts.length-1]+0.6)/1.2))*(1-ease(clamp((lt-M[0]+0.5)/1.0)));
  const midY=yTop-Lw/2;
  R3.cam({z:lerp(lerp(4.9,6.3,clamp(Lw/SH_)),5.0,push),y:lerp(midY-0.2,lastY-0.15,push),ly:lerp(midY,lastY,push),x:Math.sin(lt*0.3)*0.12});
  R3.sun(-1.8,2.8,9);R3.shadow(0.2*a);draw3DFull(c);R3.sun();};

/* ================= بطاقات تنهض من الورق (كتاب مجسّم) =================
   كل كلمة بطاقة ورقية مفصلها أسفلها: مستلقية ثم تقف عند نطقها، صفوفاً تحت اسم الراوي،
   ثم تقف الجملة الأخيرة حروفاً مجسّمة كبيرة على ورق خالٍ، ثم الختم.
   c.rows=[[مجموعة الكلمات، صفوف بعدد الكلمات]] ، c.big=[[كلمات الصف]...] بترتيب كلمات المجموعة c.bg */
const PX3=0.0028;
function popTex(txt,key){const m=document.createElement('canvas').getContext('2d');m.font=font(112,700,'Ruqaa');const w=Math.ceil(m.measureText(txt).width)+84,h=200;
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.fillStyle='#FAF4E9';g.fillRect(0,0,w,h);
  g.strokeStyle=RQ.line;g.lineWidth=3;g.strokeRect(8,8,w-16,h-16);g.strokeStyle=RQ.key;g.lineWidth=1.4;g.strokeRect(16,16,w-32,h-32);
  g.font=font(112,700,'Ruqaa');g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillStyle=key?RQ.key:RQ.ink;g.fillText(txt,w/2,h/2+8);return cv}
CUES.popWords=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt+c.t0;R3.hideAll();const id='pw'+c.t0.toFixed(1);
  const oy=c.y;
  // انزياح الورقة: عند الجملة الأخيرة تصعد البطاقات خارج الصورة وتأتي الجملة وحدها، فلا يغطي شيء شيئاً
  const B=grpWords(c.bg).filter(w=>!w.br),TR=6.2,S=TR*ease(clamp((t-B[0].t0+0.35)/0.8)),fo=clamp(1-S/0.55);
  ctx.save();ctx.translate(0,-S*269);ctx.globalAlpha=fo;flowText(grpWords(c.head),t,0,330-oy,900,90,font(66,700,'Ruqaa'),RQ.key,RQ.key,undefined,true);
  if(c.sub)flowText(grpWords(c.sub),t,0,440-oy,900,90,font(54,700,'Naskh'),RQ.ink,RQ.key,undefined,true);ctx.restore();
  // البطاقات
  const W=grpWords(c.g).filter(w=>!w.br);let k=0;c.rows.forEach((cnt,ri)=>{const ws=W.slice(k,k+cnt);const items=ws.map((w,j)=>{const n=id+'_'+(k+j);if(!LEAF[n]){const cv=popTex(w.w,w.k);LEAF[n]={cv};R3.leaf(n,cv,{w:cv.width*PX3,h:cv.height*PX3,receive:true});R3.leafUpdate(n,0)}return {n,w,ww:LEAF[n].cv.width*PX3}});
    const gap=0.09,tot=items.reduce((s,i)=>s+i.ww,0)+gap*(items.length-1),s=Math.min(1.3,3.5/tot),hh=200*PX3*s;let x=tot*s/2;const yb=c.rowY-ri*c.rowDY-hh/2+S;
    for(const it of items){const u=settle(clamp((t-it.w.t0+0.3)/0.75)),al=clamp((t-it.w.t0+0.3)/0.2);const A=lerp(-1.45,-0.06,u);const cx=x-it.ww*s/2;x-=(it.ww+gap)*s;
      R3.set(it.n,{x:cx,y:yb+hh/2*Math.cos(A),z:0.02+hh/2*Math.sin(A)*-0+hh/2*Math.abs(Math.sin(A))*0.2,rx:A,ry:0,rz:0,s,al:yb>4.4?0:a*al})}
    k+=cnt});
  // الجملة المجسّمة
  k=0;c.big.forEach((row,ri)=>{const it=row.map(([txt,h,key],j)=>{const n=id+'b'+ri+j;const o=R3.obj(n,txt,key?{height:h,depth:0.26,bevel:0.03}:{height:h,depth:0.22,bevel:0.028,face:0x4A3324,side:0x241810});return {n,ww:o.userData.size.x,w:B[k+j]}});
    const gap=0.3,tot=it.reduce((s,i)=>s+i.ww,0)+gap*(it.length-1),s=Math.min(1,3.3/tot);let x=tot*s/2;
    for(const i of it){const u=settle(clamp((t-i.w.t0+0.2)/0.95));const cx=x-i.ww*s/2;x-=(i.ww+gap)*s;
      R3.set(i.n,{x:cx,y:c.bigY-ri*c.bigDY-TR+S+lerp(-0.25,0,u),z:lerp(-0.4,0.25,u),rx:lerp(-1.35,-0.06,u),ry:Math.sin(lt*0.9+ri)*0.05,rz:0,s:s*lerp(0.85,1,u),al:a*clamp((t-i.w.t0+0.2)/0.2)})}
    k+=row.length});
  R3.cam({z:lerp(7.25,7.0,ease(clamp(lt/D))),y:0,x:Math.sin(lt*0.35)*0.2});R3.sun(-2,3,8);R3.shadow(0.22*a);draw3DFull(c);R3.sun();
  const sk=clamp((lt-M[0])/0.45);if(sk>0)stampDraw(ctx,0,c.stampY-oy,sk,c.src)};

window.init=async function(tl){TL=tl;
  for(const f of ['700 40px Ruqaa','400 40px Ruqaa','700 60px Amiri','400 60px AmiriQuran','700 60px Naskh','400 30px Naskh','700 60px Messiri'])await document.fonts.load(f);await document.fonts.ready;
  PAPER=paperTile();for(let i=0;i<100&&!window.R3;i++)await new Promise(r=>setTimeout(r,50));if(window.R3)await R3.ready;return true};
