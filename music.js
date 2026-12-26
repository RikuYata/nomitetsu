// BGMと効果音。音源ファイルは使わず、すべてその場で合成する。曲はこのゲームのためのオリジナル。
// 譜面の書き方: 「音名.長さ」(長さは16分音符の数)、「-」は休み。1小節は16。
const BGM=(()=>{
const SONGS={
title:{n:'出発進行',bpm:132,lead:'brass',dbl:'pluck',back:'stab',bass:'oom',
 ch:'C Am F G C Am F,G C F G Em Am F G C C,G',
 mel:`g4.2 g4.1 a4.1 c5.4 d5.2 e5.2 d5.2 c5.2|e5.4 d5.2 c5.2 a4.6 -.2|a4.2 a4.1 c5.1 d5.4 c5.2 d5.2 e5.2 g5.2|d5.10 -.2 e5.2 d5.2|c5.2 g4.2 c5.2 e5.2 g5.4 e5.2 g5.2|a5.4 g5.2 e5.2 d5.4 c5.2 d5.2|e5.2 e5.1 d5.1 c5.2 a4.2 d5.2 d5.1 e5.1 d5.2 g4.2|c5.10 -.6|
 a5.4 g5.2 a5.2 c6.4 a5.2 g5.2|g5.4 e5.2 d5.2 g5.6 -.2|e5.2 g5.2 e5.2 d5.2 e5.4 d5.2 c5.2|a4.4 c5.2 d5.2 e5.6 -.2|a4.2 c5.2 d5.2 c5.2 a4.2 c5.2 f5.2 e5.2|d5.4 e5.2 d5.2 g4.4 a4.2 b4.2|c5.2 c5.1 d5.1 e5.2 g5.2 e5.4 d5.4|c5.6 -.2 g4.2 g4.2 g4.4`,
 dr:{k:'x..x..x.x..x..x.',s:'....x.......x...',h:'..x...x...x...x.',c:'x...x.x.x...x.x.'}},
spring:{n:'春の旅',bpm:112,swing:.12,lead:'flute',back:'arp',bass:'oom',
 ch:'G Em C D G Em Am,D G C D Bm Em C D G G',
 mel:`b4.4 d5.2 b4.2 a4.4 g4.4|b4.2 d5.2 e5.6 d5.2 b4.4|e5.4 d5.2 b4.2 g4.4 a4.4|a4.12 -.4|b4.4 d5.2 e5.2 g5.4 e5.4|d5.2 b4.2 d5.2 e5.2 b4.6 -.2|c5.4 b4.2 a4.2 a4.2 b4.2 a4.2 f#4.2|g4.12 -.4|
 e5.2 e5.2 g5.4 e5.2 d5.2 e5.4|f#5.4 e5.2 d5.2 a4.6 -.2|d5.2 d5.2 f#5.4 d5.2 b4.2 d5.4|e5.6 d5.2 b4.6 -.2|c5.2 d5.2 e5.4 g5.4 e5.4|d5.4 c5.2 b4.2 a4.4 d5.4|b4.4 a4.2 g4.2 a4.2 b4.2 d5.2 b4.2|g4.12 -.4`,
 dr:{k:'x.......x.......',h:'x.x.x.x.x.x.x.x.',t:'x.x.....x.x.....'}},
summer:{n:'夏の旅',bpm:126,lead:'pluck',dbl:'flute',back:'stab',bass:'walk',
 ch:'C C F C F C G C F F C C F G C C',
 mel:`c5.2 e5.2 f5.2 g5.2 e5.4 f5.2 e5.2|c5.2 b4.2 c5.2 e5.2 c5.6 -.2|f5.2 f5.1 g5.1 f5.2 e5.2 f5.2 g5.2 b5.2 g5.2|c6.4 b5.2 g5.2 e5.6 -.2|f5.2 g5.2 f5.2 e5.2 c5.4 e5.4|g5.2 f5.2 e5.2 c5.2 b4.2 c5.2 e5.4|b4.2 b4.2 g4.2 b4.2 c5.2 b4.2 g4.4|c5.10 -.6|
 c6.4 c6.2 b5.2 g5.2 f5.2 g5.4|f5.2 e5.2 f5.2 g5.2 c5.6 -.2|e5.2 f5.2 g5.4 b5.2 c6.2 b5.2 g5.2|e5.4 f5.2 e5.2 c5.6 -.2|f5.2 f5.2 c5.2 f5.2 g5.2 f5.2 e5.2 c5.2|b4.2 c5.2 b4.2 g4.2 b4.4 g4.4|c5.2 e5.2 f5.2 g5.2 e5.2 f5.2 e5.2 b4.2|c5.10 -.6`,
 dr:{k:'x..x..x.x.x...x.',s:'....x.......x...',c:'x.xxx.x.x.xxx.x.'}},
autumn:{n:'秋の旅',bpm:96,swing:.1,lead:'flute',back:'arp',bass:'oom',pad:1,
 ch:'Am Em F C Dm Am Em Am F G C Am Dm Em Am Am',
 mel:`a4.6 c5.2 e5.6 d5.2|e5.4 d5.2 b4.2 g4.4 b4.4|c5.6 d5.2 a4.6 c5.2|g4.12 -.4|d5.6 e5.2 f5.4 e5.2 d5.2|e5.4 c5.4 a4.6 -.2|b4.4 d5.2 b4.2 g4.4 e4.4|a4.12 -.4|
 c5.4 f5.4 a5.6 g5.2|g5.4 d5.4 b4.6 -.2|e5.4 g5.4 e5.4 d5.2 c5.2|c5.4 b4.2 c5.2 a4.6 -.2|d5.2 e5.2 f5.4 a5.4 f5.4|e5.6 d5.2 b4.4 e4.4|a4.6 b4.2 c5.2 b4.2 g4.4|a4.12 -.4`,
 dr:{k:'x.........x.....',h:'....x.......x...',t:'x.x.....x.x.....'}},
winter:{n:'冬の旅',bpm:104,swing:.12,lead:'bell',back:'arp',bass:'oom',pad:1,
 ch:'F C Dm A# F Gm C F A# C Am Dm Gm C F F',
 mel:`c5.2 f5.2 a5.4 g5.2 f5.2 c5.4|e5.2 g5.2 c6.4 g5.6 -.2|a5.2 f5.2 d5.4 f5.2 g5.2 a5.4|a#5.4 a5.2 g5.2 f5.6 -.2|c5.2 f5.2 a5.4 c6.2 a5.2 f5.4|g5.2 a5.2 a#5.4 d6.4 a#5.4|c6.2 a#5.2 g5.2 e5.2 g5.4 e5.4|f5.12 -.4|
 d6.4 a#5.2 d6.2 f6.4 d6.4|c6.4 g5.2 c6.2 e6.6 -.2|c6.2 a5.2 e5.2 a5.2 c6.4 a5.4|a5.2 f5.2 d5.2 f5.2 a5.6 -.2|a#5.2 a5.2 g5.2 d5.2 g5.4 a#5.4|a5.2 g5.2 e5.2 g5.2 c5.4 e5.4|f5.2 g5.2 a5.2 c6.2 a5.2 g5.2 f5.2 g5.2|f5.12 -.4`,
 dr:{k:'x.......x.......',h:'x...x...x...x...',c:'..x...x...x...x.'}},
bon:{n:'ボンビーのテーマ',bpm:96,swing:.2,lead:'reed',back:'stab',bass:'oom',
 ch:'Cm Cm G# G Cm Fm Cm G,Cm',
 mel:`c4.2 -.2 d#4.2 -.2 g4.2 f#4.2 g4.2 -.2|g#4.2 g4.2 f#4.2 f4.2 d#4.4 -.4|c4.2 -.2 d#4.2 -.2 g#4.2 g4.2 g#4.2 -.2|b4.2 a#4.2 g#4.2 g4.2 b3.4 -.4|c5.2 -.2 g4.2 -.2 d#4.2 d4.2 c4.2 -.2|f4.2 g4.2 g#4.2 f4.2 d4.4 -.4|d#4.2 d4.2 d#4.2 g4.2 f#4.4 f4.4|g4.4 b3.4 c4.2 -.6`,
 dr:{k:'x.......x.......',s:'....x.......x..x',h:'..x...x...x...x.'}},
odai:{n:'罰ゲーム',bpm:118,lead:'pluck',back:'stab',bass:'walk',
 ch:'Em Em C D Em Em Am B',
 mel:`e5.2 -.2 e5.1 g5.1 e5.2 -.4 b4.2 d5.2|e5.2 -.14|e5.2 -.2 e5.1 g5.1 c6.2 -.4 b5.2 g5.2|a5.4 f#5.4 d5.2 -.6|e5.2 -.2 e5.1 g5.1 e5.2 -.4 b4.2 d5.2|g5.2 f#5.2 e5.2 d5.2 e5.2 -.6|a5.2 -.2 g5.1 a5.1 c6.2 -.4 a5.2 g5.2|f#5.4 d#5.4 b4.2 -.6`,
 dr:{k:'x..x..x...x.x...',s:'....x.......x...',h:'x.xxx.xxx.xxx.xx'}},
win:{n:'優勝',bpm:140,lead:'brass',dbl:'flute',back:'stab',bass:'oom',
 ch:'C F C G Am F G C',
 mel:`g4.2 g4.1 g4.1 c5.4 e5.4 g5.4|a5.6 g5.2 f5.4 a5.4|g5.4 e5.2 c5.2 e5.4 c5.4|d5.8 g4.4 -.4|c5.2 c5.1 c5.1 e5.4 a5.4 g5.4|f5.4 a5.4 c6.6 a5.2|b5.4 a5.2 g5.2 d5.4 g5.4|c6.8 -.8`,
 dr:{k:'x...x...x...x.x.',s:'....x..x....x.xx',c:'x.x.x.x.x.x.x.x.'}}};
SONGS.boss={...SONGS.bon,n:'キングボンビーのテーマ',bpm:132,swing:0,lead:'brass',bass:'pulse',dr:{k:'x..xx...x..xx...',s:'....x.......x.xx',c:'x...............'}};

/* ---- 譜面を16分音符ごとの一覧にする ---- */
const NM={c:0,d:2,e:4,f:5,g:7,a:9,b:11},midi=s=>12*(+s.slice(-1)+1)+NM[s[0].toLowerCase()]+(s[1]==='#'?1:0),hz=m=>440*2**((m-69)/12);
const chord=s=>{const r=NM[s[0].toLowerCase()]+(s[1]==='#'?1:0),m=s.endsWith('m');return{r,t:[0,m?3:4,7].map(x=>{let k=48+r+x;while(k<55)k+=12;while(k>66)k-=12;return k}).sort((a,b)=>a-b)}};
const made={};
function compile(id){if(made[id])return made[id];const s=SONGS[id],bars=s.ch.split(' '),L=bars.length*16,ev=Array.from({length:L},()=>[]),add=(i,...e)=>ev[i].push(e);let p=0;
 for(const t of s.mel.split(/[\s|]+/).filter(Boolean)){const[n,l]=t.split('.');if(n!=='-'){add(p,s.lead,midi(n),+l,.5);if(s.dbl)add(p,s.dbl,midi(n)-12,+l,.2)}p+=+l}
 if(p!==L)throw Error(`${id}: ${p}/${L}`);
 bars.forEach((b,i)=>{const o=i*16,cs=b.split(',').map(chord),at=k=>cs[Math.floor(k*cs.length/16)],lo=c=>c.r+(c.r<5?36:24);
  if(s.back==='stab')for(const k of[2,6,10,14])at(k).t.forEach(m=>add(o+k,'stab',m,1,.13));
  if(s.back==='arp')for(let k=0;k<16;k+=2)add(o+k,'pluck',at(k).t[[0,1,2,1][k/2%4]],2,.17);
  if(s.pad)cs.forEach((c,j)=>c.t.forEach(m=>add(o+j*16/cs.length,'pad',m,16/cs.length,.07)));
  const B={oom:[[0,0,4],[8,7,4]],walk:[[0,0,3],[6,0,2],[8,7,3],[14,0,2]],pulse:[0,2,4,6,8,10,12,14].map(k=>[k,0,1])}[s.bass];
  for(const[k,x,l]of B)add(o+k,'bass',lo(at(k))+(cs.length>1?0:x),l,.5);
  for(const d in s.dr)for(let k=0;k<16;k++)if(s.dr[d][k]==='x')add(o+k,d,k%8?0:1,1,1);
  if(i%8===7)for(const k of[12,14,15])add(o+k,'k',0,1,.8)});
 return made[id]={ev,L,dt:15/s.bpm,sw:s.swing||0}}

/* ---- 楽器 ---- */
function studio(c){
 const out=c.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=4;out.connect(c.destination);
 const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 const ir=c.createBuffer(2,c.sampleRate*1.1,c.sampleRate);for(let h=0;h<2;h++){const d=ir.getChannelData(h);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3}
 const rev=c.createConvolver(),rg=c.createGain();rev.buffer=ir;rg.gain.value=.16;
 const mix=c.createGain(),bus={bgm:c.createGain(),se:c.createGain()};bus.bgm.connect(mix);bus.se.connect(mix);mix.connect(out);mix.connect(rev);rev.connect(rg);rg.connect(out);
 const wave=a=>c.createPeriodicWave(new Float32Array(a.length+1),new Float32Array([0,...a]));
 const W={brass:wave([1,.7,.55,.35,.22,.14,.08,.05]),reed:wave([1,.08,.6,.06,.38,.04,.2,.03,.1]),flute:wave([1,.22,.1,.03]),pluck:wave([1,.5,.34,.22,.14,.08,.05]),bell:wave([1,0,0,.35,0,0,0,0,.1])};
 // 音程のある音。f は開始の周波数、f2 があればそこへ滑る
 function tone(to,w,t,f,d,v,{a=.008,s=1,r=.06,f2,vib,cut}={}){const o=c.createOscillator(),g=c.createGain();if(W[w])o.setPeriodicWave(W[w]);else o.type=w;
  o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  if(vib&&d>.25){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=5.4;lg.gain.setValueAtTime(0,t+.15);lg.gain.linearRampToValueAtTime(f*.008,t+.35);l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+d+r)}
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);if(s<1)g.gain.exponentialRampToValueAtTime(Math.max(.0004,v*s),t+Math.max(d,a+.02));else g.gain.setValueAtTime(v,t+Math.max(d,a));g.gain.linearRampToValueAtTime(0,t+Math.max(d,a+.02)+r);
  if(cut){const q=c.createBiquadFilter();q.type='lowpass';q.frequency.value=cut;o.connect(q);q.connect(g)}else o.connect(g);g.connect(to);o.start(t);o.stop(t+Math.max(d,a+.02)+r+.02)}
 function noise(to,t,d,v,type,f,f2){const b=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();b.buffer=nb;b.loop=true;q.type=type;q.frequency.setValueAtTime(f,t);if(f2)q.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);b.connect(q);q.connect(g);g.connect(to);b.start(t,Math.random()*.9);b.stop(t+d+.02)}
 const I={
  brass:(o,t,m,d,v)=>tone(o,'brass',t,hz(m),d*.86,v*.42,{a:.02,vib:1,cut:3600}),
  reed:(o,t,m,d,v)=>tone(o,'reed',t,hz(m),d*.7,v*.5,{a:.015,cut:2400}),
  flute:(o,t,m,d,v)=>{tone(o,'flute',t,hz(m),d*.92,v*.62,{a:.035,r:.09,vib:1});noise(o,t,.05,v*.07,'bandpass',2600)},
  pluck:(o,t,m,d,v)=>tone(o,'pluck',t,hz(m),Math.max(.32,d*1.3),v*.72,{a:.003,s:.02,cut:4200}),
  bell:(o,t,m,d,v)=>{tone(o,'bell',t,hz(m),Math.max(.7,d*1.6),v*.6,{a:.003,s:.01})},
  stab:(o,t,m,d,v)=>tone(o,'pluck',t,hz(m),.13,v*.9,{a:.004,s:.12,cut:2600}),
  pad:(o,t,m,d,v)=>tone(o,'flute',t,hz(m),d*.9,v,{a:.18,r:.25}),
  // スマホの小さなスピーカーでも聞こえるよう、低音には倍音を足す
  bass:(o,t,m,d,v)=>{tone(o,'triangle',t,hz(m),d*.85,v*.5,{a:.006,s:.4});tone(o,'pluck',t,hz(m+12),d*.6,v*.16,{a:.004,s:.1,cut:1400})},
  k:(o,t,x,d,v)=>{tone(o,'sine',t,x?150:190,.2,.5*v,{a:.002,s:.01,f2:x?52:80});noise(o,t,.03,.14*v,'lowpass',1400)},
  s:(o,t)=>{noise(o,t,.12,.2,'bandpass',1900);noise(o,t+.012,.09,.12,'bandpass',1500)},
  h:(o,t,x)=>noise(o,t,.045,x?.09:.06,'highpass',7000),
  c:(o,t,x)=>{for(const f of[2093,3187])tone(o,'triangle',t,f,x?.16:.06,.035,{a:.001,s:.02})},
  t:(o,t,x)=>{noise(o,t,.07,x?.17:.12,'bandpass',420);tone(o,'sine',t,x?115:95,.07,.14,{a:.002,s:.05})}};
 const seq=(o,w,t,s,b,v)=>{for(const x of s.split(' ')){const[n,l]=x.split('.');if(n!=='-')for(const q of n.split('+'))I[w](o,t,midi(q),+l*b,v);t+=+l*b}};
 const S={
  tap:(o,t)=>tone(o,'triangle',t,880,.04,.26,{a:.002,s:.1,f2:1250}),
  dice:(o,t)=>{noise(o,t,.045,1,'bandpass',1500+Math.random()*1500)},
  roll:(o,t)=>{noise(o,t,.06,.45,'bandpass',900);seq(o,'pluck',t+.06,'g5.1 c6.3',.07,.6)},
  step:(o,t)=>{I.t(o,t,1);I.t(o,t,1);I.t(o,t+.09,1);tone(o,'triangle',t,520,.05,.22,{a:.002,s:.1})},
  turn:(o,t)=>seq(o,'bell',t,'e5.2 g5.2 d5.2 c5.4',.11,.55),
  coin:(o,t)=>seq(o,'bell',t,'e6.1 a6.1 c#7.4',.065,.45),
  lose:(o,t)=>seq(o,'reed',t,'e4.2 d#4.2 d4.2 c#4.5',.1,.6),
  card:(o,t)=>{noise(o,t,.16,.22,'highpass',2500,6500);seq(o,'pluck',t+.08,'a5.1 d6.1 f#6.3',.06,.5)},
  hap:(o,t)=>{for(let i=0;i<3;i++){tone(o,'brass',t+i*.24,784,.11,.16,{cut:3200});tone(o,'brass',t+i*.24+.12,587,.11,.16,{cut:3200})}},
  king:(o,t)=>seq(o,'brass',t,'c5.1 c5.1 c5.1 f5+a5.4 e5+g5.2 f5+a5+c6.6',.08,.36),
  secret:(o,t)=>seq(o,'bell',t,'b4+f5.3 a#4+e5.3 a4+d#5.6',.11,.36),
  chal:(o,t)=>{I.k(o,t,1,1,1);I.k(o,t+.18,0,1,.8);I.k(o,t+.3,0,1,.8);I.k(o,t+.42,1,1,1);seq(o,'brass',t+.42,'d5+a5.5',.08,.4)},
  clink:(o,t)=>{for(const[d,f]of[[0,2350],[.035,2790],[.05,3950]])tone(o,'sine',t+d,f,.5,.13,{a:.001,s:.01});seq(o,'pluck',t+.14,'c5+e5.1 e5+g5.1 g5+c6.4',.09,.42)},
  tick:(o,t)=>tone(o,'pluck',t,1175,.04,.4,{a:.001,s:.1}),
  decide:(o,t)=>{I.k(o,t,1,1,1);seq(o,'brass',t,'c5+e5.1 e5+g5.1 g5+c6.5',.08,.36);I.c(o,t+.16,1)},
  bon:(o,t)=>{tone(o,'reed',t,330,.5,.3,{f2:95,cut:1600});noise(o,t,.5,.18,'lowpass',900,120);seq(o,'reed',t+.5,'c4+f#4.2 -.1 b3+f4.5',.09,.6);I.k(o,t+.5,1,1,1)},
  arrive:(o,t)=>{seq(o,'brass',t,'g4+c5.2 g4+c5.1 c5+e5.1 e5+g5.4 f5+a5.2 g5+b5.2 g5+c6.10',.1,.36);for(const k of[0,.4,.8,1.2])I.k(o,t+k,1,1,1);for(const k of[1.2,1.3,1.4,1.5,1.6])I.c(o,t+k,1)},
  settle:(o,t)=>seq(o,'pluck',t,'c5+e5.1 g5.1 c6.1 -.1 d5+f5.1 a5.1 d6.1 -.1 b4+g5.1 d6.1 c5+g5+e6.6',.085,.34),
  ok:(o,t)=>seq(o,'brass',t,'g5.1 c6+e6.5',.09,.36),
  ng:(o,t)=>{tone(o,'reed',t,147,.17,.3,{cut:1300});tone(o,'reed',t+.22,139,.45,.3,{cut:1300})},
  bell:(o,t)=>{for(let i=0;i<8;i++)tone(o,'bell',t+i*.09,i%2?1568:1976,.12,.2,{a:.002,s:.1})},
  buy:(o,t)=>{noise(o,t,.05,.3,'highpass',4000);seq(o,'bell',t+.05,'c6.1 g6.4',.08,.45)}};
 const step=(o,id,i,t)=>{const s=compile(id);if(i%2)t+=s.dt*s.sw;for(const[k,m,l,v]of s.ev[i%s.L])I[k](o,t,m,l*s.dt,v)};
 return{bus,S,step}}

