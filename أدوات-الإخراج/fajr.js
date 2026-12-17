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
  {const NS=window.NAME_STYLE||TL.nameStyle||{f:'Amiri',w:700,sz:40,al:0.8};
  ctx.save();ctx.font=font(NS.sz,NS.w,NS.f);ctx.fillStyle=C.gold2;ctx.globalAlpha=NS.al;ctx.textAlign='center';ctx.direction='rtl';ctx.textBaseline='middle';
  ctx.shadowColor='rgba(0,0,0,.45)';ctx.shadowBlur=8;ctx.fillText('الشيخ محمد بن مفلح المطيري – رحمه الله –',W/2,108);ctx.restore();}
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
  const hFull=Math.min(1240,175+nl*lh+(s.seal?250:s.footer?120:50));const w=880,x0=W/2-w/2,top=s.top||250;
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
  if(s.footer&&!s.seal&&s.footAt!==undefined){const fk=clamp((t-s.footAt)/0.6);if(fk>0){ctx.save();ctx.globalAlpha=a*fk;ctx.strokeStyle=C.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(W/2-300,top+hFull-100);ctx.lineTo(W/2+300,top+hFull-100);ctx.stroke();
    ctx.font=font(38,700);ctx.fillStyle=C.gold2;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.fillText(s.footer,W/2,top+hFull-58);ctx.restore()}}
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
  for(const f of ['700 40px Kufi','700 40px Ruqaa','700 60px Amiri','400 60px AmiriQuran','700 60px Messiri','400 30px Messiri','400 30px Naskh'])await document.fonts.load(f);await document.fonts.ready;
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
  if(s.bloom)girihBloom(W/2,cy-40,clamp((t-s0)/3.2),t,a);
  const P=mk_(0),Pi=mk_(22);const k=clamp((t-s0)/1.4),per=2*(bot-top)+w*1.8;
  ctx.save();ctx.globalAlpha=a*clamp((t-s0)/0.8);ctx.fillStyle='rgba(7,12,26,0.55)';ctx.fill(P);ctx.globalAlpha=a;
  ctx.lineCap='round';ctx.strokeStyle=C.gold;ctx.lineWidth=2.6;ctx.shadowColor=`rgba(${PEACH},.5)`;ctx.shadowBlur=12;
  ctx.setLineDash([per*eout(k),per]);ctx.stroke(P);ctx.globalAlpha=a*0.55;ctx.lineWidth=1.1;ctx.stroke(Pi);ctx.setLineDash([]);ctx.shadowBlur=0;
  ctx.globalAlpha=a*clamp((t-s0-0.8)/0.6);ctx.save();ctx.translate(W/2,top+62);ctx.rotate(t*0.2);star8(22,13);ctx.strokeStyle=C.gold;ctx.lineWidth=1.8;ctx.stroke();ctx.restore();
  ctx.globalAlpha=a;
  flowText(words,t,W/2,cy-(nl-1)*lh/2-25,maxW,lh,F,'#FFFFFF',C.gold2,`rgba(${PEACH},.7)`,true);
  const last=grp(s.g).slice(-1)[0];const ks=clamp((t-last.t0-0.3)/0.5);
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

/* ================= حركات مستوحاة من بلقن الموشن (مكتوبة من جديد لمحرّكنا) ================= */
const ENV=t=>{const e=TL.env;if(!e)return 0;const i=t*30,a=Math.floor(i);if(a<0||a>=e.length-1)return 0;return lerp(e[a],e[a+1],i-a)};
const settle=x=>{x=clamp(x);const c1=1.3,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)}; // تجاوز خفيف ثم استقرار
const SAMP={};
/* نقاط من كلمة: ترسم الكلمة بكانفس جانبي وتأخذ N نقطة من داخل حروفها (ثابتة البذرة) */
function textPts(txt,size,N,fam='Messiri',seed=1){const key=txt+size+N+fam+seed;if(SAMP[key])return SAMP[key];
  const c=document.createElement('canvas');c.width=1080;const LN=txt.split('|');c.height=Math.ceil(size*(0.8+LN.length*1.05));const g=c.getContext('2d');
  g.font=`700 ${size}px ${fam}`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillStyle='#fff';LN.forEach((l,i)=>g.fillText(l,540,c.height/2+(i-(LN.length-1)/2)*size*1.05));
  const D=g.getImageData(0,0,c.width,c.height).data,cand=[];
  for(let y=0;y<c.height;y+=3)for(let x=0;x<c.width;x+=3)if(D[(y*c.width+x)*4+3]>140)cand.push([x-540,y-c.height/2]);
  const out=[];let s=seed*9973;for(let i=0;i<N;i++){s=(s*16807)%2147483647;out.push(cand[s%cand.length])}
  return SAMP[key]=out}

/* 104 تيار الخطوط: خطوط رفيعة تنساب، ثم تتجمّع كلمةً ويبقى التيار يمشي داخلها، ثم تفلت */
function flowPos(i,t,o){const r1=rnd(i*3+1),r2=rnd(i*3+2),r3=rnd(i*3+3);const span=W+300,v=70+r2*90;
  const x=((r1*span-v*t)%span+span)%span-150;const y0=o.y0+r3*(o.y1-o.y0);
  return [x,y0+26*Math.sin(x*0.006+t*0.8+r1*6)+14*Math.sin(x*0.017-t*1.3+r2*5)]}
CUES.flowWord=(lt,D,c,a)=>{const t=lt;const o={y0:-360,y1:360};const N=c.n||1700,P=textPts(c.word,c.size||330,N);
  const gA=mk(c,0),rel=mk(c,1);const dur=1.3;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(let i=0;i<N;i++){const st=rnd(i+77)*0.45;
    const k=ease(clamp((t-(gA-dur-st))/dur))*(1-ease(clamp((t-rel-st*0.6)/1.1)));
    const pos=tt=>{const f=flowPos(i,tt,o);if(k<=0)return f;const p=P[i],orb=5+rnd(i+5)*7,w=1.5+rnd(i+9)*2;
      const T=[p[0]+orb*Math.cos(tt*w+i),p[1]+orb*Math.sin(tt*w+i)];const sw=Math.sin(k*Math.PI)*60*(rnd(i+11)-0.5);
      return [lerp(f[0],T[0],k)+sw,lerp(f[1],T[1],k)-sw*0.5]};
    const p1=pos(t),p0=pos(t-0.16);
    ctx.globalAlpha=Math.min(1,a*(0.32+0.6*k)*(i%6===0?1.5:1));ctx.strokeStyle=i%6===0?C.gold2:'#E9C3A0';ctx.lineWidth=i%6===0?1.8:1.2;
    ctx.beginPath();ctx.moveTo(p0[0],p0[1]);ctx.lineTo(p1[0],p1[1]);ctx.stroke()}
  ctx.restore()};

/* 103 تحوّل النقاط: النقاط نفسها تتجمّع كلمةً، ثم تتطاير غباراً وتنطفئ (المحو والطمس) */
CUES.dotWord=(lt,D,c,a)=>{const N=c.n||620,P=textPts(c.word,c.size||300,N);const done=mk(c,0),blow=mk(c,1),gone=mk(c,2);
  for(let i=0;i<N;i++){const st=rnd(i+3)*0.5;const k=ease(clamp((lt-(done-1.2-st))/1.2));
    const sx=(rnd(i+21)-0.5)*1000,sy=(rnd(i+31)-0.5)*700;const p=P[i];
    let x=lerp(sx,p[0],k)+Math.sin(k*Math.PI)*80*(rnd(i+41)-0.5),y=lerp(sy,p[1],k)-Math.sin(k*Math.PI)*60;
    const b=clamp((lt-blow-rnd(i+51)*0.6)/1.6);if(b>0){const e=eout(b);x+=(p[0]*0.6+(rnd(i+61)-0.5)*300)*e;y+=(-140-rnd(i+71)*200)*e}
    const fade=1-clamp((lt-gone-rnd(i+81)*0.5)/0.9);const al=a*Math.min(1,k*1.5+0.15)*fade*(0.75+0.25*Math.sin(lt*4+i));if(al<=0.01)continue;
    ctx.globalAlpha=al;ctx.fillStyle=k>0.97&&b<=0?C.gold2:'#FFF1DC';ctx.beginPath();ctx.arc(x,y,b>0?1.6:2.3,0,7);ctx.fill()}
  ctx.globalAlpha=1};

/* 105 قطرات تندمج/تنقسم: سائل ذهبي (حقل متصل) والكلمة داخل كل قطرة */
let LQ=null;
function liquid(blobs,bx,by,bw,bh,al){const S=3,gw=Math.ceil(bw/S),gh=Math.ceil(bh/S);
  if(!LQ||LQ.width!==gw||LQ.height!==gh){LQ=document.createElement('canvas');LQ.width=gw;LQ.height=gh}
  const g=LQ.getContext('2d'),im=g.createImageData(gw,gh),d=im.data;
  for(let j=0;j<gh;j++){const y=by+j*S,cy=j/gh;const R=lerp(250,214,cy),G2=lerp(214,150,cy),B=lerp(176,104,cy);
    for(let i=0;i<gw;i++){const x=bx+i*S;let f=0;for(const b of blobs){const dx=x-b.x,dy=y-b.y;f+=b.r*b.r/(dx*dx+dy*dy+1)}
      const k=clamp((f-0.92)/0.16);if(k<=0)continue;const q=(j*gw+i)*4;const rim=clamp((f-1)/0.5);
      d[q]=R+(1-rim)*10;d[q+1]=G2+(1-rim)*14;d[q+2]=B+(1-rim)*12;d[q+3]=255*k}}
  g.putImageData(im,0,0);ctx.save();ctx.globalAlpha=al;ctx.imageSmoothingEnabled=true;ctx.shadowColor=`rgba(${PEACH},.55)`;ctx.shadowBlur=26;ctx.drawImage(LQ,bx,by,bw,bh);ctx.restore()}
CUES.drops=(lt,D,c,a)=>{const m0=mk(c,0),m1=mk(c,1);
  const k0=settle(clamp((lt-m0+0.5)/0.8)),k1=clamp((lt-m1+0.9)/0.9),e1=ease(k1),s1=settle(k1);
  const wob=i=>1+0.03*Math.sin(lt*5+i*2);
  const blobs=[];const R0=150*k0,Rc=118;
  if(e1<0.97)blobs.push({x:0,y:0,r:R0*(1-e1)*wob(0)});
  if(k1>0){blobs.push({x:lerp(0,215,s1),y:lerp(0,10,e1),r:Rc*Math.min(1,e1*1.4)*wob(1)});blobs.push({x:lerp(0,-215,s1),y:lerp(0,10,e1),r:Rc*Math.min(1,e1*1.4)*wob(2)})}
  if(R0>2)liquid(blobs,-480,-220,960,440,a);
  const tx=(s,x,y,al,sz)=>{if(al<=0)return;ctx.save();ctx.globalAlpha=al;ctx.font=font(sz,700);ctx.fillStyle='#1B2238';ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.fillText(s,x,y+4);ctx.restore()};
  tx(c.words[0],0,0,a*clamp((lt-m0)/0.4)*(1-clamp(k1*3)),62);
  tx(c.words[1],215,10,a*clamp((k1-0.8)/0.2),48);tx(c.words[2],-215,10,a*clamp((k1-0.8)/0.2),48)};

/* عمق الميدان: بطاقات العلماء مصفوفة في العمق، والكاميرا تتقدّم إليها واحدة واحدة،
   والبطاقة الحاضرة واضحة والباقي مغبّش؛ وتحت اسمه أعمدة تتحرك مع صوت الشيخ الحقيقي */
CUES.scholarCards=(lt,D,c,a)=>{const t=c.t0+lt;const names=c.names,F=c.marks.map(m=>m-c.t0),Z=640;
  const Pz=k=>k<0?-Z*1.6:k*Z*1.15-Z;let cam=Pz(-1);for(let k=0;k<F.length;k++){if(lt>=F[k]-0.9)cam=lerp(Pz(k-1),Pz(k),ease(clamp((lt-F[k]+0.9)/1.1)))}
  const order=names.map((n,k)=>k).sort((p,q)=>q-p);
  for(const k of order){const z=k*Z*1.15-cam;if(z<120)continue;const s=Z/z;const al=a*clamp((z-120)/260)*clamp((3.2-s*0)*1)*clamp(1.6-(s-1)*1.2);if(al<=0.01)continue;
    const x=540+(k%2?-1:1)*420*(1-s),y=c.cy-300*(1-s);const bl=Math.min(16,Math.abs(z-Z)/45);
    ctx.save();ctx.globalAlpha=al;if(bl>0.4)ctx.filter=`blur(${bl.toFixed(1)}px)`;ctx.translate(x,y);ctx.scale(s,s);
    const w=640,h=230;ctx.fillStyle='rgba(9,14,30,0.7)';ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,40);ctx.fill();
    ctx.strokeStyle=C.gold;ctx.lineWidth=2.4;ctx.stroke();ctx.globalAlpha=al*0.5;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(-w/2+14,-h/2+14,w-28,h-28,30);ctx.stroke();ctx.globalAlpha=al;
    ctx.font=font(64,700);ctx.fillStyle=C.gold2;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.shadowColor=`rgba(${PEACH},.5)`;ctx.shadowBlur=14;ctx.fillText(names[k],0,-28);ctx.shadowBlur=0;
    // أعمدة الصوت: تعمل فقط للبطاقة الحاضرة وهو ينقل قولها
    const live=lt>=F[k]&&(k===F.length-1||lt<F[k+1]-0.6)&&Math.abs(z-Z)<120;
    const n=33,bw=460;for(let i=0;i<n;i++){const d=Math.abs(i-(n-1)/2)/((n-1)/2);const v=live?ENV(lt+c.t0-d*0.5):0;const hh=6+70*v*(1-d*0.35);
      ctx.fillStyle=i%2?C.gold:C.gold2;ctx.globalAlpha=al*(live?0.9:0.35);ctx.beginPath();ctx.roundRect(-bw/2+i*(bw/(n-1))-3,58-hh/2,6,hh,3);ctx.fill()}
    ctx.restore()}};

/* ===== 74 الآية بسكينة + 84 زخرفة تتفتّح خلفها (مكتوبة من جديد) =====
   الكلمات تظهر بهدوء كلمة كلمة (غباش يصفى + صعود خفيف) ولا حركة غير ذلك على نص القرآن */
function girihBloom(cx,cy,k,t,al){if(al<=0)return;ctx.save();ctx.translate(cx,cy);ctx.rotate(t*0.03);ctx.strokeStyle=C.gold;ctx.lineCap='round';
  for(let j=1;j<=6;j++){const kk=eout(clamp(k*1.6-(j-1)*0.13));if(kk<=0)continue;const R=70*j*kk;ctx.globalAlpha=al*0.42*(1-j/7.5);ctx.lineWidth=1.5;
    ctx.beginPath();for(let i=0;i<=32;i++){const an=i*Math.PI/16-Math.PI/2,r=i%2?R*0.8:R;i?ctx.lineTo(r*Math.cos(an),r*Math.sin(an)):ctx.moveTo(r*Math.cos(an),r*Math.sin(an))}ctx.stroke();
    if(j%2===0){ctx.beginPath();for(let i=0;i<16;i++){const an=i*Math.PI/8-Math.PI/2;ctx.moveTo(Math.cos(an)*R*0.8,Math.sin(an)*R*0.8);ctx.lineTo(Math.cos(an+Math.PI/16)*(R+70*kk)*0.8,Math.sin(an+Math.PI/16)*(R+70*kk)*0.8)}ctx.stroke()}}
  ctx.restore()}
function ayahMarker(x,y,num,al){ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);ctx.strokeStyle=C.gold;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,30,0,7);ctx.stroke();
  ctx.save();ctx.rotate(Math.PI/8);star8(40,30);ctx.lineWidth=1.2;ctx.stroke();ctx.restore();
  ctx.font=font(30,700);ctx.fillStyle=C.gold2;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(AR(num),0,3);ctx.restore()}
function ayahCalm(t,s,s0,s1){
  const fin=clamp((t-s0)/0.7),fout=s1<TL.dur?1-clamp((t-(s1-0.5))/0.5):1;const a=Math.min(fin,fout);if(a<=0)return;
  const cy=s.cy||760,fs=s.fs||80,lh=fs*1.95,maxW=s.maxW||860,F=font(fs,400,'AmiriQuran');
  girihBloom(W/2,cy,clamp((t-s0)/3.2),t,a);
  const g=ctx.createRadialGradient(W/2,cy,0,W/2,cy,460);g.addColorStop(0,`rgba(7,12,26,${0.55*a})`);g.addColorStop(1,'rgba(7,12,26,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(W/2,cy,460,0,7);ctx.fill();
  const words=grpWords(s.g).filter(w=>!w.br);ctx.font=F;const sp=18,MK=80;
  const lines=[];let cur=[],cw=0;for(const w of words){const ww=ctx.measureText(w.w).width;if(cur.length&&cw+sp+ww>maxW){lines.push({it:cur,w:cw});cur=[];cw=0}cur.push({w,ww});cw+=(cur.length>1?sp:0)+ww}
  if(cur.length)lines.push({it:cur,w:cw});lines[lines.length-1].w+=MK;
  const y0=cy-(lines.length-1)*lh/2;
  // اسم السورة فوق
  const hk=clamp((t-s0-0.3)/0.8);ctx.save();ctx.globalAlpha=a*hk;ctx.font=font(40,700);ctx.fillStyle=C.gold;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
  const ty=y0-lh*0.62-40;ctx.fillText(`سورة ${s.surah}`,W/2,ty);ctx.strokeStyle=C.gold;ctx.lineWidth=1.2;const L=150*eout(hk);ctx.beginPath();ctx.moveTo(W/2+120,ty);ctx.lineTo(W/2+120+L,ty);ctx.moveTo(W/2-120,ty);ctx.lineTo(W/2-120-L,ty);ctx.stroke();ctx.restore();
  ctx.save();ctx.textBaseline='middle';ctx.direction='rtl';ctx.textAlign='right';ctx.font=F;let y=y0,lastX=0;
  for(const Lr of lines){let x=W/2+Lr.w/2;for(const {w,ww} of Lr.it){const k=clamp((t-w.t0+0.12)/0.7);
      if(k>0){ctx.save();ctx.globalAlpha=a*ease(k);const b=(1-eout(k))*9;if(b>0.3)ctx.filter=`blur(${b.toFixed(1)}px)`;
        ctx.fillStyle=w.k?C.gold2:'#FFFFFF';if(w.k){ctx.shadowColor=`rgba(${PEACH},.6)`;ctx.shadowBlur=20}ctx.fillText(w.w,x,y+(1-eout(k))*14);ctx.restore()}
      x-=ww+sp}lastX=x;y+=lh}
  ctx.restore();
  const last=words[words.length-1];const mk_=clamp((t-last.t0-0.3)/0.5);if(mk_>0)ayahMarker(lastX-MK/2+12,y-lh+6,s.num,a*mk_);
  if(mk_>0){ctx.save();ctx.globalAlpha=a*mk_;ctx.font=font(38,400);ctx.fillStyle=C.gold;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
    ctx.fillText(`سورة ${s.surah} — الآية ${AR(s.num)}`,W/2,y-lh+lh*0.5+70);ctx.restore()}
}
const _stage=stage;
stage=function(t){const s=sceneAt(t);if(s.id==='ayahCalm'){const s1=nextT(s);ayahCalm(t,s,s.t0,s1);const st={capY:s.capY||1420,hide:new Set()};for(const ph of grp(s.g))st.hide.add(ph);return st}return _stage(t)};

/* ثلاث قطرات (معاني الأعمال الثلاثة، لا نصّ الآية) تندمج في قطرة واحدة يصعد منها نور */
CUES.drops3=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const X3=[270,0,-270];
  const me=ease(clamp((lt-M[3]+0.9)/0.9)),ms=settle(clamp((lt-M[3]+0.9)/0.9));const wob=i=>1+0.03*Math.sin(lt*5+i*2);
  const blobs=[];for(let i=0;i<3;i++){const k=settle(clamp((lt-M[i]+0.2)/0.7));if(k<=0)continue;blobs.push({x:lerp(X3[i],0,ms),y:0,r:lerp(100*k,98,me)*wob(i)})}
  if(blobs.length)liquid(blobs,-500,-230,1000,460,a);
  for(let i=0;i<3;i++){const k=clamp((lt-M[i]-0.2)/0.4)*(1-clamp(me*3));if(k<=0)continue;ctx.save();ctx.globalAlpha=a*k;ctx.font=font(30,700);ctx.fillStyle='#1B2238';ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.fillText(c.words[i],X3[i],4);ctx.restore()}
  const gl=clamp((lt-M[4])/0.8);if(gl>0){halo(0,0,260,a*0.45*gl);for(let i=0;i<36;i++){const f=((lt-M[4])*0.45+rnd(i))%1;if(lt-M[4]<rnd(i)*0.8)continue;
    ctx.globalAlpha=a*gl*Math.sin(f*Math.PI);ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc((rnd(i+4)-0.5)*200,-60-f*260,2.2,0,7);ctx.fill()}ctx.globalAlpha=1}};

/* ===== مشاهد المقطع ٠٥ ===== */
function lbl(txt,x,y,al,sz=38,col=C.gold2){if(al<=0)return;ctx.save();ctx.globalAlpha=al;ctx.font=font(sz,700);ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.shadowColor=`rgba(${PEACH},.5)`;ctx.shadowBlur=12;ctx.fillText(txt,x,y);ctx.restore()}
/* آل عمران ١٣٤: درجات تصعد — الإنفاق، كظم الغيظ، العفو عن الناس — حتى الإحسان */
CUES.steps=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const S=[[270,150],[0,40],[-270,-70]],top=[-270,-215];
  S.forEach(([x,y],i)=>{const k=settle(clamp((lt-M[i]+0.3)/0.7));if(k<=0)return;ctx.save();ctx.globalAlpha=a*clamp(k);ctx.translate(x,y+(1-k)*30);
    ctx.fillStyle='rgba(9,14,30,.65)';ctx.strokeStyle=C.gold;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-115,-14,230,28,10);ctx.fill();ctx.stroke();
    const lit=clamp((lt-M[i]-0.2)/0.5);if(lit>0){ctx.globalAlpha=a*lit*0.8;ctx.fillStyle=C.gold2;ctx.beginPath();ctx.roundRect(-108,-7,216*lit,14,6);ctx.fill()}
    ctx.restore();lbl(c.words[i],x,y+60,a*clamp((lt-M[i])/0.4),38)});
  // نقطة نور تصعد الدرجات
  let px=S[0][0],py=S[0][1]-30;const pts=[...S.map(([x,y])=>[x,y-30]),[top[0],top[1]+40]];
  for(let i=1;i<pts.length;i++){const k=ease(clamp((lt-M[i]+0.5)/0.6));if(k<=0)break;px=lerp(pts[i-1][0],pts[i][0],k);py=lerp(pts[i-1][1],pts[i][1],k)-Math.sin(k*Math.PI)*60}
  glowDot(px,py,7,a*clamp((lt-M[0]+0.2)/0.4));
  const tk=clamp((lt-M[3]+0.1)/0.7);if(tk>0){halo(top[0],top[1],170,a*0.5*tk);ctx.save();ctx.translate(top[0],top[1]);ctx.rotate(lt*0.3);ctx.globalAlpha=a*tk;star8(46*eout(tk),28*eout(tk));ctx.strokeStyle=C.gold2;ctx.lineWidth=2.6;ctx.stroke();ctx.globalAlpha=a*tk*0.5;ctx.fillStyle=C.gold2;ctx.fill();ctx.restore();
    lbl(c.words[3],top[0],top[1]-80,a*clamp((lt-M[3])/0.5),44);for(let i=0;i<2;i++){const l=lt-M[3]-0.3-i*0.5;if(l<0||l>2)continue;ctx.save();ctx.globalAlpha=a*0.45*(1-l/2);ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.arc(top[0],top[1],60+l*80,0,7);ctx.stroke();ctx.restore()}}};
