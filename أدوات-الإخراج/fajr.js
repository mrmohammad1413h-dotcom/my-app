/* ===== هوية «الفجر» — حلقة العفو. يُحمَّل بعد محرّك clip.html فيستبدل الألوان والخلفية والمكوّنات ===== */
Object.assign(C,{gold:'#E8B98A',gold2:'#F7CFA6',ivory:'#F6F1EA',paper:'#F6F1EA',ink:'#F6F1EA',inkKey:'#F7CFA6'});
const ROSE='232,185,138', PEACH='247,207,166';
function font(sz,w=700,f='Messiri'){return `${w} ${sz}px ${f}`}

/* ---------- الخلفية: ليل يتحوّل فجراً ---------- */
const STARS=Array.from({length:150},(_,i)=>{const r=k=>{const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
  return{x:r(1)*W,y:Math.pow(r(2),1.5)*H*0.6,s:0.6+r(3)*1.7,ph:r(4)*6.28,sp:0.5+r(5)*1.6}});
function archTile(w,h,lw){
  const o=document.createElement('canvas');o.width=w;o.height=h;const g=o.getContext('2d');g.strokeStyle=C.gold;g.lineWidth=lw;
  const arch=(m)=>{g.beginPath();g.moveTo(w*m,h);g.lineTo(w*m,h*0.46);g.quadraticCurveTo(w*m,h*(0.06+m*0.3),w/2,h*(0.04+m*0.3));
    g.quadraticCurveTo(w*(1-m),h*(0.06+m*0.3),w*(1-m),h*0.46);g.lineTo(w*(1-m),h);g.stroke()};
  arch(0.1);g.globalAlpha=0.55;arch(0.16);g.globalAlpha=1;
  g.save();g.translate(w/2,h*0.2);g.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,r=i%2?w*0.035:w*0.055;g.lineTo(r*Math.cos(a),r*Math.sin(a))}g.closePath();g.stroke();g.restore();
  return o;
}
function dawnK(t,T){return clamp(t/T)}
function background(t,T){
  const d=dawnK(t,T);
  const g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,mix('#0B1424','#0F1B30',d));g.addColorStop(0.38,mix('#121F36','#1A2741',d));
  g.addColorStop(0.66,mix('#2A2C48','#3A3654',d));g.addColorStop(0.85,mix('#6B4A55','#8A5A5E',d));g.addColorStop(1,mix('#C98A5E','#E2A274',d));
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  // نجوم تخبو كلما طلع الفجر
  ctx.save();ctx.fillStyle='#FFFFFF';
  for(const s of STARS){const al=(0.22+0.6*(1-s.y/(H*0.6)))*(1-0.6*d)*(0.7+0.3*Math.sin(t*s.sp+s.ph));if(al<=0.02)continue;
    ctx.globalAlpha=al;ctx.beginPath();ctx.arc(s.x,s.y,s.s,0,7);ctx.fill()}
  ctx.restore();
  // طبقتا المحاريب: سرعتان مختلفتان + زوم بطيء
  const z=1+0.05*(t/T);
  const lay=(pat,alpha,dx,dy)=>{ctx.save();ctx.globalAlpha=alpha;ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(dx,dy);
    ctx.fillStyle=ctx.createPattern(pat,'repeat');ctx.fillRect(-W*1.6,-H*1.6,W*3.2,H*3.2);ctx.restore()};
  lay(P1,0.055,-t*3,0);lay(P2,0.035,t*6.5,-t*1.5);
  // توهّج الأفق
  const r=H*(0.55+0.12*d);const hg=ctx.createRadialGradient(W/2,H+80,10,W/2,H+80,r);
  hg.addColorStop(0,`rgba(255,214,170,${0.42+0.25*d})`);hg.addColorStop(0.45,`rgba(232,162,118,${0.16+0.1*d})`);hg.addColorStop(1,'rgba(232,162,118,0)');
  ctx.fillStyle=hg;ctx.fillRect(0,0,W,H);
  const v=ctx.createRadialGradient(W/2,H*0.45,H*0.3,W/2,H*0.45,H*0.8);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(4,8,18,0.35)');
  ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
}
function overlay(t,T){
  ctx.save();ctx.font=font(30,400,'Naskh');ctx.fillStyle=C.ivory;ctx.globalAlpha=.42;ctx.textAlign='center';ctx.direction='rtl';ctx.textBaseline='middle';
  ctx.fillText('الشيخ محمد بن مفلح المطيري رحمه الله',W/2,108);ctx.restore();
  const pr=clamp(t/T);ctx.save();ctx.fillStyle=`rgba(${ROSE},0.16)`;ctx.beginPath();ctx.roundRect(70,H-50,W-140,4,2);ctx.fill();
  ctx.fillStyle=C.gold;ctx.shadowColor=C.gold2;ctx.shadowBlur=10;const w=(W-140)*pr;ctx.beginPath();ctx.roundRect(W-70-w,H-50,w,4,2);ctx.fill();ctx.restore();
}

/* ---------- إطار المحراب (بدل الخرطوشة) ---------- */
function starD(cx,cy,r1,r2){let d='';for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,r=i%2?r2:r1;d+=(i?'L ':'M ')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)+' '}return d+'Z'}
defArt('cartouche',['M -410 150 L -410 -40 Q -410 -192 0 -206 Q 410 -192 410 -40 L 410 150 Z','M -386 128 L -386 -36 Q -386 -168 0 -181 Q 386 -168 386 -36 L 386 128 Z',
  'M -470 150 L -410 150 M 410 150 L 470 150',starD(0,-142,20,12)]);
defArt('smallcart',['M -300 70 L -300 -10 Q -300 -86 0 -92 Q 300 -86 300 -10 L 300 70 Z','M -340 70 L -300 70 M 300 70 L 340 70']);

/* ---------- لوح الحديث الزجاجي ---------- */
function panelPath(x0,y0,w,h,r){const p=new Path2D();p.moveTo(x0,y0+h);p.lineTo(x0,y0+r);p.quadraticCurveTo(x0,y0,x0+r,y0);p.lineTo(x0+w-r,y0);
  p.quadraticCurveTo(x0+w,y0,x0+w,y0+r);p.lineTo(x0+w,y0+h);p.closePath();return p}
