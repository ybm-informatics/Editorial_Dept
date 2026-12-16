/* 구글 시트 「편집2국 로드맵 DB」 읽기 — data.js의 값 위에 시트 내용을 덮어쓴다.
   시트가 정하는 것: 전략과제·세부과제(이름·설명·역할·산출물·KPI), 줄 구성, 일정(기간·단계·이름·정의·PM·줄 안 위치),
   TF·과목팀과 PM·팀장, 연도 목표·2029 모습·마일스톤, 화면 문구.
   data.js의 값은 시트를 못 읽을 때만 쓰는 예비 값이다. */
/* 세부 추진 과제 모드: 2층 일정을 「3개년 실행 일정」의 세부 추진 과제(편집 주관) 하나씩으로 그린다. 일정 탭(단계별 초안)은 쓰지 않는다. */
const SUBMODE=true;
if(SUBMODE)document.documentElement.classList.add('sm');
const DB_URL='https://script.google.com/macros/s/AKfycbxog7kR2HB1wa2Ui3jmExu9ZX-m_Kh7uqpRXrZcRwgA2lJZ1ftdswNP5yC9kTcUQRJB/exec';
function dbApply(d){
 const K={'기획':'p','개발·제작':'m','적용·확정':'a','검증·운영':'u'},idx={},sp=v=>String(v||'').split(',').map(x=>x.trim()).filter(Boolean);
 /* 줄 탭이 있으면 줄·실행 과제·일정 배치를 시트대로 다시 짠다 */
 if((d.rows||[]).length){const CK={'공통':'cm','협업':'co','과제 밖':'ex'},BG={'미사본':['미사본','sa','ms'],'AI랩':['AI랩','','ai'],'주관 협의':['주관 협의','ju','jh']},byName={};
  G.length=0;for(const k in BI)delete BI[k];for(const k in RS)delete RS[k];
  [...d.rows].sort((a,b)=>+a['줄 순서']-+b['줄 순서']).forEach(r=>{const nm=r['줄 이름'];if(!nm)return;let gr=G[G.length-1];
   if(!gr||gr.g!==r['과제 묶음']||gr.t!==r['묶음 이름']){gr={g:r['과제 묶음'],t:r['묶음 이름'],r:[]};if(CK[r['묶음 종류']])gr.c=CK[r['묶음 종류']];G.push(gr)}
   const row=[nm,r['줄 설명']||'',sp(r['세부과제 번호']),sp(r['협업']).map(x=>BG[x]).filter(Boolean),[]];gr.r.push(row);byName[nm]=row;BI[nm]=[];
   if(r['0811 번호']||r['0811 항목'])RS[nm]=[r['0811 번호']||'',r['0811 항목']||'',r['0811 낸 팀']||'']});
  (d.bars||[]).forEach(b=>{const row=byName[b['줄 이름']],id=b['막대 번호'],s=+b['시작 월(1~36)'],e=+b['끝 월(1~36)'];if(!row||!id||!(s>=1)||!(e>=s)||e>36)return;
   row[4].push([s,e,K[b['단계']]||'p',+b['줄 안 위치']||0,b['막대 이름']||id]);BI[b['줄 이름']].push(id)})}
 G.forEach(gr=>gr.r.forEach(r=>(BI[r[0]]||[]).forEach((id,i)=>{if(r[4][i])idx[id]={r,i}})));
 (d.bars||[]).forEach(b=>{const id=b['막대 번호'],s=+b['시작 월(1~36)'],e=+b['끝 월(1~36)'];if(!id||!(s>=1)||!(e>=s)||e>36)return;
  const at=idx[id];
  if(at){const bar=at.r[4].at(at.i);bar[0]=s;bar[1]=e;bar[2]=K[b['단계']]||bar[2];if(b['막대 이름'])bar[4]=b['막대 이름']}
  else{const rn=b['줄 이름']||'새 줄';let row=null;G.forEach(gr=>gr.r.forEach(r=>{if(r[0]===rn)row=r}));
   if(!row){const gr=G.find(x=>x.g===b['과제 묶음'])||G.at(-1);row=[rn,'',String(b['세부과제 번호']||'').split(',').map(x=>x.trim()).filter(Boolean),[],[]];gr.r.push(row)}
   row[4].push([s,e,K[b['단계']]||'p',0,b['막대 이름']||id]);(BI[rn]=BI[rn]||[]).push(id)}
  const memo=String(b['PM 메모(원문)']||''),par=(memo.match(/\(.*\)/)||[''])[0];
  const pm=[b['PM: TFT'],b['PM: 과목팀장']==='예'?'과목팀':'',b['협업(미사본·AI랩)']==='예'?'미사본·AI랩':''].filter(Boolean).join('+');
  BD[id]=[b['무엇을']||'협의 필요',b['산출물']||'협의 필요',b['완료 기준']||'협의 필요',b['측정 유형']||'—',b['측정 지표']||'—',(pm||'협의 필요')+par,b['근거 팀']||''];
 });
 const tn={};(d.tasks||[]).forEach(t=>{tn[t['과제 번호']]=t['전략 과제']});
 (d.subs||[]).forEach(x=>{const id=x['세부과제 번호'];if(!id)return;const o=D[id]=D[id]||{d:''};
  if(x['세부과제'])o.n=x['세부과제'];if(tn[x['과제 번호']])o.p=x['과제 번호']+' '+tn[x['과제 번호']];
  if(x['주요 산출물·완료 기준'])o.o=x['주요 산출물·완료 기준'];if(x['연결 KPI'])o.k=x['연결 KPI'];if(x['설명'])o.d=x['설명'];
  if(typeof RD!=='undefined'){if(x['미사본 역할']||x['미사본 역할 기호'])RD.ms[id]=[x['미사본 역할 기호']||'',x['미사본 역할']||''];if(x['AI랩 역할']||x['AI랩 역할 기호'])RD.ai[id]=[x['AI랩 역할 기호']||'',x['AI랩 역할']||'']}});
 const gt={};(d.bars||[]).forEach(b=>{if(b['과제 묶음']&&b['묶음 이름'])gt[b['과제 묶음']]=b['묶음 이름']});
 G.forEach(gr=>{if(gt[gr.g])gr.t=gt[gr.g]});
 (d.org||[]).forEach(o=>{const m=String(o['이름']||'').match(/^TFT?(\d+)$/);if(/^TFT?$/.test(o['구분'])&&m)TN[m[1]]=[o['맡는 일']||'',o['PM·팀장']||'']});
 for(const k in TN)WN['t'+k]=TN[k][1].split('·').map(x=>x.replace(/ (부장|차장|과장|이사|상무)$/,'')).join('·');
 if(SUBMODE)subMode(d);
 for(const k in BARS)delete BARS[k];
 G.forEach(gr=>gr.r.forEach(r=>(BI[r[0]]||[]).forEach((id,i)=>{const b=r[4][i];if(b)BARS[id]={s:b[0],e:b[1],row:r[0]}})));
}