/* التغابن ١٤: أثر الأذى يخفّ على ثلاث درجات — العفو ثم الصفح ثم المغفرة — حتى يغمره النور */
CUES.fadeMark=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));
  const st=[0,1,2].map(i=>ease(clamp((lt-M[i])/0.8)));const dark=1-0.35*st[0]-0.35*st[1]-0.3*st[2];
  const gl=st[2];if(gl>0)halo(0,-20,220,a*0.55*gl);
  ctx.save();ctx.globalAlpha=a*clamp(lt/0.6)*dark;ctx.fillStyle='rgba(30,14,18,.85)';ctx.strokeStyle=mix('#B5654F',C.gold2,st[0]);ctx.lineWidth=3;
  const jag=(1-st[0])*10;ctx.beginPath();for(let j=0;j<=60;j++){const an=j/60*6.283,r=95+16*Math.sin(an*3+1)+jag*Math.sin(an*11+lt*6);j?ctx.lineTo(Math.cos(an)*r,-20+Math.sin(an)*r*0.8):ctx.moveTo(Math.cos(an)*r,-20+Math.sin(an)*r*0.8)}
  ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  const X=[270,0,-270];[0,1,2].forEach(i=>{lbl(c.words[i],X[i],170,a*clamp((lt-M[i])/0.4),40);
    if(st[i]>0){ctx.save();ctx.globalAlpha=a*st[i]*0.7;ctx.strokeStyle=C.gold;ctx.lineWidth=1.5;ctx.setLineDash([4,8]);ctx.beginPath();ctx.moveTo(X[i]*0.85,135);ctx.quadraticCurveTo(X[i]*0.4,90,0,70);ctx.stroke();ctx.restore()}});
  const rk=clamp((lt-M[3])/0.8);if(rk>0){for(let i=0;i<40;i++){const f=((lt-M[3])*0.5+rnd(i))%1;if(lt-M[3]<rnd(i)*1.0)continue;ctx.globalAlpha=a*rk*Math.sin(f*Math.PI)*0.85;ctx.fillStyle=C.gold2;ctx.fillRect((rnd(i+7)-0.5)*300-1,-260+f*240,2,12)}ctx.globalAlpha=1;
    for(let i=0;i<2;i++){const l=lt-M[3]-0.4-i*0.5;if(l<0||l>2.2)continue;ctx.save();ctx.globalAlpha=a*0.45*(1-l/2.2);ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-20,110+l*90,0,7);ctx.stroke();ctx.restore()}}};

/* ===== المقطع ٠٥: حديث أم حبيبة رضي الله عنها ===== */
CUES.habiba=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const p1=1-clamp((t-(M[4]-0.6))/0.5),p2=clamp((t-M[4]+0.2)/0.5)*(1-clamp((t-(M[9]-0.4))/0.5)),p3=clamp((t-M[9]+0.1)/0.5);
  // ١) دعاؤها: نقطة في الوسط، وثلاث نقاط تتصل بها خيوطٌ تطول (أمتعني = طول المتاع بهم)
  if(p1>0){const H=[330,60],P=[[110,60],[-110,60],[-330,60]];glowDot(H[0],H[1],7,a*p1*clamp((t-M[0])/0.4));
    P.forEach(([x,y],i)=>{const k=eout(clamp((t-M[1+i])/0.8));if(k<=0)return;const L=Math.hypot(H[0]-x,0)*1.25;ctx.save();ctx.globalAlpha=a*p1*0.8;ctx.strokeStyle=C.gold;ctx.lineWidth=2;ctx.setLineDash([L*k,L]);
      ctx.beginPath();ctx.moveTo(H[0],H[1]);ctx.quadraticCurveTo((H[0]+x)/2,H[1]-50-i*35,x,y);ctx.stroke();ctx.restore();glowDot(x,y,6,a*p1*k)})}
  // ٢) آجال مضروبة، وآثار موطوءة، وأرزاق مقسومة
  if(p2>0){const X=[300,0,-300];const L=['آجال مضروبة','آثار موطوءة','أرزاق مقسومة'];
    const nud=(m,dir)=>{const l=t-m;return l>0&&l<1.2?dir*Math.sin(clamp(l/0.5)*Math.PI)*16*(1-clamp((l-0.5)/0.7)):0};
    const push=nud(M[7],1)+nud(M[8],-1);
    X.forEach((x,i)=>{const k=eout(clamp((t-M[4+i])/0.7));if(k<=0)return;ctx.save();ctx.translate(x,0);ctx.globalAlpha=a*p2;ctx.strokeStyle=C.gold;ctx.lineWidth=2.4;
      if(i===0){const w=180*k;ctx.beginPath();ctx.moveTo(90,0);ctx.lineTo(90-w,0);ctx.stroke();ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-90,-26*k);ctx.lineTo(-90,26*k);ctx.stroke();
        const dx=lerp(90,-90,clamp((t-M[4])/3.2));glowDot(Math.max(-90,dx+push),0,5,a*p2*k)}
      if(i===1){for(let j=0;j<6;j++){const kk=clamp((t-M[5]-j*0.15)/0.3);if(kk<=0)continue;ctx.globalAlpha=a*p2*kk;ctx.fillStyle=C.gold2;ctx.beginPath();ctx.ellipse(80-j*32,(j%2?10:-10),7,4,0,0,7);ctx.fill()}}
      if(i===2){for(let j=0;j<6;j++){const kk=clamp((t-M[6]-j*0.12)/0.4);if(kk<=0)continue;const a0=j*Math.PI/3-Math.PI/2;ctx.globalAlpha=a*p2*kk*(0.5+0.5*((j%2)?0.6:1));ctx.fillStyle=j%2?'rgba(247,207,166,.55)':'rgba(232,185,138,.85)';
        ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,58,a0+0.04,a0+Math.PI/3-0.04);ctx.closePath();ctx.fill()}}
      ctx.restore();lbl(L[i],x,78,a*p2*clamp((t-M[4+i])/0.5),34)})}
  // ٣) العافية: قبّة نور تحفظ النقطة، وتضيء عند «خيرًا لك»
  if(p3>0){const k=eout(clamp((t-M[10])/1.0)),g=clamp((t-M[11])/0.8);glowDot(0,40,7,a*p3);
    ctx.save();ctx.globalAlpha=a*p3*k;ctx.strokeStyle=C.gold2;ctx.lineWidth=2.6;ctx.shadowColor=`rgba(${PEACH},.6)`;ctx.shadowBlur=16;ctx.beginPath();ctx.arc(0,60,130*k,Math.PI,0);ctx.stroke();
    ctx.globalAlpha=a*p3*k*0.5;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,60,112*k,Math.PI,0);ctx.stroke();ctx.beginPath();ctx.moveTo(-150,60);ctx.lineTo(150,60);ctx.stroke();ctx.restore();
    if(g>0){halo(0,10,200,a*0.45*g);for(let i=0;i<2;i++){const l=t-M[11]-0.2-i*0.5;if(l<0||l>2)continue;ctx.save();ctx.globalAlpha=a*0.45*(1-l/2);ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,60,140+l*80,Math.PI,0);ctx.stroke();ctx.restore()}}}
};

/* ===== المقطع ٠٦: صفته ﷺ في التوراة ===== */
function bookIcon(x,y,s,al,lines,glow){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;ctx.strokeStyle=C.gold;ctx.lineWidth=2.4/s;
  if(glow>0)halo(0,0,130,al*glow*0.5);
  ctx.beginPath();ctx.moveTo(0,-50);ctx.quadraticCurveTo(-55,-62,-100,-50);ctx.lineTo(-100,50);ctx.quadraticCurveTo(-55,38,0,50);ctx.quadraticCurveTo(55,38,100,50);ctx.lineTo(100,-50);ctx.quadraticCurveTo(55,-62,0,-50);ctx.lineTo(0,50);ctx.stroke();
  for(let i=0;i<3;i++){ctx.globalAlpha=al*(i<lines?0.95:0.3);ctx.strokeStyle=i<lines?C.gold2:C.gold;ctx.beginPath();ctx.moveTo(-85,-28+i*24);ctx.quadraticCurveTo(-50,-36+i*24,-15,-28+i*24);ctx.moveTo(15,-28+i*24);ctx.quadraticCurveTo(50,-36+i*24,85,-28+i*24);ctx.stroke()}
  ctx.restore()}
CUES.tawrat=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const pA=1-clamp((t-(M[3]-0.5))/0.5),pB=clamp((t-M[3]+0.3)/0.5);
  if(pA>0){const k1=clamp((t-M[0])/0.7),k2=clamp((t-M[1])/0.7),k3=clamp((t-M[2])/0.7);
    bookIcon(230,0,1,a*pA*k1,Math.floor(clamp((t-M[1])/1.2)*3+0.01),k2);lbl('التوراة',230,92,a*pA*k2,34);
    bookIcon(-230,0,1,a*pA*k3,3,k3);lbl('القرآن',-230,92,a*pA*k3,34);
    if(k3>0){for(let i=0;i<3;i++){const f=((t-M[2])*0.6+i/3)%1;const x=lerp(120,-120,f);glowDot(x,-30+Math.sin(f*Math.PI)*-40,3.5,a*pA*Math.sin(f*Math.PI)*k3)}
      ctx.save();ctx.globalAlpha=a*pA*k3*0.6;ctx.strokeStyle=C.gold2;ctx.lineWidth=1.4;ctx.setLineDash([3,8]);ctx.beginPath();ctx.moveTo(120,-30);ctx.quadraticCurveTo(0,-90,-120,-30);ctx.stroke();ctx.restore()}}
  if(pB>0){const X=[330,110,-110,-330],N=['شاهدًا','مبشّرًا','نذيرًا','حرزًا'];
    X.forEach((x,i)=>{const k=settle(clamp((t-M[3+i])/0.6));if(k<=0)return;ctx.save();ctx.translate(x,-10);ctx.rotate(t*0.3);ctx.globalAlpha=a*pB*clamp(k);star8(26*k,16*k);ctx.strokeStyle=C.gold2;ctx.lineWidth=2.2;ctx.stroke();ctx.restore();lbl(N[i],x,50,a*pB*clamp((t-M[3+i])/0.4),32)});
    const k=clamp((t-M[7])/0.8),g=clamp((t-M[8])/0.8);if(k>0){ctx.save();ctx.globalAlpha=a*pB*k*0.7;ctx.strokeStyle=C.gold;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-360,110);ctx.lineTo(360,110);ctx.stroke();ctx.restore()}
    if(g>0){halo(0,150,140,a*pB*0.5*g);lbl('المتوكّل',0,155,a*pB*g,44)}}
};
CUES.tawrat2=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const ph=[0,M[3]-0.4,M[7]-0.4,M[9]-0.4,1e9];const vis=i=>clamp((t-ph[i]+0.1)/0.5)*(1-clamp((t-ph[i+1]+0.1)/0.5));
  // ١) ليس بفظ ولا غليظ ولا سخّاب: موجة صاخبة حادة تهدأ خطًا ناعمًا
  let v=vis(0);if(v>0){const calm=ease(clamp((t-M[0])/0.6))*0.34+ease(clamp((t-M[1])/0.6))*0.33+ease(clamp((t-M[2])/0.6))*0.33;
    ctx.save();ctx.globalAlpha=a*v;ctx.strokeStyle=mix('#D9826A',C.gold2,calm);ctx.lineWidth=3;ctx.beginPath();
    for(let i=0;i<=120;i++){const x=-380+i*760/120,amp=(1-calm)*70*(0.5+0.5*Math.sin(i*0.9+t*9))*Math.sin(i*Math.PI/120)+6*Math.sin(i*0.12+t*2);const y=(i%2?1:-1)*amp*(1-calm)+amp*calm*0.15;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.restore()}
  // ٢) لا يدفع بالسيئة السيئة، ولكن يعفو ويغفر: موجة داكنة تأتي فيستقبلها نور فتذوب
  v=vis(1);if(v>0){const come=ease(clamp((t-M[3])/1.2)),dis=ease(clamp((t-M[5])/1.2));
    const x=lerp(-420,-60,come);ctx.save();ctx.globalAlpha=a*v*(1-dis);ctx.fillStyle='rgba(40,18,22,.9)';ctx.strokeStyle='#B5654F';ctx.lineWidth=2.5;ctx.beginPath();
    for(let j=0;j<=40;j++){const an=j/40*6.283,r=58+10*Math.sin(an*5+t*6);j?ctx.lineTo(x+Math.cos(an)*r,Math.sin(an)*r*0.8):ctx.moveTo(x+r,0)}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
    const lk=clamp((t-M[4]+0.2)/0.6);halo(150,0,170,a*v*(0.25+0.45*Math.max(lk,dis)));glowDot(150,0,8,a*v*clamp((t-ph[1])/0.5));
    if(dis>0){for(let i=0;i<24;i++){const an=i/24*6.28;ctx.globalAlpha=a*v*(1-dis)*0.9;ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(x+Math.cos(an)*dis*120,Math.sin(an)*dis*80-dis*30,2,0,7);ctx.fill()}ctx.globalAlpha=1;
      for(let i=0;i<2;i++){const l=t-M[5]-0.2-i*0.5;if(l<0||l>2)continue;ctx.save();ctx.globalAlpha=a*v*0.45*(1-l/2);ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.arc(150,0,40+l*90,0,7);ctx.stroke();ctx.restore()}}}
  // ٣) يقيم به الملة العوجاء: خط معوجّ يستقيم
  v=vis(2);if(v>0){const st=ease(clamp((t-M[8]+0.2)/1.4));ctx.save();ctx.globalAlpha=a*v;ctx.strokeStyle=mix('#C98A6A',C.gold2,st);ctx.lineWidth=3.2;ctx.shadowColor=`rgba(${PEACH},${0.6*st})`;ctx.shadowBlur=16*st;ctx.beginPath();
    for(let i=0;i<=60;i++){const x=-360+i*12,y=(1-st)*(48*Math.sin(i*0.33)+26*Math.sin(i*0.9+1));i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.restore();
    if(st>0.95)glowDot(lerp(-360,360,((t-M[8])*0.35)%1),0,5,a*v)}
  // ٤) يفتح بها أعينًا عميًا وآذانًا صمًّا وقلوبًا غلفًا: ثلاثة أصداف مغلقة تنفتح عن نور
  v=vis(3);if(v>0){[300,0,-300].forEach((x,i)=>{const op=eout(clamp((t-M[9+i])/0.9));const al=a*v*clamp((t-ph[3]-i*0.15)/0.4);if(al<=0)return;
      if(op>0)halo(x,0,110,al*0.55*op);ctx.save();ctx.translate(x,0);ctx.globalAlpha=al;ctx.strokeStyle=C.gold;ctx.lineWidth=2.6;ctx.fillStyle='rgba(9,14,30,.85)';
      for(const sg of [-1,1]){ctx.save();ctx.translate(0,sg*op*34);ctx.beginPath();ctx.arc(0,0,52,sg<0?Math.PI:0,sg<0?Math.PI*2:Math.PI);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
      if(op>0){ctx.globalAlpha=al*op;ctx.fillStyle='#FFE9CC';ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=22;ctx.beginPath();ctx.arc(0,0,14*op,0,7);ctx.fill()}ctx.restore()})}
};

/* ===== المقطع ٠٦ — نسخة أكثر تفاعلاً ===== */
function ringAt(x,y,r,al,lw=2,col=C.gold2){if(al<=0)return;ctx.save();ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.restore()}
function pulses(x,y,t0,t,r0,grow,al,n=3,col=C.gold2){for(let i=0;i<n;i++){const l=t-t0-i*0.35;if(l<0||l>1.8)continue;ringAt(x,y,r0+l*grow,al*0.55*(1-l/1.8),2,col)}}
CUES.tawratV=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const pA=1-clamp((t-(M[3]-0.5))/0.5),pB=clamp((t-M[3]+0.3)/0.5);
  if(pA>0){const k1=eout(clamp((t-M[0])/0.8)),k2=clamp((t-M[1])/0.7),k3=eout(clamp((t-M[2])/0.8));
    // التوراة تتقدّم من اليمين، والقرآن من اليسار، وتتقابلان عند «ببعض صفته»
    const xT=lerp(420,220,k1),xQ=lerp(-420,-220,k3);
    bookIcon(xT,0,1.05,a*pA*k1,Math.floor(clamp((t-M[1])/1.4)*3+0.01),k2*0.8);lbl('التوراة',xT,96,a*pA*k2,34);
    bookIcon(xQ,0,1.05,a*pA*k3,3,k3);lbl('القرآن',xQ,96,a*pA*k3,34);
    if(k3>0.3){const f0=clamp((t-M[2]-0.3)/0.6);ctx.save();ctx.globalAlpha=a*pA*f0*0.7;ctx.strokeStyle=C.gold2;ctx.lineWidth=1.6;
      for(let r=0;r<3;r++){const yy=-28+r*24;ctx.setLineDash([4,7]);ctx.lineDashOffset=-t*30;ctx.beginPath();ctx.moveTo(xT-90,yy);ctx.quadraticCurveTo(0,yy-50-r*8,xQ+90,yy);ctx.stroke()}ctx.restore();
      for(let i=0;i<5;i++){const f=((t-M[2])*0.5+i/5)%1;const x=lerp(xT-90,xQ+90,f);glowDot(x,-30-Math.sin(f*Math.PI)*46,3,a*pA*f0*Math.sin(f*Math.PI))}}}
  if(pB>0){const X=[330,110,-110,-330],N=['شاهدًا','مبشّرًا','نذيرًا','حرزًا'],Y=-20;
    X.forEach((x,i)=>{const k=settle(clamp((t-M[3+i])/0.6));if(k<=0)return;const al=a*pB*clamp(k);const lt2=t-M[3+i];
      ctx.save();ctx.translate(x,Y);ctx.rotate(t*0.3);ctx.globalAlpha=al;star8(30*k,18*k);ctx.strokeStyle=C.gold2;ctx.lineWidth=2.4;ctx.stroke();ctx.globalAlpha=al*0.35;ctx.fillStyle=C.gold2;ctx.fill();ctx.restore();
      if(i===0){ringAt(x,Y,46,al*0.8,1.6);ringAt(x,Y,58+4*Math.sin(t*3),al*0.35,1)}            // شاهد: حلقة تحيط
      if(i===1){const g=eout(clamp(lt2/0.8));halo(x,Y,70+30*g,al*0.55*g);for(let j=0;j<4;j++){const an=j*Math.PI/2+t*0.8,r=44+6*Math.sin(t*3+j);glowDot(x+Math.cos(an)*r,Y+Math.sin(an)*r,2.2,al*g*0.8)}} // مبشّر: توهّج دافئ ولمعات حوله
      if(i===2)pulses(x,Y,M[5],t,34,70,al,3,'#E9A27F');                                     // نذير: نبضات تنبيه
      lbl(N[i],x,48,a*pB*clamp(lt2/0.4),32)});
    const kh=eout(clamp((t-M[6]-0.1)/0.9));if(kh>0){ctx.save();ctx.globalAlpha=a*pB*kh*0.8;ctx.strokeStyle=C.gold;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,Y+30,385*kh,140*kh,0,Math.PI,0);ctx.stroke();ctx.restore()} // حرز: قبّة تحفظ
    const kc=clamp((t-M[7])/1.2);if(kc>0){ctx.save();ctx.globalAlpha=a*pB*0.8;ctx.strokeStyle=C.gold2;ctx.lineWidth=1.6;for(let i=0;i<3;i++){const f=clamp(kc*3-i);if(f<=0)continue;ctx.beginPath();ctx.moveTo(X[i]-30,Y);ctx.lineTo(lerp(X[i]-30,X[i+1]+30,f),Y);ctx.stroke()}ctx.restore()}
    const g=clamp((t-M[8])/0.8);if(g>0){halo(0,140,170,a*pB*0.55*g);lbl('المتوكّل',0,145,a*pB*g,50);pulses(0,140,M[8],t,50,110,a*pB)}}
};
CUES.tawrat2V=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const ph=[0,M[3]-0.5,M[7]-0.5,M[10]-0.5,1e9];const vis=i=>clamp((t-ph[i]+0.1)/0.5)*(1-clamp((t-ph[i+1]+0.1)/0.5));
  // ١) ليس بفظٍّ ولا غليظٍ ولا سخّاب: ثلاثة أشكال خشنة، يلين كلٌّ منها عند ذكره
  let v=vis(0);if(v>0){[300,0,-300].forEach((x,i)=>{const ap=clamp((t-M[i]+0.5)/0.4),sm=ease(clamp((t-M[i]-0.25)/0.9));if(ap<=0)return;const al=a*v*ap;
      ctx.save();ctx.translate(x,0);ctx.globalAlpha=al;ctx.strokeStyle=mix('#D9826A',C.gold2,sm);ctx.lineWidth=3;ctx.shadowColor=`rgba(${PEACH},${0.6*sm})`;ctx.shadowBlur=14*sm;
      if(i===0){ctx.beginPath();for(let j=0;j<=14;j++){const an=j/14*6.283,r=(j%2?34:70)*(1-sm)+52*sm;j?ctx.lineTo(Math.cos(an)*r,Math.sin(an)*r):ctx.moveTo(r,0)}ctx.closePath();ctx.stroke()}         // فظّ: شوك يلين دائرة
      if(i===1){const th=lerp(70,4,sm);ctx.fillStyle=mix('#5A2A28',C.gold2,sm);ctx.beginPath();ctx.roundRect(-75,-th/2,150,th,Math.min(10,th/2));ctx.fill()}                                     // غليظ: كتلة ثقيلة ترقّ خيطًا من نور
      if(i===2){ctx.beginPath();for(let j=0;j<=60;j++){const xx=-80+j*160/60,amp=(1-sm)*55*Math.sin(j*Math.PI/60)*(0.5+0.5*Math.sin(j*1.3+t*12));const y=(j%2?1:-1)*amp+4*sm*Math.sin(j*0.2+t*2);j?ctx.lineTo(xx,y):ctx.moveTo(xx,y)}ctx.stroke()} // سخّاب: صخب يهدأ
      ctx.restore();lbl(['فظّ','غليظ','سخّاب'][i],x,95,al*(1-sm*0.4),32,sm>0.5?C.gold2:'#E9A27F')})}
  // ٢) لا يدفع بالسيئة السيئة، ولكن يعفو ويغفر
  v=vis(1);if(v>0){const come=ease(clamp((t-M[3]+0.2)/1.1)),hold=clamp((t-M[4])/0.4),wrap=eout(clamp((t-M[5])/0.7)),dis=ease(clamp((t-M[6])/1.2));
    const x=lerp(-430,-90,come),lx=170;
    // ردّ السيئة بمثلها يهمّ أن يتشكّل ثم ينطفئ (لا يدفع)
    if(hold>0&&wrap<1){const ff=clamp((t-M[4])/0.9);ctx.save();ctx.globalAlpha=a*v*Math.sin(ff*Math.PI)*0.7;ctx.strokeStyle='#B5654F';ctx.lineWidth=3;ctx.setLineDash([6,8]);ctx.beginPath();ctx.moveTo(lx-30,0);ctx.lineTo(lerp(lx-30,x+70,ff*0.7),0);ctx.stroke();ctx.restore()}
    ctx.save();ctx.globalAlpha=a*v*(1-dis);ctx.fillStyle='rgba(40,18,22,.9)';ctx.strokeStyle=mix('#B5654F',C.gold2,wrap);ctx.lineWidth=2.5;ctx.beginPath();
    for(let j=0;j<=40;j++){const an=j/40*6.283,r=(60+12*Math.sin(an*5+t*6)*(1-wrap))*(1-dis*0.6);j?ctx.lineTo(x+Math.cos(an)*r,Math.sin(an)*r*0.8):ctx.moveTo(x+r,0)}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
    if(wrap>0){ringAt(x,0,95*wrap,a*v*(1-dis)*0.9,2.4)}                                      // يعفو: حلقة نور تحتويها
    halo(lx,0,150,a*v*(0.3+0.4*Math.max(wrap,dis)));glowDot(lx,0,8,a*v);
    if(dis>0){for(let i=0;i<30;i++){const an=i/30*6.28;ctx.globalAlpha=a*v*(1-dis)*0.95;ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(x+Math.cos(an)*dis*110,Math.sin(an)*dis*70-dis*60,2.2,0,7);ctx.fill()}ctx.globalAlpha=1;pulses(lx,0,M[6],t,30,90,a*v)}}  // يغفر: تذوب نورًا
  // ٣) يقيم به الملّة العوجاء — ثم «لا إله إلا الله» يسري نورها على الخط المستقيم
  v=vis(2);if(v>0){const st=ease(clamp((t-M[8]+0.1)/1.3)),dr=clamp((t-M[7]+0.4)/0.6);ctx.save();ctx.globalAlpha=a*v;ctx.strokeStyle=mix('#C98A6A',C.gold2,st);ctx.lineWidth=3.4;
    ctx.shadowColor=`rgba(${PEACH},${0.7*st})`;ctx.shadowBlur=18*st;ctx.beginPath();const n=Math.floor(60*dr);
    for(let i=0;i<=n;i++){const x=360-i*12,y=(1-st)*(52*Math.sin(i*0.33)+26*Math.sin(i*0.9+1));i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.restore();
    const kz=clamp((t-M[9])/0.6);if(kz>0){for(let i=0;i<4;i++){const f=((t-M[9])*0.45+i/4)%1;glowDot(lerp(360,-360,f),0,6,a*v*kz)}halo(0,0,300,a*v*0.25*kz)}}
  // ٤) أعينًا عميًا، وآذانًا صمًّا، وقلوبًا غلفًا — كلٌّ يتقدّم إلى الوسط حين يُذكر، ثم ينفتح، ويتنحّى لما بعده
  v=vis(3);if(v>0){const slot=(i)=>{const kIn=eout(clamp((t-M[10+2*i]+0.15)/0.5)),kOut=i<2?eout(clamp((t-M[12+2*i]+0.15)/0.5)):0;const xs=[320,0,-320];
      const fin=clamp((t-M[15]-0.6)/0.6);const x=lerp(0,xs[i],Math.max(kOut,fin)),s=lerp(1.25,0.75,Math.max(kOut,fin));return{x,s,al:a*v*kIn}};
    // العين: جفنان مغلقان ينفتحان عن نور، ويخرج منه بصر يمسح
    {const {x,s,al}=slot(0);if(al>0){const op=eout(clamp((t-M[11])/0.8));ctx.save();ctx.translate(x,0);ctx.scale(s,s);ctx.globalAlpha=al;
      if(op>0)halo(0,0,120,al*0.4*op);ctx.strokeStyle=C.gold2;ctx.lineWidth=3;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(-85,0);ctx.quadraticCurveTo(0,-66*op-3,85,0);ctx.quadraticCurveTo(0,66*op+3,-85,0);ctx.closePath();ctx.stroke();
      if(op>0.15){ctx.save();ctx.beginPath();ctx.moveTo(-85,0);ctx.quadraticCurveTo(0,-66*op-3,85,0);ctx.quadraticCurveTo(0,66*op+3,-85,0);ctx.clip();
        ctx.globalAlpha=al*op;ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,0,27,0,7);ctx.stroke();ctx.fillStyle='#FFE9CC';ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=20;ctx.beginPath();ctx.arc(0,0,11,0,7);ctx.fill();ctx.restore()}
      if(op<0.2){ctx.globalAlpha=al*(1-op*5);ctx.lineWidth=2;for(let j=-2;j<=2;j++){ctx.beginPath();ctx.moveTo(j*26,6);ctx.lineTo(j*30,18);ctx.stroke()}}
      ctx.restore()}}
    // السمع: موجات صوت يصدّها حاجز، فينكسر الحاجز وتنفذ
    {const {x,s,al}=slot(1);if(al>0){const br=eout(clamp((t-M[13])/0.7));ctx.save();ctx.translate(x,0);ctx.scale(s,s);ctx.globalAlpha=al;ctx.strokeStyle=C.gold2;ctx.lineWidth=2.6;
      for(let i=0;i<4;i++){const f=((t*0.9)+i/4)%1;const xx=lerp(-110,br>0.5?110:-12,f);ctx.globalAlpha=al*(1-f)*(br>0.5?1:clamp(1-(xx+12)/10));ctx.beginPath();ctx.arc(xx-40,0,40,-0.7,0.7);ctx.stroke()}
      ctx.globalAlpha=al;for(const sg of [-1,1]){ctx.save();ctx.translate(0,sg*br*40);ctx.rotate(sg*br*0.4);ctx.fillStyle='rgba(9,14,30,.9)';ctx.strokeStyle=C.gold;ctx.beginPath();ctx.rect(-8,sg<0?-70:0,16,70);ctx.fill();ctx.stroke();ctx.restore()}
      {const ek=clamp((t-M[12])/0.6);ctx.save();ctx.translate(95,0);ctx.globalAlpha=al*ek;ctx.strokeStyle=br>0.5?C.gold2:C.gold;ctx.lineWidth=3;ctx.lineCap='round';ctx.shadowColor=`rgba(${PEACH},${0.6*br})`;ctx.shadowBlur=14*br;
        ctx.beginPath();ctx.moveTo(-18,-62);ctx.bezierCurveTo(28,-80,58,-40,46,-4);ctx.bezierCurveTo(38,22,18,30,16,52);ctx.bezierCurveTo(14,72,-10,78,-20,62);ctx.stroke();
        ctx.beginPath();ctx.moveTo(-6,-38);ctx.bezierCurveTo(22,-48,34,-20,22,0);ctx.bezierCurveTo(14,14,2,14,4,30);ctx.stroke();
        ctx.beginPath();ctx.moveTo(-18,-62);ctx.bezierCurveTo(-30,-50,-30,-24,-22,-10);ctx.stroke();ctx.restore()}
      if(br>0)pulses(95,0,M[13],t,30,80,al);ctx.restore()}}
    // الغُلف: أغطية ثلاثة تنزاح واحدًا بعد واحد عن نورٍ في داخلها
    {const {x,s,al}=slot(2);if(al>0){ctx.save();ctx.translate(x,0);ctx.scale(s,s);const pe=[0,1,2].map(j=>eout(clamp((t-M[15]-j*0.25)/0.6)));
      if(pe[2]>0){halo(0,0,130,al*0.6*pe[2]);const hb=1+0.06*Math.sin(clamp((t-M[15]-0.9)*2.4,0,99)*Math.PI*1.2)*(t>M[15]+0.9?1:0);ctx.save();ctx.scale(hb,hb);ctx.globalAlpha=al*pe[2];ctx.strokeStyle=C.gold2;ctx.lineWidth=3.2;ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=20;
        ctx.beginPath();ctx.moveTo(0,40);ctx.bezierCurveTo(-60,0,-58,-46,-26,-46);ctx.bezierCurveTo(-10,-46,0,-34,0,-22);ctx.bezierCurveTo(0,-34,10,-46,26,-46);ctx.bezierCurveTo(58,-46,60,0,0,40);ctx.closePath();ctx.stroke();
        ctx.globalAlpha=al*pe[2]*0.25;ctx.fillStyle=C.gold2;ctx.fill();ctx.restore()}
      for(let j=2;j>=0;j--){const r=40+j*22;ctx.save();ctx.globalAlpha=al*(1-pe[j]);ctx.translate(0,-pe[j]*60);ctx.fillStyle=j===0?'rgba(9,14,30,.92)':'rgba(9,14,30,.6)';ctx.strokeStyle=C.gold;ctx.lineWidth=2.2;
        ctx.beginPath();ctx.roundRect(-r,-r,2*r,2*r,r*0.45);ctx.fill();ctx.stroke();ctx.restore()}ctx.restore()}}
    const fin=clamp((t-M[15]-0.8)/0.6);if(fin>0){ctx.save();ctx.globalAlpha=a*v*fin*0.6;ctx.strokeStyle=C.gold2;ctx.lineWidth=1.4;ctx.setLineDash([4,8]);ctx.beginPath();ctx.moveTo(240,0);ctx.lineTo(80,0);ctx.moveTo(-80,0);ctx.lineTo(-240,0);ctx.stroke();ctx.restore()}}
};

