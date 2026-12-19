// usage: node render.js <clipdir> [--stills t1,t2,...] [--fps 30] [--out file.mp4]
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {spawn}=require('child_process');const http=require('http');
const args=process.argv.slice(2);const dir=path.resolve(args[0]);
const opt=(k,d)=>{const i=args.indexOf(k);return i>=0?args[i+1]:d};
const fps=+opt('--fps',30),stills=opt('--stills',null),out=opt('--out',path.join(dir,'clip.mp4'));
const root=__dirname;const page=opt('--page','clip.html');
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}
    const ct={'.html':'text/html','.woff2':'font/woff2','.woff':'font/woff','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.ttf':'font/ttf'}[path.extname(f)]||'application/octet-stream';
    r.writeHead(200,{'content-type':ct});r.end(b)})});
(async()=>{
  await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('console',m=>console.log('[page]',m.text()));p.on('pageerror',e=>console.log('[err]',e.message));
  await p.goto(`http://127.0.0.1:${port}/${page}`);
  const tl=JSON.parse(fs.readFileSync(path.join(dir,'timeline.json')));
  await p.evaluate(async tl=>await window.init(tl),tl);
  const grab=async t=>{const d=await p.evaluate(t=>{window.renderFrame(t);return document.getElementById('c').toDataURL('image/jpeg',0.93)},t);return Buffer.from(d.split(',')[1],'base64')};
  if(stills){for(const s of stills.split(',')){const t=+s;fs.writeFileSync(path.join(dir,`still_${t.toFixed(2)}.jpg`),await grab(t))}await b.close();srv.close();return}
  const T=tl.dur+tl.end_card;const N=Math.ceil(T*fps);
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-i',path.join(dir,'audio.wav'),
    '-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
  const t0=Date.now();
  for(let i=0;i<N;i++){const buf=await grab(i/fps);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
    if(i%300===0)console.log(`frame ${i}/${N} ${((Date.now()-t0)/1000).toFixed(0)}s`)}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();srv.close();console.log('done',out);
})();