/* 실행 과제(3층에서 정리): GRP.c = 확정, GRP.s = Claude 제안. 세부 추진 과제 번호별 목록 */
const GST=[['기획','p'],['개발·제작','m'],['적용·오픈','a'],['검증·운영·정착','u']];
const GRP={c:{},s:{}};let GMODE='auto';
function grpBuild(d){GRP.c={};GRP.s={};const cnt={};(d.pool||[]).forEach(x=>{['묶음','제안 묶음'].forEach(k=>{const g=x[k];if(g)cnt[g]=(cnt[g]||0)+1})});
 (d.groups||[]).forEach(g=>{const k=g['구분']==='확정'?'c':g['구분']==='제안'?'s':'';if(!k)return;const sid=String(g['세부 추진 과제 번호']||'').trim();const own=(d.gbars||[]).filter(b=>b['묶음 번호']===g['묶음 번호']).sort((p,q)=>(+p['순서']||0)-(+q['순서']||0)),cOf=k=>(GST.find(y=>y[0]===k)||['',''])[1],st=(own.length?own.map(b=>[+b['시작 월(1~36)']||0,+b['끝 월(1~36)']||0,cOf(b['단계']),b['단계'],String(b['이름']||'').trim()]):GST.map(([nm,c])=>[+g[nm+' 시작']||0,+g[nm+' 끝']||0,c,nm,String(g[nm+' 이름']||'').trim()])).filter(x=>x[0]&&x[1]>=x[0]),ss=st.map(x=>x[0]),ee=st.map(x=>x[1]);(GRP[k][sid]=GRP[k][sid]||[]).push({id:g['묶음 번호'],sub:sid,name:g['묶음 이름'],owner:g['맡을 곳']||'',st,s:ss.length?Math.min(...ss):(+g['시작 월(1~36)']||0),e:ee.length?Math.max(...ee):(+g['끝 월(1~36)']||0),n:cnt[g['묶음 번호']]||0})})}