/* ===== المقطع ٠٧: حديث البيعة (عبادة بن الصامت) — الأشخاص نقاط نور ===== */
function knot(x,y,k,al){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.globalAlpha=al;ctx.strokeStyle=C.gold2;ctx.lineWidth=2.6;const r=lerp(26,11,eout(k));
  ctx.beginPath();ctx.ellipse(0,0,r,r*0.8,0,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(-r*0.9,r*0.5);ctx.lineTo(r*0.9,-r*0.5);ctx.stroke();
  if(k<1){ctx.globalAlpha=al*(1-k);for(let i=0;i<8;i++){const an=i*Math.PI/4;ctx.beginPath();ctx.moveTo(Math.cos(an)*14,Math.sin(an)*14);ctx.lineTo(Math.cos(an)*(14+24*k),Math.sin(an)*(14+24*k));ctx.stroke()}}ctx.restore()}
const RING12=Array.from({length:12},(_,i)=>{const an=-Math.PI/2+i*Math.PI*2/12;return[Math.cos(an)*250,Math.sin(an)*120]});
function circleOfLights(cx,cy,s,t,ks,kt,al,glow=0){ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);
  RING12.forEach(([x,y],i)=>{const k=clamp(ks*12-i*0.8);if(k<=0)return;
    if(kt>0){const f=clamp(kt*1.4-i*0.03);ctx.save();ctx.globalAlpha=al*f*(0.5+0.5*glow);ctx.strokeStyle=C.gold2;ctx.lineWidth=1.4/s;ctx.setLineDash([3,6]);ctx.lineDashOffset=-t*20;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(lerp(x,0,f),lerp(y,0,f));ctx.stroke();ctx.restore()}
    glowDot(x,y,5/s*1.1,al*clamp(k))});
  glowDot(0,0,8/s,al*clamp(ks*3));if(glow>0)halo(0,0,180,al*0.4*glow);ctx.restore()}
CUES.bayah1=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const ks=clamp((t-M[1]+0.3)/1.2),kt=clamp((t-M[2])/1.0),mv=ease(clamp((t-M[3]+0.6)/0.8));
  circleOfLights(0,lerp(0,-120,mv),lerp(1,0.55,mv),t,ks,kt,a,kt);
  // حبل العهد تُعقد عليه العقد الست كلما ذُكر نهيٌ
  const cw=eout(clamp((t-M[3]+0.4)/0.7));if(cw>0){ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=C.gold;ctx.lineWidth=2.6;ctx.beginPath();
    for(let i=0;i<=80;i++){const x=lerp(420,-420,i/80*cw),y=90+6*Math.sin(i*0.4+t*2)*(1-cw*0.5);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.restore();
    for(let i=0;i<6;i++){const x=lerp(330,-330,i/5);knot(x,90,clamp((t-M[3+i])/0.6),a)}}
};
CUES.bayah2=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;const Y=40;
  // الحبل بعقده باقٍ من الصفحة الأولى
  const full=clamp((t-M[0])/0.8);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=mix(C.gold,C.gold2,full);ctx.lineWidth=2.6+full;ctx.shadowColor=`rgba(${PEACH},${0.6*full})`;ctx.shadowBlur=14*full;
  ctx.beginPath();ctx.moveTo(420,Y);ctx.lineTo(-420,Y);ctx.stroke();ctx.restore();for(let i=0;i<6;i++)knot(lerp(330,-330,i/5),Y,1,a);
  // فمن وفى: فأجره على الله — نجمة تصعد فوق الحبل
  const rw=eout(clamp((t-M[1])/1.0))*(1-clamp((t-M[10]+0.4)/0.5));if(rw>0){const y=lerp(Y,-110,rw);halo(0,y,110,a*0.5*rw);ctx.save();ctx.translate(0,y);ctx.rotate(t*0.4);ctx.globalAlpha=a*rw;star8(30,18);ctx.strokeStyle=C.gold2;ctx.lineWidth=2.4;ctx.stroke();ctx.globalAlpha=a*rw*0.4;ctx.fillStyle=C.gold2;ctx.fill();ctx.restore()}
  // من أصاب فعوقب: بقعة على الحبل، تُصيبها نبضة، ثم تذهب (كفّارة)
  const m1=clamp((t-M[2])/0.5),hit=t-M[3],gone=ease(clamp((t-M[4])/1.0));
  if(m1>0&&gone<1){const x=132;ctx.save();ctx.globalAlpha=a*m1*(1-gone);ctx.fillStyle='rgba(40,18,22,.92)';ctx.strokeStyle='#B5654F';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,Y,22*(1-gone*0.5),0,7);ctx.fill();ctx.stroke();ctx.restore();
    if(hit>0&&hit<1.2)ringAt(x,Y,26+hit*60,a*(1-hit/1.2)*0.8,2.2,'#E9A27F')}
  if(gone>0)for(let i=0;i<14;i++){const an=i/14*6.28;ctx.globalAlpha=a*(1-gone)*0.9;ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(132+Math.cos(an)*gone*50,Y+Math.sin(an)*gone*36,1.8,0,7);ctx.fill()}ctx.globalAlpha=1;
  // من أصاب ثم ستره الله: بقعة يسدل عليها سترٌ من نور، وعند «عفا عنه» تذوب تحته
  const m2=clamp((t-M[5])/0.5),veil=eout(clamp((t-M[6])/1.0)),toG=clamp((t-M[7])/0.8),af=ease(clamp((t-M[8])/1.2));const x2=-132;
  if(m2>0){ctx.save();ctx.globalAlpha=a*m2*(1-af);ctx.fillStyle='rgba(40,18,22,.92)';ctx.strokeStyle='#B5654F';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x2,Y,22,0,7);ctx.fill();ctx.stroke();ctx.restore()}
  if(veil>0){const h=lerp(0,120,veil);ctx.save();const g=ctx.createLinearGradient(0,Y-110,0,Y+40);g.addColorStop(0,`rgba(255,226,188,${0.05*a})`);g.addColorStop(1,`rgba(255,226,188,${(0.35+0.3*toG+0.2*af)*a})`);
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x2-80,Y-110);ctx.lineTo(x2+80,Y-110);ctx.lineTo(x2+80,Y-110+h);ctx.quadraticCurveTo(x2,Y-80+h+30,x2-80,Y-110+h);ctx.closePath();ctx.fill();
    ctx.strokeStyle=C.gold2;ctx.globalAlpha=a*veil*0.8;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x2-80,Y-110+h);ctx.quadraticCurveTo(x2,Y-80+h+30,x2+80,Y-110+h);ctx.stroke();ctx.restore()}
  if(af>0){pulses(x2,Y,M[8],t,30,80,a);for(let i=0;i<14;i++){const f=clamp(af-rnd(i)*0.3);ctx.globalAlpha=a*Math.sin(f*Math.PI)*0.9;ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(x2+(rnd(i+3)-0.5)*60,Y-f*90,2,0,7);ctx.fill()}ctx.globalAlpha=1}
  // فبايعناه على ذلك: تعود الحلقة، وتتصل الخيوط
  const kb=clamp((t-M[10]+0.2)/0.8);if(kb>0)circleOfLights(0,-150,0.5,t,kb,clamp((t-M[10])/0.8),a*kb,1);
};

/* ===== المقطع ٠٧ — نسخة أوضح: لكل عبارة مشهدها ===== */
function icon7(kind,x,y,s,al,t,lit=1){if(al<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;ctx.strokeStyle=lit>0.5?C.gold2:C.gold;ctx.lineWidth=3/s*Math.max(1,s*0.9);ctx.lineCap='round';ctx.lineJoin='round';
  if(lit>0)halo(0,0,90,al*0.3*lit);
  ctx.beginPath();ctx.arc(0,0,62,0,7);ctx.globalAlpha=al*0.55;ctx.stroke();ctx.globalAlpha=al;
  if(kind==='tawhid'){ctx.save();ctx.rotate(t*0.3);star8(36,22);ctx.stroke();ctx.restore();ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(0,0,6,0,7);ctx.fill()}
  if(kind==='lock'){ctx.beginPath();ctx.roundRect(-26,-6,52,40,8);ctx.stroke();ctx.beginPath();ctx.arc(0,-6,17,Math.PI,0);ctx.stroke();ctx.beginPath();ctx.arc(0,12,5,0,7);ctx.moveTo(0,16);ctx.lineTo(0,24);ctx.stroke()}
  if(kind==='gate'){ctx.beginPath();ctx.moveTo(-30,38);ctx.lineTo(-30,-12);ctx.quadraticCurveTo(-30,-40,0,-42);ctx.quadraticCurveTo(30,-40,30,-12);ctx.lineTo(30,38);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.moveTo(0,-42);ctx.lineTo(0,38);ctx.stroke();ctx.beginPath();ctx.arc(-7,8,3.5,0,7);ctx.arc(7,8,3.5,0,7);ctx.stroke()}
  if(kind==='shield'){ctx.beginPath();ctx.arc(0,4,34,Math.PI*1.05,Math.PI*1.95);ctx.stroke();ctx.beginPath();ctx.arc(0,4,24,Math.PI*1.1,Math.PI*1.9);ctx.stroke();ctx.fillStyle='#FFE9CC';ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=14;ctx.beginPath();ctx.arc(0,14,8,0,7);ctx.fill()}
  if(kind==='truth'){ctx.beginPath();ctx.moveTo(-34,-10);for(let i=0;i<=10;i++)ctx.lineTo(-34+i*6.8,-10+(i%2?-9:9));ctx.globalAlpha=al*0.6;ctx.stroke();ctx.globalAlpha=al;ctx.beginPath();ctx.moveTo(-36,-30);ctx.lineTo(36,10);ctx.stroke();ctx.beginPath();ctx.moveTo(-34,24);ctx.lineTo(34,24);ctx.stroke()}
  if(kind==='path'){ctx.beginPath();ctx.moveTo(-36,26);ctx.lineTo(30,-24);ctx.stroke();ctx.beginPath();ctx.moveTo(30,-24);ctx.lineTo(12,-22);ctx.moveTo(30,-24);ctx.lineTo(28,-6);ctx.stroke();const f=(t*0.7)%1;glowDot(lerp(-36,30,f),lerp(26,-24,f),3.5,al)}
  ctx.restore()}
const K7=['tawhid','lock','gate','shield','truth','path'],L7=['لا تشركوا','لا تسرقوا','لا تزنوا','لا تقتلوا','لا بهتان','لا تعصوا'],SX7=i=>lerp(375,-375,i/5);
CUES.bayahA=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  // ١) قال رسول الله ﷺ — نقطة نور في الوسط
  const p0=clamp((t-M[0]+0.2)/0.6),shrink=ease(clamp((t-M[3]+0.5)/0.8));const cy=lerp(-40,-215,shrink),cs=lerp(1.5,0.42,shrink);
  if(p0>0){const ks=clamp((t-M[1]+0.2)/1.4),kt=clamp((t-M[2])/1.0);halo(0,cy,220*cs,a*0.35*p0);circleOfLights(0,cy,cs,t,ks,kt,a*p0,kt);glowDot(0,cy,9,a*p0)}
  // ٢) النواهي: كلُّ نهيٍ يظهر كبيرًا في الوسط مع اسمه، ثم ينتقل إلى مكانه على حبل العهد ويُعقد
  const rope=eout(clamp((t-M[3]+0.3)/0.8));if(rope>0){ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=C.gold;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(460*rope,250);ctx.lineTo(-460*rope,250);ctx.stroke();ctx.restore()}
  for(let i=0;i<6;i++){const m=M[3+i],nx=i<5?M[4+i]:1e9;const kin=settle(clamp((t-m+0.2)/0.6));if(kin<=0)continue;const go=ease(clamp((t-nx+0.3)/0.7));
    const x=lerp(0,SX7(i),go),y=lerp(10,250,go),s=lerp(1.55,0.62,go)*clamp(kin,0,1.2);icon7b(K7[i],x,y,s,a,t,1);
    lbl(L7[i],x,y+120,a*clamp((t-m)/0.4)*(1-clamp(go*2)),48);
    if(go>0.95)knot(x,250-48,1,a*0.0)}
};
CUES.bayahB=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;const RY=120;
  const sweep=clamp((t-M[0])/1.0);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=C.gold;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(460,RY);ctx.lineTo(-460,RY);ctx.stroke();
  if(sweep>0){const gx=lerp(460,-460,sweep);const g=ctx.createLinearGradient(gx+120,0,gx-120,0);g.addColorStop(0,'rgba(255,236,206,0)');g.addColorStop(.5,'rgba(255,236,206,.9)');g.addColorStop(1,'rgba(255,236,206,0)');ctx.strokeStyle=g;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(460,RY);ctx.lineTo(-460,RY);ctx.stroke()}ctx.restore();
  // حالة الوسامين: الثاني (يصيب ثم يُعاقَب) والخامس (يصيب ثم يُستر)
  const dark1=clamp((t-M[2])/0.5)*(1-ease(clamp((t-M[4])/1.0))),dark2=clamp((t-M[5])/0.5)*(1-ease(clamp((t-M[8])/1.2)));
  for(let i=0;i<6;i++){const x=SX7(i);const lit=sweep>((5-i)/6)?1:0.3;icon7b(K7[i],x,RY,0.62,a,t,lit);
    const d=i===1?dark1:i===4?dark2:0;if(d>0){ctx.save();ctx.globalAlpha=a*d;ctx.fillStyle='rgba(40,18,22,.9)';ctx.strokeStyle='#B5654F';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,RY,40,0,7);ctx.fill();ctx.stroke();ctx.restore()}}
  // فمن وفى فأجره على الله: نجمة كبيرة تصعد
  const rw=eout(clamp((t-M[1])/1.0))*(1-clamp((t-M[2]+0.3)/0.6));if(rw>0){const y=lerp(RY,-140,rw);halo(0,y,170,a*0.55*rw);ctx.save();ctx.translate(0,y);ctx.rotate(t*0.4);ctx.globalAlpha=a*rw;star8(62,38);ctx.strokeStyle=C.gold2;ctx.lineWidth=3;ctx.stroke();ctx.globalAlpha=a*rw*0.35;ctx.fillStyle=C.gold2;ctx.fill();ctx.restore();lbl('فأجره على الله',0,y+100,a*rw,44)}
  // فعوقب: سهم نبضة يصيبه؛ فهو كفّارة: يزول السواد ويعود يضيء
  const x1=SX7(1);const h=t-M[3];if(h>0&&h<1.4){const k=clamp(h/0.35);ctx.save();ctx.globalAlpha=a*(1-clamp((h-0.4)/1));ctx.strokeStyle='#E9A27F';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x1,RY-220);ctx.lineTo(x1,lerp(RY-220,RY-46,k));ctx.stroke();ctx.restore();if(h>0.35)ringAt(x1,RY,46+(h-0.35)*80,a*(1-(h-0.35)/1.05)*0.8,2.4,'#E9A27F')}
  const cf=clamp((t-M[4])/1.0);if(cf>0&&cf<1){pulses(x1,RY,M[4],t,40,90,a);lbl('كفّارة له',x1,RY-110,a*Math.sin(cf*Math.PI),40)}
  // ثم ستره الله: ستر من نور ينسدل؛ فهو إلى الله: يتوهّج ويعلوه سهم نور
  const x4=SX7(4);const veil=eout(clamp((t-M[6])/1.0))*(1-clamp((t-M[8]+0.7)/0.5)),up=clamp((t-M[7])/1.0);
  if(veil>0){const H=lerp(0,190,veil);ctx.save();const g=ctx.createLinearGradient(0,RY-190,0,RY+60);g.addColorStop(0,`rgba(255,226,188,${0.08*a})`);g.addColorStop(1,`rgba(255,226,188,${(0.45+0.3*up)*a})`);ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(x4-95,RY-190);ctx.lineTo(x4+95,RY-190);ctx.lineTo(x4+95,RY-190+H);ctx.quadraticCurveTo(x4,RY-150+H+40,x4-95,RY-190+H);ctx.closePath();ctx.fill();ctx.restore();lbl('ستره الله',x4,RY-230,a*veil,40)}
  if(up>0&&up<1){ctx.save();ctx.globalAlpha=a*Math.sin(up*Math.PI);ctx.strokeStyle=C.gold2;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x4,RY-200);ctx.lineTo(x4,RY-200-120*up);ctx.moveTo(x4-14,RY-186-120*up);ctx.lineTo(x4,RY-200-120*up);ctx.lineTo(x4+14,RY-186-120*up);ctx.stroke();ctx.restore()}
  // إن شاء عفا عنه وإن شاء عاقبه: مفترق؛ فرع «عفا» يضيء، وفرع «عاقبه» خافت
  const fk=eout(clamp((t-M[8]+0.6)/0.6))*(1-clamp((t-M[10]+0.3)/0.5));if(fk>0){const bx=x4,by=RY-60;ctx.save();ctx.lineWidth=3;
    const ga=clamp((t-M[8])/0.6),gb=clamp((t-M[9])/0.6);ctx.globalAlpha=a*fk;ctx.strokeStyle=mix(C.gold,C.gold2,ga);ctx.shadowColor=`rgba(${PEACH},${0.7*ga})`;ctx.shadowBlur=16*ga;ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx+20,by-120,bx+180,by-170);ctx.stroke();
    ctx.shadowBlur=0;ctx.globalAlpha=a*fk*(0.35+0.25*gb);ctx.strokeStyle='#B07A66';ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx-20,by-120,bx-180,by-170);ctx.stroke();ctx.restore();
    lbl('عفا عنه',bx+200,by-215,a*fk*ga,42);lbl('عاقبه',bx-200,by-215,a*fk*gb*0.6,36,'#C99A86');if(ga>0)pulses(bx+180,by-170,M[8],t,20,70,a*fk)}
  // فبايعناه على ذلك: حلقة النور كبيرة، والخيوط تضيء، والحبل كله ذهبي
  const kb=clamp((t-M[10]+0.2)/0.8);if(kb>0){halo(0,-170,260,a*0.4*kb);circleOfLights(0,-170,1.1,t,kb,clamp((t-M[10])/0.8),a*kb,1)}
};