function manuscript(t,s,s0,s1){
  const open=ease((t-s0)/1.0),close=s1<TL.dur?ease((t-(s1-0.5))/0.5):0;const a=1-close;if(open<=0||a<=0)return;
  const words=grpWords(s.g);const fs=s.fs||56,F=font(fs,700,'Amiri'),maxW=s.maxW||740,lh=fs*1.8;
  ctx.font=F;let nl=1,cw=0;for(const wd of words){if(wd.br){nl++;cw=0;continue}const ww=ctx.measureText(wd.w).width;if(cw&&cw+16+ww>maxW){nl++;cw=0}cw+=(cw?16:0)+ww}
  const hFull=Math.min(1240,175+nl*lh+(s.seal?250:50));const w=880,x0=W/2-w/2,top=s.top||250;
  const P=panelPath(x0,top,w,hFull,120),Pi=panelPath(x0+18,top+18,w-36,hFull-36,104);
  ctx.save();ctx.globalAlpha=a;
  ctx.save();ctx.beginPath();ctx.rect(0,top-10,W,(hFull+20)*open);ctx.clip();
  ctx.fillStyle='rgba(7,12,26,0.62)';ctx.fill(P);ctx.restore();
  const per=2*hFull+w;ctx.lineCap='round';
  ctx.strokeStyle=C.gold;ctx.lineWidth=2.4;ctx.setLineDash([per*open,per]);ctx.stroke(P);
  ctx.globalAlpha=a*0.5;ctx.lineWidth=1;ctx.stroke(Pi);ctx.setLineDash([]);ctx.globalAlpha=a;
  // رأس اللوح
  const hk=clamp((t-s0-0.5)/0.6);
  if(hk>0){ctx.globalAlpha=a*hk;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.font=font(40,700);ctx.fillStyle=C.gold;
    ctx.fillText(s.head||'حديث شريف',W/2,top+72);const lw=170*eout(hk);ctx.strokeStyle=C.gold;ctx.lineWidth=1.2;ctx.globalAlpha=a*hk*0.6;
    ctx.beginPath();ctx.moveTo(W/2-lw,top+108);ctx.lineTo(W/2+lw,top+108);ctx.stroke();ctx.globalAlpha=a}
  ctx.beginPath();ctx.rect(x0+30,top+30,w-60,hFull-60);ctx.clip();
  flowText(words,t,W/2,top+180,maxW,lh,F,C.ivory,C.gold2,`rgba(${PEACH},.55)`,false);
  ctx.restore();
  if(s.seal&&s.sealAt!==undefined)seal(t,s.sealAt,x0+175,top+hFull-135,a,s.footer,0.95);
}
/* الختم: دائرتان ذهبيتان ورديتان ونجمة ثمانية تدور ببطء */
function seal(t,t0,x,y,a,txt,sz=1){
  const k=clamp((t-t0)/0.55);if(k<=0)return;const lt=t-t0;
  const sc=k<1?lerp(1.7,1,eout(k)):1,al=a*Math.min(1,k*1.6);
  ctx.save();ctx.translate(x,y);ctx.scale(sz,sz);
  if(lt>0.35&&lt<1.8){const l=(lt-0.35)/1.45;ctx.globalAlpha=a*0.5*(1-l);ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,96+l*90,0,7);ctx.stroke()}
  ctx.scale(sc,sc);ctx.globalAlpha=al;
  ctx.fillStyle=`rgba(${ROSE},0.16)`;ctx.beginPath();ctx.arc(0,0,86,0,7);ctx.fill();
  ctx.shadowColor=`rgba(${PEACH},.6)`;ctx.shadowBlur=14;ctx.strokeStyle=C.gold;ctx.lineWidth=3.2;ctx.beginPath();ctx.arc(0,0,92,0,7);ctx.stroke();ctx.shadowBlur=0;
  ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,80,0,7);ctx.stroke();
  ctx.save();ctx.rotate(t*0.15);ctx.globalAlpha=al*0.5;star8(106,70);ctx.stroke();ctx.restore();
  ctx.fillStyle=C.gold2;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
  const parts=txt.replace('رواه ','').split(' ');ctx.font=font(24,700);ctx.fillText('رواه',0,-34);
  if(parts.length===1){ctx.font=font(38,700);ctx.fillText(parts[0],0,12)}else{ctx.font=font(28,700);ctx.fillText(parts[0],0,0);ctx.fillText(parts.slice(1).join(' '),0,36)}
  ctx.restore();
}
/* بطاقة الختام */
function endCard(t){
  const k=ease(t/0.5);
  ctx.save();ctx.globalAlpha=k;
  const g=ctx.createRadialGradient(W/2,930,10,W/2,930,420);g.addColorStop(0,`rgba(${PEACH},.22)`);g.addColorStop(1,`rgba(${PEACH},0)`);ctx.fillStyle=g;ctx.fillRect(0,400,W,1100);
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
  ctx.font=font(60,700);ctx.fillStyle=C.gold;ctx.fillText('كان خلقه القرآن',W/2,700);
  ctx.fillStyle='rgba(7,12,26,0.5)';ctx.save();ctx.translate(W/2,940);ctx.scale(0.8,0.8);ctx.fill(ART.cartouche[0].p);ctx.restore();
  drawArt('cartouche',W/2,940,0.8,1,k,3.2);
  ctx.font=font(130,700);ctx.fillStyle=C.gold2;ctx.shadowColor=`rgba(${PEACH},.6)`;ctx.shadowBlur=30;ctx.fillText(TL.episode||'العفو',W/2,965);
  ctx.restore();
}