const GPR={};
function gprogBuild(d){for(const k in GPR)delete GPR[k];const last={};(d.gprog||[]).forEach(o=>{const k=o['묶음 번호']+'|'+o['입력 단위'];if(!last[k]||String(o['분기'])>String(last[k]['분기']))last[k]=o});
 Object.values(last).forEach(o=>{const g=GPR[o['묶음 번호']]=GPR[o['묶음 번호']]||{u:{},v:{}};g.u[o['입력 단위']]=+o['진척 %']||0;g.v[o['입력 단위']]=+o['실적값']||0});
 const GM_={};(d.groups||[]).forEach(g=>GM_[g['묶음 번호']]=g);
 for(const id in GPR){const m=GM_[id]||{},v=Object.values(GPR[id].u);if(m['측정 방식']==='정량'&&+m['목표값']>0){const sum=Object.values(GPR[id].v).reduce((a,b)=>a+b,0);GPR[id].p=Math.min(100,Math.round(sum/+m['목표값']*100));GPR[id].q=sum+(m['단위']||'')+' / '+m['목표값']+(m['단위']||'')}else GPR[id].p=Math.round(v.reduce((a,b)=>a+b,0)/v.length)}
 if(typeof SUBMODE!=='undefined'&&SUBMODE&&typeof PROG_REAL!=='undefined'){const by={};Object.keys(GRP.c).forEach(sid=>GRP.c[sid].forEach(g=>{if(GPR[g.id])(by[sid]=by[sid]||[]).push(GPR[g.id].p)}));
  for(const sid in by){const a=by[sid];PROG_REAL[sid]={p:Math.round(a.reduce((x,y)=>x+y,0)/a.length),n:a.length,ok:a.filter(x=>x>=100).length,sum:0}}}}
function gmode(){return GMODE==='auto'?(Object.keys(GRP.c).length?'c':'s'):GMODE}
let DBD=null;
/* 문구 탭: data-tx="열쇠"가 붙은 자리의 글을 시트 글로 바꾼다. 굵게(<b>)·줄 바꿈(<br>)·작게(<small>)만 허용 */
const TXT={};
function txSafe(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/&lt;(\/?)(b|small)&gt;/g,'<$1$2>').replace(/&lt;br\s*\/?&gt;/g,'<br>')}
/* 작업본(SUBMODE)은 시트 문구 가운데 'B ' 로 시작하는 열쇠만 쓴다. 옛 문구가 새 화면을 덮지 않게 */
const TXK=key=>(typeof SUBMODE!=='undefined'&&SUBMODE?'B '+key:key);
function tx(key,fallback){const k=TXK(key);return TXT[k]!=null&&TXT[k]!==''?txSafe(TXT[k]):fallback}
function txp(key,fallback){const k=TXK(key);return TXT[k]!=null&&TXT[k]!==''?String(TXT[k]):fallback}
function dbText(d){(d.texts||[]).forEach(t=>{if(t['열쇠'])TXT[t['열쇠']]=t['글']});if(typeof PL!=='undefined'){const m={ok:'정상',warn:'주의',late:'지연',none:'입력 전',pre:'시작 전'};for(const k in m){const v=TXT[TXK('공통.진척 '+m[k])];if(v)PL[k]=v}}document.querySelectorAll('[data-tx]').forEach(el=>{const v=TXT[TXK(el.dataset.tx)];if(v!=null&&v!=='')el.innerHTML=txSafe(v)})}
/* 불러오는 정도: 1 연결(0~10%) → 2 받기(10~90%, 실제 받은 양 ÷ 지난번 크기) → 3 화면 그리기(90~100%) */
function dbProg(p){const el=document.getElementById('dbst');if(!el)return;p=Math.max(0,Math.min(100,p));el.className='dbst ld';el.style.setProperty('--p',p+'%');el.textContent='데이터 불러오는 중… '+Math.round(p)+'%'}
function dbLoad(fresh){dbSkel(true);let p=0;dbProg(0);const crawl=setInterval(()=>{p+=(10-p)*.12;dbProg(p)},150);
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),25000);let est=180000;try{est=+localStorage.getItem('dbSize')||est}catch(e){}
 return fetch(DB_URL+(fresh?'?fresh=1':''),{signal:ac.signal}).then(async r=>{clearInterval(crawl);
  if(!r.body||!r.body.getReader)return r.text();
  const cl=+r.headers.get('content-length');if(cl>0)est=cl;const rd=r.body.getReader(),parts=[];let got=0;
  for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;dbProg(10+Math.min(79,got/est*80))}
  try{localStorage.setItem('dbSize',String(got))}catch(e){}
  const buf=new Uint8Array(got);let o=0;parts.forEach(v=>{buf.set(v,o);o+=v.length});return new TextDecoder().decode(buf)})
 .finally(()=>{clearTimeout(tm);clearInterval(crawl)})
 .then(t=>{dbProg(92);return new Promise(res=>requestAnimationFrame(()=>setTimeout(()=>res(t),30)))})
 .then(t=>{const d=JSON.parse(t);if(!d||!d.ok)throw new Error(d&&d.error||'시트를 읽지 못함');dbApply(d);grpBuild(d);if(typeof progBuild==='function')progBuild(d);gprogBuild(d);dbText(d);DBD=d;dbProg(100);return d})}