/* أيقونات النهي الصريحة: الشيء المنهيّ عنه نفسه، وعليه علامة المنع */
function banSlash(al){ctx.save();ctx.globalAlpha=al;ctx.strokeStyle='#E07B5F';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,58,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(-41,-41);ctx.lineTo(41,41);ctx.stroke();ctx.restore()}
function icon7b(kind,x,y,s,al,t,lit=1,ban=1){if(al<=0)return;
  if(kind==='tawhid'||kind==='path'){icon7(kind,x,y,s,al,t,lit);return}
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;ctx.strokeStyle=C.gold2;ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';
  if(kind==='lock'){ // السرقة: كيس مال تتساقط منه قطع
    ctx.beginPath();ctx.moveTo(-14,-30);ctx.quadraticCurveTo(0,-22,14,-30);ctx.lineTo(8,-20);ctx.bezierCurveTo(40,-8,36,34,0,34);ctx.bezierCurveTo(-36,34,-40,-8,-8,-20);ctx.closePath();ctx.stroke();
    ctx.font=font(26,700);ctx.fillStyle=C.gold2;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('$',0,10);
    for(const [cx,cy] of [[30,30],[40,20]]){ctx.beginPath();ctx.ellipse(cx,cy,9,4,0,0,7);ctx.stroke()}}
  if(kind==='gate'){ // الزنا: الكلمة نفسها
    ctx.font=font(34,700);ctx.fillStyle=C.gold2;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.fillText('الزنا',0,4)}
  if(kind==='shield'){ // القتل: خنجر
    ctx.save();ctx.rotate(Math.PI/4);ctx.beginPath();ctx.moveTo(0,-44);ctx.lineTo(8,-8);ctx.lineTo(-8,-8);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.moveTo(-18,-8);ctx.lineTo(18,-8);ctx.stroke();ctx.beginPath();ctx.roundRect(-4,-8,8,30,3);ctx.stroke();ctx.beginPath();ctx.arc(0,26,5,0,7);ctx.stroke();ctx.restore()}
  if(kind==='truth'){ // البهتان: فقاعة كلام فيها كلام معوجّ
    ctx.beginPath();ctx.roundRect(-38,-30,76,46,12);ctx.stroke();ctx.beginPath();ctx.moveTo(-14,16);ctx.lineTo(-22,32);ctx.lineTo(0,16);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-26,-8);for(let i=0;i<=8;i++)ctx.lineTo(-26+i*6.5,-8+(i%2?-7:7));ctx.stroke()}
  ctx.restore();
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(ban)banSlash(al*ban);else{ctx.globalAlpha=al*0.55;ctx.strokeStyle=C.gold;ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,58,0,7);ctx.stroke()}ctx.restore()}
CUES.iconsPreview=(lt,D,c,a)=>{const K=['tawhid','lock','gate','shield','truth','path'],L=['لا تشركوا','لا تسرقوا','لا تزنوا','لا تقتلوا','لا بهتان','لا تعصوا'];
  K.forEach((k,i)=>{const x=i%2?330:-330+660*0,col=i%3,row=Math.floor(i/3);const X=[870,540,210][col],Y=620+row*420;icon7b(k,X,Y,1.5,1,0.5,1);lbl(L[i],X,Y+130,1,44)})};

/* ===== المقطع ٠٨: «اللهم إنك عفوّ تحب العفو فاعف عني» ===== */
function crescent(x,y,r,al,glow){ctx.save();ctx.globalAlpha=al;if(glow>0)halo(x,y,r*3.2,al*0.5*glow);ctx.fillStyle=mix(C.gold,'#FFE9CC',glow);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.clip();
  ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.moveTo(x+r*0.45+r*0.9,y-r*0.2);ctx.arc(x+r*0.45,y-r*0.2,r*0.9,0,7);ctx.fill('evenodd');ctx.restore()}
CUES.qadr=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;const N=10,X=i=>lerp(400,-400,i/(N-1)),pick=7,Y=-40;
  // ١) الليالي العشر أهلّةً، تظهر واحدةً بعد واحدة
  const p1=1-clamp((t-(M[4]-0.3))/0.6);
  for(let i=0;i<N;i++){const k=clamp((t-M[0]-i*0.08)/0.5);if(k<=0)continue;const isQ=i===pick;
    const found=isQ?eout(clamp((t-M[2])/0.8)):0;const y=Y-(isQ?found*60:0);crescent(X(i),y,isQ?lerp(16,30,found):16,a*k*(isQ?lerp(1,0.6,1-p1):lerp(1,0.35,found)*lerp(0.4,1,p1)),found)}
  // ٢) «أي ليلة»: ضوء يبحث بين الليالي ثم يقف على واحدة
  const sk=clamp((t-M[1])/((M[2]-M[1])||1));if(sk>0&&sk<1){const pos=lerp(0,pick,ease(sk))+Math.sin(sk*9)*0.6*(1-sk);halo(X(Math.max(0,Math.min(N-1,pos))),Y,70,a*0.6)}
  if(t>M[2])lbl('ليلة القدر',X(pick),Y-150,a*clamp((t-M[2])/0.5)*p1,46);
  // ٣) «ما أقول فيها؟»: دوائر سؤالٍ هادئة حول الليلة
  if(t>M[3]&&p1>0)pulses(X(pick),Y-60,M[3],t,40,80,a*p1);
  // ٤) «قولي: اللهم…»: دعاءٌ يصعد خطوطًا من نور، وعند «عفوّ» و«العفو» يتّسع النور، وعند «فاعفُ عني» تذوب الذرّات الداكنة نورًا
  const q=clamp((t-M[4]+0.2)/0.6);if(q>0){const cx=X(pick)*(1-ease(clamp((t-M[4])/1.0))),cy=Y+120;
    for(let i=0;i<6;i++){const f=((t-M[4])*0.5+i/6)%1;ctx.save();ctx.globalAlpha=a*q*Math.sin(f*Math.PI)*0.8;ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();const xx=cx+(i-2.5)*26;ctx.moveTo(xx,cy-f*260);ctx.lineTo(xx,cy-f*260-40);ctx.stroke();ctx.restore()}
    const g1=eout(clamp((t-M[5])/0.8)),g2=eout(clamp((t-M[6])/0.8));halo(cx,cy-200,160+90*g1+90*g2,a*q*(0.25+0.25*g1+0.2*g2));
    if(g1>0)lbl('عفوّ',cx,cy-210,a*g1*(1-g2*0.0),56);if(g2>0)pulses(cx,cy-200,M[6],t,80,140,a);
    const fa=ease(clamp((t-M[7])/1.2)),sp=clamp((t-M[6]+0.3)/0.5);if(sp>0)for(let i=0;i<26;i++){const an=rnd(i)*6.28,r=150+rnd(i+5)*90;const x=cx+Math.cos(an)*r*(1-fa*0.6),y=cy-60+Math.sin(an)*r*0.45-fa*120;
      ctx.save();ctx.globalAlpha=a*q*sp*(t>M[7]?Math.sin(clamp(fa)*Math.PI*0.5+Math.PI*0.5)*0.9:0.7);ctx.fillStyle=mix('#3A1E22',C.gold2,fa);ctx.beginPath();ctx.arc(x,y,4-fa*1.5,0,7);ctx.fill();ctx.restore()}
    if(fa>0)lbl('فاعفُ عنّي',cx,cy+40,a*fa,44)}
};

/* ===== المقطع ٠٩: «كل أمتي معافى إلا المجاهرين» ===== */
const UMMA=Array.from({length:42},(_,i)=>{const col=i%7,row=Math.floor(i/7);return[(col-3)*92+(row%2?46:0)-23,(row-2.5)*52]});
const MUJ=[5,18,33];
function veilOver(x,y,w,h,k,al,tear=0){if(k<=0)return;ctx.save();const H=h*k;const g=ctx.createLinearGradient(0,y-h,0,y-h+H);g.addColorStop(0,`rgba(255,226,188,${0.08*al})`);g.addColorStop(1,`rgba(255,226,188,${0.5*al})`);ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(x-w/2,y-h);ctx.lineTo(x+w/2,y-h);ctx.lineTo(x+w/2,y-h+H*(1-tear*0.8));ctx.quadraticCurveTo(x+w/4,y-h+H+20,x,y-h+H*(1-tear));ctx.quadraticCurveTo(x-w/4,y-h+H+20,x-w/2,y-h+H*(1-tear*0.6));ctx.closePath();ctx.fill();
  ctx.strokeStyle=C.gold2;ctx.globalAlpha=al*0.8;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x+w/2,y-h+H*(1-tear*0.8));ctx.quadraticCurveTo(x+w/4,y-h+H+20,x,y-h+H*(1-tear));ctx.quadraticCurveTo(x-w/4,y-h+H+20,x-w/2,y-h+H*(1-tear*0.6));ctx.stroke();ctx.restore()}
CUES.mujahir=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  // ١) كل أمتي معافى: جمعٌ من نقاط النور داخل هالة عافية — إلا المجاهرين: نقاطٌ تخرج منها وتخفت
  const pA=1-clamp((t-(M[4]-1.0))/0.6);if(pA>0){const g=eout(clamp((t-M[1])/0.8));halo(0,0,380,a*pA*0.35*g);
    if(g>0){ctx.save();ctx.globalAlpha=a*pA*g*0.8;ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,360*g,190*g,0,0,7);ctx.stroke();ctx.restore()}
    UMMA.forEach(([x,y],i)=>{const k=clamp((t-M[0]-i*0.012)/0.4);if(k<=0)return;const isM=MUJ.includes(i);const out=isM?ease(clamp((t-M[3]-MUJ.indexOf(i)*0.15)/0.9)):0;
      const ox=x+(x>=0?1:-1)*out*(420-Math.abs(x)),oy=y+out*(y>=0?1:-1)*60;
      if(out>0){ctx.save();ctx.globalAlpha=a*pA*0.7;ctx.strokeStyle='#E9A27F';ctx.lineWidth=1.6;ctx.setLineDash([4,6]);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(ox,oy);ctx.stroke();ctx.setLineDash([]);
        ctx.globalAlpha=a*pA;ctx.fillStyle=mix('#FFE9CC','#C98A6A',out);ctx.beginPath();ctx.arc(ox,oy,7,0,7);ctx.fill();ctx.strokeStyle='#E9A27F';ctx.lineWidth=2;ctx.beginPath();ctx.arc(ox,oy,14,0,7);ctx.stroke();ctx.restore()}else glowDot(ox,oy,4.5,a*pA*k)});
    lbl('معافى',0,-235,a*pA*clamp((t-M[1])/0.5),48);if(t>M[3])lbl('إلا المجاهرين',0,250,a*pA*clamp((t-M[3])/0.5),44,'#E9A27F')}
  // ٢) يعمل العبد بالليل عملًا — ثم يصبح قد ستره ربه
  const pB=clamp((t-M[4]+0.8)/0.6);if(pB>0){const X0=-80,Y0=60;const night=1-ease(clamp((t-M[6])/1.2));
    crescent(300,-170,26,a*pB*night,0.6*night);for(let i=0;i<14;i++){ctx.globalAlpha=a*pB*night*(0.4+0.4*Math.sin(t*2+i));ctx.fillStyle='#fff';ctx.beginPath();ctx.arc((rnd(i)-0.5)*820,-200+rnd(i+9)*140,1.6,0,7);ctx.fill()}ctx.globalAlpha=1;
    const dawn=1-night;if(dawn>0){const hg=ctx.createRadialGradient(0,260,0,0,260,420);hg.addColorStop(0,`rgba(255,214,170,${0.5*a*pB*dawn})`);hg.addColorStop(1,'rgba(255,214,170,0)');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(0,260,420,0,7);ctx.fill();lbl('أصبح',300,-170,a*pB*dawn*(1-clamp((t-M[8])/0.5)),36)}
    glowDot(X0,Y0,8,a*pB);
    const mk1=clamp((t-M[5])/0.5);const ex=ease(clamp((t-M[14])/1.0));
    if(mk1>0){ctx.save();ctx.globalAlpha=a*pB*mk1;ctx.fillStyle='rgba(40,18,22,.92)';ctx.strokeStyle='#B5654F';ctx.lineWidth=2;ctx.beginPath();for(let j=0;j<=30;j++){const an=j/30*6.283,r=30+6*Math.sin(an*4+t*3);j?ctx.lineTo(X0+70+Math.cos(an)*r,Y0+Math.sin(an)*r*0.8):ctx.moveTo(X0+70+r,Y0)}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
    // الستر: ينسدل عند «ستره ربه»، ويشتدّ عند «بات يستره»، وينكشف عند «يكشف ستر الله عنه»
    const vk=eout(clamp((t-M[7])/1.0)),strong=clamp((t-M[11])/0.6)*(1-clamp((t-M[13])/0.5));const tear=ease(clamp((t-M[9])/1.2))*0.25+ex*0.75;
    veilOver(X0+40,Y0+50,240,200,vk*(1-ex*0.9),a*pB*(0.8+0.4*strong)*(1-ex),tear);if(strong>0)lbl('يستره ربّه',X0+40,Y0-185,a*strong,38);
    if(vk>0&&t<M[8])lbl('ستره ربّه',X0+40,Y0-185,a*vk,38);
    // فيقول يا فلان قد عملت البارحة كذا وكذا: فقاعة كلام تخرج منه إلى نقطة أخرى
    const sp=clamp((t-M[8])/0.5)*(1-clamp((t-M[11]+0.3)/0.5));if(sp>0){glowDot(330,Y0+20,7,a*sp);ctx.save();ctx.globalAlpha=a*sp;ctx.strokeStyle='#E9A27F';ctx.lineWidth=2.4;
      ctx.beginPath();ctx.roundRect(60,-80,220,80,18);ctx.stroke();ctx.beginPath();ctx.moveTo(90,0);ctx.lineTo(70,30);ctx.lineTo(120,0);ctx.stroke();
      const n=Math.floor(clamp((t-M[8])/2.5)*9);ctx.beginPath();ctx.moveTo(85,-40);for(let i=0;i<=n;i++)ctx.lineTo(85+i*19,-40+(i%2?-12:12));ctx.stroke();ctx.restore();
      if(t>M[9])lbl('البارحة…',170,-120,a*sp*clamp((t-M[9])/0.4),34,'#E9A27F')}
    if(ex>0){lbl('يكشف ستر الله عنه',0,-200,a*clamp((t-M[14])/0.5),42,'#E9A27F');for(let i=0;i<16;i++){const f=clamp(ex-rnd(i)*0.3);ctx.globalAlpha=a*(1-f)*0.8;ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(X0+40+(rnd(i+2)-0.5)*240,Y0-150+f*-120,2,0,7);ctx.fill()}ctx.globalAlpha=1}}
};

/* ===== المقطع ١٠: «ما أحد أصبر على أذى سمعه من الله» — لا يُرسم شيء من الغيب؛ الناس نقاط نور ===== */
function jagBubble(x,y,s,al,t,col='#C98A6A'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;ctx.fillStyle='rgba(40,18,22,.85)';ctx.strokeStyle=col;ctx.lineWidth=2/s*1.2;
  ctx.beginPath();ctx.roundRect(-34,-20,68,36,10);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-10,16);ctx.lineTo(-16,28);ctx.lineTo(2,16);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-24,-2);for(let i=0;i<=8;i++)ctx.lineTo(-24+i*6,-2+(i%2?-7:7)*(0.7+0.3*Math.sin(t*8+i)));ctx.stroke();ctx.restore()}
CUES.sabr=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;const HY=-200,CY=190;
  // الناس: صفّ من نقاط النور أسفل المشهد
  const crowd=Array.from({length:13},(_,i)=>[lerp(-420,420,i/12),CY+(i%2?10:-6)]);
  crowd.forEach(([x,y],i)=>glowDot(x,y,5,a*clamp((t-M[0]-i*0.04)/0.4)));
  // الصبر: أفقٌ ساكنٌ مضيء لا يضطرب، يشتدّ نوره مع التكرار
  const hk=eout(clamp((t-M[0])/0.9)),rep=clamp((t-M[3])/0.8);const hw=460*hk;
  const hg=ctx.createLinearGradient(-hw,0,hw,0);hg.addColorStop(0,`rgba(${PEACH},0)`);hg.addColorStop(0.5,`rgba(255,236,206,${a})`);hg.addColorStop(1,`rgba(${PEACH},0)`);ctx.fillStyle=hg;ctx.fillRect(-hw,HY-2-rep*1.5,hw*2,4+rep*3);
  halo(0,HY,260+120*rep,a*hk*(0.25+0.2*rep));lbl('أصبر',0,HY-60,a*clamp((t-M[0]-0.3)/0.5),50+8*rep);
  // الأذى: فقاعات كلام حادّة تصعد من بعض النقاط، فتذوب قبل أن تبلغ الأفق
  const src=[1,4,6,8,11];const ad=clamp((t-M[1]+0.2)/0.4);
  if(ad>0){src.forEach((ci,j)=>{for(let w=0;w<2;w++){const st=M[1]+j*0.35+w*2.3;const f=(t-st)/2.2;if(f<0||f>1)continue;const [x0,y0]=crowd[ci];const y=lerp(y0-40,HY+50,ease(f));const dis=clamp((f-0.75)/0.25);
      jagBubble(x0+Math.sin(f*6+j)*14,y,1.45,a*(1-dis),t);if(dis>0)for(let k=0;k<6;k++){ctx.globalAlpha=a*(1-dis)*0.8;ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(x0+(rnd(k+j)-0.5)*50,y-dis*30,1.8,0,7);ctx.fill()}ctx.globalAlpha=1}})}
  // «يدعون له الولد»: فقاعات أكثر وأشدّ تصعد معًا
  const dw=clamp((t-M[4])/0.4)*(1-clamp((t-M[6]+0.2)/0.5));if(dw>0){crowd.forEach(([x0,y0],i)=>{if(i%2)return;const f=clamp((t-M[4]-i*0.05)/1.6);jagBubble(x0,lerp(y0-50,HY+70,ease(f)),1.5,a*dw*(1-clamp((f-0.8)/0.2)),t,'#E07B5F')});
    lbl('يدعون له الولد',0,CY+75,a*dw*clamp((t-M[5])/0.4),40,'#E9A27F')}
  // «ثم يعافيهم»: قبّة عافية تنزل عليهم
  const af=eout(clamp((t-M[6])/0.9));if(af>0){ctx.save();ctx.globalAlpha=a*af;ctx.strokeStyle=C.gold2;ctx.lineWidth=2.6;ctx.shadowColor=`rgba(${PEACH},.6)`;ctx.shadowBlur=14;ctx.beginPath();ctx.ellipse(0,CY+20,470,lerp(30,170,af),0,Math.PI,0);ctx.stroke();ctx.restore();
    halo(0,CY,300,a*0.3*af);lbl('يعافيهم',-330,CY-150,a*clamp((t-M[6])/0.5),40)}
  // «ويرزقهم»: نورٌ ينزل كالمطر الخفيف ويتجمّع عندهم
  const rz=clamp((t-M[7])/0.5);if(rz>0){for(let i=0;i<60;i++){const f=((t-M[7])*0.55+rnd(i))%1;if(t-M[7]<rnd(i)*0.8)continue;ctx.globalAlpha=a*rz*Math.sin(f*Math.PI)*0.85;ctx.fillStyle=C.gold2;ctx.fillRect((rnd(i+3)-0.5)*880-1,lerp(HY+40,CY-20,f),2,12)}ctx.globalAlpha=1;
    crowd.forEach(([x,y])=>halo(x,y,34,a*rz*0.5));lbl('ويرزقهم',330,CY-150,a*rz,40)}
};

/* ===== المقطع ١٠ — نسخة أكثر جذبًا: الأذى يتحطّم كالزجاج على أفق الصبر، ويتجمّد ثم يصير ذهبًا، ثم يعود عافيةً ورزقًا ===== */
function shardPoly(x,y,r,rot,al,col){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha=al;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,-r);ctx.lineTo(r*0.7,r*0.4);ctx.lineTo(-r*0.5,r*0.6);ctx.closePath();ctx.fill();ctx.restore()}
CUES.sabr2=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;const HY=-190,CY=200,BAR=HY+46;
  // كاميرا: دفعٌ بطيء للأمام، وتقريبٌ عند التكرار
  const rep=ease(clamp((t-M[3])/0.9));const zoom=1+0.05*clamp(t/D)+0.06*rep*(1-clamp((t-M[6])/1.2));ctx.save();ctx.scale(zoom,zoom);
  const crowd=Array.from({length:13},(_,i)=>[lerp(-420,420,i/12),CY+(i%2?10:-6)]);
  // الأفق: قوس صبرٍ مضيء
  const hk=eout(clamp((t-M[0])/0.9));const shake=(()=>{let s=0;return s})();
  ctx.save();ctx.globalAlpha=a*hk;ctx.strokeStyle=C.gold2;ctx.lineWidth=3+2*rep;ctx.shadowColor=`rgba(255,226,188,.9)`;ctx.shadowBlur=18+16*rep;ctx.beginPath();ctx.ellipse(0,BAR+260,520*hk,300,0,Math.PI*1.18,Math.PI*1.82);ctx.stroke();ctx.restore();
  halo(0,HY,260+140*rep,a*hk*(0.22+0.25*rep));
  // «أصبر» تكبر ويمرّ عليها لمعان عند التكرار
  const ws=1+0.25*rep;ctx.save();ctx.translate(0,HY-70);ctx.scale(ws,ws);lbl('أصبر',0,0,a*clamp((t-M[0]-0.3)/0.5),52);
  if(rep>0&&rep<1){const sx=lerp(-90,90,rep);const g=ctx.createLinearGradient(sx-30,0,sx+30,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,`rgba(255,250,235,${0.8*a})`);g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.globalCompositeOperation='lighter';ctx.fillRect(-90,-40,180,80)}ctx.restore();
  // الفقاعات: تصعد وتصطدم بالقوس فتتحطّم
  const shots=[];const src=[1,4,6,8,11];src.forEach((ci,j)=>{for(let w=0;w<2;w++)shots.push({ci,st:M[1]+j*0.3+w*2.2,col:'#C98A6A'})});
  for(let i=0;i<13;i+=2)shots.push({ci:i,st:M[4]+i*0.04,col:'#E07B5F',big:1});
  const FLY=1.3;let gold=0;
  const hitY=x=>BAR+260-300*Math.sqrt(Math.max(0,1-(x/520)**2))+34;
  shots.forEach((s,k)=>{const [x0,y0]=crowd[s.ci];const f=(t-s.st)/FLY;if(f<0)return;const HYx=hitY(x0);
    if(f<1){jagBubble(x0,lerp(y0-50,HYx,ease(f)),s.big?1.5:1.35,a,t,s.col);return}
    const th=s.st+FLY,l=t-th;ringAt(x0,HYx,10+l*140,a*clamp(1-l/0.5)*0.8,2.4,'#FFE9CC');
    for(let q=0;q<9;q++){const an=-Math.PI/2+(rnd(k*9+q)-0.5)*2.6,sp=120+rnd(k*9+q+3)*140;const slow=1-Math.exp(-l*3.2);const dx=Math.cos(an)*sp*slow/3.2,dy=Math.sin(an)*sp*slow/3.2;
      const freeze=clamp((l-0.6)/0.5),toG=clamp((l-0.9)/0.6);const back=ease(clamp((t-M[6])/1.4));
      let x=x0+dx,y=HYx+dy-toG*20;if(back>0){x=lerp(x,x0,back);y=lerp(y,y0-30,back)}
      shardPoly(x,y,lerp(15,4,toG),k+q+l*(1-freeze)*6,a*(1-clamp((t-M[7]-1.2)/0.8)),mix('#9B5B4E','#F7CFA6',toG))}});
  // قبل التأثير: الناس
  crowd.forEach(([x,y],i)=>glowDot(x,y,5+2*clamp((t-M[7])/0.8),a*clamp((t-M[0]-i*0.04)/0.4)));
  if(t>M[5])lbl('يدّعون له الولد',0,CY+80,a*clamp((t-M[5])/0.4)*(1-clamp((t-M[6])/0.6)),42,'#E9A27F');
  // ثم يعافيهم: الذرّات الذهبية تنزل إليهم فتصير قبّة عافية
  const af=eout(clamp((t-M[6]-0.6)/0.9));if(af>0){ctx.save();ctx.globalAlpha=a*af;ctx.strokeStyle=C.gold2;ctx.lineWidth=2.8;ctx.shadowColor=`rgba(${PEACH},.7)`;ctx.shadowBlur=16;ctx.beginPath();ctx.ellipse(0,CY+20,470,lerp(20,170,af),0,Math.PI,0);ctx.stroke();ctx.restore();halo(0,CY,320,a*0.3*af);lbl('يعافيهم',-320,CY-160,a*af,44)}
  // ويرزقهم: نورٌ ينزل كالمطر الخفيف ويكبر نور كل نقطة
  const rz=clamp((t-M[7])/0.5);if(rz>0){for(let i=0;i<70;i++){const f=((t-M[7])*0.6+rnd(i))%1;if(t-M[7]<rnd(i)*0.7)continue;ctx.globalAlpha=a*rz*Math.sin(f*Math.PI)*0.9;ctx.fillStyle=C.gold2;ctx.fillRect((rnd(i+3)-0.5)*900-1,lerp(HY+60,CY-16,f),2,13)}ctx.globalAlpha=1;
    crowd.forEach(([x,y],i)=>halo(x,y,38+8*Math.sin(t*3+i),a*rz*0.55));lbl('ويرزقهم',320,CY-160,a*rz,44)}
  ctx.restore()};

