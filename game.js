{
const $=i=>document.getElementById(i),R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
const yen=n=>{const m=n<0?'−':'';n=Math.abs(Math.round(n));const o=Math.floor(n/10000),r=n%10000;return m+(o?o.toLocaleString()+'億':'')+(r||!o?r.toLocaleString()+'万':'')+'円'};
const COL=['#d9301f','#1769c2','#0c7c6b','#7b2d8b','#b35c00','#c2185b','#455a00','#4a4a4a'];
const KEY='nomitetsu1',PASS=3000,MAX=3;
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const shuffle=a=>{for(let i=a.length;i>1;){const j=R(i--);[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---- 路線図 ---- */
const N=CITIES.map((c,i)=>({x:c[1],y:c[2],t:'city',n:c[0],city:i,e:[]}));
for(const [a,b,k] of LINES){let p=a;for(let i=1;i<=k;i++){const f=i/(k+1),A=N[a],B=N[b];N.push({x:A.x+(B.x-A.x)*f,y:A.y+(B.y-A.y)*f,t:'',e:[]});const q=N.length-1;N[p].e.push(q);N[q].e.push(p);p=q}N[p].e.push(b);N[b].e.push(p)}
const dist=from=>{const d=Array(N.length).fill(99),q=[from];d[from]=0;while(q.length){const u=q.shift();for(const v of N[u].e)if(d[v]===99){d[v]=d[u]+1;q.push(v)}}return d};
const PROPS=CITIES.flatMap((c,i)=>c.slice(3).map(p=>({city:i,n:p[0],p:p[1],r:p[2]})));

const train=(c,s='')=>`<svg viewBox="0 0 110 95" aria-hidden="true" ${s}><ellipse cx="55" cy="88" rx="46" ry="6" fill="#000" opacity=".22"/><rect x="12" y="12" width="86" height="68" rx="18" fill="${c}"/><path d="M80 12a18 18 0 0118 18v32a18 18 0 01-18 18h-9V12z" fill="#000" opacity=".2"/><rect x="21" y="22" width="68" height="27" rx="8" fill="#dff4fb"/><path d="M27 49l14-27h12L39 49z" fill="#fff"/><rect x="12" y="55" width="86" height="7" fill="#fffdf7"/><circle cx="29" cy="70" r="6" fill="#ffe27a"/><circle cx="81" cy="70" r="6" fill="#ffe27a"/><path d="M45 69q10 8 20 0" stroke="#231815" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="24" y="80" width="18" height="8" rx="3" fill="#231815"/><rect x="68" y="80" width="18" height="8" rx="3" fill="#231815"/><path d="M40 12l8-9h14l8 9" stroke="#231815" stroke-width="4" fill="none"/></svg>`;
const bonbi=l=>{const c=['#8d86a3','#b5566b','#4b3a63'][l];return `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M20 112q-8-66 40-74 48 8 40 74-10-9-20 0-10-9-20 0-10-9-20 0-10-9-20 0z" fill="${c}"/><path d="M60 38q48 8 40 74-10-9-20 0-3-3-6-4 10-40-14-70z" fill="#000" opacity=".18"/><path d="M47 40V24q-5-5-5-12h36q0 7-5 12v16z" fill="#fffdf7"/><path d="M42 12h36v5H43z" fill="#1769c2"/><circle cx="45" cy="66" r="9" fill="#fff"/><circle cx="75" cy="66" r="9" fill="#fff"/><circle cx="47" cy="68" r="4"/><circle cx="73" cy="68" r="4"/><path d="M34 ${54-l*3}l19 ${2+l*4}M86 ${54-l*3}l-19 ${2+l*4}" stroke="#231815" stroke-width="4" stroke-linecap="round"/><path d="M42 85q18 ${14+l*5} 36 0z" fill="#231815"/><path d="M50 87l4 7 4-6z" fill="#fff"/><g fill="#ff8d7a" opacity=".8"><circle cx="33" cy="79" r="6"/><circle cx="87" cy="79" r="6"/></g>${l==2?'<path d="M36 13l4-15 12 9 8-11 8 11 12-9 4 15z" fill="#e8b400" transform="translate(0 4)"/>':''}</svg>`};
const BN=['ボンビー','酔っぱらいボンビー','キングボンビー'];
const die=n=>{const P={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]}[n];return `<svg viewBox="0 0 80 80" aria-label="${n}"><rect x="4" y="8" width="72" height="70" rx="16" fill="#cfc4b2"/><rect x="4" y="3" width="72" height="70" rx="16" fill="#fff" stroke="#231815" stroke-width="3"/>${P.map(i=>`<circle cx="${20+i%3*20}" cy="${18+Math.floor(i/3)*20}" r="${n==1?11:7}" fill="${n==1?'#d9301f':'#231815'}"/>`).join('')}</svg>`};

let S=null,opts=[],cam={x:735,y:625,w:430},free=false,run=0;
const P=()=>S.ps[S.turn],asset=p=>p.m+S.own.reduce((s,o,i)=>s+(o===p.i?PROPS[i].p:0),0),rank=()=>[...S.ps].sort((a,b)=>asset(b)-asset(a)),hold=()=>S.bon.w;
const save=()=>store.set(KEY,S);

function drawMap(){
 const seg=(f)=>LINES.filter(f).map(([a,b])=>`M${N[a].x} ${N[a].y}L${N[b].x} ${N[b].y}`).join(''),land=seg(l=>!l[3]),all=seg(()=>1),sea=seg(l=>l[3]),fill=[[7,5,6,8,9],[5,3,2,4,6],[9,11,12,10]].map(q=>'M'+q.map(i=>N[i].x+' '+N[i].y).join('L')+'z').join('');
 let h=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${land}" stroke="#6fcbe2" stroke-width="178"/><path d="${land}" stroke="#2b8ba6" stroke-width="126" transform="translate(0 10)"/><path d="${land}" stroke="#f3dfa2" stroke-width="126"/><path d="${land}" stroke="#a9cf6b" stroke-width="100"/><path d="${fill}" fill="#a9cf6b"/><path d="${all}" stroke="#fffdf7" stroke-width="11"/><path d="${sea}" stroke="#231815" stroke-width="4" stroke-dasharray="3 9"/><path d="${land}" stroke="#231815" stroke-width="5"/><path d="${land}" stroke="#fffdf7" stroke-width="2.6" stroke-dasharray="8 8" stroke-linecap="butt"/></g>`;
 h+='<g fill="#5f9440"><path d="M640 590l24-46 24 46z"/><path d="M590 600l18-34 18 34z" opacity=".7"/></g><path d="M625 655l30-52 30 52z" fill="#5b7fa8"/><path d="M646 619l9-16 9 16-5 5-4-4-4 5z" fill="#fff"/>';
 let lb='';const op=new Map(opts.map((o,i)=>[o.to,i]));
 N.forEach((n,i)=>{const t=TYPES[n.t],k=op.get(i),c=n.t==='city';
  h+=`<g ${k!=null?`class="opt" data-o="${k}"`:''}>`+(k!=null?`<circle class="h" cx="${n.x}" cy="${n.y}" r="18" fill="none" stroke="#ff2d78" stroke-width="6"/><circle cx="${n.x}" cy="${n.y}" r="24" fill="transparent"/>`:'');
  if(c){h+=`<rect x="${n.x-15}" y="${n.y-15}" width="30" height="30" rx="8" fill="#fffdf7" stroke="${i===S.dest?'#d9301f':'#231815'}" stroke-width="4"/>`;
   PROPS.forEach((p,j)=>{if(p.city===n.city){const o=S.own[j];h+=`<circle cx="${n.x-8+(j%3)*8}" cy="${n.y}" r="3.4" fill="${o==null?'#d9cfbf':COL[o]}"/>`}});
   lb+=`<text pointer-events="none" x="${n.x}" y="${n.y+32}" text-anchor="middle" font-size="17" font-weight="800" fill="#231815" stroke="#fffdf7" stroke-width="4" paint-order="stroke">${n.n}</text>`;
   if(i===S.dest)h+=`<path d="M${n.x} ${n.y-16}v-40" stroke="#231815" stroke-width="3"/><path d="M${n.x} ${n.y-57}h42l-9 11 9 11h-42z" fill="#d9301f"/><text x="${n.x+16}" y="${n.y-41}" font-size="12" text-anchor="middle" fill="#fff" font-weight="800">目的</text>`}
  else h+=`<circle cx="${n.x}" cy="${n.y}" r="13" fill="${t[2]}" stroke="#fffdf7" stroke-width="2.5"/><text x="${n.x}" y="${n.y+5}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${t[0]}</text>`;
  h+='</g>'});h+=lb;
 const at={};S.ps.forEach(p=>(at[p.at]??=[]).push(p));
 for(const k in at){const l=at[k].sort((a,b)=>(a.i===S.turn)-(b.i===S.turn));l.forEach((p,j)=>{const n=N[k],x=n.x-20+(j-(l.length-1)/2)*13,y=n.y-46;h+=`<g pointer-events="none">`+train(COL[p.i],`x="${x}" y="${y}" width="40" height="35"`)+(hold()===p.i?bonbi(S.bon.l).replace('<svg ',`<svg x="${x+13}" y="${y-22}" width="32" height="32" `):'')+'</g>'})}
 $('map').innerHTML=h;look()}
function look(){const b=$('wrap'),r=(b.clientHeight||1)/(b.clientWidth||1),h=cam.w*r;$('map').setAttribute('viewBox',`${cam.x-cam.w/2} ${cam.y-h/2} ${cam.w} ${h}`)}
async function fly(x,y,w){const a={...cam},n=calm?1:14;w??=cam.w;for(let i=1;i<=n;i++){const f=1-(1-i/n)**3;cam={x:a.x+(x-a.x)*f,y:a.y+(y-a.y)*f,w:a.w+(w-a.w)*f};look();if(i<n)await new Promise(r=>setTimeout(r,16))}}
const focus=()=>{free=false;$('zoom').textContent='全体を見る';return fly(N[P().at].x,N[P().at].y,Math.min(560,Math.max(400,$('wrap').clientWidth)))};
function wide(){const r=$('wrap').clientHeight/$('wrap').clientWidth;return fly(455,515,Math.max(920,1010/r))}
{let d=null,mv=0;const m=$('map');m.onpointerdown=e=>{d=[e.clientX,e.clientY];mv=0};
 addEventListener('pointermove',e=>{if(!d)return;const k=cam.w/$('wrap').clientWidth,dx=e.clientX-d[0],dy=e.clientY-d[1];mv+=Math.abs(dx)+Math.abs(dy);cam.x=Math.min(950,Math.max(0,cam.x-dx*k));cam.y=Math.min(1000,Math.max(30,cam.y-dy*k));d=[e.clientX,e.clientY];look()});
 for(const x of['pointerup','pointercancel'])addEventListener(x,()=>{d=null});
 m.onclick=e=>{const g=e.target.closest('[data-o]');if(g&&mv<12&&choose)choose(+g.dataset.o)};
 $('zoom').onclick=()=>{free=!free;if(free){$('zoom').textContent='自分に戻る';wide()}else focus()};addEventListener('resize',()=>S&&look())}

/* ---- 画面 ---- */
let choose=null;
const ui=()=>{$('mon').textContent=`${(S.month+3)%12+1}月`;const d=dist(S.dest)[P().at];$('dst').innerHTML=`目的地 ${N[S.dest].n}（あと${d}マス）<br>残り${S.len-S.month}か月`;
 const b=$('ban');b.hidden=!(S.ban>S.month*S.ps.length+S.turn);b.textContent='禁句タイム中：「飲む」と言った人がいたら押す';drawMap()};
const who=p=>`<div class="who">${train(COL[p.i])}<div><b>${esc(p.n)}</b>${hold()===p.i?`<div class="note">${BN[S.bon.l]}つき</div>`:''}</div><div class="m">${yen(p.m)}<div class="note">総資産 ${yen(asset(p))}</div></div></div>`;
const btn=(v,l,c='',x='')=>`<button data-v="${v}" class="${c}" ${x}>${l}</button>`;
/* 下のパネルかダイアログに出し、押されたボタンの値を返す */
const listen=(el)=>new Promise(r=>{el.onclick=e=>{const b=e.target.closest('[data-v]');if(b&&!b.disabled&&el.contains(b)){el.onclick=null;r(b.dataset.v)}}});
const panel=h=>{$('pan').style.setProperty('--c',COL[P().i]);$('pan').innerHTML=h;look();return listen($('pan'))};
let depth=Promise.resolve();
async function ask(title,body,buttons,{h='#d9301f',art='',keep,on,hap}={}){
 const b=$('box');b.style.setProperty('--h',h);b.innerHTML=`<header><h2>${title}</h2>${art}</header><div class="in">${body}<div class="btns">${buttons}</div></div>`;
 $('dlg').hidden=false;b.scrollTop=0;BGM.dialog(title,hap);if(on)on(b);const v=await listen(b);if(!keep)$('dlg').hidden=true;return v}
const say=(t,q,o={})=>ask(t,`<p class="q">${q}</p>${o.more||''}`,btn('ok',o.ok||'次へ','go'),o);
async function person(q,list=S.ps,o={}){return S.ps[+await ask(o.t||'だれ？',`<p class="q">${q}</p>`,list.map(p=>btn(p.i,`${esc(p.n)}`,'',`style="background:${COL[p.i]};color:#fff"`)).join(''),o)]}

/* ---- お金 ---- */
function pay(p,n){p.m-=n;const sold=[];while(p.m<0){let k=-1;S.own.forEach((o,i)=>{if(o===p.i&&(k<0||PROPS[i].p<PROPS[k].p))k=i});if(k<0)break;S.own[k]=null;p.m+=PROPS[k].p/2;sold.push(PROPS[k].n)}
 return sold.length?`<p>お金が足りず、${sold.join('、')}を半額で売りました。</p>`:p.m<0?'<p>お金が足りず、借金になりました。</p>':''}
const deal=p=>{if(p.c.length>=3)return null;const c=pick(Object.keys(CARDS));p.c.push(c);return c};
const drop=(p,c)=>p.c.splice(p.c.indexOf(c),1);

/* ---- お酒 ---- */
async function drink(ids,why=''){
 const ps=[...new Set(ids)].map(i=>S.ps[i]);
 for(;;){const rows=ps.map(p=>{const s=p.d==='sake',f=s&&p.k>=MAX;return `<div class="li"><i class="dot" style="background:${COL[p.i]}"></i><span><b>${esc(p.n)}</b><br>${s?f?'水を一気（お酒は上限）':`お酒を一気（${p.k+1}/${MAX}回目）`:'ソフトドリンクを一気'}</span>${btn('t'+p.i,s?'ソフトにする':'お酒にする')}</div>`}).join('');
  const v=await ask('一気',`${why?`<p class="q">${why}</p>`:''}<div>${rows}</div><p class="note">1杯は約100ml。きついときは無理せずソフトに切り替えよう。</p>`,btn('ok','飲んだ','go'),{h:'#c76a00'});
  if(v==='ok')break;const p=S.ps[+v.slice(1)];p.d=p.d==='sake'?'soft':'sake'}
 ps.forEach(p=>{if(p.d==='sake'&&p.k<MAX)p.k++})}

/* ---- お題 ---- */
const draw=(k,a)=>{let u=S.used[k]??=[];if(u.length>=a.length)u.length=0;let i;do i=R(a.length);while(u.includes(i));u.push(i);return a[i]};
const near=p=>{const n=S.ps.length;return[(p.i+n-1)%n,p.i,(p.i+1)%n]};
const helpers=p=>(p.c.includes('bar')?btn('bar','バリアで消す'):'')+(p.c.includes('mig')?btn('mig','身代わりで回す'):'');
const passBtn=(p,v='pass')=>btn(v,`${esc(p.n)}がパス（3,000万円）${p.m<PASS?'：お金不足':''}`,'',p.m<PASS?'disabled':'');
const timer=s=>`<div><div class="big tm" id="tm">${s}</div><button type="button" id="tgo" style="width:100%">${s}秒タイマーを始める</button></div>`;
const wireT=s=>b=>{const g=b.querySelector('#tgo');if(!g)return;g.onclick=()=>{g.disabled=true;const e=Date.now()+s*1e3,t=setInterval(()=>{const m=b.querySelector('#tm');if(!m)return clearInterval(t);const l=Math.max(0,Math.ceil((e-Date.now())/1e3));if(m.textContent!=(l||'終了')&&l<4)BGM.se(l?'tick':'bell');m.textContent=l||'終了';if(!l){clearInterval(t);g.disabled=false;g.textContent='もう一度'}},100)}};
const vid=()=>({...VIDEO,...(store.get(KEY+'v')||{})});
const video=()=>{const v=vid();return `<div id="vb"><iframe class="vid" title="YouTube動画" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube.com/embed/${v.id}?playsinline=1&rel=0&start=${v.start}${v.end>v.start?'&end='+v.end:''}"></iframe></div><p><a href="https://www.youtube.com/watch?v=${v.id}&t=${v.start}s" target="_blank" rel="noopener">YouTubeで開く</a></p>`};
let noEmbed=false;document.addEventListener('securitypolicyviolation',e=>{if(/youtube/.test(e.blockedURI)){noEmbed=true;$('vb')?.remove()}});

async function odai(kind,me,{spicy=false,co=null}={}){
 BGM.play('odai',kind==='secret'?.4:1);const T=TYPES[kind],h=T[2],use=async v=>{if(v==='bar'){drop(me,'bar');await say('バリア',`${esc(me.n)}の罰が消えた`,{h});return true}
  if(v==='mig'){drop(me,'mig');me=await person('だれに回す？',S.ps.filter(p=>p!==me),{t:'身代わり',h});return false}
  if(v==='pass'){pay(me,PASS);await say('パス',`${esc(me.n)}が3,000万円払った`,{h});return true}};
 const together=co?`<p>道連れ：${esc(co.n)}も一緒にやる</p>`:'';
 if(kind==='kanpai'){const [q,w]=draw('kanpai',KANPAI);
  for(;;){const v=await ask('乾杯',`<p>${esc(me.n)}へのお題</p><p class="q">${q}</p>${together}`,btn('ok','やる','go')+helpers(me),{h});if(v==='ok')break;if(await use(v))return}
  const r=rank(),o=S.ps.filter(p=>p!==me);let l;
  if(w==='self')l=[me.i];else if(w==='pick')l=[me.i,(await person('だれと飲む？',o,{h})).i];else if(w==='one')l=[(await person('だれを指名する？',o,{h})).i];else if(w==='next')l=near(me);else if(w==='rich')l=[r[0].i];else if(w==='poor')l=[r.at(-1).i];else if(w==='all')l=S.ps.map(p=>p.i);else if(w==='bon')l=[hold()??me.i];else if(w==='rnd')l=[(await roulette(1))[0].i];else l=[(await person('当てはまるのは？',S.ps,{h})).i];
  if(co)l.push(co.i);return drink(l)}
 if(kind==='secret'){const hot=spicy||R(2),q=hot?draw('spicy',SPICY):draw('secret',SECRET);
  for(;;){const v=await ask(hot?'際どい秘密':'秘密',`<p>${esc(me.n)}への質問</p><p class="q">${q}</p>${together}`,btn('ok','答えた','go')+passBtn(me)+helpers(me),{h});if(v==='ok'||await use(v))return}}
 if(kind==='king'){const [q,m,s]=draw('king',KING);await ask('王様',`<p class="q">${q.replace('{A}','〇〇').replace('{B}','〇〇')}</p>`,btn('ok','ルーレットを回す','go'),{h});
  const [a,b]=await roulette(2,m===2&&S.ps.length>2?me:null),t=q.replace('{A}',esc(a.n)).replace('{B}',esc(b.n)).replace('止まった人',esc(me.n));
  const v=await ask('王様',`<p class="q">${t}</p>${s?timer(s):''}`,(m===1?btn('a',`${esc(a.n)}が負け`,'go')+btn('b',`${esc(b.n)}が負け`,'go')+btn('ab','2人とも一気')+btn('ok','一気なし'):btn('ok','できた','go'))+passBtn(a,'pa')+passBtn(b,'pb'),{h,on:s&&wireT(s)});
  if(v==='pa'||v==='pb'){const p=v==='pa'?a:b;pay(p,PASS);return say('パス',`${esc(p.n)}が3,000万円払った`,{h})}
  if(v!=='ok')return drink(v==='a'?[a.i]:v==='b'?[b.i]:[a.i,b.i]);return}
 const [q,s]=draw('chal',CHAL);if(s==='video')BGM.play(null);
 for(;;){const n=typeof s==='number',v=await ask('チャレンジ',`<p>${esc(me.n)}が挑戦。失敗したら一気</p><p class="q">${q}</p>${together}${n?timer(s):s==='video'?noEmbed?video().replace(/<div id="vb">.*?<\/div>/,''):video():''}${s==='stop'?'<div class="big tm" id="sw">10.00</div><button type="button" id="sg" class="go">スタート</button>':''}`,(s==='stop'?'':btn('win','成功（1,000万円もらう）','go')+btn('lose','失敗（一気）'))+passBtn(me)+helpers(me),{h,on:n?wireT(s):s==='stop'?b=>{let t0=0;const g=b.querySelector('#sg'),w=b.querySelector('#sw');g.onclick=()=>{if(!t0){t0=performance.now();w.textContent='？';g.textContent='ストップ'}else{const x=(performance.now()-t0)/1e3,ok=Math.abs(x-10)<=.5;w.textContent=x.toFixed(2)+'秒';g.outerHTML=btn(ok?'win':'lose',ok?'成功（1,000万円もらう）':'失敗（一気）','go')}}}:0});
  if(v==='win'){me.m+=1000;return}if(v==='lose')return drink([me.i,...(co?[co.i]:[])]);if(await use(v))return}}
async function roulette(n,not){const l=shuffle(S.ps.filter(p=>p!==not)).slice(0,n);const b=$('box');b.style.setProperty('--h','#a87900');b.innerHTML='<header><h2>ルーレット</h2></header><div class="in"><p class="big tm" id="ro"></p></div>';$('dlg').hidden=false;
 for(let i=0;i<14;i++){$('ro').textContent=pick(S.ps).n;BGM.se('tick');await wait(50+i*9)}await say('決定',l.map(p=>esc(p.n)).join(' と '),{h:'#a87900'});return l}

/* ---- マス ---- */
async function shop(city){const me=P();for(;;){const l=PROPS.map((p,i)=>[p,i]).filter(([p])=>p.city===city);
 const v=await ask(`${CITIES[city][0]}駅`,`<p>所持金 <b>${yen(me.m)}</b></p><div>${l.map(([p,i])=>{const o=S.own[i];return `<div class="li"><span><b>${p.n}</b><br>${yen(p.p)}　収益 ${yen(p.p*p.r)}</span>${o!=null?`<span style="flex:none;color:${COL[o]};font-weight:800">${esc(S.ps[o].n)}</span>`:btn(i,'買う','',me.m<p.p?'disabled':'')}</div>`}).join('')}</div><p class="note">収益は3か月ごとの決算で入ります。</p>`,btn('ok','出発する','go'),{h:'#231815'});
 if(v==='ok')return;me.m-=PROPS[v].p;S.own[v]=me.i;ui()}}
async function happen(){const [t,q,f]=draw('hap',HAP),r=rank(),h='#231815';let more='';
 const cities=CITIES.map((_,i)=>i).filter(i=>i!==S.dest);
 if(f==='warp')S.ps.forEach(p=>p.at=pick(cities));
 if(f==='split'){const a=Math.floor(S.ps.reduce((s,p)=>s+p.m,0)/S.ps.length);S.ps.forEach(p=>p.m=a);more=`<p>全員の所持金が${yen(a)}になった。</p>`}
 if(f==='treat'){S.ps.forEach(p=>{if(p!==r[0])p.m+=1000});more=`<p>${esc(r[0].n)}のおごり。</p>`+pay(r[0],1000*(S.ps.length-1))}
 if(f==='bon'){const n=pick(S.ps.filter(p=>p.i!==hold()));S.bon={w:n.i,l:0,k:0};more=`<p>${esc(n.n)}に取りついた。</p>`}
 if(f==='ban')S.ban=S.month*S.ps.length+S.turn+S.ps.length+1;
 if(f==='bonus')S.ps.forEach(p=>p.m+=2000);if(f==='lost')S.ps.forEach(p=>pay(p,1000));
 if(f==='poor'){r.at(-1).m+=5000;more=`<p>${esc(r.at(-1).n)}がもらった。</p>`}
 if(f==='cards')S.ps.forEach(deal);
 if(f==='swap'){const a=r[0],b=r.at(-1);[a.at,b.at]=[b.at,a.at];more=`<p>${esc(a.n)}と${esc(b.n)}が入れ替わった。</p>`}
 if(f==='boom')S.ps.forEach(p=>p.m+=Math.round((asset(p)-p.m)*.1));
 ui();await say(t,q,{h,more,hap:1});if(f==='all')await drink(S.ps.map(p=>p.i));if(f==='who')await drink([(await person('負けたのは？',S.ps,{h})).i])}
async function land(){const me=P(),n=N[me.at],h=TYPES[n.t][2];
 if(n.t==='city')return shop(n.city);
 if(n.t==='blue'){const a=500+R(16)*100;me.m+=a;return say('青マス',`${yen(a)}もらった`,{h})}
 if(n.t==='red'){const a=500+R(16)*100;return say('赤マス',`${yen(a)}失った`,{h,more:pay(me,a)})}
 if(n.t==='card'){const c=deal(me);return c?say('カード',`「${CARDS[c][0]}」を手に入れた`,{h,more:`<p>${CARDS[c][1]}。</p>`}):say('カード','手持ちが3枚なので、もう持てない',{h})}
 if(n.t==='hap')return happen();
 return odai(n.t,me)}
async function bonPhase(){const me=P(),b=S.bon;if(b.w!==me.i)return;BGM.bon(b.l);
 b.k++;const l=Math.min(2,Math.floor((b.k-1)/3));if(l>b.l){b.l=l;ui();BGM.bon(l);await say('変身',`${BN[l]}になった`,{h:'#4b3a63',art:bonbi(l)})}
 let t,more='';const mine=S.own.map((o,i)=>o===me.i?i:-1).filter(i=>i>=0);
 if(b.l===1&&mine.length){const k=pick(mine);S.own[k]=null;me.m+=PROPS[k].p/2;t=`${PROPS[k].n}を、勝手に${yen(PROPS[k].p/2)}で売った`}
 else if(b.l===2&&me.m>0){const a=Math.ceil(me.m/2);me.m-=a;t=`所持金の半分、${yen(a)}を捨てた`}
 else{const a=500+R(11)*100;t=`${yen(a)}を捨てた`;more=pay(me,a)}
 ui();await say(BN[b.l],t,{h:'#4b3a63',art:bonbi(b.l),more:more+'<p>さらに罰ゲームが起きる。</p>',ok:'罰ゲームへ'});
 const co=b.l===2?pick(S.ps.filter(p=>p!==me)):null;
 for(let i=0;i<(b.l===2?2:1);i++)await odai(pick(['kanpai','secret','king','chal']),me,{spicy:b.l===1,co})}
const newDest=()=>{const d=dist(S.dest);S.dest=pick(CITIES.map((_,i)=>i).filter(i=>d[i]>=7))};
async function arrive(){const me=P(),old=S.dest;me.m+=10000;await say(`${N[old].n}に到着`,`${esc(me.n)}が一番乗り。1億円もらった`,{art:train(COL[me.i])});
 const d=dist(old),o=S.ps.filter(p=>p!==me),mx=Math.max(...o.map(p=>d[p.at])),v=pick(o.filter(p=>d[p.at]===mx));if(S.bon.w!==v.i)S.bon={w:v.i,l:0,k:0};
 newDest();ui();await say('ボンビー',`一番遠い${esc(v.n)}に取りついた`,{h:'#4b3a63',art:bonbi(S.bon.l),more:`<p>次の目的地は${N[S.dest].n}。</p>`})}

/* ---- 移動 ---- */
function routes(from,n){const out=new Map();let layer=new Map([[from+'|',[from]]]);const mine=hold()===P().i,sc=p=>mine?p.slice(1).filter(x=>S.ps.some(q=>q!==P()&&q.at===x)).length:0;
 for(let s=1;s<=n;s++){const nx=new Map();for(const p of layer.values()){const u=p.at(-1),b=p.at(-2);let e=N[u].e.filter(v=>v!==b);if(!e.length)e=[b];for(const v of e){const q=[...p,v],k=v+'|'+u;if(v===S.dest&&!out.has(v))out.set(v,{to:v,path:q});if(!nx.has(k)||sc(q)>sc(nx.get(k)))nx.set(k,q)}}layer=nx}
 for(const p of layer.values()){const v=p.at(-1);if(!out.has(v)||sc(p)>sc(out.get(v).path))out.set(v,{to:v,path:p})}
 const d=dist(S.dest);return[...out.values()].sort((a,b)=>d[a.to]-d[b.to])}
async function move(n){const me=P(),d=dist(S.dest);opts=routes(me.at,n);drawMap();
 const xs=opts.map(o=>N[o.to].x).concat(N[me.at].x),ys=opts.map(o=>N[o.to].y).concat(N[me.at].y),r=$('wrap').clientHeight/$('wrap').clientWidth;
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 const h=panel(`<b>${n}マス進む。行き先を選ぶ</b><div class="chips">${opts.map((o,i)=>{const t=N[o.to],T=TYPES[t.t];return btn(i,`<span class="pin" style="background:${T[2]}">${T[0]}</span><span>${t.n?t.n+'駅':T[1]}<small>${o.to===S.dest?'目的地に到着':`目的地まで${d[o.to]}`}</small></span>`)}).join('')}</div>`);
 await fly((x0+x1)/2,(y0+y1)/2-10,Math.max(380,x1-x0+110,(y1-y0+150)/($('wrap').clientHeight/$('wrap').clientWidth)));
 const k=+await Promise.race([h,new Promise(r=>choose=r)]);choose=null;$('pan').onclick=null;const o=opts[k];opts=[];$('pan').innerHTML=who(me);
 let hit=null;for(const v of o.path.slice(1)){me.at=v;BGM.se('step');if(hold()===me.i){const q=S.ps.find(p=>p!==me&&p.at===v);if(q){S.bon={w:q.i,l:0,k:0};hit=q}}drawMap();if(!calm)await fly(N[v].x,N[v].y,430);await wait(60)}
 await focus();ui();if(hit)await say('なすりつけ成功',`ボンビーが${esc(hit.n)}に移った`,{h:'#4b3a63',art:bonbi(0)});
 if(me.at===S.dest){await arrive()}
 await land()}
async function roll(k){const r=Array.from({length:k},()=>1+R(6)),n=r.reduce((a,b)=>a+b);
 $('pan').innerHTML='<div class="dice" id="dc"></div>';for(let i=0;i<(calm?0:9);i++){$('dc').innerHTML=r.map(()=>die(1+R(6))).join('');BGM.se('dice');await wait(70)}$('dc').innerHTML=r.map(die).join('');BGM.se('roll');await wait(650);return n}

/* ---- 進行 ---- */
const tune=()=>hold()===P().i?BGM.bon(S.bon.l):BGM.season(S.month);
async function turn(){const me=P();tune();ui();await focus();const H=$('hand');H.style.setProperty('--c',COL[me.i]);H.innerHTML=`${train(COL[me.i])}<h2>${esc(me.n)}の番</h2><p>スマホを渡してください</p>${btn('ok','受け取った')}`;H.hidden=false;panel('');await listen(H);H.hidden=true;BGM.se('turn');
 let dice=1;for(;;){ui();const cs=me.c.map((c,i)=>['kyuko','shin','nasu'].includes(c)?btn('c'+i,`<span>${CARDS[c][0]}<small>${CARDS[c][1]}</small></span>`,'',(c==='nasu'?hold()!==me.i:dice>1)?'disabled':''):btn('x',`<span>${CARDS[c][0]}<small>罰のときに使える</small></span>`,'','disabled')).join('');
  const v=await panel(`${who(me)}${btn('go',dice>1?`サイコロを${dice}個振る`:'サイコロを振る','go')}${cs?`<div class="chips">${cs}</div>`:''}`);
  if(v==='go')break;const c=me.c[+v.slice(1)];drop(me,c);
  if(c==='kyuko')dice=2;if(c==='shin')dice=3;if(c==='nasu'){const p=await person('だれになすりつける？',S.ps.filter(q=>q!==me),{t:'なすりつけ',h:'#4b3a63',art:bonbi(S.bon.l)});S.bon={w:p.i,l:0,k:0};tune()}}
 await move(await roll(dice));ui();await bonPhase();ui()}
async function settle(){const rows=S.ps.map(p=>{const g=S.own.reduce((s,o,i)=>s+(o===p.i?PROPS[i].p*PROPS[i].r:0),0);p.m+=Math.round(g);return [p,g]});ui();
 const r=rank();await ask('決算',`<div>${r.map((p,i)=>`<div class="li"><i class="dot" style="background:${COL[p.i]}"></i><span><b>${i+1}位 ${esc(p.n)}</b><br>収益 ${yen(rows.find(x=>x[0]===p)[1])}</span><b>${yen(asset(p))}</b></div>`).join('')}</div><p>ここで全員、水をひと口飲もう。</p>`,btn('ok','次へ','go'),{h:'#0c7c6b'})}
async function finish(){const r=rank(),w=r[0],l=r.at(-1),h='#d9301f';S.over=1;BGM.play('win');BGM.se('arrive');
 await ask(`優勝 ${esc(w.n)}`,`<div>${r.map((p,i)=>`<div class="li"><i class="dot" style="background:${COL[p.i]}"></i><span><b>${i+1}位 ${esc(p.n)}</b></span><b>${yen(asset(p))}</b></div>`).join('')}</div>`,btn('ok','最下位の罰ゲームへ','go'),{h,art:train(COL[w.i])});
 const ks=shuffle(['kanpai','secret','king','chal']).slice(0,2);
 const k=await ask('最後の罰ゲーム',`<p class="q">${esc(w.n)}が、${esc(l.n)}の罰を選ぶ</p>`,ks.map(k=>btn(k,TYPES[k][1],'',`style="background:${TYPES[k][2]};color:#fff"`)).join(''),{h});await odai(k,l,{spicy:true});BGM.play('win');
 await say('おつかれさまでした',`${esc(w.n)}の優勝`,{h,art:train(COL[w.i]),ok:'最初の画面へ',more:'<p>水を飲んで、気をつけて帰ろう。飲んだら運転はしないこと。</p>'});store.set(KEY,null);S=null;start()}
async function loop(){const id=++run;$('start').hidden=true;$('game').hidden=false;$('dlg').hidden=true;
 while(S.month<S.len){save();await turn();if(id!==run)return;S.turn++;
  if(S.turn===S.ps.length){S.turn=0;S.month++;if(S.month%3===0&&S.month<S.len){await settle()}else if(S.month===S.len){S.turn=0;await settle()}}}
 await finish()}

$('ban').onclick=async()=>{if(!$('dlg').hidden)return;const p=await person('「飲む」と言ったのは？',S.ps,{t:'禁句タイム'});await drink([p.i]);ui()};
$('menu').onclick=async()=>{if(!$('dlg').hidden)return;
 for(;;){const v=await ask('メニュー',`<div>${rank().map((p,i)=>`<div class="li"><i class="dot" style="background:${COL[p.i]}"></i><span><b>${i+1}位 ${esc(p.n)}</b><br>${yen(asset(p))}・物件${S.own.filter(o=>o===p.i).length}・一気${p.k}/${MAX}</span>${btn('d'+p.i,p.d==='sake'?'お酒':'ソフト')}</div>`).join('')}</div><p class="note">右のボタンで飲み物を切り替えられます。</p>`,btn('x','ゲームに戻る','go')+btn('s','音の設定')+btn('v','インムキングの動画を設定')+btn('q','ゲームをやめる'));
  if(v==='x')return;if(v[0]==='d'){const p=S.ps[+v.slice(1)];p.d=p.d==='sake'?'soft':'sake';continue}
  if(v==='s'){await sound();continue}
  if(v==='v'){await setVideo();continue}
  if(await ask('やめる？','<p class="q">今のゲームは消えます</p>',btn('n','続ける','go')+btn('y','やめて最初の画面へ'))==='y'){store.set(KEY,null);location.reload();return}}};
async function setVideo(){const v=vid();let f;const r=await ask('動画の設定',`<label>YouTubeのURL<input id="vu" value="https://youtu.be/${v.id}"></label><div class="btns two"><label>サビの開始（秒）<input id="vs" inputmode="numeric" value="${v.start}"></label><label>サビの終了（秒）<input id="ve" inputmode="numeric" value="${v.end||''}"></label></div>`,btn('ok','保存','go')+btn('x','もどる'),{on:b=>b.addEventListener('input',()=>f=['vu','vs','ve'].map(i=>$(i).value))});
 if(r==='ok'&&f){const id=(f[0].match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)||[])[1]||v.id;store.set(KEY+'v',{id,start:Math.max(0,parseInt(f[1])||0),end:Math.max(0,parseInt(f[2])||0)})}}

/* ---- 音 ---- */
const SND='<button type="button" class="snd"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path class="on" d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="no" d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>';
$('zoom').insertAdjacentHTML('afterend',SND);BGM.icon();
async function sound(){const s=BGM.state();await ask('音の設定',BGM.settings(),btn('ok','閉じる','go'),{on:BGM.wire});BGM.play(s.want,s.soft)}
document.addEventListener('click',e=>{if(e.target.closest('.snd')&&$('dlg').hidden)sound()});

/* ---- 最初の画面 ---- */
function start(){BGM.play('title');const old=store.get(KEY),el=$('start');$('game').hidden=true;$('dlg').hidden=true;el.hidden=false;let f=store.get(KEY+'f')||{ps:[['','sake'],['','sake'],['','sake'],['','sake']],len:12};let ok=false;
 const art=`<svg class="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="#7d1d3a"/><stop offset="1" stop-color="#e8573a"/></linearGradient></defs><path fill="url(#sk)" d="M-200-100h800v500h-800z"/><circle cx="318" cy="92" r="46" fill="#ffd9a0"/><path d="M-200 215L20 120l60 45 80-90 95 100 60-40 285 130v80h-800z" fill="#a22a35"/><path d="M130 109l30-34 32 34-14 10-16-8-14 10z" fill="#ffe9d6"/><path d="M-200 232h800v170h-800z" fill="#4d1323"/><path d="M-200 240h800" stroke="#ffd9a0" stroke-width="4"/><path d="M-200 252h800" stroke="#2e0a15" stroke-width="10" stroke-dasharray="10 14"/>${[0,1,2].map(i=>`<g transform="translate(${70+i*82} 0)"><path d="M0-90v98" stroke="#2e0a15" stroke-width="3"/><rect x="-13" y="6" width="26" height="7" rx="2" fill="#2e0a15"/><ellipse cy="40" rx="25" ry="29" fill="#ff5a3c"/><path d="M8 12a25 29 0 010 56 40 40 0 000-56z" fill="#b8241a"/><path d="M-24 32h48M-24 48h48" stroke="#b8241a" stroke-width="2"/><rect x="-13" y="67" width="26" height="7" rx="2" fill="#2e0a15"/><text y="49" text-anchor="middle" font-size="25" font-family="Dela Gothic One,sans-serif" fill="#fff">${'飲み鉄'[i]}</text></g>`).join('')}${train('#1769c2','x="60" y="140" width="120" height="104"')}${train('#0c7c6b','x="172" y="140" width="120" height="104"')}${bonbi(0).replace('<svg ','<svg x="292" y="146" width="94" height="94" ')}</svg>${SND}`;
 const read=()=>{f.ps=f.ps.map((p,i)=>[$('n'+i).value,p[1]]);store.set(KEY+'f',f)};
 const paint=()=>{const go=ok&&f.ps.every(p=>p[0].trim());el.innerHTML=art+`<form><h1>飲み鉄</h1><p>スマホ1台を回して遊ぶ、飲み会用の鉄道すごろく。席の順に名前を入れてください。</p>${old&&!old.over?`<button type="button" class="go" id="res">続きから（${old.ps.map(p=>esc(p.n)).join('、')}）</button>`:''}
 <div class="btns">${f.ps.map((p,i)=>`<div class="row"><input id="n${i}" maxlength="8" placeholder="${i+1}人目の名前" aria-label="${i+1}人目の名前" value="${esc(p[0])}"><button type="button" data-d="${i}">${p[1]==='sake'?'お酒':'ソフトドリンク'}</button><button type="button" data-r="${i}" aria-label="${i+1}人目を消す" ${f.ps.length<4?'disabled':''}>×</button></div>`).join('')}</div>
 ${f.ps.length<8?'<button type="button" id="add">人を足す</button>':''}<div><b>長さ</b><div class="seg">${[[6,'6か月'],[12,'12か月'],[24,'24か月']].map(([v,t])=>`<button type="button" data-l="${v}" aria-pressed="${f.len===v}">${t}</button>`).join('')}</div></div>
 <label class="ck"><input type="checkbox" id="age" ${ok?'checked':''}>全員20歳以上です</label><p class="note">運転する人はソフトドリンクを選ぶこと。お酒の一気は約100mlで、1人3回まで。4回目からは水になります。</p><button class="go" id="go" ${go?'':'disabled'}>出発進行</button></form>`;
  BGM.icon();const F=el.querySelector('form'),keep=e=>{read();const t=el.scrollTop;e();store.set(KEY+'f',f);paint();el.scrollTop=t};
  F.oninput=()=>{read();ok=$('age').checked;$('go').disabled=!(ok&&f.ps.every(p=>p[0].trim()))};
  F.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.d)keep(()=>f.ps[d.d][1]=f.ps[d.d][1]==='sake'?'soft':'sake');if(d.r)keep(()=>f.ps.splice(d.r,1));if(d.l)keep(()=>f.len=+d.l);if(b.id==='add')keep(()=>f.ps.push(['','sake']));if(b.id==='res')begin(old)};
  F.onsubmit=e=>{e.preventDefault();if($('go').disabled)return;read();
   const t=shuffle(Object.entries(DECK).flatMap(([k,n])=>Array(n).fill(k)));
   begin({ps:f.ps.map((p,i)=>({i,n:p[0].trim(),d:p[1],m:1000,at:6,c:[],k:0})),own:PROPS.map(()=>null),types:t,dest:pick([0,3,7,9,12,15]),turn:0,month:0,len:f.len,bon:{w:null,l:0,k:0},used:{},ban:0})}};
 paint();BGM.icon()}
function begin(s){S=s;S.types.forEach((t,i)=>N[CITIES.length+i].t=t);loop()}
start();
}