/* 화면에서 올리기: 실행 방안·분기 진척을 '대기'로 쌓는다(팀장·PM 승인 뒤 화면에 나옴) */
function dbPost(data){return fetch(DB_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)}).then(r=>r.json())}
/* 팀장·PM 관리 페이지(구글 계정 로그인) */
const ADMIN_URL='https://script.google.com/macros/s/AKfycbzAhHmcmFazARddMcNylTsnwBJPOiDq9GKVdhH4DPd4BhOMq5OWt8dUg8UvzVts_WLO/exec?page=admin';
function dbStamp(d,ok){dbSkel(false);const el=document.getElementById('dbst');if(!el)return;el.style.removeProperty('--p');el.textContent=ok?`데이터 연결됨 · ${new Date(d.updated).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})} 기준`:'데이터를 읽지 못해 저장된 값으로 표시 중';el.className='dbst '+(ok?'on':'off')}

/* 시트를 읽는 동안: 실제 화면 배치는 그대로 두고 흐리게(뼈대처럼) 보여 준다 */
(function(){const st=document.createElement('style');st.textContent=
 '@property --p{syntax:"<length-percentage>";inherits:false;initial-value:0%}'+
 '.dbst.ld{background:linear-gradient(90deg,rgba(16,185,129,.9) var(--p),rgba(255,255,255,.16) var(--p));transition:--p .25s ease-out;font-variant-numeric:tabular-nums;min-width:12.5em}'+
 '.dbl header.top~*{filter:grayscale(1) blur(3.5px);pointer-events:none;user-select:none;animation:dbpu 1s ease-in-out infinite alternate}'+
 '@keyframes dbpu{from{opacity:.38}to{opacity:.62}}'+
 '@media (prefers-reduced-motion:reduce){.dbst.ld{transition:none}.dbl header.top~*{animation:none;opacity:.5}}';
 document.head.appendChild(st)})();
function dbSkel(on){const hd=document.querySelector('header.top');if(!hd)return;hd.parentNode.classList.toggle('dbl',!!on)}

const DRAFT={};
function subMode(d){for(const k in DRAFT)delete DRAFT[k];(d.bars||[]).forEach(b=>{const id=String(b['막대 번호']||''),m=id.match(/^(\d{2}-\d+)-/),s=+b['시작 월(1~36)'],e=+b['끝 월(1~36)'];if(m&&s>=1&&e>=s)(DRAFT[m[1]]=DRAFT[m[1]]||[]).push([s,e,b['막대 이름']||id,id])});const tk={},tn={};(d.tasks||[]).forEach(t=>{tk[t['과제 번호']]=t['짧은 이름']||t['전략 과제'];tn[t['과제 번호']]=t['전략 과제']});
 G.length=0;for(const k in BI)delete BI[k];for(const k in RS)delete RS[k];for(const k in BD)delete BD[k];
 (d.subs||[]).filter(x=>x['세부과제 번호']&&String(x['주관 부서']||'').includes('편집')).sort((a,b)=>String(a['세부과제 번호']).localeCompare(String(b['세부과제 번호']),undefined,{numeric:true})).forEach(x=>{
  const id=String(x['세부과제 번호']).trim(),g=String(x['과제 번호']||id.slice(0,2)),qs=+x['시작 분기(1~12)']||1,qe=+x['종료 분기(1~12)']||12,s=(qs-1)*3+1,e=Math.min(36,qe*3),nm=x['짧은 이름']||x['세부과제'];
  let gr=G.find(o=>o.g===g);if(!gr){gr={g,t:tk[g]||'',r:[]};G.push(gr)}
  gr.r.push([id+' '+nm,x['설명']||'',[id],[],[[s,e,'m',0,x['세부과제']||nm]]]);BI[id+' '+nm]=[id];
  BD[id]=[x['설명']||'—',x['주요 산출물·완료 기준']||'—','','',x['연결 KPI']||'—','과목팀','3개년 실행 일정']});
 G.sort((a,b)=>a.g.localeCompare(b.g))}