/* ===== المقطع ١١: أذى كعب بن الأشرف، والأمر بالصبر والعفو — الأشخاص نقاط، ولا تُرسم الأوثان ===== */
const MIX11=Array.from({length:30},(_,i)=>({g:i%3,x:(rnd(i+200)-0.5)*760,y:(rnd(i+300)-0.5)*120+40}));
const GX11=[280,0,-300],GC11=['#FFE9CC','#E07B5F','#B9C3D6'],GL11=['المسلمون','المشركون','اليهود'];
CUES.kab1=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const p1=1-clamp((t-(M[4]-0.6))/0.6),p2=clamp((t-M[4]+0.6)/0.6);
  // ١) كان يهجو النبي ﷺ: هجاءٌ يتطاير نحو نقطة النور فيذوب قبلها — ويحرّض عليه كفار قريش
  if(p1>0){const K=[-300,-40],N=[260,-40];glowDot(N[0],N[1],9,a*p1);halo(N[0],N[1],120,a*p1*0.35);
    ctx.save();ctx.globalAlpha=a*p1*clamp((t-M[0])/0.5);ctx.fillStyle='#3A1E22';ctx.strokeStyle='#E07B5F';ctx.lineWidth=2;ctx.beginPath();ctx.arc(K[0],K[1],12,0,7);ctx.fill();ctx.stroke();ctx.restore();
    lbl('كعب بن الأشرف',K[0],K[1]-50,a*p1*clamp((t-M[0])/0.5),32,'#E9A27F');
    for(let i=0;i<6;i++){const st=M[1]+i*0.55,f=(t-st)/1.4;if(f<0||f>1)continue;const x=lerp(K[0]+40,N[0]-90,ease(f)),y=K[1]-Math.sin(f*Math.PI)*60;const dis=clamp((f-0.8)/0.2);jagBubble(x,y,1.2,a*p1*(1-dis),t,'#E07B5F')}
    if(t>M[1])lbl('يهجو',(K[0]+N[0])/2,K[1]-120,a*p1*clamp((t-M[1])/0.4),36,'#E9A27F');
    const ik=clamp((t-M[2])/0.6);if(ik>0){const Q=Array.from({length:7},(_,i)=>[-420+ (i%4)*40,120+Math.floor(i/4)*38]);
      Q.forEach(([x,y],i)=>{const k=clamp((t-M[2]-i*0.06)/0.4);ctx.save();ctx.globalAlpha=a*p1*k;ctx.fillStyle='#C98A6A';ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fill();ctx.restore();
        ctx.save();ctx.globalAlpha=a*p1*k*0.7;ctx.strokeStyle='#E07B5F';ctx.lineWidth=1.6;ctx.setLineDash([5,7]);ctx.lineDashOffset=t*30;ctx.beginPath();ctx.moveTo(K[0],K[1]+12);ctx.lineTo(x,y-8);ctx.stroke();ctx.restore()});
      lbl('كفار قريش',-360,215,a*p1*clamp((t-M[3])/0.4),34,'#E9A27F')}}
  // ٢) قدم المدينة وأهلها أخلاط: المدينة تُرسم، والنور يدخلها، ثم نقاط مختلطة تتفرّق ثم تتجمّع ثلاث فرق
  if(p2>0){const fade3=1-clamp((t-M[12]+0.4)/0.6)*0.6;drawArt('madinah',0,-60,0.85,clamp((t-M[4]+0.3)/1.8),a*p2*fade3*0.8,3);
    const nk=ease(clamp((t-M[4])/1.2));glowDot(lerp(420,0,nk),-60+lerp(0,-10,nk),8,a*p2*(1-clamp((t-M[6])/0.6)));
    lbl('المدينة',0,-260,a*p2*clamp((t-M[5])/0.5)*(1-clamp((t-M[7])/0.5)),40);
    MIX11.forEach((d,i)=>{const k=clamp((t-M[6]-i*0.02)/0.4);if(k<=0)return;
      const jig=t>M[7]&&t<M[8]?1:0.3;let x=d.x+Math.sin(t*2.4+i)*20*jig,y=d.y+Math.cos(t*2+i*1.3)*14*jig+60;
      const named=[M[8],M[9],M[11]][d.g];const go=ease(clamp((t-named)/0.9));const tx=GX11[d.g]+((i*37)%5-2)*26,ty=150+(((i*13)%3)-1)*30;x=lerp(x,tx,go);y=lerp(y,ty,go);
      ctx.save();ctx.globalAlpha=a*p2*k;ctx.fillStyle=GC11[d.g];if(d.g===0){ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=10}ctx.beginPath();ctx.arc(x,y,6.5,0,7);ctx.fill();ctx.restore()});
    [0,1,2].forEach(g=>{const named=[M[8],M[9],M[11]][g];lbl(GL11[g],GX11[g],245,a*p2*clamp((t-named-0.4)/0.5),38,g===0?C.gold2:g===1?'#FFB49A':'#D3DBEA')});
    // ٣) وكانوا يؤذون النبي ﷺ وأصحابه: أذًى يتطاير نحو المسلمين — فأمر الله نبيه بالصبر والعفو: قوسٌ يحفظهم فيذوب الأذى
    const sh=eout(clamp((t-M[13])/0.8));
    if(t>M[12]){for(let i=0;i<8;i++){const st=M[12]+i*0.4,f=(t-st)/1.3;if(f<0||f>1)continue;const fromX=GX11[1+(i%2)];const x=lerp(fromX,GX11[0]-120*(sh>0?1:0.5),ease(f)),y=150-Math.sin(f*Math.PI)*120;
        const dis=sh>0?clamp((f-0.6)/0.3):clamp((f-0.85)/0.15);jagBubble(x,y,1.1,a*(1-dis),t,'#E07B5F');if(dis>0&&sh>0)for(let q=0;q<5;q++){ctx.globalAlpha=a*(1-dis);ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(x+(rnd(q+i)-0.5)*40,y-dis*20,1.8,0,7);ctx.fill()}ctx.globalAlpha=1}
      lbl('يؤذونه وأصحابه',0,-150,a*clamp((t-M[12])/0.4)*(1-clamp((t-M[13])/0.5)),38,'#E9A27F')}
    if(sh>0){ctx.save();ctx.globalAlpha=a*sh;ctx.strokeStyle=C.gold2;ctx.lineWidth=3;ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=16;ctx.beginPath();ctx.arc(GX11[0],170,125*sh,Math.PI*0.75,Math.PI*1.65);ctx.stroke();ctx.restore();halo(GX11[0],150,180,a*sh*0.4);
      lbl('الصبر',GX11[0]-40,-30,a*clamp((t-M[14])/0.4),48);lbl('والعفو',GX11[0]+90,-30,a*clamp((t-M[15])/0.4),48)}}
};


/* ===== المقطع ١١ (تتمة): ما بعد الآية — بلا عنف: نقطة كعب تنطفئ، ثم الصحيفة ===== */
function scroll11(x,y,w,h,k,lines,al,glow){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.globalAlpha=al;if(glow>0)halo(0,0,w*0.8,al*0.45*glow);
  const W2=w*k;ctx.fillStyle='rgba(246,236,214,.12)';ctx.strokeStyle=C.gold2;ctx.lineWidth=2.4;ctx.beginPath();ctx.rect(-W2/2,-h/2,W2,h);ctx.fill();ctx.stroke();
  for(const sx of [-W2/2,W2/2]){ctx.beginPath();ctx.ellipse(sx,0,10,h/2+8,0,0,7);ctx.fillStyle='rgba(9,14,30,.9)';ctx.fill();ctx.stroke()}
  for(let i=0;i<5;i++){const lk=clamp(lines*5-i);if(lk<=0)continue;const yy=-h/2+22+i*(h-44)/4;ctx.globalAlpha=al*0.85;ctx.beginPath();ctx.moveTo(W2/2-24,yy);ctx.lineTo(W2/2-24-(W2-48)*lk*(i===4?0.6:1),yy);ctx.stroke()}ctx.restore()}
CUES.kab2=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;const GX=[280,0,-300],GY=130,KB=[-290,-100];
  const fear=clamp((t-M[7])/0.4)*(1-clamp((t-M[8])/0.6)),come=ease(clamp((t-M[8])/1.4)),toScroll=ease(clamp((t-M[11])/1.2));
  const gpos=g=>{let x=GX[g],y=GY;if(g>0){x=lerp(x,[0,90,-150][g],come);y=GY-20*come}return[x+(g>0?Math.sin(t*40+g)*5*fear:0),y]};
  // الفرق الثلاث
  [0,1,2].forEach(g=>{const [cx,cy]=gpos(g);for(let i=0;i<5;i++){const x=cx+(i-2)*26,y=cy;ctx.save();ctx.globalAlpha=a;ctx.fillStyle=GC11[g];if(g===0){ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=10}ctx.beginPath();ctx.arc(x,y,6.5,0,7);ctx.fill();ctx.restore()}
    lbl(GL11[g],cx,cy+70,a*(1-toScroll*0.3),34,g===0?C.gold2:g===1?'#FFB49A':'#D3DBEA');if(fear>0&&g>0)pulses(cx,cy,M[7],t,30,60,a,2,'#E9A27F')});
  // كعب: يأبى أن ينزع فيستمر الأذى، ثم ينطفئ
  const off=ease(clamp((t-M[6])/1.2));const kA=1-off;
  if(kA>0){ctx.save();ctx.globalAlpha=a*kA;ctx.fillStyle='#3A1E22';ctx.strokeStyle='#E07B5F';ctx.lineWidth=2;ctx.beginPath();ctx.arc(KB[0],KB[1],12,0,7);ctx.fill();ctx.stroke();ctx.restore();lbl('كعب بن الأشرف',KB[0],KB[1]-48,a*kA,30,'#E9A27F');
    for(let i=0;i<10;i++){const st=M[0]+i*0.8,f=(t-st)/1.4;if(f<0||f>1||st>M[6])continue;const x=lerp(KB[0]+30,GX[0]-80,ease(f)),y=lerp(KB[1],GY-40,ease(f))-Math.sin(f*Math.PI)*60;jagBubble(x,y,1.35,a*kA*(1-clamp((f-0.85)/0.15)),t,'#E07B5F')}
    if(t>M[1]&&t<M[2]+0.5)lbl('أبى أن ينزع',-60,-210,a*clamp((t-M[1])/0.4)*(1-clamp((t-M[2])/0.5)),38,'#E9A27F')}
  if(off>0&&off<1)for(let q=0;q<14;q++){const an=q/14*6.28;ctx.globalAlpha=a*(1-off)*0.8;ctx.fillStyle='#E9A27F';ctx.beginPath();ctx.arc(KB[0]+Math.cos(an)*off*40,KB[1]+Math.sin(an)*off*40,1.8,0,7);ctx.fill()}ctx.globalAlpha=1;
  // الرهط: نقاط نور تخرج من المسلمين إلى كعب
  const rh=clamp((t-M[3])/0.4)*(1-clamp((t-M[6]-0.6)/0.6));if(rh>0){for(let i=0;i<5;i++){const f=ease(clamp((t-M[5]-i*0.12)/2.2));const x=lerp(GX[0]+(i-2)*26,KB[0]+40+(i-2)*14,f),y=lerp(GY,KB[1]+30,f)-Math.sin(f*Math.PI)*90;glowDot(x,y,5,a*rh)}
    lbl('رهطًا',GX[0],GY-80,a*rh*(1-clamp((t-M[5])/0.6)),36)}
  // فغدوا: صباح
  if(come>0&&t<M[11]){const hg=ctx.createRadialGradient(0,320,0,0,320,460);hg.addColorStop(0,`rgba(255,214,170,${0.35*a*come*(1-toScroll)})`);hg.addColorStop(1,'rgba(255,214,170,0)');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(0,320,460,0,7);ctx.fill()}
  // «طُرِق»: لمحة ليل — هلال
  const nt=clamp((t-M[9])/0.4)*(1-clamp((t-M[11]+0.4)/0.5));if(nt>0){crescent(-60,-160,26,a*nt,0.6);lbl('طُرِق: أُتي ليلًا',-60,-230,a*clamp((t-M[10])/0.4)*nt,36)}
  // الصحيفة: تظهر عند الدعوة إليها، وتُكتب، وتتصل بها الفرق الثلاث
  const sk=eout(clamp((t-M[12])/0.9)),wr=clamp((t-M[14])/(Math.max(1,M[15]-M[14]))),gl=clamp((t-M[15])/0.6);
  if(sk>0){scroll11(-30,-110,300,150,sk,wr,a,gl);lbl('كتابًا',-30,-215,a*clamp((t-M[13])/0.4)*(1-gl),38);if(gl>0)lbl('صحيفة',-30,-215,a*gl,44);
    if(gl>0)[0,1,2].forEach(g=>{const [cx,cy]=gpos(g);ctx.save();ctx.globalAlpha=a*gl*0.8;ctx.strokeStyle=C.gold2;ctx.lineWidth=1.8;ctx.setLineDash([4,6]);ctx.lineDashOffset=-t*20;ctx.beginPath();ctx.moveTo(cx,cy-14);ctx.lineTo(-30,-35);ctx.stroke();ctx.restore()})}
};

/* ===== المقطع ١٢: قصة عبد الله بن أُبيّ — «اعفُ عنه واصفح» — الأشخاص نقاط نور ===== */
function darkDot(x,y,r,al){ctx.save();ctx.globalAlpha=al;ctx.fillStyle='#3A1E22';ctx.strokeStyle='#E07B5F';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.stroke();ctx.restore()}
function goldBubble(x,y,s,al,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;ctx.fillStyle='rgba(9,14,30,.85)';ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-36,-20,72,36,10);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(10,16);ctx.lineTo(16,28);ctx.lineTo(-2,16);ctx.stroke();ctx.beginPath();ctx.moveTo(-24,-2);ctx.quadraticCurveTo(-12,-10,0,-2);ctx.quadraticCurveTo(12,6,24,-2);ctx.stroke();ctx.restore()}
function crown(x,y,s,al){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;ctx.strokeStyle='#E9A27F';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-22,8);ctx.lineTo(-22,-8);ctx.lineTo(-11,2);ctx.lineTo(0,-14);ctx.lineTo(11,2);ctx.lineTo(22,-8);ctx.lineTo(22,8);ctx.closePath();ctx.stroke();ctx.restore()}
CUES.ubayy=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const ph=(a0,b0)=>clamp((t-a0+0.5)/0.6)*(1-clamp((t-b0+0.3)/0.6));
  // ── أ) الطريق: يركب، ويُردف أسامة، يعود سعد بن عبادة
  let v=ph(M[0],M[3]);if(v>0){const k=ease(clamp((t-M[0])/((M[3]-M[0])*0.95)));
    ctx.save();ctx.globalAlpha=a*v*0.6;ctx.strokeStyle=C.gold;ctx.lineWidth=2;ctx.setLineDash([3,10]);ctx.beginPath();ctx.moveTo(430,90);ctx.quadraticCurveTo(0,40,-380,90);ctx.stroke();ctx.restore();
    const x=lerp(430,-200,k),y=90-Math.sin(k*Math.PI)*36;glowDot(x,y,9,a*v);halo(x,y,90,a*v*0.3);
    const us=clamp((t-M[1])/0.5);if(us>0)glowDot(x+34,y+6,6,a*v*us);if(us>0)lbl('أسامة',x+40,y+50,a*v*us*(1-clamp((t-M[2])/0.8)),30);
    const hk=clamp((t-M[2])/0.6);drawArt('house',-380,20,0.42,hk,a*v*0.9,3);lbl('سعد بن عبادة',-380,-70,a*v*hk,32)}
  // ── ب) المجلس: أخلاط، وابن أُبيّ، وابن رواحة، والعجاجة، و«لا تغبّروا علينا»، والسلام والقرآن
  const SEAT=Array.from({length:14},(_,i)=>{const an=Math.PI*0.15+i*Math.PI*1.7/13;return[-120+Math.cos(an)*200,60+Math.sin(an)*90,i%3]});
  const UB=SEAT[4],RW=SEAT[10];
  v=ph(M[3],M[20]);if(v>0){
    SEAT.forEach(([x,y,g],i)=>{const k=clamp((t-M[4]-i*0.04)/0.4);if(k<=0)return;
      const fight=t>M[17]&&t<M[19]+1.2?1:0,calm=ease(clamp((t-M[19])/1.2));const jump=fight*Math.abs(Math.sin(t*9+i))*(t>M[18]?26:8)*(1-calm),jx=fight*Math.sin(t*13+i*2)*6*(1-calm);
      if(i===4){darkDot(x+jx,y-jump,11,a*v*k);return}
      ctx.save();ctx.globalAlpha=a*v*k;ctx.fillStyle=i===10?C.gold2:GC11[g];if(g===0||i===10){ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=10}ctx.beginPath();ctx.arc(x+jx,y-jump,i===10?8:6.5,0,7);ctx.fill();ctx.restore()});
    lbl('مجلس فيه أخلاط',-120,-70,a*v*clamp((t-M[4])/0.4)*(1-clamp((t-M[5])/0.4)),34);
    if(t>M[5])lbl('عبد الله بن أُبيّ',UB[0]-10,UB[1]-55,a*v*clamp((t-M[5])/0.4)*(1-clamp((t-M[13]-1.5)/0.5)),30,'#E9A27F');
    if(t>M[6])lbl('عبد الله بن رواحة',RW[0]+10,RW[1]+48,a*v*clamp((t-M[6])/0.4)*(1-clamp((t-M[7])/0.5)),30);
    // النبي ﷺ يقترب، والعجاجة
    const ap=ease(clamp((t-M[3])/((M[7]-M[3])+0.8)));const Px=lerp(430,200,ap),Py=60;glowDot(Px,Py,9,a*v);halo(Px,Py,100,a*v*0.3);glowDot(Px+30,Py+6,6,a*v*(1-clamp((t-M[11])/0.6)));
    const dust=clamp((t-M[7])/0.5)*(1-clamp((t-M[9]-0.8)/0.8));if(dust>0){for(let i=0;i<46;i++){const f=((t-M[7])*0.35+rnd(i))%1;const x=lerp(Px,UB[0]+40,f)+(rnd(i+5)-0.5)*90,y=Py+20-f*40+(rnd(i+9)-0.5)*70;ctx.globalAlpha=a*v*dust*0.55*Math.sin(f*Math.PI);ctx.fillStyle='#D8B48E';ctx.beginPath();ctx.arc(x,y,3+rnd(i)*3,0,7);ctx.fill()}ctx.globalAlpha=1;lbl('عجاجة الدابّة',Px-20,Py-110,a*v*dust*(1-clamp((t-M[8])/0.4)),32)}
    const cv=clamp((t-M[8])/0.5)*(1-clamp((t-M[10])/0.6));if(cv>0){ctx.save();ctx.globalAlpha=a*v*cv;ctx.strokeStyle='#E9A27F';ctx.lineWidth=3;ctx.beginPath();ctx.arc(UB[0],UB[1],20,Math.PI*1.1,Math.PI*1.9);ctx.stroke();ctx.restore()}
    const tg=clamp((t-M[9])/0.3)*(1-clamp((t-M[10])/0.5));if(tg>0){jagBubble(UB[0]+60,UB[1]-70,1.4,a*v*tg,t,'#E07B5F');lbl('لا تغبّروا علينا',UB[0]+60,UB[1]-130,a*v*tg,34,'#E9A27F')}
    if(t>M[10]&&t<M[13])pulses(Px,Py,M[10],t,20,70,a*v);if(t>M[10])lbl('فسلّم عليهم',Px,Py-80,a*v*clamp((t-M[10])/0.4)*(1-clamp((t-M[11])/0.4)),32);
    const qk=clamp((t-M[12])/0.6)*(1-clamp((t-M[13])/0.5));if(qk>0){drawArt('mushaf',Px,Py-110,0.28,clamp((t-M[12])/1.2),a*v*qk,3);for(let i=0;i<3;i++){const l=((t-M[12])*0.5+i/3)%1;ctx.save();ctx.globalAlpha=a*v*qk*0.5*(1-l);ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.arc(Px,Py,40+l*320,Math.PI*0.6,Math.PI*1.4);ctx.stroke();ctx.restore()}}
    // ج) «ارجع إلى رحلك» و«اغشنا في مجالسنا»، ثم الاستباب، ثم يخفضهم
    const ub2=clamp((t-M[13])/0.3)*(1-clamp((t-M[15])/0.5));if(ub2>0){jagBubble(UB[0]+70,UB[1]-70,1.5,a*v*ub2,t,'#E07B5F');if(t>M[14]){const f=clamp((t-M[14])/0.8);ctx.save();ctx.globalAlpha=a*v*ub2;ctx.strokeStyle='#E07B5F';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(Px-30,Py-40);ctx.lineTo(Px+lerp(0,140,f),Py-40);ctx.lineTo(Px+lerp(0,140,f)-14,Py-52);ctx.moveTo(Px+lerp(0,140,f),Py-40);ctx.lineTo(Px+lerp(0,140,f)-14,Py-28);ctx.stroke();ctx.restore();lbl('ارجع إلى رحلك',Px+60,Py-90,a*v*ub2*f,32,'#E9A27F')}}
    const rw=clamp((t-M[16])/0.3)*(1-clamp((t-M[17])/0.5));if(rw>0){goldBubble(RW[0]+50,RW[1]+70,1.5,a*v*rw,t);lbl('اغشَنا في مجالسنا',RW[0]+50,RW[1]+125,a*v*rw,32)}
    const fi=clamp((t-M[17])/0.3)*(1-clamp((t-M[19]+0.2)/0.6));if(fi>0){for(let i=0;i<8;i++){const [x0,y0]=SEAT[(i*5)%14],[x1,y1]=SEAT[(i*5+7)%14];const f=((t-M[17])*1.1+i*0.13)%1;jagBubble(lerp(x0,x1,f),lerp(y0,y1,f)-60*Math.sin(f*Math.PI),1.0,a*v*fi*Math.sin(f*Math.PI),t,'#E07B5F')}
      lbl('فاستبّوا',-120,-80,a*v*fi,38,'#E9A27F');if(t>M[18])lbl('حتى همّوا أن يتواثبوا',-120,200,a*v*fi,32,'#E9A27F')}
    const cm=clamp((t-M[19])/0.4);if(cm>0&&t<M[20]+0.4){for(let i=0;i<4;i++){const l=((t-M[19])*0.6+i/4)%1;ringAt(Px,Py,30+l*380,a*v*0.5*(1-l),2.2)}lbl('يخفضهم',Px,Py-90,a*v*cm,40)}}
  // ── د) يدخل على سعد: «اعفُ عنه واصفح»، والتاج الذي رُدّ، ثم «فعفا عنه النبي ﷺ»
  v=clamp((t-M[20]+0.2)/0.6);if(v>0){const k=ease(clamp((t-M[20])/((M[21]-M[20])+0.4)));const hx=-250,hy=20;
    drawArt('house',hx,hy,0.55,clamp((t-M[20])/1.6),a*v*(1-clamp((t-M[25]+0.3)/0.6)),3);
    const Px=lerp(380,hx+90,k),Py=110;glowDot(Px,Py,9,a*v);halo(Px,Py,90,a*v*0.3);const S=[hx+70,110];glowDot(S[0],S[1],7,a*v*clamp((t-M[21])/0.5));lbl('سعد',S[0],S[1]+44,a*v*clamp((t-M[21])/0.5)*(1-clamp((t-M[25])/0.5)),30);
    const q1=clamp((t-M[22])/0.3)*(1-clamp((t-M[23])/0.4));if(q1>0){goldBubble(Px,Py-70,1.3,a*v*q1,t);lbl('ألم تسمع ما قال أبو حُباب؟',Px-40,Py-130,a*v*q1,30)}
    const af=clamp((t-M[23])/0.4)*(1-clamp((t-M[25]+0.2)/0.5));if(af>0){goldBubble(S[0]+60,S[1]-80,1.6,a*v*af,t);lbl('اعفُ عنه واصفح',S[0]+120,S[1]-150,a*v*af,44);halo(S[0]+60,S[1]-80,140,a*v*af*0.4)}
    // أهل البحيرة اصطلحوا أن يتوّجوه — فلما ردّ الله ذلك بالحق شَرِق بذلك
    const cy=clamp((t-M[25])/0.6)*(1-clamp((t-M[30]+1.0)/0.8)),U=[60,60];if(cy>0){drawArt('madinah',60,10,0.55,clamp((t-M[25])/1.4),a*v*cy*0.7,2.6);darkDot(U[0],U[1],12,a*v*cy);lbl('أهل البُحيرة',60,-110,a*v*cy*(1-clamp((t-M[26])/0.5)),34);
      const cr=clamp((t-M[26])/0.5)*(1-ease(clamp((t-M[28])/0.9)));crown(U[0],U[1]-38,1.5,a*v*cr);const band=clamp((t-M[27])/0.5)*(1-ease(clamp((t-M[28])/0.9)));if(band>0){ctx.save();ctx.globalAlpha=a*v*band;ctx.strokeStyle='#E9A27F';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(U[0],U[1]-14,22,6,0,0,7);ctx.stroke();ctx.restore()}
      if(t>M[28]){for(let i=0;i<12;i++){const f=clamp((t-M[28])/1.0);ctx.globalAlpha=a*v*(1-f);ctx.fillStyle='#E9A27F';ctx.beginPath();ctx.arc(U[0]+(rnd(i)-0.5)*60*f,U[1]-40-f*50,2,0,7);ctx.fill()}ctx.globalAlpha=1;lbl('ردّه الله بالحق',U[0],U[1]-110,a*v*clamp((t-M[28])/0.4)*(1-clamp((t-M[29])/0.5)),32)}
      const sh=clamp((t-M[29])/0.4);if(sh>0){pulses(U[0],U[1],M[29],t,16,40,a*v*cy,3,'#B5654F');lbl('شَرِق بذلك',U[0],U[1]-110,a*v*sh*cy,34,'#E9A27F')}}
    // فعفا عنه النبي ﷺ
    const fo=eout(clamp((t-M[30])/1.0));if(fo>0){const U2=[60,60];darkDot(U2[0],U2[1],12*(1-fo*0.3),a*v*(1-fo));glowDot(U2[0],U2[1],8,a*v*fo);halo(U2[0],U2[1],220*fo+40,a*v*0.55*fo);pulses(U2[0],U2[1],M[30],t,30,160,a*v,4);
      ctx.save();ctx.globalAlpha=a*v*fo*0.8;ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.setLineDash([4,6]);ctx.beginPath();ctx.moveTo(Px,Py);ctx.lineTo(U2[0]+14,U2[1]);ctx.stroke();ctx.restore();lbl('فعفا عنه النبيّ ﷺ',0,-130,a*v*fo,46)}}
};