/* ===== مشاهد المقطع ٠١ ===== */
function glowDot(x,y,r,al){ctx.save();ctx.globalAlpha=al;const g=ctx.createRadialGradient(x,y,0,x,y,r*5);g.addColorStop(0,'rgba(255,236,206,1)');g.addColorStop(0.25,`rgba(${PEACH},.55)`);g.addColorStop(1,`rgba(${PEACH},0)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*5,0,7);ctx.fill();ctx.fillStyle='#FFF3E0';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.restore()}
const rnd=i=>{const v=Math.sin(i*91.17+3.3)*43758.5453;return v-Math.floor(v)};
// نقاط على محيط نجمة ثمانية
function starPts(N,r1,r2,cx=0,cy=0){const V=[];for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,r=i%2?r2:r1;V.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}
  const L=[];let tot=0;for(let i=0;i<16;i++){const p=V[i],q=V[(i+1)%16];const l=Math.hypot(q[0]-p[0],q[1]-p[1]);L.push(l);tot+=l}
  const out=[];for(let n=0;n<N;n++){let d=n/N*tot,i=0;while(d>L[i]){d-=L[i];i++}const p=V[i],q=V[(i+1)%16],f=d/L[i];out.push([lerp(p[0],q[0],f),lerp(p[1],q[1],f)])}return out}
const SP01=starPts(176,150,93);
Object.assign(CUES,{
 /* افتتاح: أفق يُرسم، وفجر يطلع، وذرّات نور تتجمّع نجمةً */
 dawnOpen:(lt,D,c,a)=>{
  const hy=300,hw=eout(lt/1.8)*440;
  const sy=hy+85-95*ease(lt/D);
  ctx.save();ctx.beginPath();ctx.rect(-540,-900,1080,hy+900);ctx.clip();
  const g=ctx.createRadialGradient(0,sy,0,0,sy,300);g.addColorStop(0,`rgba(255,226,188,${0.75*a})`);g.addColorStop(0.3,`rgba(${PEACH},${0.3*a})`);g.addColorStop(1,`rgba(${PEACH},0)`);
  ctx.fillStyle=g;ctx.fillRect(-540,sy-300,1080,600);
  ctx.globalAlpha=a*clamp((lt-0.4)/1.4);ctx.fillStyle='#FFE2BC';ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=40;ctx.beginPath();ctx.arc(0,sy,64,0,7);ctx.fill();ctx.restore();
  const hg=ctx.createLinearGradient(-hw,0,hw,0);hg.addColorStop(0,`rgba(${PEACH},0)`);hg.addColorStop(0.5,`rgba(${PEACH},${a})`);hg.addColorStop(1,`rgba(${PEACH},0)`);
  ctx.fillStyle=hg;ctx.fillRect(-hw,hy-1.5,hw*2,3);
  // النجمة من ذرّات
  const cy=-120,rot=lt*0.06;
  for(let i=0;i<SP01.length;i++){const st=0.2+rnd(i)*1.4,k=ease((lt-st)/2.2);
    const sx=(rnd(i+7)-0.5)*1000,sy2=cy+(rnd(i+13)-0.5)*900;const [px,py]=SP01[i];
    const rx=px*Math.cos(rot)-py*Math.sin(rot),ry=px*Math.sin(rot)+py*Math.cos(rot);
    const x=lerp(sx,rx,k),y=lerp(sy2,cy+ry,k);const tw=0.65+0.35*Math.sin(lt*3+i);
    ctx.globalAlpha=a*Math.min(1,(lt-st+0.2)*2)*tw*(0.45+0.55*k);if(ctx.globalAlpha<=0)continue;
    ctx.fillStyle=k>0.98?C.gold2:'#FFF1DC';ctx.beginPath();ctx.arc(x,y,1.6+1.4*k,0,7);ctx.fill()}
  // السلام عليكم: دوائر سكينة
  const m=mk(c,0);for(let i=0;i<3;i++){const l=lt-m-i*0.4;if(l<0||l>2.2)continue;ctx.save();ctx.globalAlpha=a*0.5*(1-l/2.2);ctx.strokeStyle=C.gold2;ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(0,cy,170+l*110,0,7);ctx.stroke();ctx.restore()}
 },
 /* القدوم إلى المدينة ثم إلى باب عائشة رضي الله عنها: الشخص نقطة نور */
 journey:(lt,D,c,a)=>{
  const m0=mk(c,0),m1=mk(c,1),m2=mk(c,2);
  const fB=clamp((lt-m1)/0.6);
  if(fB<1){drawArt('madinah',0,0,0.92,clamp(lt/2.2),a*(1-fB),3.2);
    const k=ease((lt-0.6)/(m0+0.9-0.6));const x=lerp(560,40,k),y=138;
    ctx.save();const tg=ctx.createLinearGradient(x,0,x+260,0);tg.addColorStop(0,`rgba(${PEACH},${0.6*a*(1-fB)})`);tg.addColorStop(1,`rgba(${PEACH},0)`);
    ctx.fillStyle=tg;ctx.fillRect(x,y-1.5,Math.min(260,560-x),3);ctx.restore();
    glowDot(x,y-6,6,a*(1-fB)*clamp(lt/0.6));
    const ka=clamp((lt-m0-0.3)/0.8);if(ka>0)labelText('المدينة',-215,ka*(1-fB)*a,48,0);}
  if(fB>0){drawArt('door',0,-20,0.66,clamp((lt-m1)/1.8),a*fB,3.2);
    const k=ease((lt-m1-0.2)/1.4);const x=lerp(330,0,k),y=180;glowDot(x,y,6,a*fB);
    const g=ctx.createRadialGradient(0,40,0,0,40,170);g.addColorStop(0,`rgba(255,226,188,${0.28*a*fB*clamp((lt-m1-1)/1)})`);g.addColorStop(1,'rgba(255,226,188,0)');ctx.fillStyle=g;ctx.fillRect(-180,-140,360,360);
    for(let i=0;i<3;i++){const l=lt-m2-i*0.5;if(l<0||l>1.8)continue;ctx.save();ctx.globalAlpha=a*0.55*(1-l/1.8);ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,20+l*70,8+l*26,0,0,7);ctx.stroke();ctx.restore()}}
 },
 /* تحت لوح الحديث: مصحف يُرسم، ويطلع منه نور هادئ عند «القرآن» */
 mushafLight:(lt,D,c,a)=>{
  const m0=mk(c,0),m1=mk(c,1);
  let gl=0.12+0.3*Math.max(0,1-Math.abs(lt-m0-0.6)/1.6)*clamp((lt-m0)/0.3);gl=Math.max(gl,0.85*clamp((lt-m1)/0.8));
  const g=ctx.createRadialGradient(0,-60,0,0,-60,320);g.addColorStop(0,`rgba(255,226,188,${gl*a})`);g.addColorStop(1,'rgba(255,226,188,0)');ctx.fillStyle=g;ctx.fillRect(-340,-380,680,640);
  drawArt('mushaf',0,0,0.6,clamp(lt/2.4),a,3.2);
  const n=lt>m1?Math.min(40,Math.floor((lt-m1)*26)):0;
  for(let i=0;i<n;i++){const l=((lt-m1)*0.45+rnd(i))%1;const x=(rnd(i+3)-0.5)*240+Math.sin(lt*1.3+i)*10,y=-70-l*230;
    ctx.globalAlpha=a*0.85*Math.sin(l*Math.PI);ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(x,y,2.2,0,7);ctx.fill()}
  ctx.globalAlpha=1;
 },
 /* خريطة معاني قول النووي: محور «القرآن» تتصل به المعاني الستة بخطوط */
 meaningMap:(lt,D,c,a)=>{
  const t=c.t0+lt;const rows=grp('n');const hub=[540,600];
  const pos=[[800,870],[280,870],[800,1060],[280,1060],[800,1250],[280,1250]];
  const hk=clamp(lt/1.4),end=mk(c,0);const fin=clamp((lt-end)/0.8);
  // المحور
  ctx.save();ctx.translate(hub[0],hub[1]);
  const hg=ctx.createRadialGradient(0,0,0,0,0,230);hg.addColorStop(0,`rgba(255,226,188,${a*(0.22+0.4*fin)})`);hg.addColorStop(1,'rgba(255,226,188,0)');ctx.fillStyle=hg;ctx.fillRect(-240,-240,480,480);
  ctx.globalAlpha=a*hk;ctx.strokeStyle=C.gold;ctx.lineWidth=2.6;ctx.save();ctx.rotate(lt*0.12);star8(128*eout(hk),84*eout(hk));ctx.stroke();ctx.restore();
  ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,74*eout(hk),0,7);ctx.stroke();
  ctx.font=font(52,700);ctx.fillStyle=C.gold2;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.shadowColor=`rgba(${PEACH},.7)`;ctx.shadowBlur=22+18*fin;
  ctx.fillText('القرآن',0,4);ctx.restore();
  rows.forEach((r,i)=>{const [x,y]=pos[i];const lk=clamp((t-r.t0+0.25)/0.6);if(lk<=0)return;
    const p=new Path2D();p.moveTo(hub[0],hub[1]+130);p.bezierCurveTo(hub[0],hub[1]+230,x,y-150,x,y-46);
    ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=C.gold;ctx.lineWidth=2;const L=420;ctx.setLineDash([L*eout(lk),L]);ctx.stroke(p);ctx.restore();
    // نور يسري من المعنى إلى المحور بعد «انتهى»
    if(fin>0){for(let j=0;j<2;j++){const f=((lt-end)*0.55+j*0.5+i*0.13)%1,u=1-f;
      const bx=Math.pow(1-u,3)*hub[0]+3*Math.pow(1-u,2)*u*hub[0]+3*(1-u)*u*u*x+u*u*u*x,by=Math.pow(1-u,3)*(hub[1]+130)+3*Math.pow(1-u,2)*u*(hub[1]+230)+3*(1-u)*u*u*(y-150)+u*u*u*(y-46);
      glowDot(bx,by,3,a*fin*Math.sin(f*Math.PI))}}
    ctx.save();ctx.globalAlpha=a*eout(lk);ctx.fillStyle=C.gold2;ctx.translate(x,y-46);ctx.rotate(Math.PI/4);ctx.fillRect(-6,-6,12,12);ctx.restore();
    // النص كلمة كلمة
    ctx.save();ctx.textBaseline='middle';ctx.direction='rtl';let fs=50;
    const meas=()=>r.words.reduce((s,w)=>{ctx.font=font(w.k?Math.round(fs*1.12):fs,700);return s+ctx.measureText(w.w).width+14},-14);
    let tw=meas();while(tw>470&&fs>36){fs-=2;tw=meas()}
    let xx=x+tw/2;
    for(const w of r.words){const f=font(w.k?Math.round(fs*1.12):fs,700);ctx.font=f;const ww=ctx.measureText(w.w).width;const kk=clamp((t-w.t0)/0.25);
      if(kk>0){ctx.save();ctx.globalAlpha=a*eout(kk);ctx.translate(xx-ww/2,y+18+(1-eout(kk))*12);const sc=w.k?1+0.1*Math.sin(clamp((t-w.t0)/0.45)*Math.PI):1;ctx.scale(sc,sc);
        ctx.fillStyle=w.k?C.gold2:C.ivory;ctx.shadowColor=w.k?`rgba(${PEACH},.6)`:'rgba(0,0,0,.4)';ctx.shadowBlur=w.k?18+12*fin:8;ctx.textAlign='center';ctx.fillText(w.w,0,0);ctx.restore()}
      xx-=ww+14}
    ctx.restore()});
 },
});
window.init=async function(tl){TL=tl;
  for(const f of ['700 60px Amiri','400 60px AmiriQuran','700 60px Messiri','400 30px Messiri','400 30px Naskh'])await document.fonts.load(f);await document.fonts.ready;
  P1=archTile(300,420,1.6);P2=archTile(190,270,1.1);return true};
/* القياس بخط الكابشن نفسه حتى لا تتلاصق الكلمات */
function layoutWords(words,maxW,sizeOf,fam='Messiri'){
  const lines=[];let line=[],lw=0;const sp=sizeOf(false)*0.3;
  for(const w of words){if(w.br){if(line.length){lines.push({items:line,w:lw});line=[];lw=0}continue}
    ctx.font=font(sizeOf(w.k),fam==='AmiriQuran'?400:700,fam);const ww=ctx.measureText(w.w).width;
    if(line.length&&lw+sp+ww>maxW){lines.push({items:line,w:lw});line=[];lw=0}
    line.push({w,ww});lw+=(line.length>1?sp:0)+ww}
  if(line.length)lines.push({items:line,w:lw});return {lines,sp};
}

/* ---------- إطار الآية: محراب يرسم نفسه ---------- */
function ayah(t,s,s0,s1){
  const fin=clamp((t-s0)/0.6),fout=s1<TL.dur?1-clamp((t-(s1-0.45))/0.45):1;const a=Math.min(fin,fout);if(a<=0)return;
  const words=grpWords(s.g);const fs=s.fs||78,F=font(fs,400,'AmiriQuran'),maxW=s.maxW||720,lh=fs*1.95;
  ctx.font=F;let nl=1,cw=0;for(const wd of words){const ww=ctx.measureText(wd.w).width;if(cw&&cw+16+ww>maxW){nl++;cw=0}cw+=(cw?16:0)+ww}
  const cy=s.cy||700,w=860,x0=W/2-w/2,bodyH=nl*lh+90,archH=150,top=cy-bodyH/2-archH,bot=cy+bodyH/2;
  const mk_=(m)=>{const p=new Path2D();p.moveTo(x0+m,bot-m);p.lineTo(x0+m,top+archH);p.quadraticCurveTo(x0+m,top+m*0.6,W/2,top+m);p.quadraticCurveTo(x0+w-m,top+m*0.6,x0+w-m,top+archH);p.lineTo(x0+w-m,bot-m);p.closePath();return p};
  const P=mk_(0),Pi=mk_(22);const k=clamp((t-s0)/1.4),per=2*(bot-top)+w*1.8;
  ctx.save();ctx.globalAlpha=a*clamp((t-s0)/0.8);ctx.fillStyle='rgba(7,12,26,0.55)';ctx.fill(P);ctx.globalAlpha=a;
  ctx.lineCap='round';ctx.strokeStyle=C.gold;ctx.lineWidth=2.6;ctx.shadowColor=`rgba(${PEACH},.5)`;ctx.shadowBlur=12;
  ctx.setLineDash([per*eout(k),per]);ctx.stroke(P);ctx.globalAlpha=a*0.55;ctx.lineWidth=1.1;ctx.stroke(Pi);ctx.setLineDash([]);ctx.shadowBlur=0;
  ctx.globalAlpha=a*clamp((t-s0-0.8)/0.6);ctx.save();ctx.translate(W/2,top+62);ctx.rotate(t*0.2);star8(22,13);ctx.strokeStyle=C.gold;ctx.lineWidth=1.8;ctx.stroke();ctx.restore();
  ctx.globalAlpha=a;
  flowText(words,t,W/2,cy-(nl-1)*lh/2-25,maxW,lh,F,'#FFFFFF',C.gold2,`rgba(${PEACH},.7)`,true);
  const last=grp(s.g).slice(-1)[0];const ks=clamp((t-last.t1)/0.6);
  if(ks>0){ctx.globalAlpha=a*ks;ctx.font=font(40,400);ctx.fillStyle=C.gold;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
    ctx.fillText(`سورة ${s.surah} — الآية ${AR(s.num)}`,W/2,bot+56)}
  ctx.restore();
}
function gword(txt,x,y,size,col,al,fam='Amiri',glow=0){if(al<=0)return;ctx.save();ctx.globalAlpha=al;ctx.font=font(size,fam==='AmiriQuran'?400:700,fam);ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
  if(glow){ctx.shadowColor=`rgba(${PEACH},.7)`;ctx.shadowBlur=glow}ctx.fillText(txt,x,y);ctx.restore()}
function shapeAt(kind,x,y,r,k,al){ctx.save();ctx.translate(x,y);ctx.globalAlpha=al;ctx.strokeStyle=C.gold2;ctx.lineWidth=2.6;ctx.shadowColor=`rgba(${PEACH},.6)`;ctx.shadowBlur=10;
  const n={tri:3,sq:4,hex:6}[kind];const p=new Path2D();
  if(kind==='circ')p.arc(0,0,r,-Math.PI/2,Math.PI*1.5);else if(kind==='star'){for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,rr=i%2?r*0.62:r;i?p.lineTo(rr*Math.cos(a),rr*Math.sin(a)):p.moveTo(rr*Math.cos(a),rr*Math.sin(a))}p.closePath()}
  else{for(let i=0;i<=n;i++){const a=i*2*Math.PI/n-Math.PI/2+(kind==='sq'?Math.PI/4:0);i?p.lineTo(r*Math.cos(a),r*Math.sin(a)):p.moveTo(r*Math.cos(a),r*Math.sin(a))}}
  const L=r*7;ctx.setLineDash([L*eout(k),L]);ctx.stroke(p);ctx.restore()}

/* ===== مشاهد المقطع ٠٢ ===== */
Object.assign(CUES,{
 /* الخُلْق / الخُلُق → السجية */
 lexWord:(lt,D,c,a)=>{const m0=mk(c,0),m1=mk(c,1),m2=mk(c,2);const mg=eout(clamp((lt-m2)/0.8));
  const k0=eout(clamp((lt-m0+0.1)/0.5)),k1=eout(clamp((lt-m1+0.1)/0.5));
  gword('خُلْق',lerp(230,0,mg),-10+(1-k0)*20,150,C.ivory,a*k0*(1-mg),'Amiri',0);
  gword('بسكون اللام',230,120,40,C.gold,a*k0*(1-mg),'Messiri');
  gword('أو',0,0,54,C.gold,a*k1*(1-mg),'Messiri');
  gword('خُلُق',lerp(-230,0,mg),-10+(1-k1)*20,150,C.ivory,a*k1*(1-mg),'Amiri',0);
  gword('أو بضمّها',-230,120,40,C.gold,a*k1*(1-mg),'Messiri');
  if(lt>m2){gword('السَّجِيّة',0,0,150,C.gold2,a*mg,'Amiri',30);
    for(let i=0;i<3;i++){const l=lt-m2-i*0.4;if(l<0||l>2.2)continue;ctx.save();ctx.globalAlpha=a*0.5*(1-l/2.2);ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,230+l*100,90+l*50,0,0,7);ctx.stroke();ctx.restore()}}
 },
 /* الباطنة نور في دائرة مغلقة، والظاهرة يخرج منها إلى أشكال مختلفة */
 innerOuter:(lt,D,c,a)=>{const m0=mk(c,0),m1=mk(c,1),m2=mk(c,2),m3=mk(c,3);
  const rk=clamp(lt/1.2),open=eout(clamp((lt-m1)/0.8));const R=lerp(150,120,eout(clamp((lt-m0)/0.8)))*(1-open)+150*open;
  const core=0.35+0.65*eout(clamp((lt-m0)/0.6));
  const g=ctx.createRadialGradient(0,0,0,0,0,R*1.1);g.addColorStop(0,`rgba(255,232,200,${a*core})`);g.addColorStop(0.35,`rgba(${PEACH},${a*core*0.45})`);g.addColorStop(1,`rgba(${PEACH},0)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R*1.1,0,7);ctx.fill();
  ctx.save();ctx.strokeStyle=C.gold;ctx.lineWidth=3;ctx.globalAlpha=a;const gap=open*0.32;
  for(let i=0;i<5;i++){const a0=i*2*Math.PI/5-Math.PI/2+gap,a1=(i+1)*2*Math.PI/5-Math.PI/2-gap;ctx.beginPath();ctx.arc(0,0,R,a0,a0+(a1-a0)*rk);ctx.stroke()}ctx.restore();
  const kinds=['star','sq','circ','tri','hex'];
  for(let i=0;i<5;i++){const an=(i+0.5)*2*Math.PI/5-Math.PI/2+Math.PI/5-Math.PI/5;const ang=i*2*Math.PI/5-Math.PI/2;
    const f=eout(clamp((lt-m1-i*0.12)/0.9));if(f<=0)continue;const r2=lerp(R,330,f);
    ctx.save();ctx.globalAlpha=a*0.8;ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(Math.cos(ang)*R,Math.sin(ang)*R);ctx.lineTo(Math.cos(ang)*r2,Math.sin(ang)*r2);ctx.stroke();ctx.restore();
    glowDot(Math.cos(ang)*r2,Math.sin(ang)*r2,4,a*(1-clamp((lt-m2-i*0.2)/0.4)));
    const sk=clamp((lt-m2-i*0.22)/0.8);if(sk>0){const pu=lt>m3?1+0.12*Math.sin(clamp((lt-m3-i*0.1)/0.6)*Math.PI):1;shapeAt(kinds[i],Math.cos(ang)*395,Math.sin(ang)*395,60*pu,sk,a)}}
 },
 /* تحت الآية: الفجر يطلع كاملاً */
 dawnRise:(lt,D,c,a)=>{const m0=mk(c,0);const hy=40,sy=hy+40-140*ease(lt/Math.max(2,D));
  const big=1+0.35*eout(clamp((lt-m0)/1.2));
  ctx.save();ctx.beginPath();ctx.rect(-540,-600,1080,hy+600);ctx.clip();
  const g=ctx.createRadialGradient(0,sy,0,0,sy,320*big);g.addColorStop(0,`rgba(255,226,188,${0.8*a})`);g.addColorStop(0.3,`rgba(${PEACH},${0.3*a})`);g.addColorStop(1,`rgba(${PEACH},0)`);
  ctx.fillStyle=g;ctx.fillRect(-540,sy-340*big,1080,680*big);
  ctx.globalAlpha=a;ctx.fillStyle='#FFE2BC';ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=40;ctx.beginPath();ctx.arc(0,sy,66,0,7);ctx.fill();ctx.restore();
  const hw=eout(lt/1.4)*460;const hg=ctx.createLinearGradient(-hw,0,hw,0);hg.addColorStop(0,`rgba(${PEACH},0)`);hg.addColorStop(0.5,`rgba(${PEACH},${a})`);hg.addColorStop(1,`rgba(${PEACH},0)`);
  ctx.fillStyle=hg;ctx.fillRect(-hw,hy-1.5,hw*2,3);
 },
 /* امتثال القرآن أمرًا ونهيًا → قطع زخرفة تتعاشق نجمةً: سجيةً وخُلُقًا */
 command:(lt,D,c,a)=>{const m0=mk(c,0),m1=mk(c,1),m2=mk(c,2),m3=mk(c,3);
  const my=-170;drawArt('mushaf',0,my,0.5,clamp(lt/2.0),a,3.2);
  const g=ctx.createRadialGradient(0,my-40,0,0,my-40,220);g.addColorStop(0,`rgba(255,226,188,${0.3*a})`);g.addColorStop(1,'rgba(255,226,188,0)');ctx.fillStyle=g;ctx.fillRect(-240,my-260,480,440);
  const node=[[260,90,'أمرًا',m0],[-260,90,'نهيًا',m1]];const sy=310,mg=eout(clamp((lt-m2)/1.6));
  for(const [x,y,txt,m] of node){const k=eout(clamp((lt-m+0.15)/0.6));if(k<=0)continue;
    const p=new Path2D();p.moveTo(0,my+110);p.bezierCurveTo(0,my+190,x,y-110,x,y-40);
    ctx.save();ctx.globalAlpha=a*(1-mg*0.6);ctx.strokeStyle=C.gold;ctx.lineWidth=2.2;ctx.setLineDash([360*k,400]);ctx.stroke(p);ctx.restore();
    gword(txt,x,y,64,C.gold2,a*k*(1-mg),'Messiri',18)}
  if(lt>m2-0.1){for(let i=0;i<8;i++){const src=i<4?node[0]:node[1];const f=eout(clamp((lt-m2-i*0.08)/1.4));const rot=i*Math.PI/4;
    const x=lerp(src[0],0,f),y=lerp(src[1],sy,f);girihPiece(x+Math.sin(rot)*(1-f)*40,y-Math.cos(rot)*(1-f)*40,rot+(1-f)*1.2,0.85,a*clamp((lt-m2)/0.4),C.gold2)}
    const done=clamp((lt-m3)/0.8);if(done>0){ctx.save();ctx.translate(0,sy);for(let i=0;i<3;i++){const l=lt-m3-i*0.4;if(l<0||l>2.4)continue;ctx.globalAlpha=a*0.45*(1-l/2.4);ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,150+l*90,0,7);ctx.stroke()}
      ctx.globalAlpha=a*done*0.35;star8(55,24);ctx.fillStyle=C.gold2;ctx.fill();ctx.restore()}}
 },
});