/* ---- 再生 ---- */
const SK='nomitetsu1s',AC=window.AudioContext||window.webkitAudioContext;
let set={on:true,bgm:60,se:80};try{Object.assign(set,JSON.parse(localStorage.getItem(SK)))}catch{}
let c=null,st=null,want=null,cur=null,soft=1;const pos={};
const level=()=>{if(!st)return;const t=c.currentTime;st.bus.bgm.gain.setTargetAtTime(set.on?(set.bgm/100)**1.5*soft:0,t,.06);st.bus.se.gain.setTargetAtTime(set.on?(set.se/100)**1.5:0,t,.02)};
const icon=()=>document.querySelectorAll('.snd').forEach(b=>{b.setAttribute('aria-label',set.on?'音の設定（オン）':'音の設定（オフ）');b.classList.toggle('off',!set.on)});
const save=()=>{try{localStorage.setItem(SK,JSON.stringify(set))}catch{}level();icon()};
// ブラウザの決まりで、最初に画面を触るまで音は出せない
function wake(){if(!AC||document.hidden)return;if(!c){c=new AC();st=studio(c);level();setInterval(pump,100)}if(c.state!=='running')c.resume().catch(()=>{});pump()}
function pump(){if(!c||c.state!=='running')return;const now=c.currentTime;
 if((cur&&cur.id)!==want){if(cur){pos[cur.id]=Math.floor(cur.i/16)*16;const g=cur.g;g.gain.cancelScheduledValues(now);g.gain.setTargetAtTime(0,now,.09);setTimeout(()=>g.disconnect(),900)}
  cur=null;if(want){const g=c.createGain();g.connect(st.bus.bgm);cur={id:want,g,i:pos[want]||0,t:now+.12}}}
 if(!cur)return;const dt=compile(cur.id).dt;if(cur.t<now)cur.t=now+.05;
 while(cur.t<now+.45){if(set.on&&set.bgm)st.step(cur.g,cur.id,cur.i,cur.t);cur.i++;cur.t+=dt}}