/* ===== المقطع ١٣: الأعرابي يجبذ الرداء — لا يُرسم جسد؛ البُرد حلقةٌ منسوجة حول نقطة النور ===== */
function burdRing(x,y,rx,ry,al,t,mark){ctx.save();ctx.translate(x,y);ctx.globalAlpha=al;ctx.strokeStyle=C.gold2;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,7);ctx.stroke();
  ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=48;i++){const an=i/48*6.283,r=1+(i%2?0.12:0);const xx=Math.cos(an)*rx*1.12*r,yy=Math.sin(an)*ry*1.12*r;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke();
  if(mark>0){ctx.globalAlpha=al*mark;ctx.strokeStyle='#F29A6E';ctx.lineWidth=5;ctx.shadowColor='rgba(242,154,110,.8)';ctx.shadowBlur=12;ctx.beginPath();ctx.ellipse(0,0,rx*1.12,ry*1.12,0,Math.PI*0.85,Math.PI*1.25);ctx.stroke()}ctx.restore()}
CUES.araabi=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const walk=clamp((t-M[0])/((M[3]-M[0])+0.5));const jk=t>M[4]?Math.exp(-(t-M[4])*2.2)*Math.min(1,(t-M[4])*10):0;const P=[lerp(260,120,ease(walk))-jk*40,40],A=[lerp(260,120,ease(walk))+70,58];
  // اهتزاز الكاميرا لحظة الجبذة
  const jl=t-M[4];const sh=jl>0&&jl<0.6?Math.sin(jl*60)*10*(1-jl/0.6):0;ctx.save();ctx.translate(sh,0);
  const zm=1+0.75*ease(clamp((t-M[5])/0.9))*(1-ease(clamp((t-M[7]+0.2)/0.8)));if(zm>1.001){ctx.translate(P[0],P[1]);ctx.scale(zm,zm);ctx.translate(-P[0],-P[1])}
  ctx.save();ctx.globalAlpha=a*0.5*clamp((t-M[0])/0.5);ctx.strokeStyle=C.gold;ctx.lineWidth=2;ctx.setLineDash([3,10]);ctx.beginPath();ctx.moveTo(460,90);ctx.lineTo(-460,90);ctx.stroke();ctx.restore();
  glowDot(P[0],P[1],10,a*clamp((t-M[0])/0.5));halo(P[0],P[1],110,a*0.3);glowDot(A[0],A[1],6,a*clamp((t-M[0]-0.2)/0.5));
  if(t>M[0])lbl('أنس',A[0]+10,A[1]+44,a*clamp((t-M[0])/0.4)*(1-clamp((t-M[2])/0.5)),30);
  // البُرد النجراني غليظ الحاشية
  const bk=eout(clamp((t-M[1])/0.8));const yank=t>M[4]?Math.exp(-(t-M[4])*1.6)*Math.min(1,(t-M[4])*8):0;const mark=clamp((t-M[6])/0.6);
  if(bk>0){ctx.save();ctx.translate(P[0],P[1]);ctx.translate(-yank*34,0);ctx.scale(1+yank*0.35,1-yank*0.2);burdRing(0,0,46*bk,46*bk,a,t,0);ctx.restore();
    // الحاشية تنضغط على النور نفسه (العاتق) من الجهة المقابلة للجبذ، ثم يبقى أثرها عليه
    if(yank>0.05){ctx.save();ctx.globalAlpha=a*yank;ctx.strokeStyle='#F29A6E';ctx.lineWidth=6;ctx.shadowColor='rgba(242,154,110,.9)';ctx.shadowBlur=16;ctx.beginPath();ctx.arc(P[0]-yank*34,P[1],22+ (1-yank)*20,-0.9,0.9);ctx.stroke();ctx.restore()}
    if(mark>0){halo(P[0],P[1],40,a*mark*0.6);ctx.save();ctx.globalAlpha=a*mark;ctx.strokeStyle='#F07A55';ctx.lineWidth=5;ctx.lineCap='round';ctx.shadowColor='rgba(240,122,85,.95)';ctx.shadowBlur=14;ctx.beginPath();ctx.arc(P[0],P[1],24,-0.85,0.85);ctx.stroke();
      ctx.globalAlpha=a*mark*0.6;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(P[0],P[1],31,-0.75,0.75);ctx.stroke();ctx.restore();
      if(t>M[6]&&t<M[7]+0.3){const l=t-M[6];ctx.save();ctx.globalAlpha=a*clamp(1-l/1.6);ctx.strokeStyle='#F29A6E';ctx.lineWidth=2;ctx.setLineDash([4,5]);ctx.beginPath();ctx.arc(P[0],P[1],34+l*8,-0.9,0.9);ctx.stroke();ctx.restore()}}
    lbl('بُرد نجرانيّ غليظ الحاشية',P[0],P[1]-90,a*bk*(1-clamp((t-M[3])/0.5)),32)}
  // فأدركه أعرابي: يأتي مسرعًا من الخلف
  const ar=ease(clamp((t-M[3])/0.9));const B=[lerp(-520,P[0]-190,ar),46];if(ar>0){for(let i=1;i<=4;i++){ctx.save();ctx.globalAlpha=a*0.25*(1-i/5)*(1-clamp((t-M[3]-0.9)/0.4));ctx.fillStyle='#E9A27F';ctx.beginPath();ctx.arc(B[0]-i*30*(1-ar+0.2),B[1],7,0,7);ctx.fill();ctx.restore()}
    ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#E9A27F';ctx.beginPath();ctx.arc(B[0],B[1],8,0,7);ctx.fill();ctx.restore();lbl('أعرابيّ',B[0],B[1]+44,a*ar,32,'#E9A27F')}
  // فجبذه بردائه جبذةً شديدة: خيط مشدود وخطوط شدّ
  if(t>M[4]){const tk=clamp((t-M[4])/0.3)*(1-clamp((t-M[6]+0.3)/0.4));ctx.save();ctx.globalAlpha=a*tk;ctx.strokeStyle='#F29A6E';ctx.lineWidth=3+4*yank;ctx.beginPath();ctx.moveTo(B[0]+8,B[1]);ctx.lineTo(P[0]-46-yank*60,P[1]);ctx.stroke();
    for(let i=0;i<4;i++){ctx.globalAlpha=a*tk*yank;ctx.beginPath();ctx.moveTo(B[0]-20-i*16,B[1]-30+i*20);ctx.lineTo(B[0]-50-i*16,B[1]-30+i*20);ctx.stroke()}ctx.restore();lbl('جبذةً شديدة',(B[0]+P[0])/2,B[1]-70,a*tk,40,'#F29A6E')}
  if(mark>0)lbl('أثّرت الحاشية في عاتقه ﷺ',P[0],P[1]-92,a*mark*(1-clamp((t-M[7])/0.5)),32,'#F29A6E');
  // يا محمد، مُرْ لي من مال الله الذي عندك
  const q=clamp((t-M[7])/0.3)*(1-clamp((t-M[8])/0.5));if(q>0){jagBubble(B[0]+20,B[1]-80,1.5,a*q,t,'#E9A27F');lbl('مُرْ لي من مال الله',B[0]+20,B[1]-140,a*q,34,'#E9A27F')}
  // فالتفت إليه فضحك: يلتفت النور إليه بدفء
  const tu=clamp((t-M[8])/0.6);if(tu>0){const sw=ctx.createLinearGradient(P[0],0,B[0],0);sw.addColorStop(0,`rgba(255,226,188,${0.45*a*tu})`);sw.addColorStop(1,'rgba(255,226,188,0)');ctx.fillStyle=sw;ctx.beginPath();ctx.moveTo(P[0],P[1]-12);ctx.lineTo(B[0],B[1]-70);ctx.lineTo(B[0],B[1]+70);ctx.lineTo(P[0],P[1]+12);ctx.closePath();ctx.fill();
    if(t>M[9])pulses(P[0],P[1],M[9],t,30,90,a,3);lbl('فضحك',P[0],P[1]-100,a*clamp((t-M[9])/0.4),46)}
  // ثم أمر له بعطاء: عطايا من نور تنتقل إليه، ويضيء
  const g=clamp((t-M[10])/0.4);if(g>0){for(let i=0;i<9;i++){const f=clamp((t-M[10]-i*0.12)/1.0);if(f<=0)continue;const x=lerp(P[0],B[0],ease(f)),y=lerp(P[1],B[1],ease(f))-Math.sin(f*Math.PI)*90;
      ctx.save();ctx.globalAlpha=a*(f<1?1:0.0);ctx.fillStyle=C.gold2;ctx.strokeStyle='#B88F45';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,y,9,9*Math.abs(Math.cos(t*6+i)),0,0,7);ctx.fill();ctx.stroke();ctx.restore()}
    const lit=clamp((t-M[10]-1.0)/0.6);halo(B[0],B[1],120,a*0.55*lit);glowDot(B[0],B[1],7,a*lit);lbl('بعطاء',B[0],B[1]-110,a*g,46)}
  ctx.restore()};

/* ===== المقطع ١٤: «ما ضرب رسول الله ﷺ شيئًا قط بيده» ===== */
function strike(x,y,txt,k,al,col='#E9A27F'){if(al<=0)return;lbl(txt,x,y,al,40,col);if(k>0){ctx.save();ctx.globalAlpha=al;ctx.strokeStyle='#F07A55';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x+110,y);ctx.lineTo(x+110-220*eout(k),y);ctx.stroke();ctx.restore()}}
CUES.maDaraba=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;const P=[0,40];
  glowDot(P[0],P[1],11,a*clamp((t-M[0]+0.2)/0.5));halo(P[0],P[1],130,a*0.35);
  // ١) ما ضرب شيئًا قط بيده: ضربةٌ تهمّ أن تنزل ثم تتحوّل نورًا لا يقع
  const p1=1-clamp((t-M[5]+0.3)/0.5);if(p1>0){const sk=clamp((t-M[1])/0.7);if(sk>0){const f=ease(sk);ctx.save();ctx.globalAlpha=a*p1*(1-clamp((t-M[1]-0.9)/0.6));ctx.strokeStyle='#F07A55';ctx.lineWidth=4;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(150,-160);ctx.lineTo(lerp(150,60,f),lerp(-160,-30,f));ctx.stroke();ctx.restore();if(sk>=1)for(let i=0;i<14;i++){const g=clamp((t-M[1]-0.7)/0.9);ctx.globalAlpha=a*p1*(1-g);ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(60+(rnd(i)-0.5)*70*g,-30-g*70*rnd(i+3),2,0,7);ctx.fill()}ctx.globalAlpha=1}
    strike(0,-200,'ضربَ بيده',clamp((t-M[2])/0.5),a*p1*clamp((t-M[1])/0.4));
    // ولا امرأةً ولا خادمًا: نقطتان تحفّهما هالة أمان
    [[ -230,110,'ولا امرأةً',M[3]],[230,110,'ولا خادمًا',M[4]-0.6]].forEach(([x,y,tx,m])=>{const k=clamp((t-m)/0.5);if(k<=0)return;glowDot(x,y,7,a*p1*k);ringAt(x,y,34,a*p1*k*0.8,2);lbl(tx,x,y+60,a*p1*k,36)})}
  // ٢) إلا أن يجاهد في سبيل الله: طريقٌ مستقيمٌ صاعد
  const p2=clamp((t-M[5]+0.3)/0.5)*(1-clamp((t-M[6]+0.3)/0.5));if(p2>0){const k=eout(clamp((t-M[5])/0.9));ctx.save();ctx.globalAlpha=a*p2;ctx.strokeStyle=C.gold2;ctx.lineWidth=3;ctx.shadowColor='rgba(255,226,188,.8)';ctx.shadowBlur=12;ctx.beginPath();ctx.moveTo(0,20);ctx.lineTo(0,20-220*k);ctx.stroke();ctx.beginPath();ctx.moveTo(-14,34-220*k);ctx.lineTo(0,20-220*k);ctx.lineTo(14,34-220*k);ctx.stroke();ctx.restore();lbl('في سبيل الله',0,-240,a*p2*k,42)}
  // ٣) وما نيل منه شيءٌ قط فينتقم من صاحبه: أذًى يصيب النور، وانتقامٌ يهمّ ثم يُمحى
  const p3=clamp((t-M[6]+0.3)/0.5)*(1-clamp((t-M[9]+0.3)/0.5));if(p3>0){for(let i=0;i<3;i++){const f=clamp((t-M[6]-i*0.35)/1.1);if(f<=0||f>=1)continue;const x=lerp(-420,-60,ease(f)),y=lerp(-120,20,ease(f));jagBubble(x,y,1.3,a*p3*(1-clamp((f-0.85)/0.15)),t,'#E07B5F')}
    if(t>M[6]+0.8)pulses(P[0],P[1],M[6]+0.8,t,24,40,a*p3,2,'#E9A27F');
    const rv=clamp((t-M[7])/0.5);if(rv>0){ctx.save();ctx.globalAlpha=a*p3*(1-clamp((t-M[8])/0.6))*0.8;ctx.strokeStyle='#E07B5F';ctx.lineWidth=3;ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(-30,0);ctx.lineTo(-30-240*eout(rv),-90*eout(rv));ctx.stroke();ctx.restore()}
    strike(-120,-200,'فينتقمَ من صاحبه',clamp((t-M[8])/0.5),a*p3*clamp((t-M[7])/0.4))}
  // ٤) إلا أن تُنتهك محارم الله: حدٌّ من نور يُخرق — فينتقم لله: يرتفع النور ويرمّم الحدّ
  const p4=clamp((t-M[9]+0.3)/0.5);if(p4>0){const R=230,br=clamp((t-M[10])/0.6),fx=eout(clamp((t-M[11])/0.9));
    ctx.save();ctx.globalAlpha=a*p4;ctx.strokeStyle=mix('#E8B98A','#FFE9CC',fx);ctx.lineWidth=3+2*fx;ctx.shadowColor=`rgba(255,226,188,${0.4+0.5*fx})`;ctx.shadowBlur=12+16*fx;const gap=br*(1-fx)*0.5;
    ctx.beginPath();ctx.arc(P[0],P[1],R*0.7,-Math.PI/2+gap,Math.PI*1.5-gap);ctx.stroke();ctx.restore();lbl('محارم الله',0,P[1]-75,a*p4*(1-clamp((t-M[11])/0.5)),36);
    if(br>0&&fx<1){for(let i=0;i<5;i++){ctx.save();ctx.globalAlpha=a*p4*br*(1-fx);ctx.strokeStyle='#E07B5F';ctx.lineWidth=2.4;const an=-Math.PI/2+(i-2)*0.12;ctx.beginPath();ctx.moveTo(Math.cos(an)*R*0.7,P[1]+Math.sin(an)*R*0.7);ctx.lineTo(Math.cos(an)*R*0.45,P[1]+Math.sin(an)*R*0.45+i*4);ctx.stroke();ctx.restore()}lbl('يُنتهَك',-220,-140,a*p4*br*(1-fx),36,'#E9A27F')}
    if(fx>0){halo(P[0],P[1],R*fx,a*0.35*fx);pulses(P[0],P[1],M[11],t,R*0.7,60,a,3);lbl('فينتقم لله عزّ وجلّ',0,P[1]-R*0.7-40,a*fx,42)}}
};

/* ===== المقطع ١٥: «من يمنعك مني؟» — الأشخاص نقاط نور ===== */
function thornTree(x,y,s,al){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;ctx.strokeStyle=C.gold;ctx.lineWidth=2.4/s;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-70);ctx.stroke();const br=[[-0.9,46],[-0.4,60],[0.3,58],[0.9,44]];br.forEach(([an,l])=>{const ex=Math.sin(an)*l,ey=-70-Math.cos(an)*l;ctx.beginPath();ctx.moveTo(0,-60);ctx.lineTo(ex,ey);ctx.stroke();
    for(let i=1;i<4;i++){const px=ex*i/4,py=-60+(ey+60)*i/4;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+6,py-7);ctx.stroke()}});
  ctx.beginPath();ctx.ellipse(0,-100,70,26,0,Math.PI,0);ctx.globalAlpha=al*0.6;ctx.stroke();ctx.restore()}
function sword15(x,y,rot,s,al,bare,t){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.globalAlpha=al;ctx.strokeStyle=bare?'#F7CFA6':C.gold;ctx.lineWidth=2.4/s;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(0,64);ctx.lineTo(4,58);ctx.moveTo(0,64);ctx.lineTo(-4,58);ctx.stroke();ctx.beginPath();ctx.moveTo(-12,-8);ctx.lineTo(12,-8);ctx.stroke();ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(0,-24);ctx.stroke();
  if(!bare){ctx.beginPath();ctx.roundRect(-5,2,10,60,4);ctx.stroke()}else{const f=(t*1.2)%1;ctx.globalAlpha=al*Math.sin(f*Math.PI);ctx.fillStyle='#FFF4DC';ctx.fillRect(-2,lerp(0,60,f)-6,4,12)}ctx.restore()}
CUES.jabir=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const ph=(x0,x1)=>clamp((t-x0+0.4)/0.5)*(1-clamp((t-x1+0.3)/0.5));
  // ١) غزا قِبَل نجد ثم قفل (رجع)
  let v=ph(M[0],M[2]);if(v>0){const go=ease(clamp((t-M[0])/1.6)),back=ease(clamp((t-M[1])/1.6));const fx=lerp(lerp(380,-300,go),380,back);
    ctx.save();ctx.globalAlpha=a*v*0.6;ctx.strokeStyle=C.gold;ctx.lineWidth=2;ctx.setLineDash([3,10]);ctx.beginPath();ctx.moveTo(420,80);ctx.lineTo(-420,80);ctx.stroke();ctx.restore();
    for(let i=0;i<9;i++){const x=fx+(i%3)*26*(back>0.5?-1:1)+(i>0?(Math.floor(i/3)+1)*30*(back>0.5?-1:1):0);i===0?glowDot(fx,70,9,a*v):glowDot(x,90-(i%3)*14,5,a*v)}
    lbl('نجد',-360,20,a*v*go*(1-back*0.6),40);if(t>M[1])lbl('قَفَل: رجع',380,20,a*v*back,36)}
  // ٢) أدركتهم القائلة في وادٍ كثير العضاه، فتفرّقوا يستظلّون
  v=ph(M[2],M[6]);if(v>0){const sun=clamp((t-M[2])/0.6);halo(0,-190,150,a*v*0.6*sun);ctx.save();ctx.globalAlpha=a*v*sun;ctx.fillStyle='#FFE2BC';ctx.beginPath();ctx.arc(0,-190,30,0,7);ctx.fill();ctx.restore();lbl('القائلة',0,-250,a*v*sun*(1-clamp((t-M[3])/0.5)),36);
    const TR=[[-330,120],[-170,140],[150,140],[320,120],[0,150]];TR.forEach(([x,y],i)=>thornTree(x,y,i===4?1.3:1,a*v*clamp((t-M[2]-0.3-i*0.12)/0.5)));lbl('وادٍ كثير العِضاه',0,230,a*v*clamp((t-M[2]-0.6)/0.5)*(1-clamp((t-M[4])/0.5)),34);
    const sp=ease(clamp((t-M[4])/1.4));for(let i=0;i<8;i++){const [tx,ty]=TR[i%4];const x=lerp(380-i*18,tx+(i>3?20:-20),sp),y=lerp(60,ty-10,sp);glowDot(x,y,5,a*v)}
    const P=[lerp(400,0,ease(clamp((t-M[5])/1.2))),140];glowDot(P[0],P[1],9,a*v);
    const sw=clamp((t-M[5]-0.8)/0.6);sword15(52,40,0.5,1.5,a*v*sw,false,t);if(sw>0)lbl('علّق بها سيفه',150,-20,a*v*sw*(1-clamp((t-M[6])/0.5)),32)}
  // ٣) ونمنا نومة — فإذا هو يدعونا، وإذا عنده أعرابي، قد اخترط السيف صَلتًا
  v=ph(M[6],1e9);if(v>0){const night=clamp((t-M[6])/0.6)*(1-clamp((t-M[7])/0.6));if(night>0){ctx.save();const ng=ctx.createRadialGradient(0,60,0,0,60,520);ng.addColorStop(0,`rgba(11,20,36,${0.45*a*v*night})`);ng.addColorStop(1,'rgba(11,20,36,0)');ctx.fillStyle=ng;ctx.beginPath();ctx.arc(0,60,520,0,7);ctx.fill();ctx.restore();lbl('ونمنا نومة',0,-200,a*v*night,38)}
    thornTree(0,150,1.3,a*v);const P=[0,140];glowDot(P[0],P[1],9,a*v);halo(P[0],P[1],110,a*v*0.3);
    const call=clamp((t-M[7])/0.5);if(call>0)pulses(P[0],P[1],M[7],t,24,80,a*v*(1-clamp((t-M[9])/0.6)));
    const comers=ease(clamp((t-M[7])/1.2));for(let i=0;i<6;i++){const x=lerp(380+i*10,200+i*26,comers),y=lerp(200,150-(i%2)*20,comers);glowDot(x,y,5,a*v*comers)}
    const B=[-170,140];const bk=clamp((t-M[8])/0.5);if(bk>0){ctx.save();ctx.globalAlpha=a*v*bk;ctx.fillStyle='#E9A27F';const sit=ease(clamp((t-M[13])/0.8));ctx.beginPath();ctx.arc(B[0],B[1]+sit*30,8,0,7);ctx.fill();ctx.restore();lbl('أعرابيّ',B[0],B[1]+50+sit*30,a*v*bk*(1-sit),32,'#E9A27F')}
    // السيف: معلّقٌ على الشجرة، ثم في يد الأعرابي صَلتًا، ثم يُخفَض ويخبو بعد «الله»
    const take=ease(clamp((t-M[9])/0.9)),low=ease(clamp((t-M[12])/1.2));const sx=lerp(52,B[0]+26,take),sy=lerp(40,B[1]-40,take)+low*40,sr=lerp(0.5,-0.9,take)+low*1.4;
    sword15(sx,sy,sr,1.6,a*v*(1-low*0.7),take>0.5,t);if(take>0.5&&t<M[10]-0.1)lbl('صَلْتًا',B[0]+30,B[1]-130,a*v*clamp((t-M[9]-0.6)/0.4),36,'#F7CFA6');
    const q=clamp((t-M[10])/0.3)*(1-clamp((t-M[11])/0.4));if(q>0){jagBubble(B[0]-40,B[1]-90,1.5,a*v*q,t,'#E07B5F');lbl('من يمنعك منّي؟',B[0]-40,B[1]-150,a*v*q,40,'#E9A27F')}
    // «الله» ثلاثًا
    for(let k=0;k<3;k++){const l=t-M[11]-k*0.6;if(l<0)continue;const e=clamp(l/0.5);halo(P[0],P[1],180+k*60,a*v*0.35*(1-clamp((l-1)/1)));ringAt(P[0],P[1],30+l*160,a*v*0.6*clamp(1-l/1.4),2.6)}
    const al=clamp((t-M[11])/0.4);if(al>0)lbl('الله',P[0],P[1]-150,a*v*al,70+6*Math.sin(clamp((t-M[11])/1.8)*Math.PI*3));
    const fw=clamp((t-M[12])/0.6);if(fw>0){lbl('ولم يعاقبه',250,P[1]+100,a*v*fw,40);ctx.save();ctx.globalAlpha=a*v*fw*0.7;ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.setLineDash([4,6]);ctx.beginPath();ctx.moveTo(P[0]-14,P[1]);ctx.lineTo(B[0]+14,B[1]+30*ease(clamp((t-M[13])/0.8)));ctx.stroke();ctx.restore()}
    if(t>M[13])lbl('وجلس',B[0],B[1]+85,a*v*clamp((t-M[13])/0.5),34,'#E9A27F')}
};