/* ===== مشاهد المقطع ٠٣: معنى العفو ===== */
function halo(x,y,r,al){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,226,188,${al})`);g.addColorStop(1,'rgba(255,226,188,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}
function wavy(x0,x1,y,amp,seed){const p=new Path2D();const n=Math.max(6,Math.round((x0-x1)/26));for(let j=0;j<=n;j++){const x=lerp(x0,x1,j/n),yy=y+Math.sin(j*1.7+seed)*amp+Math.sin(j*0.6+seed*2)*amp*0.6;j?p.lineTo(x,yy):p.moveTo(x,yy)}return p}
Object.assign(CUES,{
 /* ترك الشيء: حلقة تنفتح فيتحرّر النور / يعفو عن الإنسان: حبلُ مؤاخذةٍ مشدود بين نقطتين يذوب عند «الترك» */
 release:(lt,D,c,a)=>{const m0=mk(c,0),m1=mk(c,1),m2=mk(c,2);
  const p1=1-clamp((lt-(m1-1.2))/0.6);
  if(p1>0){const op=eout(clamp((lt-m0)/0.9));const up=ease(clamp((lt-m0-0.3)/2.2));
    halo(0,-up*170,140,a*p1*(0.35+0.3*op));
    ctx.save();ctx.globalAlpha=a*p1;ctx.strokeStyle=C.gold;ctx.lineWidth=3.2;ctx.shadowColor=`rgba(${PEACH},.5)`;ctx.shadowBlur=10;
    for(const sgn of [1,-1]){ctx.save();ctx.translate(sgn*op*70,0);ctx.rotate(sgn*op*0.5);ctx.beginPath();ctx.arc(0,0,92,sgn>0?-Math.PI/2+0.08:Math.PI/2+0.08,sgn>0?Math.PI/2-0.08:Math.PI*1.5-0.08);ctx.stroke();ctx.restore()}
    ctx.restore();
    ctx.save();ctx.translate(0,-up*170);ctx.rotate(Math.PI/4+lt*0.3*op);ctx.globalAlpha=a*p1;ctx.fillStyle='#FFE9CC';ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=24;ctx.fillRect(-20,-20,40,40);ctx.restore()}
  const p2=clamp((lt-(m1-0.9))/0.7);
  if(p2>0){const L=[-230,40],R=[230,40];const br=clamp((lt-m2)/0.25);
    if(br<1){const vib=Math.sin(lt*40)*3*(1-br);ctx.save();ctx.globalAlpha=a*p2*(1-br);ctx.strokeStyle=mix('#E9967A',C.gold2,0.3);ctx.lineWidth=3;
      ctx.beginPath();ctx.moveTo(L[0]+14,L[1]);ctx.quadraticCurveTo(0,L[1]+vib,R[0]-14,R[1]);ctx.stroke();ctx.restore()}
    if(lt>m2){for(let i=0;i<34;i++){const f=clamp((lt-m2)/1.8),x=lerp(L[0],R[0],i/33),y=L[1]+f*f*90*(0.6+rnd(i)*0.8)+Math.sin(i)*4;
      ctx.globalAlpha=a*(1-f)*0.9;ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(x+(rnd(i+5)-0.5)*30*f,y,2.2,0,7);ctx.fill()}ctx.globalAlpha=1;
      for(let i=0;i<2;i++){const l=lt-m2-0.3-i*0.4;if(l<0||l>2)continue;for(const P of [L,R]){ctx.save();ctx.globalAlpha=a*0.45*(1-l/2);ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.arc(P[0],P[1],20+l*60,0,7);ctx.stroke();ctx.restore()}}}
    glowDot(L[0],L[1],7,a*p2);glowDot(R[0],R[1],7,a*p2)}
 },
 /* المحو والطمس: أسطر مكتوبة يمحوها نور، ثم يُطمَس أثرها ذرّاتٍ */
 erase:(lt,D,c,a)=>{const m0=mk(c,0),m1=mk(c,1);const rows=[-90,0,90],x0=270,x1=-270;
  const bx=lerp(330,-330,ease(clamp((lt-m0)/1.0)));const swept=lt>m0;const ghost=1-clamp((lt-m1)/0.9);
  rows.forEach((y,i)=>{const p=wavy(x0-(i==2?60:0),x1,y,7,i*2.3);const wk=clamp((lt-i*0.25)/0.8);
    ctx.save();ctx.strokeStyle=C.ivory;ctx.lineWidth=4;ctx.lineCap='round';const Ln=700;ctx.setLineDash([Ln*eout(wk),Ln]);
    ctx.globalAlpha=a*0.85;ctx.beginPath();ctx.rect(-540,-300,swept?bx+540:1080,600);ctx.clip();ctx.stroke(p);ctx.restore();
    if(swept){ctx.save();ctx.globalAlpha=a*0.16*ghost;ctx.strokeStyle=C.ivory;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.rect(bx,-300,600,600);ctx.clip();ctx.stroke(p);ctx.restore()}});
  if(lt>m0&&lt<m0+1.3){ctx.save();ctx.translate(bx,0);ctx.scale(1,2.6);const g=ctx.createRadialGradient(0,0,0,0,0,70);g.addColorStop(0,`rgba(255,236,206,${0.6*a})`);g.addColorStop(1,'rgba(255,236,206,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,70,0,7);ctx.fill();ctx.restore()}
  if(lt>m1){for(let i=0;i<60;i++){const f=clamp((lt-m1-rnd(i)*0.5)/1.6);if(f<=0||f>=1)continue;const x=lerp(x0,x1,rnd(i+9)),y=rows[i%3]-f*120;
    ctx.globalAlpha=a*Math.sin(f*Math.PI)*0.9;ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(x,y,2,0,7);ctx.fill()}ctx.globalAlpha=1}
 },
 /* القصد لتناول الشيء، والتجاوز عن الذنب */
 passOver:(lt,D,c,a)=>{const m0=mk(c,0),m2=mk(c,2),m3=mk(c,3);const y=60,knot=0,tx=-330;
  ctx.save();ctx.globalAlpha=a*clamp(lt/0.6)*0.5;ctx.strokeStyle=C.gold;ctx.lineWidth=1.5;ctx.setLineDash([3,12]);ctx.beginPath();ctx.moveTo(360,y);ctx.lineTo(tx,y);ctx.stroke();ctx.restore();
  const tg=clamp((lt-m3-0.4)/0.8);halo(tx,y-4,90+40*tg,a*(0.25+0.5*tg));ctx.save();ctx.translate(tx,y-4);ctx.rotate(lt*0.4);ctx.globalAlpha=a;star8(30,18);ctx.strokeStyle=C.gold2;ctx.lineWidth=2.4;ctx.stroke();if(tg>0){ctx.globalAlpha=a*tg*0.6;ctx.fillStyle=C.gold2;ctx.fill()}ctx.restore();
  const kd=clamp((lt-m3)/1.0);if(kd<1){ctx.save();ctx.translate(knot,y);ctx.globalAlpha=a*(1-kd);ctx.strokeStyle=mix('#B5654F','#F7CFA6',kd);ctx.lineWidth=3;ctx.beginPath();
    for(let j=0;j<=40;j++){const an=j*0.62,r=16+8*Math.sin(j*1.3)+3*Math.sin(lt*5+j);j?ctx.lineTo(Math.cos(an)*r,Math.sin(an)*r*0.8):ctx.moveTo(r,0)}ctx.stroke();ctx.restore()}
  if(kd>0&&kd<1){for(let i=0;i<14;i++){const an=i/14*6.28;ctx.globalAlpha=a*(1-kd);ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(knot+Math.cos(an)*kd*60,y+Math.sin(an)*kd*40-kd*20,2,0,7);ctx.fill()}ctx.globalAlpha=1}
  let x,yy=y;const tA=m0,tB=m2-0.2,tC=m2+0.8,tD=m3+0.6;
  if(lt<tB)x=lerp(360,70,ease(clamp((lt-tA)/(tB-tA))));
  else if(lt<tC){const f=ease((lt-tB)/(tC-tB));x=lerp(70,-90,f);yy=y-Math.sin(f*Math.PI)*120}
  else x=lerp(-90,tx+40,ease(clamp((lt-tC)/(tD-tC))));
  glowDot(x,yy-8,7,a*clamp((lt-tA+0.3)/0.4));
 },
 /* كفّ الضرر مع القدرة: السيف يخرج من غمده ثم يُرَدّ فيتوهّج */
 sword2:(lt,D,c,a)=>{const m0=mk(c,0),m1=mk(c,1),m2=mk(c,2),m3=mk(c,3);
  const out=ease(clamp((lt-m0)/(m1-m0+0.3)))*(1-ease(clamp((lt-m2)/0.8)));const o=out*120;const gl=eout(clamp((lt-m3)/0.6));
  if(gl>0)halo(30,0,220,a*0.45*gl);
  miniSword(o,a*clamp(lt/0.5),out>0.5,lt);
  if(gl>0){for(let i=0;i<3;i++){const l=lt-m3-i*0.4;if(l<0||l>2.2)continue;ctx.save();ctx.globalAlpha=a*0.45*(1-l/2.2);ctx.strokeStyle=C.gold2;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(60,0,150+l*80,40+l*30,0,0,7);ctx.stroke();ctx.restore()}}
 },
});

/* كفّ الضرر مع القدرة: قوّة متّقدة فوق نقطةٍ تستحقّ العقوبة، فتهدأ وتنزل عليها نوراً كالمطر الخفيف */
CUES.restraint=(lt,D,c,a)=>{const m0=mk(c,0),m1=mk(c,1),m2=mk(c,2),m3=mk(c,3);
  const charge=ease(clamp((lt-m0+0.6)/(m1-m0+0.9)));const calm=ease(clamp((lt-m2)/1.0));const gl=eout(clamp((lt-m3)/0.6));
  const ox=0,oy=-120,ty=210;const R=lerp(40,110,charge)*lerp(1,0.85,calm);
  const hot=charge*(1-calm);const col=mix('#F7CFA6','#E8774F',hot);
  // الهالة
  ctx.save();const g=ctx.createRadialGradient(ox,oy,0,ox,oy,R*2.2);g.addColorStop(0,hot>0.3?`rgba(240,130,90,${0.55*a})`:`rgba(255,226,188,${0.5*a})`);g.addColorStop(1,'rgba(240,130,90,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(ox,oy,R*2.2,0,7);ctx.fill();ctx.restore();
  // قلب القوّة: كرة يرتجف حدّها كلما اشتدّت
  ctx.save();ctx.translate(ox,oy);ctx.globalAlpha=a*clamp(lt/0.6);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.shadowColor=col;ctx.shadowBlur=20;
  ctx.beginPath();for(let j=0;j<=72;j++){const an=j/72*6.283,r=R+hot*(6*Math.sin(an*9+lt*14)+4*Math.sin(an*5-lt*11));j?ctx.lineTo(Math.cos(an)*r,Math.sin(an)*r):ctx.moveTo(r,0)}ctx.closePath();ctx.stroke();
  ctx.lineWidth=1.4;ctx.globalAlpha*=0.6;ctx.beginPath();ctx.arc(0,0,R*0.62,0,7);ctx.stroke();
  // شرر حول القوّة وهي متّقدة
  for(let i=0;i<18&&hot>0.05;i++){const an=rnd(i)*6.28+lt*(1+rnd(i+2)),r=R+10+((lt*90+i*23)%60);ctx.globalAlpha=a*hot*(1-((lt*90+i*23)%60)/60);ctx.fillStyle='#F29A6E';ctx.beginPath();ctx.arc(Math.cos(an)*r,Math.sin(an)*r,2.2,0,7);ctx.fill()}
  ctx.restore();
  // النقطة التي استحقّت العقوبة
  const shake=hot*Math.sin(lt*30)*1.5;glowDot(ox+shake,ty,6,a*clamp((lt-0.3)/0.5));
  // الترك: يهدأ وينزل نوراً خفيفاً
  if(calm>0){for(let i=0;i<40;i++){const f=((lt-m2)*0.5+rnd(i))%1;if(lt-m2<rnd(i)*1.2)continue;const x=ox+(rnd(i+11)-0.5)*R*1.6,y=lerp(oy+R*0.6,ty-8,f);
      ctx.globalAlpha=a*calm*Math.sin(f*Math.PI)*0.85;ctx.fillStyle=C.gold2;ctx.fillRect(x-1,y-6,2,12)}ctx.globalAlpha=1}
  if(gl>0){halo(ox,ty,120,a*0.5*gl);for(let i=0;i<3;i++){const l=lt-m3-i*0.4;if(l<0||l>2.2)continue;ctx.save();ctx.globalAlpha=a*0.45*(1-l/2.2);ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(ox,ty,30+l*120,12+l*40,0,0,7);ctx.stroke();ctx.restore()}}
};