const play=(id,v=1)=>{want=id;soft=v;level();pump()};
const se=k=>{if(c&&c.state==='running'&&set.on&&set.se&&st.S[k])st.S[k](st.bus.se,c.currentTime+.01)};
for(const e of['pointerup','touchend','click','keydown'])addEventListener(e,wake,true);
document.addEventListener('visibilitychange',()=>{if(c){if(document.hidden)c.suspend().catch(()=>{});else wake()}});

/* ---- 場面と音の対応 ---- */
const SEASON=['spring','summer','autumn','winter'];
const DLG={'青マス':'coin','赤マス':'lose','カード':'card','乾杯':'clink','秘密':'secret','際どい秘密':'secret','王様':'king','チャレンジ':'chal','一気':'clink','決定':'decide','変身':'bon','ボンビー':'bon','酔っぱらいボンビー':'bon','キングボンビー':'bon','なすりつけ成功':'ok','決算':'settle','バリア':'ok','パス':'buy','禁句タイム':'ng','最後の罰ゲーム':'chal'};
let last='',tapped=0;
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,[data-o]');if(!b||b.disabled)return;tapped=performance.now();const v=b.dataset.v;se(v==='win'?'ok':v==='lose'?'ng':b.textContent.trim()==='買う'?'buy':'tap')},true);
return{play,se,SONGS,
 season:m=>play(SEASON[Math.floor(m/3)%4]),
 bon:l=>play(l===2?'boss':'bon'),
 // ダイアログの題名から効果音を選ぶ。同じ画面の描き直しでは鳴らさない
 dialog(t,hap){const same=t===last&&performance.now()-tapped<150;last=t;const k=DLG[t]||(/に到着$/.test(t)?'arrive':hap?'hap':'');if(k&&!same)se(k)},
 settings:()=>`<label class="ck"><input type="checkbox" id="so" ${set.on?'checked':''}>音を出す</label><label>BGMの大きさ<input type="range" id="sb" min="0" max="100" value="${set.bgm}"></label><label>効果音の大きさ<input type="range" id="sf" min="0" max="100" value="${set.se}"></label><div><b>曲を聴く</b><div class="chips songs">${Object.entries(SONGS).map(([k,s])=>`<button type="button" data-song="${k}" aria-pressed="false">${s.n}</button>`).join('')}</div></div><p class="note">音が出ないときは、スマホの消音モードと音量を確かめてください。</p>`,
 wire(b){const q=i=>b.querySelector(i);b.querySelector('.in').oninput=()=>{set={on:q('#so').checked,bgm:+q('#sb').value,se:+q('#sf').value};save()};q('#sf').onchange=()=>se('coin');
  q('.songs').onclick=e=>{const s=e.target.closest('[data-song]');if(!s)return;b.querySelectorAll('[data-song]').forEach(x=>x.setAttribute('aria-pressed',x===s));if(!set.on){set.on=true;q('#so').checked=true;save()}delete pos[s.dataset.song];if(cur&&cur.id===s.dataset.song)cur.i=0;play(s.dataset.song)}},
 state:()=>({want,soft}),icon,
 // 確認用：曲や効果音を音声データに書き出す
 async render(id,rate=44100){const song=SONGS[id],s=song&&compile(id),d=song?s.L*s.dt+1:2.5,o=new OfflineAudioContext(2,rate*d,rate),x=studio(o);x.bus.bgm.gain.value=(.6)**1.5;x.bus.se.gain.value=(.8)**1.5;if(song)for(let i=0;i<s.L;i++)x.step(x.bus.bgm,id,i,.05+i*s.dt);else x.S[id](x.bus.se,.05);return o.startRendering()},
 effects:()=>Object.keys(studio(new OfflineAudioContext(1,44100,44100)).S)}})();