/* ===== المقطع ١٥ — نسخة واقعية: مشهد وادٍ حقيقي في نافذة، ظلال، وسيف يُسلّ من غمده ===== */
function acacia(x,y,s,al,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;
  ctx.fillStyle='rgba(60,35,20,.28)';ctx.beginPath();ctx.ellipse(10,4,95,16,0,0,7);ctx.fill();
  ctx.strokeStyle='#5A3B26';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-4,-40,6,-78);ctx.stroke();
  ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(4,-60);ctx.quadraticCurveTo(-30,-78,-52,-92);ctx.moveTo(5,-70);ctx.quadraticCurveTo(40,-84,58,-96);ctx.stroke();
  const sway=Math.sin(t*0.8+x)*2;const g=ctx.createLinearGradient(0,-130,0,-82);g.addColorStop(0,'#6E6A3A');g.addColorStop(1,'#46452A');ctx.fillStyle=g;
  ctx.beginPath();ctx.ellipse(sway,-104,96,22,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(-30+sway,-116,52,16,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(34+sway,-114,50,15,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(247,207,166,.55)';ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(sway,-108,98,26,0,Math.PI*1.05,Math.PI*1.95);ctx.stroke();
  ctx.strokeStyle='#3E2A1A';ctx.lineWidth=1.3;for(let i=0;i<10;i++){const u=i/9,bx=lerp(-50,56,u),by=lerp(-92,-96,u)+Math.sin(u*9)*6;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx+(i%2?6:-6),by+7);ctx.stroke()}
  for(let i=0;i<4;i++){const yy=-20-i*14;ctx.beginPath();ctx.moveTo(1,yy);ctx.lineTo(i%2?8:-6,yy-5);ctx.stroke()}ctx.restore()}
function swordR(x,y,rot,s,out,al,t,withSheath=true){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.globalAlpha=al;
  const L=110,o=out*L;
  if(withSheath){const sg=ctx.createLinearGradient(-6,0,6,0);sg.addColorStop(0,'#3B2416');sg.addColorStop(.5,'#6B4429');sg.addColorStop(1,'#3B2416');ctx.fillStyle=sg;ctx.beginPath();ctx.roundRect(-6,0,12,L,5);ctx.fill();
    ctx.fillStyle='#D4AF6A';ctx.fillRect(-6.5,0,13,7);ctx.beginPath();ctx.moveTo(-6,L-12);ctx.lineTo(6,L-12);ctx.lineTo(0,L+4);ctx.closePath();ctx.fill()}
  ctx.save();ctx.translate(0,-o);
  if(o>0){ctx.save();ctx.beginPath();ctx.rect(-10,-30,20,o+30);ctx.clip();const bg=ctx.createLinearGradient(-5,0,5,0);bg.addColorStop(0,'#9AA4AE');bg.addColorStop(.5,'#F2F5F7');bg.addColorStop(1,'#8C96A0');ctx.fillStyle=bg;
    ctx.beginPath();ctx.moveTo(-4.5,0);ctx.lineTo(4.5,0);ctx.lineTo(4.5,L-8);ctx.lineTo(0,L+6);ctx.lineTo(-4.5,L-8);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(120,130,140,.8)';ctx.lineWidth=0.8;ctx.beginPath();ctx.moveTo(0,4);ctx.lineTo(0,L-14);ctx.stroke();
    const f=(t*0.9)%1;if(out>0.95){ctx.globalAlpha=al*Math.sin(f*Math.PI);ctx.fillStyle='rgba(255,255,255,.95)';ctx.fillRect(-4,lerp(4,L-20,f),8,14)}ctx.restore()}
  ctx.fillStyle='#D4AF6A';ctx.beginPath();ctx.roundRect(-16,-5,32,6,3);ctx.fill();ctx.fillStyle='#2E1E14';ctx.beginPath();ctx.roundRect(-4,-30,8,25,3);ctx.fill();ctx.strokeStyle='#C9A060';ctx.lineWidth=1;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-4,-27+i*5);ctx.lineTo(4,-25+i*5);ctx.stroke()}
  ctx.fillStyle='#D4AF6A';ctx.beginPath();ctx.arc(0,-33,5,0,7);ctx.fill();ctx.restore();ctx.restore()}
function walker(x,y,r,al,t,i,lit){const bob=Math.abs(Math.sin(t*6+i))*3;ctx.save();ctx.globalAlpha=al*0.35;ctx.fillStyle='rgba(60,35,20,1)';ctx.beginPath();ctx.ellipse(x,y+r+3,r*1.4,r*0.45,0,0,7);ctx.fill();ctx.restore();lit?glowDot(x,y-bob,r,al):(ctx.save(),ctx.globalAlpha=al,ctx.fillStyle='#FFF1DC',ctx.beginPath(),ctx.arc(x,y-bob,r,0,7),ctx.fill(),ctx.restore())}
CUES.jabirR=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;const WX=470,WY=270,GH=50;
  // النافذة: سماء الظهيرة، جبال، رمل
  ctx.save();ctx.beginPath();ctx.roundRect(-WX,-WY,WX*2,WY*2,34);ctx.clip();
  const nap=clamp((t-M[6])/0.8)*(1-clamp((t-M[7])/0.8));
  const ZM=1+0.7*ease(clamp((t-M[5]-0.3)/1.4));
  const sky=ctx.createLinearGradient(0,-WY,0,GH);sky.addColorStop(0,mix('#EBC991','#B98F6A',nap*0.5));sky.addColorStop(1,mix('#F7DDB0','#C9A07A',nap*0.5));ctx.fillStyle=sky;ctx.fillRect(-WX,-WY,WX*2,WY*2);
  const noon=clamp((t-M[2])/0.8);const sunY=lerp(-120,-200,noon);halo(lerp(300,0,noon),sunY,160,a*0.9);ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#FFF6E2';ctx.beginPath();ctx.arc(lerp(300,0,noon),sunY,26,0,7);ctx.fill();ctx.restore();
  const hill=(pts,c1,c2,yb)=>{const g=ctx.createLinearGradient(0,-120,0,yb);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-WX,yb);pts.forEach(([x,y])=>ctx.lineTo(x,y));ctx.lineTo(WX,yb);ctx.closePath();ctx.fill()};
  hill([[-WX,-30],[-330,-90],[-200,-40],[-60,-110],[90,-50],[240,-120],[380,-60],[WX,-80]],'#D9B489','#C79A6C',GH);
  hill([[-WX,10],[-300,-30],[-120,0],[60,-40],[260,-5],[WX,-30]],'#C38E5E','#B07B4E',GH);
  const gr=ctx.createLinearGradient(0,GH,0,WY);gr.addColorStop(0,'#D9A86C');gr.addColorStop(1,'#B47C4C');ctx.fillStyle=gr;ctx.fillRect(-WX,GH,WX*2,WY);
  for(let i=0;i<40;i++){ctx.globalAlpha=a*0.35;ctx.fillStyle='#8E5E38';ctx.beginPath();ctx.ellipse((rnd(i)-0.5)*WX*2,GH+20+rnd(i+4)*190,2+rnd(i+8)*3,1.2,0,0,7);ctx.fill()}ctx.globalAlpha=1;
  if(noon>0&&nap<0.5){for(let i=0;i<6;i++){ctx.save();ctx.globalAlpha=a*0.12*noon;ctx.strokeStyle='#FFF';ctx.lineWidth=1.5;ctx.beginPath();for(let x=-WX;x<=WX;x+=20){const y=GH-6-i*8+Math.sin(x*0.03+t*4+i)*2;x===-WX?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke();ctx.restore()}}
  ctx.save();if(ZM>1.001){const k=(ZM-1)/0.7;ctx.translate(0,205-70*k);ctx.scale(ZM,ZM);ctx.translate(0,-205)}
  // ١) المسير إلى نجد ثم القفول
  const p1=1-clamp((t-M[2]+0.3)/0.6);if(p1>0){ctx.save();ctx.globalAlpha=a*p1*0.5;ctx.strokeStyle='#8E5E38';ctx.lineWidth=2;ctx.setLineDash([6,8]);ctx.beginPath();ctx.moveTo(WX,170);ctx.quadraticCurveTo(0,120,-WX,150);ctx.stroke();ctx.restore();
    const go=ease(clamp((t-M[0])/1.8)),back=ease(clamp((t-M[1])/1.8));const fx=lerp(lerp(380,-300,go),380,back),dir=back>0.5?1:-1;
    for(let i=0;i<9;i++){const x=fx-dir*(i*34),y=150-(i%2)*14+(x*x)*0.00005;walker(x,y,i===0?8:5,a*p1,t,i,i===0);if(i>0&&(go>0&&go<1||back>0&&back<1)){ctx.globalAlpha=a*p1*0.25;ctx.fillStyle='#E8C7A0';ctx.beginPath();ctx.arc(x-dir*10,y+8,6+rnd(i)*4,0,7);ctx.fill();ctx.globalAlpha=1}}
    lbl('نجد',-330,-130,a*p1*go,44,'#7A4A2C');if(t>M[1])lbl('قَفَل: رجع',300,-130,a*p1*back,38,'#7A4A2C')}
  // ٢) الوادي كثير العِضاه، والتفرّق إلى الظلال، والشجرة الكبيرة
  const p2=clamp((t-M[2]+0.3)/0.6);const TR=[[-360,170,0.8],[-190,200,0.9],[170,205,0.9],[350,175,0.8],[0,215,1.35]];
  if(p2>0){TR.forEach(([x,y,s],i)=>acacia(x,y,s,a*p2*clamp((t-M[2]-i*0.15)/0.6),t));if(t<M[4])lbl('وادٍ كثير العِضاه',0,-215,a*p2*clamp((t-M[3])/0.5),40,'#7A4A2C');
    const sp=ease(clamp((t-M[4])/1.4));const wake=clamp((t-M[7])/0.6),come=ease(clamp((t-M[7])/1.3));
    for(let i=0;i<8;i++){const [tx,ty]=TR[i%4];let x=lerp(380-i*14,tx+(i>3?24:-24),sp),y=lerp(150,ty-6,sp);if(come>0){x=lerp(x,150+i*24,come);y=lerp(y,205-(i%2)*10,come)}
      const br=nap>0?1+0.25*Math.sin(t*1.4+i):1;walker(x,y,5*br,a*p2*(1-nap*0.4),t*(1-nap)*(sp<1||come>0&&come<1?1:0),i,false)}
    const P=[lerp(420,-10,ease(clamp((t-M[5])/1.3))),205];walker(P[0],P[1],9,a*p2,t*(t<M[5]+1.3?1:0),99,true);
    // السيف بغمده معلّقٌ على غصن الشجرة الكبيرة
    const hang=clamp((t-M[5]-1.0)/0.6),take=ease(clamp((t-M[9])/1.0)),draw=ease(clamp((t-M[9]-0.9)/0.9)),low=ease(clamp((t-M[12])/1.2));
    const B=[-120,205];const bk=clamp((t-M[8])/0.5),sit=ease(clamp((t-M[13])/0.8));
    const hx=58,hy=100;const brand=draw>0.95&&low<0.05?Math.sin(t*3)*0.12:0;const sx=lerp(hx,B[0]+12,take),sy=lerp(hy,B[1]-12,take)+low*28,sr=lerp(0.12,Math.PI*0.9+brand,take)-low*1.2;
    if(hang>0&&take<0.05){ctx.save();ctx.globalAlpha=a*p2*hang;ctx.strokeStyle='#5A3B26';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(64,92);ctx.lineTo(hx,hy-34);ctx.stroke();ctx.restore()}
    if(hang>0){if(draw<1)swordR(sx,sy,sr,0.62,draw,a*p2*hang,t,true);else{const fall=ease(clamp((t-M[9]-1.8)/0.7));
      // الغمد يسقط إلى الأرض، والسيف مسلولٌ في يد الأعرابي
      ctx.save();ctx.translate(lerp(sx,B[0]-90,fall),lerp(sy,B[1]+4,fall));ctx.rotate(lerp(sr,1.5,fall));ctx.scale(0.62,0.62);ctx.globalAlpha=a*p2;const sg=ctx.createLinearGradient(-6,0,6,0);sg.addColorStop(0,'#3B2416');sg.addColorStop(.5,'#6B4429');sg.addColorStop(1,'#3B2416');ctx.fillStyle=sg;ctx.beginPath();ctx.roundRect(-6,0,12,110,5);ctx.fill();ctx.restore();
      {const o=110*0.62;swordR(sx-o*Math.sin(sr),sy+o*Math.cos(sr),sr,0.62,1,a*p2*hang,t,false)}if(low<0.5){const gl=clamp((t-M[9]-1.8)/0.5);halo(sx+Math.sin(sr)*-40,sy+Math.cos(sr)*40,40,a*gl*0.5)}}}
    if(hang>0&&t<M[6])lbl('علّق بها سيفه',110,40,a*p2*hang,24,'#7A4A2C');
    if(nap>0)lbl('ونمنا نومة',0,0,a*nap,28,'#7A4A2C');
    if(t>M[7]&&t<M[11])pulses(P[0],P[1],M[7],t,20,70,a*(1-clamp((t-M[8])/0.6)),2);
    if(bk>0){ctx.save();ctx.globalAlpha=a*bk*0.35;ctx.fillStyle='#3C2314';ctx.beginPath();ctx.ellipse(B[0],B[1]+12+sit*10,12,4,0,0,7);ctx.fill();ctx.restore();ctx.save();ctx.globalAlpha=a*bk;ctx.fillStyle='#E9A27F';ctx.beginPath();ctx.arc(B[0],B[1]-sit*0+sit*8,8,0,7);ctx.fill();ctx.restore();lbl('أعرابيّ',B[0],B[1]+26,a*bk*(1-sit),22,'#7A2E1E')}
    if(draw>0.6&&t<M[10]-0.1)lbl('صَلْتًا',B[0]-60,B[1]-110,a*clamp((draw-0.6)/0.4),28,'#7A2E1E');
    const q=clamp((t-M[10])/0.3)*(1-clamp((t-M[11])/0.4));if(q>0){jagBubble(B[0]-80,B[1]-80,0.9,a*q,t,'#B5452E');lbl('من يمنعك منّي؟',B[0]-80,B[1]-115,a*q,26,'#7A2E1E')}
    // «الله» ثلاثًا: موجات تمرّ في المشهد كله، ويرتجف السيف
    for(let k=0;k<3;k++){const l=t-M[11]-k*0.6;if(l<0||l>1.6)continue;ctx.save();ctx.globalAlpha=a*0.7*(1-l/1.6);ctx.strokeStyle='#FFF6E2';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(P[0],P[1],40+l*520,14+l*170,0,0,7);ctx.stroke();ctx.restore()}
    const al=clamp((t-M[11])/0.4);if(al>0){halo(P[0],P[1]-60,200,a*0.45*al*(1-clamp((t-M[12])/1)));lbl('الله',P[0],P[1]-200,a*al,46+6*Math.sin(clamp((t-M[11])/1.8)*Math.PI*3),'#6B3A1E')}
    const fw=clamp((t-M[12])/0.6);if(fw>0)lbl('ولم يعاقبه',170,40,a*fw,30,'#6B3A1E');if(t>M[13])lbl('وجلس',B[0],B[1]-44,a*clamp((t-M[13])/0.5),24,'#7A2E1E')}
  ctx.restore();ctx.restore();
  // إطار النافذة
  ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=C.gold;ctx.lineWidth=2.6;ctx.beginPath();ctx.roundRect(-WX,-WY,WX*2,WY*2,34);ctx.stroke();ctx.globalAlpha=a*0.5;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(-WX+10,-WY+10,WX*2-20,WY*2-20,26);ctx.stroke();ctx.restore()};

/* ===== المقطع ١٦: فوائد العفو — لكل فائدة مشهدها، ثم تستقرّ نجمةً في صفّ الفوائد ===== */
CUES.fawaid=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const S=[0,2,5,8,11,16,19,23,26];const vis=i=>clamp((t-M[S[i]]+0.35)/0.5)*(1-clamp((t-M[S[i+1]]+0.25)/0.45));
  const RY=430,RX=i=>lerp(350,-350,i/7);
  // صفّ الفوائد: نجمة لكل فائدة تستقرّ عند انتهاء مشهدها
  for(let i=0;i<8;i++){const k=settle(clamp((t-M[S[i+1]]+0.3)/0.6));if(k<=0)continue;const fin=clamp((t-M[26])/0.8);ctx.save();ctx.translate(RX(i),RY-fin*10*Math.sin(t*3+i));ctx.rotate(t*0.4);ctx.globalAlpha=a*clamp(k);star8(24*k,15*k);ctx.strokeStyle=C.gold2;ctx.lineWidth=2.2;ctx.stroke();ctx.globalAlpha=a*clamp(k)*(0.3+0.4*fin);ctx.fillStyle=C.gold2;ctx.fill();ctx.restore();
    ctx.save();ctx.globalAlpha=a*clamp(k);ctx.font=font(22,700);ctx.fillStyle='#1B2238';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(AR(i+1),RX(i),RY+1);ctx.restore();if(fin>0)halo(RX(i),RY,60,a*fin*0.4)}
  let v;
  // ١) من مظاهر حسن الخُلُق: جوهرة يمرّ عليها لمعان
  v=vis(0);if(v>0){const k=eout(clamp((t-M[0])/0.8));ctx.save();ctx.globalAlpha=a*v;ctx.translate(0,0);ctx.scale(k,k);ctx.strokeStyle=C.gold2;ctx.lineWidth=3;ctx.fillStyle='rgba(247,207,166,.14)';
      const g=[[0,-120],[100,-40],[60,110],[-60,110],[-100,-40]];ctx.beginPath();g.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.stroke();ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-100,-40);ctx.lineTo(100,-40);ctx.moveTo(0,-120);ctx.lineTo(-30,-40);ctx.lineTo(0,110);ctx.lineTo(30,-40);ctx.lineTo(0,-120);ctx.stroke();ctx.restore();
    const sh=clamp((t-M[1])/0.9);if(sh>0&&sh<1){const x=lerp(-140,140,sh);halo(x,-20,70,a*v*0.8)}lbl('حُسن الخُلُق',0,190,a*v*clamp((t-M[1])/0.4),46)}
  // ٢) كمال الإيمان وحسن الإسلام: دائرةٌ تكتمل
  v=vis(1);if(v>0){const k=ease(clamp((t-M[3]+0.4)/1.4));ctx.save();ctx.globalAlpha=a*v;ctx.strokeStyle=C.gold2;ctx.lineWidth=6;ctx.lineCap='round';ctx.shadowColor='rgba(255,226,188,.8)';ctx.shadowBlur=18*k;ctx.beginPath();ctx.arc(0,0,130,-Math.PI/2,-Math.PI/2+Math.PI*2*k);ctx.stroke();ctx.restore();
    if(k>=1)pulses(0,0,M[3]+1,t,130,90,a*v);lbl('كمال الإيمان',0,-10,a*v*clamp((t-M[3])/0.4),40);lbl('وحسن الإسلام',0,40,a*v*clamp((t-M[4])/0.4),36)}
  // ٣) سعة الصدر وحسن الظن بالله: دائرةٌ تتّسع، ونورٌ يصعد
  v=vis(2);if(v>0){const w=ease(clamp((t-M[6])/1.2));ctx.save();ctx.globalAlpha=a*v;ctx.strokeStyle=C.gold2;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,20,lerp(60,360,w),lerp(40,160,w),0,0,7);ctx.stroke();ctx.restore();lbl('سعة الصدر',0,20,a*v*clamp((t-M[6])/0.4),44);
    const z=clamp((t-M[7])/0.6);if(z>0){for(let i=0;i<5;i++){const f=((t-M[7])*0.6+i/5)%1;glowDot(lerp(-60,60,i/4),-40-f*200,4,a*v*z*Math.sin(f*Math.PI))}lbl('وحسن الظنّ بالله',0,-230,a*v*z,38)}}
  // ٤) يثمر محبة الله ثم محبة الناس: غصنٌ ينبت ويثمر، ثم يجتمع الناس حوله
  v=vis(3);if(v>0){const gw=ease(clamp((t-M[9]-0.1)/1.6));ctx.save();ctx.globalAlpha=a*v;ctx.strokeStyle=C.gold;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,160);ctx.lineTo(0,160-200*gw);ctx.stroke();
      [[-1,90],[1,40],[-1,-10]].forEach(([d,y],i)=>{const k=clamp(gw*3-i*0.6-0.4);if(k<=0)return;ctx.beginPath();ctx.moveTo(0,y);ctx.quadraticCurveTo(d*40,y-30,d*90*k,y-50*k);ctx.stroke()});ctx.restore();
    const fr=clamp((t-M[9]-1.2)/0.6);[[-90,40],[90,-10],[-90,-60],[0,-50]].forEach(([x,y],i)=>{if(fr<=0)return;halo(x,y,30,a*v*fr*0.6);ctx.save();ctx.globalAlpha=a*v*fr;ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(x,y,11*fr,0,7);ctx.fill();ctx.restore()});
    lbl('يُثمر محبّة الله',0,-150,a*v*fr,40);const pk=ease(clamp((t-M[10])/1.0));if(pk>0){for(let i=0;i<10;i++){const an=Math.PI*0.1+i*Math.PI*0.8/9;glowDot(Math.cos(an)*lerp(420,230,pk),180+Math.sin(an)*lerp(140,40,pk)*0.3,5,a*v*pk)}lbl('ثم محبّة الناس',0,250,a*v*pk,36)}}
  // ٥) أمانٌ من الفتن وعاصمٌ من الزلل: قبّة تصدّ الشظايا، وقدمٌ لا تزلّ على الطريق
  v=vis(4);if(v>0){const dk=eout(clamp((t-M[12]+0.2)/0.8));ctx.save();ctx.globalAlpha=a*v*dk;ctx.strokeStyle=C.gold2;ctx.lineWidth=3;ctx.shadowColor='rgba(255,226,188,.8)';ctx.shadowBlur=14;ctx.beginPath();ctx.arc(0,80,200,Math.PI,0);ctx.stroke();ctx.restore();glowDot(0,60,9,a*v);lbl('أمان',0,-160,a*v*dk,44);
    if(t>M[13]){for(let i=0;i<7;i++){const f=((t-M[13])*0.8+i/7)%1;const an=-Math.PI*0.15-i*0.4;const r=lerp(420,205,Math.min(1,f*1.4));const bounce=f>0.71?(f-0.71)*600:0;shardPoly(Math.cos(an)*(r+bounce),80+Math.sin(an)*(r+bounce),10,f*6+i,a*v*(1-clamp((f-0.75)/0.25)),'#9B5B4E')}lbl('من الفتن',-260,-110,a*v*clamp((t-M[13])/0.4),34,'#E9A27F')}
    const zz=clamp((t-M[14])/0.5);if(zz>0){ctx.save();ctx.globalAlpha=a*v*zz;ctx.strokeStyle=C.gold;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-300,240);ctx.lineTo(300,240);ctx.stroke();ctx.fillStyle='rgba(120,160,190,.35)';ctx.beginPath();ctx.ellipse(40,244,60,10,0,0,7);ctx.fill();ctx.restore();
      const f=clamp((t-M[14])/2.0);const x=lerp(-280,280,f),y=240-8-(Math.abs(x-40)<80?Math.sin((x-40+80)/160*Math.PI)*50:0);glowDot(x,y,6,a*v*zz);if(t>M[15])lbl('وعاصمٌ من الزلل',180,180,a*v*clamp((t-M[15])/0.4),34)}}
  // ٦) كمال النفس وشرفها: نجمةٌ تصعد وتضيء
  v=vis(5);if(v>0){const up=ease(clamp((t-M[18]-0.1)/1.2));const y=lerp(120,-120,up);halo(0,y,140,a*v*(0.3+0.4*up));ctx.save();ctx.translate(0,y);ctx.rotate(t*0.5);ctx.globalAlpha=a*v;star8(52,32);ctx.strokeStyle=C.gold2;ctx.lineWidth=3;ctx.stroke();ctx.globalAlpha=a*v*0.35;ctx.fillStyle=C.gold2;ctx.fill();ctx.restore();
    lbl('كمال النفس',0,240,a*v*clamp((t-M[17])/0.4),42);lbl('وشرفها',0,-230,a*v*up,40)}
  // ٧) يهيّئ المجتمع والنشء الصالح لحياةٍ أفضل: نقاطٌ تنتظم، ونقاطٌ صغيرةٌ تنمو، وأفقٌ يضيء
  v=vis(6);if(v>0){const ord=ease(clamp((t-M[20]-0.1)/1.2));for(let i=0;i<18;i++){const col=i%6,row=Math.floor(i/6);const tx=(col-2.5)*90,ty=(row-1)*80;const x=lerp((rnd(i)-0.5)*700,tx,ord),y=lerp((rnd(i+5)-0.5)*300,ty,ord);glowDot(x,y,6,a*v)}
    if(ord>0.9)for(let i=0;i<17;i++){if(i%6===5)continue;ctx.save();ctx.globalAlpha=a*v*0.5;ctx.strokeStyle=C.gold;ctx.lineWidth=1.2;const c0=i%6,r0=Math.floor(i/6);ctx.beginPath();ctx.moveTo((c0-2.5)*90,(r0-1)*80);ctx.lineTo((c0-1.5)*90,(r0-1)*80);ctx.stroke();ctx.restore()}
    const ns=clamp((t-M[21])/0.8);for(let i=0;i<6;i++){const g=ns*(0.6+0.4*Math.sin(t*2+i));glowDot((i-2.5)*90,150,2+4*g,a*v*ns)}lbl('المجتمع',0,-150,a*v*ord,40);if(ns>0)lbl('والنشء الصالح',0,205,a*v*ns,34);
    const bf=clamp((t-M[22])/0.6);if(bf>0)halo(0,0,380,a*v*0.35*bf)}
  // ٨) طريق نورٍ وهداية لغير المسلمين: طريقٌ من نور يقود نقاطًا من الظلمة إلى النور
  v=vis(7);if(v>0){const pk=ease(clamp((t-M[24]+0.3)/1.0));ctx.save();ctx.globalAlpha=a*v;const g=ctx.createLinearGradient(-420,0,420,0);g.addColorStop(0,'rgba(20,24,40,.0)');g.addColorStop(1,`rgba(255,226,188,${0.9*pk})`);ctx.strokeStyle=g;ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-420,160);ctx.quadraticCurveTo(0,60,420*pk,-120*pk);ctx.stroke();ctx.restore();
    halo(380,-120,140,a*v*pk*0.6);lbl('طريق نورٍ وهداية',0,-200,a*v*pk,42);const gm=clamp((t-M[25])/0.4);if(gm>0){for(let i=0;i<7;i++){const f=clamp((t-M[25]-i*0.2)/2.0);const u=ease(f);const x=lerp(-420,380,u),y=Math.pow(1-u,2)*160+2*(1-u)*u*60+u*u*-120;
      ctx.save();ctx.globalAlpha=a*v;ctx.fillStyle=mix('#5A5F78','#FFF1DC',u);ctx.beginPath();ctx.arc(x,y-14,6,0,7);ctx.fill();ctx.restore()}lbl('لغير المسلمين',-200,240,a*v*gm,34)}}
  // لعلّ في هذا القدر كفاية: الصفّ كله يضيء
};

/* ===== المقطع ١٦ — نسخة أحلى وأحيى: كل فائدة مشهدٌ حيّ، ثم ينكمش المشهد ويطير ليصير نجمةً في صفّ الفوائد ===== */
const GEM16=(()=>{const V=[[0,-130],[110,-45],[66,120],[-66,120],[-110,-45]];const pts=[];for(let i=0;i<260;i++){const e=i%5,f=rnd(i+700);const [x0,y0]=V[e],[x1,y1]=V[(e+1)%5];pts.push([lerp(x0,x1,f),lerp(y0,y1,f)])}return pts})();
CUES.fawaid2=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const S=[0,2,5,8,11,16,19,23,26];const RY=430,RX=i=>lerp(350,-350,i/7);
  // الصفّ
  for(let i=0;i<8;i++){const arr=M[S[i+1]]-0.1;const k=settle(clamp((t-arr)/0.5));if(k<=0)continue;const fin=clamp((t-M[26])/0.8);ctx.save();ctx.translate(RX(i),RY);ctx.rotate(t*0.4);ctx.globalAlpha=a*clamp(k);star8(26*k,16*k);ctx.strokeStyle=C.gold2;ctx.lineWidth=2.4;ctx.stroke();ctx.globalAlpha=a*clamp(k)*(0.35+0.45*fin);ctx.fillStyle=C.gold2;ctx.fill();ctx.restore();
    ctx.save();ctx.globalAlpha=a*clamp(k);ctx.font=font(22,700);ctx.fillStyle='#1B2238';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(AR(i+1),RX(i),RY+1);ctx.restore();if(t-arr<0.6)pulses(RX(i),RY,arr,t,20,60,a,2);if(fin>0)halo(RX(i),RY,70,a*fin*0.5)}
  if(t>M[26]){const f=clamp((t-M[26])/1.2);ctx.save();ctx.globalAlpha=a*f*0.8;ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(RX(0),RY);ctx.lineTo(lerp(RX(0),RX(7),f),RY);ctx.stroke();ctx.restore()}
  // مُغلِّف المشهد: دخولٌ بتكبير، وخروجٌ بانكماشٍ وطيرانٍ إلى مكانه في الصفّ
  const scene=(i,draw)=>{const s0=M[S[i]]-0.35,s1=M[S[i+1]]-0.1;if(t<s0||t>s1+0.05)return;const inK=settle(clamp((t-s0)/0.6)),out=ease(clamp((t-(s1-0.55))/0.55));
    const x=lerp(0,RX(i),out),y=lerp(0,RY,out),sc=lerp(1,0.12,out)*Math.min(1,inK*0.2+0.8);ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);draw(a*clamp(inK)*(1-out*0.3));ctx.restore();
    if(out>0&&out<1)for(let q=0;q<6;q++){const f=clamp(out-q*0.06);glowDot(lerp(0,RX(i),f),lerp(0,RY,f),3,a*0.6*(1-out))}};
  // ١) حُسن الخلق: جوهرةٌ تتكوّن من ذرّات، ثم يمرّ عليها لمعان، وذرّاتٌ تدور حولها
  scene(0,al=>{const k=ease(clamp((t-M[0]+0.3)/1.0));GEM16.forEach(([x,y],i)=>{const sx=(rnd(i+11)-0.5)*900,sy=(rnd(i+21)-0.5)*600;ctx.globalAlpha=al*(0.4+0.6*k);ctx.fillStyle=k>0.98?C.gold2:'#FFF1DC';ctx.beginPath();ctx.arc(lerp(sx,x,k),lerp(sy,y,k),2.2,0,7);ctx.fill()});ctx.globalAlpha=1;
    if(k>0.98){ctx.save();ctx.globalAlpha=al;ctx.fillStyle='rgba(247,207,166,.16)';ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();[[0,-130],[110,-45],[66,120],[-66,120],[-110,-45]].forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();
      ctx.beginPath();ctx.moveTo(-110,-45);ctx.lineTo(110,-45);ctx.moveTo(0,-130);ctx.lineTo(-34,-45);ctx.lineTo(0,120);ctx.lineTo(34,-45);ctx.lineTo(0,-130);ctx.stroke();ctx.restore()}
    const sh=clamp((t-M[1])/1.0);if(sh>0&&sh<1){ctx.save();ctx.globalCompositeOperation='lighter';halo(lerp(-150,150,sh),lerp(-80,60,sh),80,al*0.9);ctx.restore()}
    for(let j=0;j<10;j++){const an=t*0.9+j*0.628;glowDot(Math.cos(an)*190,Math.sin(an)*70,2.5,al*clamp((t-M[1])/0.5))}lbl('حُسن الخُلُق',0,200,al*clamp((t-M[1])/0.4),50)});
  // ٢) كمال الإيمان وحسن الإسلام: قطع زخرفة تتعاشق نجمةً، ثم تكتمل حولها دائرة
  scene(1,al=>{const k=clamp((t-M[2]+0.2)/1.4);for(let j=0;j<8;j++){const f=eout(clamp(k*1.3-j*0.05));const rot=j*Math.PI/4;girihPiece(Math.sin(rot)*(1-f)*360,-Math.cos(rot)*(1-f)*360,rot+(1-f)*2,0.9,al*clamp(f*2),C.gold2)}
    const r=ease(clamp((t-M[3])/1.2));ctx.save();ctx.globalAlpha=al;ctx.strokeStyle=C.gold2;ctx.lineWidth=5;ctx.lineCap='round';ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=18;ctx.beginPath();ctx.arc(0,0,175,-Math.PI/2,-Math.PI/2+Math.PI*2*r);ctx.stroke();ctx.restore();
    if(r>=1)pulses(0,0,M[3]+1.2,t,175,100,al,3);lbl('كمال الإيمان',0,-230,al*clamp((t-M[3])/0.4),46);lbl('وحُسن الإسلام',0,230,al*clamp((t-M[4])/0.4),42)});
  // ٣) سعة الصدر: موجاتٌ تتّسع وتيارُ خطوطٍ ينساب إلى الخارج — وحسن الظن بالله: عمودٌ من نورٍ يصعد
  scene(2,al=>{const w=clamp((t-M[6]+0.3)/0.4);for(let j=0;j<5;j++){const l=((t-M[6])*0.35+j/5)%1;if(t<M[6])continue;ctx.save();ctx.globalAlpha=al*w*(1-l)*0.8;ctx.strokeStyle=C.gold2;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(0,40,60+l*400,30+l*170,0,0,7);ctx.stroke();ctx.restore()}
    for(let j=0;j<40;j++){const an=rnd(j)*6.28,f=((t-M[6])*0.4+rnd(j+3))%1;if(t<M[6])continue;const r1=60+f*380;ctx.globalAlpha=al*w*Math.sin(f*Math.PI)*0.7;ctx.strokeStyle='#E9C3A0';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(Math.cos(an)*r1,40+Math.sin(an)*r1*0.42);ctx.lineTo(Math.cos(an)*(r1+30),40+Math.sin(an)*(r1+30)*0.42);ctx.stroke()}ctx.globalAlpha=1;
    lbl('سعة الصدر',0,40,al*clamp((t-M[6])/0.4),52);const z=clamp((t-M[7])/0.6);if(z>0){const g=ctx.createLinearGradient(0,-300,0,0);g.addColorStop(0,'rgba(255,236,206,0)');g.addColorStop(1,`rgba(255,236,206,${0.6*al*z})`);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(-14,-300);ctx.lineTo(14,-300);ctx.lineTo(40,0);ctx.closePath();ctx.fill();
      for(let j=0;j<8;j++){const f=((t-M[7])*0.7+j/8)%1;glowDot((rnd(j)-0.5)*40,-f*300,3,al*z*Math.sin(f*Math.PI))}lbl('وحُسن الظنّ بالله',0,-330,al*z,42)}});
  // ٤) يثمر محبة الله ثم محبة الناس: شجرةٌ تنمو بأغصانها وتُثمر، ثم يقبل الناس إليها
  scene(3,al=>{const gw=ease(clamp((t-M[9]+0.2)/1.8));ctx.save();ctx.globalAlpha=al;ctx.strokeStyle=C.gold;ctx.lineCap='round';
      const branch=(x,y,an,len,d)=>{if(d>4)return;const k=clamp(gw*5-d);if(k<=0)return;const x2=x+Math.sin(an)*len*k,y2=y-Math.cos(an)*len*k;ctx.lineWidth=7-d*1.3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();if(k>=1){branch(x2,y2,an-0.45,len*0.72,d+1);branch(x2,y2,an+0.42,len*0.7,d+1)}};
      branch(0,190,0,120,0);ctx.restore();
    const fr=clamp((t-M[9]-1.3)/0.6);const FR=[[-120,-120],[110,-110],[-40,-190],[60,-170],[-170,-40],[160,-30],[0,-120]];FR.forEach(([x,y],j)=>{const k=settle(clamp(fr*2-j*0.15));if(k<=0)return;halo(x,y,34,al*0.6*clamp(k));ctx.save();ctx.globalAlpha=al*clamp(k);ctx.fillStyle=C.gold2;ctx.beginPath();ctx.arc(x,y,12*k,0,7);ctx.fill();ctx.restore()});
    lbl('يُثمر محبّة الله',0,-260,al*fr,46);const pk=ease(clamp((t-M[10])/1.2));if(pk>0){for(let j=0;j<14;j++){const an=Math.PI*0.05+j*Math.PI*0.9/13;glowDot(Math.cos(an)*lerp(560,240,pk)*(j%2?1:-1)*(j%2?1:1),210+Math.sin(an)*20-pk*10,5,al*pk)}lbl('ثم محبّة الناس',0,270,al*pk,40)}});
  // ٥) أمانٌ من الفتن: شظايا داكنةٌ تنقضّ وتتحطّم على قبّة نور — وعاصمٌ من الزلل: نقطةٌ تنزلق فيمسكها خيطُ نور
  scene(4,al=>{const dk=eout(clamp((t-M[12]+0.3)/0.8));glowDot(0,90,10,al);ctx.save();ctx.globalAlpha=al*dk;ctx.strokeStyle=C.gold2;ctx.lineWidth=4;ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=18;ctx.beginPath();ctx.arc(0,110,230,Math.PI,0);ctx.stroke();ctx.restore();lbl('أمان',0,-160,al*dk,52);
    for(let j=0;j<10;j++){const st=M[13]+j*0.28;const f=(t-st)/0.6;if(f<0||t>M[14]+0.6)continue;const an=-Math.PI*0.1-j*0.33;const R=lerp(560,232,Math.min(1,f));if(f<1)shardPoly(Math.cos(an)*R,110+Math.sin(an)*R,12,f*8+j,al,'#9B5B4E');else{const l=f-1;ringAt(Math.cos(an)*232,110+Math.sin(an)*232,6+l*60,al*clamp(1-l/0.6),2,'#FFE9CC');for(let q=0;q<5;q++){glowDot(Math.cos(an)*(232+l*80)+(rnd(q+j)-0.5)*40,110+Math.sin(an)*(232+l*80),2,al*clamp(1-l/0.8))}}}
    if(t>M[13])lbl('من الفتن',-280,-90,al*clamp((t-M[13])/0.4)*(1-clamp((t-M[14])/0.5)),36,'#E9A27F');
    const zz=clamp((t-M[14])/0.5);if(zz>0){ctx.save();ctx.globalAlpha=al*zz;ctx.strokeStyle=C.gold;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-330,300);ctx.lineTo(330,300);ctx.stroke();ctx.fillStyle='rgba(140,180,210,.4)';ctx.beginPath();ctx.ellipse(40,304,70,10,0,0,7);ctx.fill();ctx.restore();
      const f=clamp((t-M[14])/2.0),x=lerp(-300,300,f);const onIce=Math.abs(x-40)<70;const slip=onIce?Math.sin((x-40+70)/140*Math.PI):0;const y=300-10+slip*28;glowDot(x+slip*10,y,7,al*zz);
      if(onIce&&t>M[15]-0.6){ctx.save();ctx.globalAlpha=al*slip;ctx.strokeStyle=C.gold2;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+slip*10,y);ctx.lineTo(x,y-160);ctx.stroke();ctx.restore()}
      if(t>M[15])lbl('وعاصمٌ من الزلل',0,370,al*clamp((t-M[15])/0.4),38)}});
  // ٦) كمال النفس وشرفها: نجمةٌ تصعد بذيلٍ من نور، وتدور حولها ذرّات
  scene(5,al=>{const up=ease(clamp((t-M[18]-0.1)/1.2));const y=lerp(160,-140,up);for(let j=1;j<=8;j++){const yy=lerp(160,-140,ease(clamp((t-M[18]-0.1-j*0.05)/1.2)));glowDot(0,yy,6-j*0.6,al*0.5*(1-j/9))}
    halo(0,y,170,al*(0.3+0.4*up));ctx.save();ctx.translate(0,y);ctx.rotate(t*0.6);ctx.globalAlpha=al;star8(62,38);ctx.strokeStyle=C.gold2;ctx.lineWidth=3;ctx.stroke();ctx.globalAlpha=al*0.35;ctx.fillStyle=C.gold2;ctx.fill();ctx.restore();
    for(let j=0;j<12;j++){const an=t*1.2+j*0.52;glowDot(Math.cos(an)*110,y+Math.sin(an)*40,2.4,al*up)}lbl('كمال النفس',0,260,al*clamp((t-M[17])/0.4),46);lbl('وشرفها',0,-260,al*up,46)});
  // ٧) المجتمع والنشء الصالح لحياة أفضل: نقاطٌ مبعثرةٌ تنتظم بذيول، وتتصل، ونقاطٌ صغيرةٌ تكبر، وأفقٌ يضيء
  scene(6,al=>{const ord=ease(clamp((t-M[20]-0.1)/1.3));for(let j=0;j<18;j++){const col=j%6,row=Math.floor(j/6);const tx=(col-2.5)*100,ty=(row-1)*90-20;const sx=(rnd(j)-0.5)*900,sy=(rnd(j+5)-0.5)*500;
      for(let q=1;q<=4;q++){const o=ease(clamp((t-M[20]-0.1-q*0.04)/1.3));glowDot(lerp(sx,tx,o),lerp(sy,ty,o),5-q,al*0.3*(1-q/5)*(ord<1?1:0))}glowDot(lerp(sx,tx,ord),lerp(sy,ty,ord),6,al)}
    if(ord>0.95){const lk=clamp((t-M[20]-1.4)/0.8);for(let j=0;j<18;j++){const col=j%6,row=Math.floor(j/6);ctx.save();ctx.globalAlpha=al*0.6*lk;ctx.strokeStyle=C.gold;ctx.lineWidth=1.4;ctx.beginPath();if(col<5){ctx.moveTo((col-2.5)*100,(row-1)*90-20);ctx.lineTo((col-1.5)*100,(row-1)*90-20)}if(row<2){ctx.moveTo((col-2.5)*100,(row-1)*90-20);ctx.lineTo((col-2.5)*100,row*90-20)}ctx.stroke();ctx.restore()}}
    const ns=clamp((t-M[21])/0.9);for(let j=0;j<6;j++){const g=ease(clamp(ns*1.5-j*0.08));glowDot((j-2.5)*100,170,2+5*g,al*ns)}lbl('المجتمع',0,-180,al*ord,46);if(ns>0)lbl('والنشء الصالح',0,240,al*ns,40);
    const bf=clamp((t-M[22])/0.8);if(bf>0){const hg=ctx.createRadialGradient(0,340,0,0,340,520);hg.addColorStop(0,`rgba(255,214,170,${0.55*al*bf})`);hg.addColorStop(1,'rgba(255,214,170,0)');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(0,340,520,0,7);ctx.fill();lbl('لحياةٍ أفضل',0,-240,al*bf,40)}});
  // ٨) طريق نورٍ وهداية: نقاطٌ حائرةٌ في الظلمة، ويرتسم طريقٌ من نورٍ يسري فيه ضوء، فتسلكه وتضيء
  scene(7,al=>{const dk=clamp((t-M[23]+0.3)/0.6);ctx.save();const g0=ctx.createRadialGradient(-220,120,0,-220,120,330);g0.addColorStop(0,`rgba(8,12,24,${0.55*al*dk})`);g0.addColorStop(1,'rgba(8,12,24,0)');ctx.fillStyle=g0;ctx.beginPath();ctx.arc(-220,120,330,0,7);ctx.fill();ctx.restore();
    const pk=ease(clamp((t-M[24]+0.4)/1.1));const P=u=>[lerp(-420,400,u),Math.pow(1-u,2)*170+2*(1-u)*u*60+u*u*-150];
    ctx.save();ctx.globalAlpha=al;ctx.strokeStyle=C.gold2;ctx.lineWidth=7;ctx.lineCap='round';ctx.shadowColor='rgba(255,226,188,.9)';ctx.shadowBlur=16;ctx.beginPath();for(let j=0;j<=40;j++){const u=j/40*pk,[x,y]=P(u);j?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.restore();
    for(let j=0;j<6;j++){const u=((t-M[24])*0.35+j/6)%1;if(u>pk)continue;const [x,y]=P(u);glowDot(x,y-2,3,al*Math.sin(u*Math.PI))}halo(400,-150,170,al*pk*0.7);lbl('طريق نورٍ وهداية',40,-260,al*pk,46);
    for(let j=0;j<7;j++){const wander=[-240+Math.sin(t*1.3+j*2)*80,120+Math.cos(t*1.1+j)*60];const f=ease(clamp((t-M[25]-j*0.18)/2.2));const [px,py]=P(f);const x=f>0?lerp(wander[0],px,clamp(f*3)):wander[0],y=f>0?lerp(wander[1],py-16,clamp(f*3)):wander[1];
      const x2=f>0.33?px:x,y2=f>0.33?py-16:y;ctx.save();ctx.globalAlpha=al;ctx.fillStyle=mix('#5A5F78','#FFF1DC',f);ctx.beginPath();ctx.arc(x2,y2,7,0,7);ctx.fill();ctx.restore();if(f>0.8)halo(x2,y2,30,al*0.5)}
    if(t>M[25])lbl('لغير المسلمين',-230,300,al*clamp((t-M[25])/0.4),38)});
};

/* ===== الختام والدعاء (يُلحق بالمقطع ١٦): يدا الشيخ رحمه الله في دعائه بخطٍّ ذهبي ===== */
CUES.khitam=(lt,D,c,a)=>{const M=c.marks.map((_,i)=>mk(c,i));const t=lt;
  const p1=clamp((t-M[0]+0.3)/0.6)*(1-clamp((t-M[7]+0.3)/0.6));
  if(p1>0){drawArt('hands',0,120,0.85,clamp((t-M[0])/1.8),a*p1,3.2);for(let i=0;i<8;i++){const f=((t-M[0])*0.4+i/8)%1;glowDot((rnd(i)-0.5)*120,40-f*320,3,a*p1*Math.sin(f*Math.PI))}
    halo(0,-40,180,a*p1*0.35);lbl('وأسأل الله عزّ وجلّ',0,-300,a*p1*clamp((t-M[0]-0.3)/0.5)*(1-clamp((t-M[1])/0.5)),44);
    const h=clamp((t-M[1])/0.5);if(h>0){lbl('حُجّةً لنا',140,-300,a*p1*h,46);lbl('لا علينا',-150,-300,a*p1*clamp((t-M[2])/0.4)*0.55,38,'#C99A86')}
    // وأن يعيننا وجميع المسلمين: نقاطٌ كثيرة تضيء حول الدعاء
    const mu=ease(clamp((t-M[3])/1.2));if(mu>0){for(let i=0;i<26;i++){const an=i/26*6.283+t*0.08,r=lerp(600,300+rnd(i)*60,mu);glowDot(Math.cos(an)*r,60+Math.sin(an)*r*0.42,4.5,a*p1*mu)}}
    // على اتّباع سنّته واقتفاء أثره ﷺ: طريقٌ من نورٍ تمضي عليه النقاط متتابعة
    const pa=clamp((t-M[4])/0.6);if(pa>0){ctx.save();ctx.globalAlpha=a*p1*pa;ctx.strokeStyle=C.gold2;ctx.lineWidth=4;ctx.shadowColor='rgba(255,226,188,.8)';ctx.shadowBlur=12;ctx.beginPath();ctx.moveTo(-420,330);ctx.quadraticCurveTo(0,250,420*pa,200-40*pa);ctx.stroke();ctx.restore();
      for(let i=0;i<8;i++){const f=((t-M[4])*0.22+i/8)%1;const u=f*pa;const x=lerp(-420,420,u),y=Math.pow(1-u,2)*330+2*(1-u)*u*250+u*u*160;glowDot(x,y-14,5,a*p1*pa)}lbl('اتّباع سنّته',0,400,a*p1*pa,40)}}
  // والله أعلم — وتقبّلوا تحيات محدّثكم: اسم الشيخ في محراب
  const p2=clamp((t-M[7]+0.2)/0.6);if(p2>0){const fr=eout(clamp((t-M[8])/1.0));ctx.save();ctx.translate(0,-20);ctx.scale(0.85,0.85);ctx.fillStyle='rgba(7,12,26,0.55)';ctx.globalAlpha=a*p2*fr;ctx.fill(ART.cartouche[0].p);ctx.restore();drawArt('cartouche',0,-20,0.85,fr,a*p2,3.2);
    lbl('والله أعلم',0,-280,a*p2*clamp((t-M[7])/0.4)*(1-clamp((t-M[8])/0.6)),44);lbl('تحيّات محدّثكم',0,-260,a*p2*clamp((t-M[8])/0.5),36);
    ctx.save();ctx.globalAlpha=a*p2*clamp((t-M[9])/0.6);ctx.font=font(54,700,'Amiri');ctx.fillStyle=C.gold2;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.shadowColor=`rgba(${PEACH},.6)`;ctx.shadowBlur=18;ctx.fillText('الشيخ محمد بن مفلح المطيري',0,-20);ctx.font=font(34,700,'Amiri');ctx.fillText('– رحمه الله –',0,40);ctx.restore();
    // والسلام عليكم: موجات سلامٍ هادئة، وفجرٌ يطلع
    const sl=clamp((t-M[10])/0.6);if(sl>0){pulses(0,-20,M[10],t,200,160,a*p2,4);const hg=ctx.createRadialGradient(0,420,0,0,420,620);hg.addColorStop(0,`rgba(255,214,170,${0.55*a*sl})`);hg.addColorStop(1,'rgba(255,214,170,0)');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(0,420,620,0,7);ctx.fill();lbl('والسلام عليكم ورحمة الله وبركاته',0,240,a*sl,38)}}
};
