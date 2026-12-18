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

/* 실행 과제(3층에서 정리): GRP.c = 확정, GRP.s = Claude 제안, GRP.g = GPT 제안. 세부 추진 과제 번호별 목록 */
const GST=[['기획','p'],['개발·제작','m'],['적용·오픈','a'],['검증·운영·정착','u']];
const GRP={c:{},s:{},g:{}};let GMODE='auto';
/* 제안 미리보기: 'Claude 제안' 또는 'GPT 제안'대로 실행 방안을 묶었다고 치고 1·2·3층을 모두 그린다. 층을 옮겨도 유지(세션), ?view=s|g|c 로도 바꿈 */
/* 보기 값은 '', 's'(Claude 제안), 'g'(GPT 제안), 'm'(통합안)만. 그 밖의 값은 '실행 과제'로 */
const PVN={s:'Claude 제안',g:'GPT 제안',m:'통합안'};const PV=(()=>{const ok=v=>v==='s'||v==='g'||v==='m'?v:'';try{const q=new URLSearchParams(location.search).get('view');if(q!==null){const v=ok(q);sessionStorage.setItem('rmView',v);return v}return ok(sessionStorage.getItem('rmView')||'')}catch(e){return ''}})();
function grpBuild(d){GRP.c={};GRP.s={};GRP.g={};GRP.m={};const cnt={};(d.pool||[]).forEach(x=>{['묶음','제안 묶음','GPT 제안 묶음','통합안 묶음'].forEach(k=>{const g=x[k];if(g)cnt[g]=(cnt[g]||0)+1})});
 (d.groups||[]).forEach(g=>{const k=g['구분']==='확정'?'c':g['구분']==='제안'?'s':g['구분']==='GPT 제안'?'g':g['구분']==='통합안'?'m':'';if(!k)return;const sid=String(g['세부 추진 과제 번호']||'').trim();const own=(d.gbars||[]).filter(b=>b['묶음 번호']===g['묶음 번호']).sort((p,q)=>(+p['순서']||0)-(+q['순서']||0)),cOf=k=>(GST.find(y=>y[0]===k)||['',''])[1],st=(own.length?own.map(b=>[+b['시작 월(1~36)']||0,+b['끝 월(1~36)']||0,cOf(b['단계']),b['단계'],String(b['이름']||'').trim()]):GST.map(([nm,c])=>[+g[nm+' 시작']||0,+g[nm+' 끝']||0,c,nm,String(g[nm+' 이름']||'').trim()])).filter(x=>x[0]&&x[1]>=x[0]),ss=st.map(x=>x[0]),ee=st.map(x=>x[1]);(GRP[k][sid]=GRP[k][sid]||[]).push({id:g['묶음 번호'],sub:sid,name:g['묶음 이름'],owner:g['맡을 곳']||'',out:String(g['산출물']||'').trim(),meas:g['측정 방식']||'단계',goal:g['목표값']||'',unit:g['단위']||'',st,s:ss.length?Math.min(...ss):(+g['시작 월(1~36)']||0),e:ee.length?Math.max(...ee):(+g['끝 월(1~36)']||0),n:cnt[g['묶음 번호']]||0})})
 /* 보기용 값: 원본 칸('묶음'·'단계')은 건드리지 않고 _g(지금 보기의 실행 과제 번호)·_st(단계)만 따로 둔다 */
 const VK=PV==='g'?'GPT 제안 묶음':PV==='s'?'제안 묶음':PV==='m'?'통합안 묶음':'묶음';[d.pool||[],d.items||[]].forEach(a=>a.forEach(x=>{x._g=String(x[VK]||'').trim();x._st=PV?'':(x['단계']||'')}));
 if(PV){GRP.real=GRP.c;GRP.c=GRP[PV]}}
const GPR={};
function gprogBuild(d){for(const k in GPR)delete GPR[k];const last={};(d.gprog||[]).forEach(o=>{const k=o['묶음 번호']+'|'+o['입력 단위'];if(!last[k]||String(o['분기'])>String(last[k]['분기']))last[k]=o});
 const GM_={};(d.groups||[]).forEach(g=>GM_[g['묶음 번호']]=g);
 /* 단계형은 지금 단계 수로 다시 셈(단계를 늘리거나 줄여도 %가 맞게), 과목팀 실행 과제는 지금 참여 중인 팀 값만 */
 const NS={};(d.gbars||[]).forEach(b=>{const k=b['묶음 번호'];NS[k]=(NS[k]||0)+1});const SK=['기획','개발·제작','적용·오픈','검증·운영·정착'],T6=['영어팀','수학팀','음악팀','체육팀','한문보건팀','정보실업팀'];
 const nSt=id=>{const g=GM_[id]||{};return NS[id]||SK.filter(k=>+g[k+' 시작']&&+g[k+' 끝']).length};
 const PT={},part=id=>{if(id in PT)return PT[id];const g=GM_[id];if(!g||g['맡을 곳']!=='과목팀')return PT[id]=null;const t=new Set(String(g['참여 팀']||'').split(/[,\s]+/).filter(x=>T6.includes(x)));(d.items||[]).forEach(o=>{if(String(o['묶음']||'').trim()===id&&T6.includes(o['과목·TFT']))t.add(o['과목·TFT'])});return PT[id]=t};
 Object.values(last).forEach(o=>{const id=o['묶음 번호'],un=o['입력 단위'],ps=part(id);if(ps&&!ps.has(un))return;const m=GM_[id]||{};let pc=+o['진척 %']||0;const sv=String(o['실적값']||'').trim();if(m['측정 방식']!=='정량'&&sv!==''&&!isNaN(+sv)){const N=nSt(id);if(N>0)pc=Math.min(100,Math.round(+sv/N*100))}
  const g=GPR[id]=GPR[id]||{u:{},v:{},vr:{}};g.u[un]=pc;g.v[un]=+o['실적값']||0;g.vr[un]=o['실적값']});
 for(const id in GPR){const m=GM_[id]||{},v=Object.values(GPR[id].u);if(m['측정 방식']==='정량'&&+m['목표값']>0){const sum=Object.values(GPR[id].v).reduce((a,b)=>a+b,0);GPR[id].p=Math.min(100,Math.round(sum/+m['목표값']*100));GPR[id].q=sum+(m['단위']||'')+' / '+m['목표값']+(m['단위']||'')}else GPR[id].p=Math.round(v.reduce((a,b)=>a+b,0)/v.length)}
 if(typeof SUBMODE!=='undefined'&&SUBMODE&&typeof PROG_REAL!=='undefined'){for(const k in PROG_REAL)delete PROG_REAL[k];if(PV)return;const by={};Object.keys(GRP.c).forEach(sid=>GRP.c[sid].forEach(g=>{if(GPR[g.id])(by[sid]=by[sid]||[]).push(GPR[g.id].p)}));
  for(const sid in by){const a=by[sid];PROG_REAL[sid]={p:Math.round(a.reduce((x,y)=>x+y,0)/a.length),n:a.length,m:(GRP.c[sid]||[]).length,ok:a.filter(x=>x>=100).length,sum:0}}}}
/* 진척 공통 계산(2026-12-17, Claude·GPT 합의): 실행 과제 = 입력된 값, 세부 = 입력된 확정 실행 과제 평균(입력 n/전체 m), 전략·전체 = 세부 평균. 미입력은 빼고, 제안 보기에선 모두 없음(—) */
function progSub(sid){const r=typeof PROG_REAL!=='undefined'&&PROG_REAL[sid];return{p:r?r.p:null,n:r?r.n:0,m:(GRP.c[sid]||[]).length}}
function progSubs(ids){const v=ids.map(progSub).filter(x=>x.p!=null);return{p:v.length?Math.round(v.reduce((a,b)=>a+b.p,0)/v.length):null,n:v.length,m:ids.length}}
/* 3층 '실행 과제 / 묶지 않고' 전환. 제안 보기는 오른쪽 아래 보기 바꾸개(PV)가 맡음 */
function gmode(){return GMODE==='n'?'n':'c'}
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
function dbstTxt(el,full,short){const f=el.querySelector('.sf');if(f){f.textContent=full;el.querySelector('.ss').textContent=short}else el.textContent=full}
function dbProg(p){const el=document.getElementById('dbst');if(!el)return;p=Math.max(0,Math.min(100,p));el.className='dbst ld';el.style.setProperty('--p',p+'%');dbstTxt(el,'데이터 불러오는 중… '+Math.round(p)+'%',Math.round(p)+'%');dbSkelProg(p)}

/* ?demo: 시트를 건드리지 않고 화면에서만 여러 경우를 섞은 미리보기 데이터(오늘 = 2027년 7월 15일로 가정) */
const DEMO=/[?&]demo\b/.test(location.search);
const NOW=()=>DEMO?new Date(2027,6,15,15,0):new Date();
/* ?demo(통합안) / ?demo=s(Claude 제안) / ?demo=g(GPT 제안): 그 제안을 팀장 회의에서 그대로 확정했다고 치고, 2027년 7월 15일까지 진척이 들어온 모습을 화면에서만 만듦 */
const DEMO_B=(()=>{const m=location.search.match(/[?&]demo(?:=([a-z]))?/);return m&&(m[1]==='g'||m[1]==='s')?m[1]:'m'})(),DEMO_Q=DEMO?(DEMO_B==='m'?'?demo':'?demo='+DEMO_B):'';
function demoAug(d){d=Object.assign({},d);
 const KIND={s:'제안',g:'GPT 제안',m:'통합안'}[DEMO_B],COL={s:'제안 묶음',g:'GPT 제안 묶음',m:'통합안 묶음'}[DEMO_B],T6=['영어팀','수학팀','음악팀','체육팀','한문보건팀','정보실업팀'];
 const hs=t=>{let h=2166136261;for(const c of String(t))h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)};
 const G=(d.groups||[]).slice(),B=(d.gbars||[]).slice(),P=[],src=G.filter(g=>g['구분']===KIND),NID=id=>'D'+id;
 const bars={};(d.gbars||[]).forEach(b=>{(bars[b['묶음 번호']]=bars[b['묶음 번호']]||[]).push(b)});
 src.forEach(g=>{const id=NID(g['묶음 번호']);G.push(Object.assign({},g,{'묶음 번호':id,'구분':'확정','메모':'미리보기: '+KIND+'을 확정했다고 가정'}));
  (bars[g['묶음 번호']]||[]).forEach(b=>B.push(Object.assign({},b,{'막대 번호':'D'+b['막대 번호'],'묶음 번호':id})))});
 /* 실행 방안을 제안대로 실행 과제에 묶음 */
 const map=A=>(A||[]).map(x=>{const k=String(x[COL]||'').trim();return k?Object.assign({},x,{'묶음':NID(k),'단계':''}):x});
 const IT=map(d.items),PO=map(d.pool);
 /* 진척: 오늘(7월 = 7번째 달) 기준. 실행 과제마다 정상·앞섬·늦음·미입력을 섞음 */
 const M=7,day=['2027-07-01 10:00','2027-07-03 14:20','2027-07-08 09:40','2027-07-10 16:00','2027-07-12 11:30','2027-07-13 15:10','2027-07-14 17:20','2027-07-15 09:05'];
 const teamsOf=id=>{const t=new Set();IT.forEach(x=>{if(x['묶음']===id&&T6.includes(x['과목·TFT']))t.add(x['과목·TFT'])});return [...t]};
 src.forEach(g=>{const id=NID(g['묶음 번호']),bs=(bars[g['묶음 번호']]||[]).slice().sort((a,b)=>(+a['순서']||0)-(+b['순서']||0)),N=bs.length;if(!N)return;
  const st=Math.min(...bs.map(b=>+b['시작 월(1~36)']||99));if(st>M)return;
  const exp=bs.filter(b=>(+b['끝 월(1~36)']||99)<M).length;
  const own=String(g['맡을 곳']||'').trim(),units=own==='과목팀'?teamsOf(id):own.split(/[,\s]+/).filter(Boolean);
  units.forEach(u=>{const r=hs(id+u)%20;if(r<3)return;let n=r<6?Math.max(0,exp-1):r<8?Math.min(N,exp+1):exp;if(r>=6&&r<8&&n===exp&&N>exp)n=exp+1;
   const quant=g['측정 방식']==='정량'&&+g['목표값']>0,goal=+g['목표값']||0;
   const val=quant?String(Math.round(goal*Math.min(1,(n+.5)/N))):String(n),pct=quant?Math.round(+val/goal*100):Math.round(n/N*100);
   if(n>0&&hs(u+id)%3===0)P.push({'진척 번호':'DQ'+P.length,'묶음 번호':id,'입력 단위':u,'분기':'2027-2Q','진척 %':quant?Math.round(pct/2):Math.round((n-1)/N*100),'실적값':quant?String(Math.round(+val/2)):String(n-1),'입력 일시':'2027-06-2'+(hs(id)%8+1)+' 10:00'});
   P.push({'진척 번호':'DQ'+P.length,'묶음 번호':id,'입력 단위':u,'분기':'2027-3Q','진척 %':pct,'실적값':val,'입력 일시':day[hs(u+id+'d')%day.length]})})});
 /* 승인 대기는 숫자만(실행 방안 수 415에는 넣지 않음) */
 d.items=IT;d.pool=PO;d.groups=G;d.gbars=B;d.gprog=P;d.pending=Object.assign({},d.pending||{},{'정보실업팀':1,'TF2':1,'수학팀':1});return d}
(function(){if(!DEMO)return;const go=()=>{if(document.getElementById('demob'))return;const b=document.createElement('div');b.id='demob';b.setAttribute('role','note');
 b.innerHTML='<b>미리보기 데이터</b> '+PVN[DEMO_B]+'을 그대로 확정했다고 치고 만든 예시 진척이에요 · 오늘을 2027년 7월 15일로 가정 <a href="'+location.pathname+'">진짜 화면 →</a>';document.body.appendChild(b);
 const st=document.createElement('style');st.textContent='#demob{position:fixed;left:50%;top:0;transform:translateX(-50%);z-index:60;display:flex;gap:10px;align-items:center;background:#fde047;color:#422006;font-size:13px;padding:5px 14px;border-radius:0 0 10px 10px;box-shadow:0 4px 12px rgba(0,0,0,.18);white-space:nowrap}#demob a{color:#422006;font-weight:700}';document.head.appendChild(st)};
 if(document.body)go();else document.addEventListener('DOMContentLoaded',go)})();
/* 데이터 받기: 줄인 형식(?fmt=c)으로 받고, 지난번 받은 것을 이 브라우저에 기억해 두었다가 먼저 보여 줌.
   새로 받은 내용이 다르면 같은 화면 그리기를 한 번 더 함 */
const DB_KEY='rmDB2';
function dbUnpack(d){if(!d||typeof d!=='object')return d;for(const k in d){const v=d[k];if(v&&typeof v==='object'&&Array.isArray(v._c)&&Array.isArray(v._r))d[k]=v._r.map(r=>{const o={};v._c.forEach((c,i)=>{o[c]=r[i]==null?'':r[i]});return o})}
 if(Array.isArray(d.pool_ids)){const by={};(d.items||[]).forEach(o=>by[o['항목 번호']]=o);d.pool=d.pool_ids.map(id=>by[id]).filter(Boolean).concat(d.pool_extra||[]);delete d.pool_ids;delete d.pool_extra}return d}
/* 통합안: Claude·GPT 두 제안을 토론으로 합친 안(2026-12-18). 시트에 아직 없어서 화면에서 만듦.
   [실행 과제 번호, 막대·산출물을 빌려 올 원래 실행 과제, 맡을 곳, 이름, 실행 방안 번호들] */
const MERGED=[["M01-1-1","S01-1-1","TF2","과목 공통 매핑표로 성취기준 반영 점검 방식 통일","R004,R005,R027,R031,R034"],["M01-1-2","S01-1-3","TF2","교육과정 분석·소재 찾기용 AI 도구 개발","R001,R029,R032,R033"],["M01-1-3","S01-1-6","TF1","체재·원고 단계마다 현장 교사 의견 수렴","R003,R019,R020,R024"],["M01-1-4","G01-1-3","TF5","원고 단계별 AI 검수로 성취기준 누락 방지","R013,R018,R022,R025,R028,R030"],["M01-1-5","G01-1-4","과목팀","교육과정을 반영한 체재·단원 구성과 원고 개발","R002,R006,R012,R015,R016,R023"],["M01-1-6","S01-1-5","과목팀","자사 교과서 2종의 콘셉트 차별화","R007,R011,R014,R017,R026"],["M01-1-7","S01-1-7","과목팀","난이도 지수로 수준별 수업·평가 자료 구성","R008,R009,R010,R021"],["M01-2-1","G01-2-1","TF5","편집·디자인 품질 기준을 전 과목 공통으로 통일","R040,R051,R054"],["M01-2-2","G01-2-2","TF5","객관적 지표로 학년별 난이도·학습량 관리","R039,R043,R044,R045,R046,R047,R048,R049,R058"],["M01-2-3","G01-2-3","TF2","오탈자·표기·성취기준을 잡는 AI 검수 도구 개발","R041,R050,R055,R057,R059"],["M01-2-4","G01-2-4","과목팀","현장 의견(VOC)으로 현 교과서 품질 개선","R035,R036,R038,R052,R053,R056"],["M01-2-5","G01-2-5","과목팀","교과서·지도서·전자책 내용 일치 관리","R037,R042"],["M01-3-1","S01-3-2","TF1","전문 검토위원·자문단 위촉과 단계별 검토 운영","R065,R069,R072,R079"],["M01-3-2","S01-3-1","TF5","현장 의견 반영 여부를 기록하는 검증 절차 마련","R062,R063,R073,R074,R075"],["M01-3-3","S01-3-3","과목팀","샘플 원고·활동을 현장 교사와 검증하고 수정","R060,R061,R064,R066,R068,R070,R081"],["M01-3-4","S01-3-5","TF1","설문과 Y클라우드 이용 데이터로 교사 선호 분석","R067,R071,R076"],["M01-3-5","S01-3-6","TF2","AI로 경쟁사 교과서·최신 소재 조사","R077,R078,R080"],["M02-1-1","G02-1-1","TF1","3개월마다 교사 만족도 조사 후 개발에 반영","R082,R087,R091,R097,R099,R100,R101,R108"],["M02-1-2","G02-1-2","TF1","거점학교 방문으로 교사 업무 흐름 파악","R084,R088,R092,R095,R098,R104"],["M02-1-3","G02-1-3","과목팀","교사 유형·학기 시기에 맞춘 수업 자료 개발","R086,R090,R093,R096,R102,R107"],["M02-1-4","G02-1-4","TF1","교사 의견으로 고친 결과를 교사에게 알림","R083,R085,R089,R094,R103,R106"],["M02-1-5","G02-1-5","TF2","자료 다운로드·이용 데이터로 교사 요구 분석","R105"],["M02-2-1","S02-2-1","TF1","중점관리학교 교사를 검토위원·저자 후보로 확보","R111,R113,R114,R116,R117,R123"],["M02-2-2","S02-2-2","과목팀","지역·학교 수준별 특화 자료 개발","R112,R115,R118,R119,R121"],["M02-2-3","S02-2-3","과목팀","중점관리학교 교사와 수업 자료 공동 개발·시범 적용","R109,R110,R120,R122,R124,R125,R126"],["M02-3-1","G02-3-1","TF2","교과서부터 평가·기록까지 한 흐름으로 만드는 개발 틀 마련","R127,R132,R136,R140,R141,R143,R144,R150"],["M02-3-2","G02-3-2","과목팀","수준별 활동·복습 수업 자료 세트 개발","R131,R133,R137,R149,R152"],["M02-3-3","G02-3-3","과목팀","평가 계획·루브릭·세특 예시 자료 세트 개발","R128,R129,R134,R138,R145,R147,R148"],["M02-3-4","G02-3-4","TF2","루브릭·세특 문구를 만드는 AI 공통 도구 개발","R146"],["M02-3-5","G02-3-5","과목팀","자사 AI 도구 수업 활용 안내 자료 개발","R135,R139,R153"],["M02-3-6","G02-3-6","TF1","통합 수업 자료를 시범 수업으로 검증","R130,R142,R151"],["M03-1-1","S03-1-1","TF1","우수 교사·인플루언서를 찾아 저자·검토위원 인력풀 구축","R155,R157,R161,R165,R167,R168,R169,R171"],["M03-1-2","S03-1-2","과목팀","영업력을 고려한 과목별 대표 저자·집필진 구성","R154,R158,R159,R162,R163,R172,R174"],["M03-1-3","S03-1-3","TF4","집필·영업 역할에 따른 인세·러닝개런티 제도 설계","R156,R160,R164,R170"],["M03-1-4","S03-1-4","과목팀","저자별 집필 공동체 구성과 검토 운영","R166,R173"],["M03-2-1","S03-2-1","TF6","과목별 학회·연구회 지원으로 교사 접점 확대","R175,R176,R177,R180,R186,R190,R193,R194"],["M03-2-2","S03-2-2","TF1","과목별 교사 연수(원격·지역) 확대","R187,R188,R189,R191,R192"],["M03-2-3","S03-2-3","TF1","채택교 교사 자문단 발족과 거점 네트워크 형성","R179,R182,R183"],["M03-2-4","S03-2-4","TF1","카카오톡·메일링·커뮤니티로 교사와 상시 소통","R178,R181,R184,R185"],["M03-3-1","S03-3-1","TF3","교대·사범대 MOU로 예비 교사와 접점 확보","R195,R203,R204,R206"],["M03-3-2","G03-3-2","TF3","예비·신규 교사 멘토링과 수업 코칭","R196,R199,R202,R205,R208,R210"],["M03-3-3","S03-3-3","과목팀","신규 교사용 수업·학교생활 안내 키트 제작","R197,R207,R212"],["M03-3-4","G03-3-4","TF1","지역 거점 교사 연구모임·연수 운영","R198,R200,R201,R209,R211"],["M04-1-1","G04-1-1","과목팀","저자·검토위원과 교사 커뮤니티용 자료 공동 제작","R213,R214,R215,R217,R219"],["M04-1-2","G04-1-2","과목팀","과목별 대표 자료를 교사 커뮤니티에 정기 게시","R216,R218,R220,R221,R222"],["M04-1-3","S04-1-3","과목팀","신규 자료 홍보물(브로슈어·카드뉴스·숏폼) 제작","R223,R224"],["M04-2-1","S04-2-1","과목팀","교과서 활용 수업 사례를 SNS 콘텐츠 소재로 제공","R225,R226,R227,R228"],["M04-2-2","S04-2-2","과목팀","수업 사례 영상·숏폼 제작","R229,R230,R231"],["M04-2-3","S04-2-3","과목팀","신규 자료·시기별 소식을 카드뉴스·문자로 안내","R232,R233"],["M04-3-1","S04-3-1","과목팀","우수 수업 사례를 원고·사례집으로 제작","R234,R235,R237"],["M04-3-2","S04-3-2","TF6","수업대회·공모전으로 우수 수업 사례 발굴","R236,R238,R239"],["M05-1-1","S05-1-1","과목팀","과목별 강점을 세일즈 포인트로 정리해 영업부 제공","R240,R241,R242,R243,R245"],["M05-1-2","S05-1-2","TF1","월간 채택 전략 회의로 중점학교 공략 방안 결정","R244,R246"],["M05-1-3","S05-1-3","TF1","검토진·저자 지인 학교 중심으로 채택 기반 마련","R247,R248"],["M05-2-1","S05-2-1","TF1","사전 시장조사로 공략할 학교·핵심 교사 선정","R249,R250,R252,R253"],["M05-2-2","S05-2-2","과목팀","신규 학교 공략용 맞춤 자료 제공","R251,R254"],["M05-3-1","S05-3-1","과목팀","학년군 간 내용 연계를 강화해 연계 채택 유도","R255,R256,R257,R258,R259"],["M05-3-2","S05-3-2","TF1","채택교에 맞춤 자료 정기 제공·24시간 안에 1차 응답","R260,R261,R262"],["M05-4-1","S05-4-1","TF4","저자 발굴·계약·인세·집필 운영 절차 마련","R263,R264,R266,R267"],["M05-4-2","S05-4-2","TF1","지역 영향력 있는 영업 저자·강사 발굴","R265,R268"],["M05-4-3","S05-4-3","과목팀","저자의 교육청 연수·학습 공동체 활동 지원","R269,R270,R271"],["M05-5-1","S05-5-1","과목팀","교사 네트워크에 검토 과제·접점 자료 제공","R272,R275,R276"],["M05-5-2","S05-5-2","TF1","자문단·검토위원회 운영으로 채택 전환 관리","R273,R274"],["M05-6-1","S05-6-1","과목팀","교과서와 연계한 학년별 참고서 라인업 개발","R277,R278,R280,R281"],["M05-6-2","S05-6-2","과목팀","교과서·참고서 묶음 채택 전략 수립","R279"],["M06-1-1","G06-1-1","TF2","학교·교사·저자 정보를 CRM에 연계하고 안내 메일 자동화","R282,R283,R284,R285,R286,R287"],["M06-1-2","G06-1-3","TF1","CRM에 쌓인 학교·교사 접점의 운영 규칙 마련","R288"],["M06-2-1","S06-2-1","과목팀","과목별 경쟁 교과서 분석으로 자사 차별점 정리","R289,R290,R291,R292,R294"],["M06-2-2","S06-2-2","TF1","학교별 채택 가능성(상·중·하) 매월 갱신","R293"],["M06-3-1","S06-3-1","과목팀","과목별 영업 자료와 세일즈 포인트 개발","R295,R296,R297,R298"],["M06-3-2","S06-3-2","TF1","교사 요구를 코드로 분류해 영업 자료·제품 개선에 활용","R299"],["M06-4-1","S06-4-1","TF1","과목별 VOC를 분석해 개선 과제 도출","R300,R301,R302,R303,R304"],["M06-4-2","S06-4-2","TF2","고객 문의·제안을 AI로 분석해 개발에 반영","R305"],["M06-4-3","S06-4-3","과목팀","고객 문의·불만 신속 응대","R306,R307"],["M07-1-1","S07-1-1","과목팀","자주 찾는 핵심 자료 선정과 정기 콘텐츠 구성","R308,R309,R310,R311,R312"],["M07-1-2","S07-1-2","과목팀","시기별 특화 콘텐츠 정기 업로드","R313,R315,R316"],["M07-1-3","S07-1-3","TF2","다운로드 상·하위 자료를 분석해 개선","R314"],["M07-2-1","S07-2-1","TF1","교사 심층 조사로 과목별 AI 지원이 필요한 곳 발굴","R317,R318,R321,R322"],["M07-2-2","S07-2-2","TF2","과목 특화 디지털·AI 서비스 시범 개발","R319,R320"],["M07-2-3","S07-2-3","과목팀","과목별 자료 안내도 제작과 교사 요청 자료 우선 등록","R323,R324,R325"],["M07-3-1","S07-3-1","TF2","자료 분류·이름 규칙을 통일해 Y클라우드 검색 개선","R326,R327,R329,R330,R331,R333"],["M07-3-2","S07-3-2","TF2","신규 자료 안내·추천 화면 개선","R328,R332"],["M07-3-3","S07-3-3","과목팀","자료 파일 용량·형식을 줄여 Y클라우드 속도 개선","R334,R335"],["M08-1-1","S08-1-1","과목팀","수업·평가 흐름에 맞춘 자료 구성 기준 마련","R336,R337,R338,R339,R340"],["M08-1-2","S08-1-2","TF2","잘 안 쓰이는 자료의 원인을 찾아 다음 개발에 반영","R341"],["M08-2-1","S08-2-1","TF5","VOC의 오류·수업 영향을 판정해 수정 우선순위 결정","R342,R343,R344,R345,R346"],["M08-2-2","S08-2-2","TF4","고객 문의 접수부터 처리 완료까지 공통 절차 마련","R347,R348"],["M08-2-3","S08-2-3","과목팀","고객 문의·불만 처리와 회신","R349,R350"],["M08-3-1","S08-3-1","과목팀","학기·시기별 안내 주제와 연결 콘텐츠 선정","R351,R352,R353,R354,R356,R357"],["M08-3-2","S08-3-2","TF2","안내 메일 등 접점별 이용 전환 효과 분석","R355"],["M09-1-1","S09-1-1","TF1","채택 교사 조사로 처음 쓸 때 불편한 점 개선","R358,R359,R360,R361"],["M09-1-2","S09-1-2","TF1","채택 후 30일·90일·학기 말 점검과 거점학교 사후 관리","R362,R363"],["M09-1-3","S09-1-3","과목팀","연간 계획에 따라 수업 지원 자료 상시 업데이트","R364,R365,R366,R367,R368"],["M09-2-1","S09-2-1","TF1","추천·비추천 이유 조사로 이탈 위험 교사 관리","R369,R370,R371,R372,R373,R374"],["M09-2-2","S09-2-2","과목팀","만족도 조사 결과로 수업 지원 자료 업데이트","R375,R376"],["M10-1-1","S10-1-1","TF2","AI가 필요한 수업·평가 상황과 검수 기준 발굴","R377,R378,R379,R380,R381"],["M10-1-2","S10-1-2","TF1","현장 교사의 AI 서비스 수요 조사","R382"],["M10-2-1","S10-2-1","TF2","되풀이하는 편집 일에 AI를 적용해 실제 원고로 효과 확인","R383,R385,R387,R390,R392,R394,R397,R398,R401"],["M10-2-2","S10-2-2","TF4","AI로 줄어든 시간·비용 측정","R384,R386,R388,R395"],["M10-2-3","S10-2-3","TF5","AI 제작·검수 기준과 AI 적용 제외 영역 마련","R389,R391,R393,R396,R400,R403"],["M10-2-4","S10-2-4","TF2","AI로 간단한 삽화·영상 시범 제작","R399,R402"],["M10-5-1","S10-5-1","TF2","교과 콘텐츠 구조화·검수 업무 표준 마련","R404,R406,R408,R410,R412"],["M10-5-2","S10-5-2","TF4","편집 실무 AI 활용 사례 공유와 교육","R405,R407,R409,R411,R413,R415"],["M10-5-3","S10-5-3","TF2","채택·이용 데이터를 AI로 분석해 교과 기획에 활용","R414"]];
/* 데모 중에는 1·2·3층·설명서로 가는 링크에도 데모 표시를 이어 붙임(층 탭, 전략 바로가기 등) */
if(DEMO)document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href'),m=h.match(/^((?:index|roadmap|teams|guide)\.html)(#.*)?$/);if(m)a.setAttribute('href',m[1]+DEMO_Q+(m[2]||''))},true);
function mergeAug(d){if((d.groups||[]).some(g=>g['구분']==='통합안'))return d;d=Object.assign({},d);
 const G=(d.groups||[]).slice(),B=(d.gbars||[]).slice(),byId={},bars={},it={};G.forEach(g=>byId[g['묶음 번호']]=g);(d.gbars||[]).forEach(b=>{(bars[b['묶음 번호']]=bars[b['묶음 번호']]||[]).push(b)});
 MERGED.forEach(([id,src,own,nm,its])=>{const g=byId[src];if(!g)return;G.push(Object.assign({},g,{'묶음 번호':id,'구분':'통합안','묶음 이름':nm,'맡을 곳':own,'메모':'통합안(Claude·GPT 합의)'}));
  (bars[src]||[]).forEach(b=>B.push(Object.assign({},b,{'막대 번호':id+'-'+b['순서'],'묶음 번호':id})));its.split(',').forEach(r=>it[r]=id)});
 const map=A=>(A||[]).map(x=>it[x['항목 번호']]?Object.assign({},x,{'통합안 묶음':it[x['항목 번호']]}):x);d.items=map(d.items);d.pool=map(d.pool);d.groups=G;d.gbars=B;return d}
function dbProc(t){let d=dbUnpack(JSON.parse(t));if(d&&d.ok)d=mergeAug(d);if(DEMO&&d&&d.ok)d=demoAug(d);if(!d||!d.ok)throw new Error(d&&d.error||'시트를 읽지 못함');dbApply(d);grpBuild(d);if(typeof progBuild==='function')progBuild(d);gprogBuild(d);dbText(d);DBD=d;return d}
function dbFetch(fresh,quiet){let p=0;if(!quiet)dbProg(0);const crawl=quiet?0:setInterval(()=>{p+=(10-p)*.12;dbProg(p)},150);
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),25000);let est=120000;try{est=+localStorage.getItem('dbSize2')||est}catch(e){}
 return fetch(DB_URL+'?fmt=c'+(fresh?'&fresh=1':''),{signal:ac.signal}).then(async r=>{clearInterval(crawl);
  if(quiet||!r.body||!r.body.getReader)return r.text();
  const cl=+r.headers.get('content-length');if(cl>0)est=cl;const rd=r.body.getReader(),parts=[];let got=0;
  for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;dbProg(10+Math.min(79,got/est*80))}
  try{localStorage.setItem('dbSize2',String(got))}catch(e){}
  const buf=new Uint8Array(got);let o=0;parts.forEach(v=>{buf.set(v,o);o+=v.length});return new TextDecoder().decode(buf)})
 .finally(()=>{clearTimeout(tm);clearInterval(crawl)})}
function dbKeep(t){try{const d=JSON.parse(t);if(d&&d.ok)localStorage.setItem(DB_KEY,t)}catch(e){try{localStorage.removeItem(DB_KEY)}catch(_){}}}
function dbLoad(fresh){let cached=null;if(!fresh){try{cached=localStorage.getItem(DB_KEY)}catch(e){}}
 const tag=e=>{const x=e instanceof Error?e:new Error(String(e));x.__load=1;throw x};
 if(cached){let first;try{first=dbProc(cached)}catch(e){cached=null;try{localStorage.removeItem(DB_KEY)}catch(_){}}
  if(cached){dbSkel(false);
   /* 먼저 기억해 둔 것으로 그리고, 뒤에서 새로 받아 다르면 한 번 더 그림 */
   return {then(H,R){const p=Promise.resolve(first).then(H,R);
    dbFetch(false,true).then(t=>{if(t===cached)return;dbKeep(t);const d=dbProc(t);try{H(d)}catch(e){dbFail(e)}}).catch(e=>console.warn('[로드맵] 새 데이터 받기 실패, 기억해 둔 것으로 보여 줌',e));
    return p}}}}
 dbSkel(true);
 return dbFetch(fresh,false)
 .then(t=>{dbProg(92);return new Promise(res=>requestAnimationFrame(()=>setTimeout(()=>res(t),document.querySelector('.dbsk .skgb')?400:30)))})
 .then(t=>{const d=dbProc(t);dbKeep(t);dbProg(100);dbSkel(false);return d}).catch(tag)}
/* 오류를 삼키지 않음: 시트를 못 읽으면 안내판, 화면을 그리다 멈추면 빨간 알림(한 번) */
function dbErr(e,where){console.error('[로드맵] '+(where||'화면'),e);if(window.__dbe)return;window.__dbe=1;const n=document.createElement('div');n.className='dberr';n.setAttribute('role','alert');n.innerHTML='<b>화면 일부를 그리지 못했어요.</b> 새로 고침해 보고, 그래도 같으면 정보실업팀 이재직 과장에게 알려 주세요.<button type="button" aria-label="닫기">×</button>';n.querySelector('button').onclick=()=>n.remove();document.body.appendChild(n)}
function dbFail(e){if(e&&e.__load){dbStamp(null,false);return}dbErr(e,'화면 그리기')}
/* 화면에서 올리기: 실행 방안·분기 진척을 '대기'로 쌓는다(팀장·PM 승인 뒤 화면에 나옴) */
function dbPost(data){return fetch(DB_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)}).then(r=>r.json())}
/* 팀장·PM 관리 페이지(구글 계정 로그인) */
const ADMIN_URL='https://script.google.com/macros/s/AKfycbzAhHmcmFazARddMcNylTsnwBJPOiDq9GKVdhH4DPd4BhOMq5OWt8dUg8UvzVts_WLO/exec?page=admin';
function dbStamp(d,ok){dbSkel(false);
 /* 시트를 못 읽으면 예전 초안(data.js)을 진짜처럼 보이지 않게 비우고 안내만 */
 if(!ok&&typeof SUBMODE!=='undefined'&&SUBMODE){if(!document.getElementById('dbfs')){const st=document.createElement('style');st.id='dbfs';st.textContent='.dbfail{margin:24px auto;max-width:560px;padding:22px 24px;border-radius:14px;border:1.5px dashed #f59e0b;background:light-dark(#fffbeb,#2a210b);color:light-dark(#78350f,#fde68a);font-weight:700;font-size:16px;text-align:center;line-height:1.6}.dbfail small{display:block;font-weight:500;font-size:13.5px;margin-top:4px}';document.head.appendChild(st)}
  ['g','out','grid','tasks','gl'].forEach(id=>{const e=document.getElementById(id);if(e)e.innerHTML='<div class="dbfail">구글 시트를 읽지 못했어요. 잠시 뒤 새로 고침해 주세요.<small>예전 초안 데이터는 보여 주지 않아요.</small></div>'})}if(window.wcFill)try{wcFill()}catch(e){dbErr(e,'2층 맡은 곳')}if(window.tcFill)try{tcFill()}catch(e){dbErr(e,'2층 전략 띠')}try{hxFill(ok?d:null)}catch(e){dbErr(e,'머리 계기판')}if(window.gnbToc)setTimeout(gnbToc,0);if(!window.__mv){window.__mv=1;requestAnimationFrame(dbMotion)}const el=document.getElementById('dbst');if(!el)return;el.style.removeProperty('--p');dbstTxt(el,ok?(()=>{const t=new Date(d.updated),z=n=>String(n).padStart(2,'0');return `데이터 연결됨 · ${t.getMonth()+1}/${t.getDate()} ${z(t.getHours())}:${z(t.getMinutes())} 기준`})():'데이터를 읽지 못했어요 · 새로 고침해 주세요',ok?'':'!');el.title=ok?'':'구글 시트를 읽지 못해 저장된 값으로 보여 주고 있어요';el.className='dbst '+(ok?'on':'off')}

/* 시트를 읽는 동안: 실제 화면 배치는 그대로 두고 흐리게(뼈대처럼) 보여 준다 */
(function(){/* 스타일은 site.css로 옮김 */})();
/* 불러오는 동안: 1·3층은 받은 뒤 모양대로 회색 뼈대, 2층은 일정표가 그려지는 모습 */
function dbSkelHTML(){const sk=(w,h,x='')=>`<div class="sk" style="width:${w};height:${h}px;${x}"></div>`;
 if(document.getElementById('g')){const B=[[0,1,16,'#cbd5e1'],[1,4,30,'#7dd3fc'],[2,11,24,'#fdba74'],[3,1,40,'#a5b4fc'],[4,13,48,'#7dd3fc'],[5,30,36,'#a5b4fc'],[6,4,20,'#cbd5e1'],[7,25,44,'#fdba74'],[8,9,52,'#7dd3fc'],[9,37,30,'#a5b4fc']];
  const SF=[16,15,12,8,14,11,9,7,5,11];
  return `<div class="skr" style="gap:4px;margin-bottom:6px">${SF.map(f=>`<div class="sk" style="flex:${f} 1 0;height:52px"></div>`).join('')}</div><div class="skr" style="margin-bottom:16px">${sk('280px',12)}</div><div class="skgt"><div class="skyr"><span></span><span>2027</span><span>2028</span><span>2029</span></div><div class="skbd"><div style="padding:14px 12px;display:flex;flex-direction:column;gap:18px">${Array(10).fill(sk('85%',22)).join('')}</div><div class="skgd">${B.map(([r,l,w,c])=>`<div class="skgb" data-w="${w}" style="top:${14+r*40}px;left:${l*100/72}%;background:${c}"></div>`).join('')}</div></div></div>`}
 const box=(inner,x='')=>`<div class="skbx" style="${x}">${inner}</div>`,col=(...a)=>`<div style="display:flex;flex-direction:column;gap:8px;flex:1;min-width:0">${a.join('')}</div>`;
 /* 1층: 주관 부서 띠 → 전략 카드(머리 + 표) */
 if(document.getElementById('grid'))return `<div class="skr">${sk('220px',14)}</div><div class="skr">${sk('100%',34)}</div><div class="skr" style="margin-bottom:18px">${sk('180px',12)}</div>${Array(3).fill(box(`<div class="skr">${col(sk('38%',24),sk('26%',12))}${sk('48px',22,'border-radius:999px')}</div><div class="skr" style="margin-bottom:14px">${sk('55%',22)}</div>${Array(4).fill(`<div class="skr" style="margin-bottom:8px">${sk('100%',28)}</div>`).join('')}`)).join('')}`;
 /* 3층: 제목 판(숫자 상자 + 계기판) → 도구 줄 → 전략 제목 → 세부 카드 */
 if(document.getElementById('out'))return box(`<div class="skr" style="align-items:flex-start">${col(sk('300px',26),sk('360px',14))}${sk('170px',52)}</div><div class="skr" style="margin:6px 0 0">${sk('96px',96)}${sk('136px',96)}</div>`)+`<div class="skr" style="justify-content:space-between;margin:18px 0 14px">${sk('190px',22)}${sk('420px',28,'border-radius:999px')}</div><div class="skr" style="margin-bottom:14px">${sk('260px',22)}</div>${Array(4).fill(box(`<div class="skr" style="align-items:center">${sk('42%',20)}<div style="flex:1"></div>${sk('200px',10,'border-radius:99px')}${sk('170px',28,'border-radius:999px')}</div><div class="skr">${sk('64%',14)}</div><div class="skr" style="margin:0">${sk('40%',12)}<div style="flex:1"></div>${sk('26%',12)}</div>`)).join('')}`;
 return sk('100%',300)}
function dbSkel(on){const hd=document.querySelector('header.top');if(!hd)return;let el=hd.parentNode.querySelector('.dbsk');
 if(!on&&el&&hd.parentNode.classList.contains('dbl')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){/* Crossfade: 뼈대는 제자리에서 사라지고 내용은 스르륵 나타남 */
  const par=hd.parentNode,pr=par.getBoundingClientRect(),r=el.getBoundingClientRect();if(getComputedStyle(par).position==='static')par.style.position='relative';
  const gh=el.cloneNode(true);gh.style.cssText=`display:block;top:${r.top-pr.top}px;left:${r.left-pr.left}px;width:${r.width}px;margin:0;opacity:1`;gh.classList.add('out');par.appendChild(gh);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{gh.style.opacity=0}));setTimeout(()=>gh.remove(),600);
  par.classList.add('mvin');window.__mvT=performance.now();setTimeout(()=>par.classList.remove('mvin'),600)}
 if(on&&!el){el=document.createElement('div');el.className='dbsk';el.setAttribute('aria-hidden','true');el.innerHTML=dbSkelHTML();hd.insertAdjacentElement('afterend',el)}
 hd.parentNode.classList.toggle('dbl',!!on)}

/* 헤드 계기판 숫자 + '금주 진척 상황' 현황판(한 줄씩 위로 넘어감) */
function hxFill(d){const gk=document.getElementById('gk2'),sl=document.getElementById('bslot');if(!gk&&!sl)return;
 const pg=location.pathname.split('/').pop()||'index.html',now=NOW(),mi=(now.getFullYear()-2027)*12+now.getMonth()+1;
 const C=[];if(typeof GRP!=='undefined')Object.values(GRP.c||{}).forEach(a=>a.forEach(g=>C.push(g)));
 const AP=progSubs(Object.keys(GRP.c||{})),avg=AP.p==null?'—':AP.p+'%';
 const late=PV?null:C.filter(g=>{if(!g.s||!g.e||mi<g.s)return false;const ex=mi>g.e?100:Math.round((mi-g.s+.5)/(g.e-g.s+1)*100),p=typeof GPR!=='undefined'&&GPR[g.id]?GPR[g.id].p:0;return ex-p>=20}).length;
 const VL=PV?PVN[PV]+' 실행 과제':'실행 과제';
 const pend=d&&d.pending?Object.values(d.pending).reduce((a,b)=>a+(+b||0),0):null;
 const sumOf=re=>{const e=[...document.querySelectorAll('#sum>*')].find(x=>re.test(x.textContent));const b=e&&e.querySelector('b');return b?b.textContent.trim():'—'};
 const T=(v,l,c='')=>`<div><b class="${c}">${v==null?'—':v}</b><span>${l}</span></div>`;
 if(gk){let h='';
  if(pg==='index.html')h=T(avg,'진척률')+T(sumOf(/세부 추진 과제 전체/),'세부 추진 과제')+T(sumOf(/^\s*\d+\s*편집 주관/),'편집 주관');
  else if(pg==='roadmap.html')h=T(d?C.length:null,VL)+T(avg,'진척률')+T(d&&late!=null?late:null,'늦어지는 일정',late>0?'wa':'');
  else if(pg==='teams.html')h=T(d?(d.items||[]).length:null,'실행 방안')+T(d?C.length:null,VL)+T(pend,'승인 대기',pend>0?'wa':'');
  gk.innerHTML=h}
 if(!sl||!d)return;
 const dt=v=>{const m=String(v||'').match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})(?:\D+(\d{1,2}):(\d{2}))?/);return m?new Date(+m[1],+m[2]-1,+m[3],+(m[4]||0),+(m[5]||0)):null};
 const GN={};(d.groups||[]).forEach(g=>GN[g['묶음 번호']]=g['묶음 이름']||g['묶음 번호']);
 const R=(d.gprog||[]).map(o=>({o,t:dt(o['입력 일시']),k:o['묶음 번호']+'|'+o['입력 단위'],p:+o['진척 %']||0})).filter(x=>x.t).sort((a,b)=>a.t-b.t);
 const wk=now-7*864e5,L=[];R.forEach((x,i)=>{if(x.t<wk)return;let prev=0;for(let j=i-1;j>=0;j--)if(R[j].k===x.k){prev=R[j].p;break}if(x.p<=prev&&x.p<100)return;L.push({ok:x.p>=100,a:prev,b:x.p,n:GN[x.o['묶음 번호']]||x.o['묶음 번호'],w:x.o['입력 단위']||'',t:x.t})});
 L.sort((a,b)=>b.t-a.t);
 const es=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const one=x=>x.ok?`<div class="it"><span class="ok"><b>완료</b></span><span class="t">${es(x.n)}</span><span class="who">${es(x.w)}</span></div>`:`<div class="it"><span class="up">${x.a}% <i>→</i> ${x.b}%</span><span class="t">${es(x.n)}</span><span class="who">${es(x.w)}</span></div>`;
 if(PV){sl.innerHTML='<div class="bd0" role="status"><div class="bh">금주 진척 상황<span>—</span></div><div class="vp"><div class="rl"><div class="it"><span class="em">제안 미리보기에는 진척이 없어요</span></div></div></div></div>';return}
 sl.innerHTML=`<div class="bd0" role="status" aria-live="off"><div class="bh">금주 진척 상황<span>${L.length?'1 / '+L.length:'0건'}</span></div><div class="vp"><div class="rl">${L.length?L.map(one).join('')+one(L[0]):'<div class="it"><span class="em">이번 주 새 진척이 아직 없어요</span></div>'}</div></div></div>`;
 if(L.length<2)return;const bd=sl.firstChild,rl=bd.querySelector('.rl'),pgx=bd.querySelector('.bh span');let k=0,hov=false;bd.onmouseenter=()=>hov=true;bd.onmouseleave=()=>hov=false;
 clearInterval(window.__bdT);window.__bdT=setInterval(()=>{if(hov||document.hidden)return;k++;pgx.textContent=(k%L.length+1)+' / '+L.length;rl.style.transform=`translateY(${-46*k}px)`;if(k===L.length)setTimeout(()=>{rl.style.transition='none';k=0;rl.style.transform='none';rl.offsetHeight;rl.style.transition=''},650)},3000)}
/* 처음 열 때 한 번: 1층 카드 Stagger, 3층 숫자 Count Up */
function dbMotion(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 [...document.querySelectorAll('#grid .tk')].filter(e=>e.getBoundingClientRect().top<innerHeight).forEach((e,i)=>{e.style.animationDelay=(i*45)+'ms';e.classList.add('mvst');setTimeout(()=>e.classList.remove('mvst'),450+i*45)});
 const ease=x=>1-Math.pow(1-x,3),D=900,t0=performance.now(),J=[];
 document.querySelectorAll('.kp b, .kp .gg text, #sum b, .gk2 b').forEach(e=>{const m=e.textContent.trim().match(/^(\d+)(%?)$/);if(m)J.push(k=>{e.textContent=Math.round(+m[1]*k)+m[2]})});
 document.querySelectorAll('.kp .gg circle[stroke-linecap]').forEach(c=>{const d=(c.getAttribute('stroke-dasharray')||'').split(' ');if(d.length===2)J.push(k=>c.setAttribute('stroke-dasharray',(+d[0]*k).toFixed(1)+' '+d[1]))});
 document.querySelectorAll('#g .gbar .pf').forEach(e=>e.animate([{width:'0%'},{width:e.style.width}],{duration:900,delay:250,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
 if(window.mvReveal)mvReveal();
 if(!J.length)return;(function f(now){const k=ease(Math.min(1,(now-t0)/D));J.forEach(j=>j(k));if(k<1)requestAnimationFrame(f)})(t0)}
function dbSkelProg(p){document.querySelectorAll('.dbsk .skgb').forEach((b,i,a)=>{if(p>=8+i*(84/a.length)){b.style.width=b.dataset.w+'%';b.style.opacity=1}})}

function subMode(d){const tk={},tn={};(d.tasks||[]).forEach(t=>{tk[t['과제 번호']]=t['짧은 이름']||t['전략 과제'];tn[t['과제 번호']]=t['전략 과제']});
 G.length=0;for(const k in BI)delete BI[k];for(const k in RS)delete RS[k];for(const k in BD)delete BD[k];
 /* 2층 범위(2026-12-17 결정): 편집 주관 + 실행 방안이 있는 세부는 주관 부서와 상관없이 모두 */const HASI=new Set((d.pool||d.items||[]).map(o=>String(o['세부 추진 과제 번호']||'').trim()).filter(Boolean));
  (d.subs||[]).filter(x=>x['세부과제 번호']&&(String(x['주관 부서']||'').includes('편집')||HASI.has(String(x['세부과제 번호']).trim()))).sort((a,b)=>String(a['세부과제 번호']).localeCompare(String(b['세부과제 번호']),undefined,{numeric:true})).forEach(x=>{
  const id=String(x['세부과제 번호']).trim(),g=String(x['과제 번호']||id.slice(0,2)),qs=+x['시작 분기(1~12)']||1,qe=+x['종료 분기(1~12)']||12,s=(qs-1)*3+1,e=Math.min(36,qe*3),nm=x['짧은 이름']||x['세부과제'];
  let gr=G.find(o=>o.g===g);if(!gr){gr={g,t:tk[g]||'',r:[]};G.push(gr)}
  const has=k=>{const v=String(x[k]||'').trim();return v&&!/^[-–—]$/.test(v)},hp=[];if(has('미사본 역할 기호'))hp.push(['미사본','sa','ms']);if(has('AI랩 역할 기호'))hp.push(['AI랩','','ai']);
  const dp=String(x['주관 부서']||'').trim(),ed=dp.includes('편집');gr.r.push([id+' '+nm,(ed?'':dp+' 주관 · ')+(x['설명']||''),[id],hp,[[s,e,'m',0,x['세부과제']||nm]],dp]);BI[id+' '+nm]=[id];
  BD[id]=[x['설명']||'—',x['주요 산출물·완료 기준']||'—','','',x['연결 KPI']||'—','과목팀','3개년 실행 일정']});
 G.sort((a,b)=>a.g.localeCompare(b.g))}

/* 공용 팀 딱지(.og, 팀 색 tc0~tc5): 3층 정의를 여기 한 곳에 두고 2층·3층이 함께 씀 */
(function(){/* 스타일은 site.css로 옮김 */})();
/* 왼쪽 사이드바(GNB): 평소엔 좁은 줄, 마우스를 올리면 펼쳐져 지금 층의 목차까지 보임. 휴대폰에선 아래 탭 줄 */
(function(){
 /* 휴대폰에서 PC 화면으로 보기: 화면 폭을 1280px로 잡고 확대해서 봄. 고른 값은 기억해 둠 */
 const PHONE=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<=820;let PCV=false;try{PCV=PHONE&&localStorage.getItem('viewPC')==='1'}catch(e){}
  window.gnbView=on=>{try{localStorage.setItem('viewPC',on?'1':'0')}catch(e){}location.reload()};
 const IC={pc:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',ph:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',grp:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="16" height="7" rx="1.5"/>',bar:'<path d="M5 19V13M12 19V8M19 19V4"/>',q:'<path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17.5v.01"/>'};
 const svg=k=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
 /* 스타일은 site.css로 옮김 */;
 const pg=(location.pathname.split('/').pop()||'index.html');const A=(typeof ADMIN_URL!=='undefined'?ADMIN_URL+'&site=draft':'');
 const it=(h,n,t,on,x='',sh='')=>`<a class="gnb-i${on?' on':''}" href="${h}${DEMO&&/^[a-z]+\.html$/.test(h)?DEMO_Q:''}" data-s="${sh}" aria-label="${t}"${x}${on?' aria-current="page"':''}><span class="gnb-n">${n}</span><span class="gnb-t">${t}</span></a>`;

 /* 물방울 표시: 앞쪽 끝은 빠르게, 뒤쪽 끝은 한 박자 늦게 따라가 잠깐 늘어났다 줄어듦 */
 function Liquid(box,pick){const el=document.createElement('div');el.className='lq';box.prepend(el);
  const L={x:0,v:0},T={x:0,v:0};let cur=null,run=false,last=0,init=false;
  const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function geo(){const t=pick();if(!t)return null;return {y:t.offsetTop,h:t.offsetHeight,x:t.offsetLeft,w:t.offsetWidth}}
  function draw(g){const a=Math.min(L.x,T.x),b=Math.max(L.x,T.x),q=Math.min(4,(b-a)/30);el.style.top=a+'px';el.style.height=(b-a+g.h)+'px';el.style.left=(g.x+q)+'px';el.style.width=Math.max(0,g.w-2*q)+'px'}
  function sp(o,t,k,c,dt){o.v+=(k*(t-o.x)-c*o.v)*dt;o.x+=o.v*dt}
  function tick(now){const g=geo();if(!g){el.style.display='none';run=false;return}el.style.display='';
   const dt=Math.min(.032,(now-last)/1000)/2;last=now;
   if(RM){L.x=T.x=g.y;L.v=T.v=0}else for(let i=0;i<2;i++){sp(L,g.y,520,44,dt);sp(T,g.y,170,26,dt)}
   draw(g);if(Math.abs(L.x-g.y)+Math.abs(T.x-g.y)+Math.abs(L.v)+Math.abs(T.v)>.3)requestAnimationFrame(tick);else{L.x=T.x=g.y;draw(g);run=false}}
  const api={kick(){if(!init){const g=geo();if(g){L.x=T.x=(api.from!=null?api.from:g.y);init=true}}if(!run){run=true;last=performance.now();requestAnimationFrame(tick)}},from:null};
  new ResizeObserver(()=>api.kick()).observe(box);return api}
 function mount(){if(document.querySelector('.gnb'))return;const g=document.createElement('nav');g.className='gnb';g.setAttribute('aria-label','사이트 메뉴');
  g.innerHTML=`<a class="gnb-br" href="index.html" title="편집2국 3년 로드맵"><b>편집<br>2국</b><small>3년 로드맵<br>작업본</small></a>
${it('index.html',1,'10대 전략',pg==='index.html','','전략')}<div class="gnb-tc" data-for="index.html"></div>${it('roadmap.html',2,'3개년 실행 일정',pg==='roadmap.html','','일정')}<div class="gnb-tc" data-for="roadmap.html"></div>${it('teams.html',3,'팀·TF별 실행 방안',pg==='teams.html','','방안')}<div class="gnb-tc" data-for="teams.html"></div>
<div class="gnb-sc"><span>관리 페이지 (팀장·PM)</span></div><div class="gnb-sm">${it(A,svg('ok'),'실행 방안 승인',false,' target="_blank" rel="noopener"')}${it(A.replace('page=admin','page=group'),svg('grp'),'실행 과제 정리',false,' target="_blank" rel="noopener"')}${it(A.replace('page=admin','page=prog'),svg('bar'),'진척 체크',false,' target="_blank" rel="noopener"')}${it('guide.html',svg('q'),'설명서',pg==='guide.html','','설명서')}${PHONE?(PCV?`<a class="gnb-i gnb-vw" href="#" data-vw="0" aria-label="모바일 화면으로 보기"><span class="gnb-n">${svg('ph')}</span><span class="gnb-t">모바일 화면으로</span></a>`:`<a class="gnb-i gnb-vw" href="#" data-vw="1" data-s="PC 화면" aria-label="PC 화면으로 보기"><span class="gnb-n">${svg('pc')}</span><span class="gnb-t">PC 화면</span></a>`):''}</div>`;
  g.insertAdjacentHTML('beforeend','<div class="gnb-ft"></div>');const ds=document.getElementById('dbst');if(ds){const t=ds.textContent;ds.innerHTML='<span class="sf"></span><span class="ss"></span>';ds.querySelector('.sf').textContent=t;g.querySelector('.gnb-ft').appendChild(ds)}g.querySelectorAll('.gnb-vw').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();gnbView(a.dataset.vw==='1')}));document.body.prepend(g);document.body.classList.add('hg');g.querySelectorAll('.gnb-tc').forEach(t=>{if(t.dataset.for!==pg)t.remove()});
  const fl=[...g.querySelectorAll(':scope > a.gnb-i')];let tgt=fl.find(a=>a.classList.contains('on'));const LQ={kick(){},from:null};
  try{const f=+sessionStorage.getItem('gnbFrom');if(sessionStorage.getItem('gnbFrom')!=null&&fl[f]&&fl[f]!==tgt){LQ.from=fl[f].offsetTop}sessionStorage.removeItem('gnbFrom')}catch(e){}
  if(tgt)setTimeout(()=>LQ.kick(),LQ.from!=null?120:0);
  fl.forEach((a,i)=>a.addEventListener('click',()=>{try{const c=fl.indexOf(tgt);if(c>=0)sessionStorage.setItem('gnbFrom',String(c))}catch(e){}tgt=a;fl.forEach(x=>x.classList.toggle('on',x===a));LQ.kick()}));
  const hv=document.createElement('div');hv.className='hv';g.prepend(hv);
  /* 마우스가 올라간 메뉴 뒤로 흰 망이 미끄러져 따라감 */
  const hvTo=el=>{const r=el.getBoundingClientRect(),n=g.getBoundingClientRect();hv.style.top=(r.top-n.top+g.scrollTop)+'px';hv.style.height=r.height+'px';hv.style.left=(r.left-n.left)+'px';hv.style.right=(n.right-r.right)+'px'};
  g.addEventListener('mouseover',e=>{const el=e.target.closest('a.gnb-i,.gnb-tc button');if(!el||!g.contains(el))return;const first=!hv.classList.contains('in');if(first){hv.style.transition='none';hvTo(el);hv.offsetHeight;hv.style.transition=''}else hvTo(el);hv.classList.add('in')});
  g.addEventListener('mouseleave',()=>hv.classList.remove('in'));
  gnbToc()}
 window.gnbToc=function(){const box=document.querySelector('.gnb .gnb-tc');if(!box)return;let L=[];
  if(pg==='roadmap.html')L=[...document.querySelectorAll('#g .gp')].map(e=>({el:e,t:((e.querySelector('.num')?.textContent||'')+' '+[...e.childNodes].filter(n=>!(n.classList&&n.classList.contains('num'))).map(n=>n.textContent).join('')).trim(),go:()=>e.scrollIntoView({behavior:'smooth',block:'start'})}));
  else if(pg==='index.html')L=[...document.querySelectorAll('#grid .tk')].filter(e=>!e.hidden).map(e=>({el:e,t:(e.querySelector('.no')?.textContent||'')+' '+(e.querySelector('h2')?.textContent||''),go:()=>e.scrollIntoView({behavior:'smooth',block:'start'})}));
  else if(pg==='teams.html')L=[...document.querySelectorAll('#pa button,#pt button,#ps button')].map(b=>({t:[...b.childNodes].map(n=>n.textContent.trim()).filter(Boolean).join(' '),ck:b.closest('#pt')?'tf':'',lb:b.closest('#pt')?(b.childNodes[0]||{}).textContent:b.closest('#ps')?String((b.childNodes[0]||{}).textContent||'').replace(/팀$/,'').trim():'',k:b.dataset.k,on:b.getAttribute('aria-pressed')==='true',go:()=>{b.click();window.scrollTo({top:0,behavior:'smooth'});setTimeout(gnbToc,50)}}));
  box.querySelectorAll('button').forEach(b=>b.remove());const TM6=['영어팀','수학팀','음악팀','체육팀','한문보건팀','정보실업팀'];L.forEach(o=>{const b=document.createElement('button');b.type='button';b.title=o.t;if(o.ck){const cl='og'+(o.ck==='tf'?' tf':(i=>i<0?'':' tc'+i)(TM6.findIndex(t=>o.t.indexOf(t.replace(/팀$/,''))===0))),rest=o.t.slice(String(o.lb).length).replace(/^팀/,'').trim();b.className='cp';b.innerHTML=`<span class="${cl}">${String(o.lb).replace(/[<&]/g,'')}</span>${rest.replace(/[<&]/g,'')}`}else b.textContent=o.t;if(o.on)b.setAttribute('aria-current','true');b.onclick=()=>{box.querySelectorAll('button[aria-current]').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','true');if(window.gnbTocKick)gnbTocKick(b);o.go()};box.appendChild(b)});box.hidden=!L.length;box.__els=L.map(o=>o.el||null);if(window.gnbTocKick)gnbTocKick()};
 if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
})();

/* 움직임 모음: Scroll Spy · Reveal · 1층 필터 재배치·카드 떠오르기 · 2층 오늘 선·막대 강조·진척 채우기 · 3층 TF 전환 */
(function(){
 const RM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
 /* 스타일은 site.css로 옮김 */;

 /* Reveal: 처음 화면 아래에 있던 구역은 보일 때 떠오르며 나타남 */
 window.mvReveal=function(){if(RM()||!('IntersectionObserver' in window))return;
  const c=[...document.querySelectorAll('header.top ~ section, header.top ~ .gx, #grid .tk, #out > *, #out .bdw > *')].filter(e=>!e.hidden&&e.getBoundingClientRect().top>innerHeight+10);
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const e=en.target;io.unobserve(e);e.classList.add('in');setTimeout(()=>e.classList.remove('rv','in'),650)}),{threshold:.06});
  c.forEach(e=>{e.classList.add('rv');io.observe(e)})};

 /* Scroll Spy: 2층·1층에서 지금 보는 구역을 사이드바 목차가 따라감 */
 let sq=0;addEventListener('scroll',()=>{if(sq)return;sq=requestAnimationFrame(()=>{sq=0;const box=document.querySelector('.gnb .gnb-tc');if(!box||!box.__els)return;
  const bs=[...box.querySelectorAll('button')];let k=-1;box.__els.forEach((e,i)=>{if(e&&e.isConnected&&e.getBoundingClientRect().top<=160)k=i});if(k<0)k=0;
  const b=bs[k];if(!b||b.getAttribute('aria-current')==='true')return;bs.forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','true');if(window.gnbTocKick)gnbTocKick();
  if(box.scrollHeight>box.clientHeight){const y=b.offsetTop-box.clientHeight/2;box.scrollTo({top:y,behavior:'smooth'})}})},{passive:true});

 function onReady(f){if(document.readyState!=='loading')f();else document.addEventListener('DOMContentLoaded',f)}
 onReady(()=>{
  /* 2층: 오늘 선 · 막대 강조 */
  const g=document.getElementById('g');
  if(g){
   const today=()=>{if(g.querySelector('.tdy'))return;const mh=[...g.querySelectorAll('.mh')];if(mh.length<36)return;if(!mh[0].offsetWidth){clearTimeout(window.__tdT);window.__tdT=setTimeout(today,300);return}
    const n=NOW(),m=(n.getFullYear()-2027)*12+n.getMonth();if(m>35)return;let x,lab;
    if(m<0){x=mh[0].offsetLeft;const d=Math.ceil((new Date(2027,0,1)-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);lab='오늘'}
    else{const dim=new Date(n.getFullYear(),n.getMonth()+1,0).getDate();x=mh[m].offsetLeft+mh[m].offsetWidth*((n.getDate()-.5)/dim);lab=`오늘 ${n.getMonth()+1}/${n.getDate()}`}
    const t=document.createElement('div');t.className='tdy';t.style.left=x+'px';t.style.setProperty('--ty',(mh[0].offsetTop+mh[0].offsetHeight+10)+'px');t.innerHTML='<b></b>';t.firstChild.textContent=lab;g.appendChild(t)};
   new MutationObserver(()=>today()).observe(g,{childList:true});today();addEventListener('resize',()=>{const t=g.querySelector('.tdy');if(t)t.remove();today()});
   g.addEventListener('mouseover',e=>{if(document.body.classList.contains('editing'))return;const b=e.target.closest('.gbar[data-gid]');
    if(!b){g.classList.remove('fc');return}const id=b.dataset.gid;g.classList.add('fc');g.querySelectorAll('.gbar').forEach(x=>x.classList.toggle('hl',x.dataset.gid===id))});
   g.addEventListener('mouseleave',()=>g.classList.remove('fc'));
  }
  /* 1층: 필터를 누르면 남은 카드가 차례로 떠오름(Stagger) */
  if(document.getElementById('grid'))document.addEventListener('click',e=>{const b=e.target.closest('header.top button[data-f], .dpb .sg');if(!b||RM())return;
   setTimeout(()=>{const cs=[...document.querySelectorAll('#grid .tk')].filter(c=>!c.hidden);const g=document.getElementById('grid'),top=g.getBoundingClientRect().top;
    if(top<0||top>innerHeight*.6)window.scrollTo({top:scrollY+top-90,behavior:'smooth'});
    cs.forEach((c,i)=>c.animate([{opacity:0,transform:'translateY(36px) scale(.985)'},{opacity:1,transform:'none'}],{duration:520,delay:Math.min(i,6)*90,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));if(window.gnbToc)gnbToc()},0)},true);
  /* 3층: TF·과목을 바꾸면 내용이 옆으로 밀려나며 바뀜 */
  const out=document.getElementById('out');
  if(out)document.addEventListener('click',e=>{const b=e.target.closest('#pa button,#pt button,#ps button');if(!b||RM()||b.getAttribute('aria-pressed')==='true')return;
   const all=[...document.querySelectorAll('#pa button,#pt button,#ps button')],from=all.findIndex(x=>x.getAttribute('aria-pressed')==='true'),dir=all.indexOf(b)>=from?1:-1;
   const par=out.parentNode;if(getComputedStyle(par).position==='static')par.style.position='relative';
   const gh=out.cloneNode(true);gh.removeAttribute('id');gh.setAttribute('aria-hidden','true');gh.style.cssText=`position:absolute;top:${out.offsetTop}px;left:${out.offsetLeft}px;width:${out.offsetWidth}px;margin:0;pointer-events:none;z-index:3`;
   const o={duration:360,easing:'cubic-bezier(.2,.8,.2,1)'};
   setTimeout(()=>{par.appendChild(gh);gh.animate([{transform:'none',opacity:1},{transform:`translateX(${-60*dir}px)`,opacity:0}],{...o,fill:'forwards'}).onfinish=()=>gh.remove();
    out.animate([{transform:`translateX(${60*dir}px)`,opacity:0},{transform:'none',opacity:1}],o)},0)},true);
 });
})();

/* 1층: 숫자 상자 대신 부서 비율 막대(누르면 그 부서만 거름) */
(function(){const sum=document.getElementById('sum');if(!sum)return;
 function build(){const v=re=>{const e=[...sum.children].find(x=>re.test(x.textContent));return e?+e.querySelector('b').textContent||0:0};
  const tot=v(/세부 추진 과제 전체/),E=v(/^\s*\d+\s*편집 주관/),M=v(/미사본 주관/),A=v(/AI랩 주관/),C=v(/공동 주관/),EJ=v(/편집이 주관·공동/);if(!tot)return;
  const S=[['e','편집 주관',E,'linear-gradient(120deg,#0e7490,#2a9fba)'],['m','미사본 주관',M,'linear-gradient(120deg,#4c1d95,#7c3aed)'],['a','AI랩 주관',A,'linear-gradient(120deg,#1e3a8a,#2b5cc4)'],['c','공동 주관',C,'linear-gradient(110deg,#0e7490,#6d28d9,#1e40af)']].filter(x=>x[2]>0);
  let box=document.querySelector('.dpb');if(!box){box=document.createElement('div');box.className='dpb';sum.after(box)}
  box.innerHTML=`<div class="tp"><b>세부 추진 과제 ${tot}개 · 주관 부서</b><span class="hw" tabindex="0" title="일정 = 2027~2029년 분기(12칸) · '편집 역할' = 편집이 맡는 몫(주관·공동·지원) · 진척은 편집 주관 과제만, 승인된 실행 방안으로 계산">읽는 법</span></div><div class="bar">${S.map(([k,l,n,bg])=>`<button type="button" class="sg" data-f="${k}" style="flex-grow:${n};background:${bg}" title="${l} ${n}개 · 누르면 이 부서만" aria-label="${l} ${n}개만 보기"><b>${n}</b>${n/tot>=.08?l:''}</button>`).join('')}</div><div class="ej"><i style="width:${(EJ/tot*100).toFixed(1)}%"></i><span>편집이 주관·공동으로 맡는 일 ${EJ}개</span></div>`;
  box.querySelectorAll('.sg').forEach(s=>s.onclick=()=>{const cur=document.querySelector('header.top button[data-f][aria-pressed=true]'),f=s.dataset.f==='c'||(cur&&cur.dataset.f===s.dataset.f)?'all':s.dataset.f,b=document.querySelector(`header.top button[data-f="${f}"]`);if(b)b.click()});sync()}
 function sync(){const cur=document.querySelector('header.top button[data-f][aria-pressed=true]'),f=cur?cur.dataset.f:'all';document.querySelectorAll('.dpb .sg').forEach(x=>x.classList.toggle('dim',f!=='all'&&f!=='ej'&&x.dataset.f!==f))}
 new MutationObserver(build).observe(sum,{childList:true});build();
 document.addEventListener('click',e=>{if(e.target.closest('header.top button[data-f]'))setTimeout(sync,0)});
})();

/* 1층: 카드가 화면에 들어오면 분기 칸이 왼쪽부터 차례로 칠해지고, 3년 상시 선이 그어짐 */
(function(){const g=document.getElementById('grid');if(!g||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 g.classList.add('qw');const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const t=en.target;io.unobserve(t);const w=window.__mvT&&performance.now()-window.__mvT<900?Math.max(0,650-(performance.now()-window.__mvT)):0;setTimeout(()=>t.classList.add('qv'),w)}}),{threshold:.15});
 const watch=()=>g.querySelectorAll('.tk:not(.qv)').forEach(t=>io.observe(t));new MutationObserver(watch).observe(g,{childList:true});watch();
 document.addEventListener('click',e=>{if(!e.target.closest('header.top button[data-f], .dpb .sg'))return;setTimeout(()=>g.querySelectorAll('.tk:not([hidden])').forEach(t=>{t.classList.remove('qv');void t.offsetWidth;t.classList.add('qv')}),0)});
})();

/* 2층: 전략 카드 = 세부 수 · 실행 과제 수 · 진척률 막대(마우스를 올리면 세부 추진 과제 목록) */
(function(){const box=document.getElementById('tasks');if(!box)return;let anim=false;
 function fill(){const C=typeof GRP!=='undefined'?GRP:{c:{},s:{}},P=typeof GPR!=='undefined'?GPR:{};
  box.querySelectorAll('.tc').forEach(t=>{const ids=String(t.dataset.ids||'').split(',').filter(Boolean),n=t.querySelectorAll('ul li').length;
   const cg=[],sg=[];ids.forEach(id=>{(C.c[id]||[]).forEach(g=>cg.push(g));(C.s[id]||[]).forEach(g=>sg.push(g))});
   const SP=progSubs(ids),avg=SP.p;
   const lab=`실행 과제 ${cg.length}`;
   let mt=t.querySelector('.mt');if(!mt){t.querySelector('h3').insertAdjacentHTML('afterend','<div class="mt"><span></span><b></b></div><div class="mb"><i></i></div>');mt=t.querySelector('.mt')}
   mt.firstChild.textContent=avg==null?lab:avg+'%';mt.lastChild.textContent=avg==null?'':lab;mt.classList.toggle('hp',avg!=null);
   t.style.setProperty('--ng',Math.max(cg.length,4));t.querySelector('.mb').classList.toggle('np',avg==null);
   {const ul=t.querySelector('ul');if(ul&&!ul.querySelector('.tth')){const li=document.createElement('li');li.className='tth';li.textContent=t.dataset.n+' '+(t.dataset.t||'');ul.prepend(li)}}
   const bar=t.querySelector('.mb i'),w=(avg||0)+'%';
   if(!anim&&typeof DBD!=='undefined'&&DBD&&!matchMedia('(prefers-reduced-motion:reduce)').matches){bar.style.width=w;bar.animate([{width:'0%'},{width:w}],{duration:900,delay:300,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})}else bar.style.width=w});
  if(!box.nextElementSibling||!box.nextElementSibling.classList.contains('tclg'))box.insertAdjacentHTML('afterend','<div class="tclg"><span><i></i>편집 주관</span><span><i class="co"></i>다른 부서 주관</span><span>칸 폭은 실행 과제 수예요 · 누르면 그 전략만 강조</span></div>');
  if(typeof DBD!=='undefined'&&DBD)anim=true}
 new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.classList&&n.classList.contains('tc'))))fill()}).observe(box,{childList:true});fill();
 window.tcFill=fill;
})();

/* 2층 일정표: 막대 그려지기(Wipe) · 줄 띠 · 막대 떠오르기 · 머리 줄 그림자 */
(function(){const g=document.getElementById('g');if(!g)return;const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const st=document.createElement('style');st.textContent=
 '#g.wpw :is(.bar,.gbar,.dbar):not(.wpv){clip-path:inset(0 100% 0 0)}'+
 '#g .wpv{animation:gwp .9s cubic-bezier(.2,.8,.2,1) both;animation-delay:var(--wd,0ms)}@keyframes gwp{from{clip-path:inset(0 100% 0 0);opacity:.2;transform:translateX(-10px)}to{clip-path:inset(0 0 0 0);opacity:1;transform:none}}'+
 '#g :is(.bar,.gbar):hover{transform:translateY(-4px) scale(1.03);box-shadow:0 10px 22px rgba(15,23,42,.28);z-index:4}#g :is(.bar,.gbar){transition:transform .15s,box-shadow .15s,opacity .18s,filter .18s}'+
 '#g .rband{position:absolute;left:0;right:0;background:light-dark(rgba(42,159,186,.16),rgba(94,193,216,.16));pointer-events:none;z-index:-1;border-top:2px solid light-dark(rgba(42,159,186,.55),rgba(94,193,216,.5));border-bottom:2px solid light-dark(rgba(42,159,186,.55),rgba(94,193,216,.5));box-shadow:inset 4px 0 0 #2a9fba;transition:top .12s,height .12s}'+
 '#g .rband{display:none!important}#g :is(.nm,.hp,.bk,.wc).hlr{background-color:light-dark(#e3f3f7,#16404d)!important}#g .nm.hlr{box-shadow:inset 3px 0 0 #2a9fba}'+'#g.stk :is(.mh,.hc,.y1,.yh){box-shadow:0 10px 16px -8px rgba(15,23,42,.45)}'+
 '@media (prefers-reduced-motion:reduce){#g.wpw :is(.bar,.gbar,.dbar){clip-path:none!important;animation:none!important}#g :is(.bar,.gbar):hover{transform:none}}';
 document.head.appendChild(st);
 /* Wipe: 화면에 들어온 막대만, 시작 달 순서대로 */
 if(!RM&&'IntersectionObserver' in window){g.classList.add('wpw');const io=new IntersectionObserver(es=>{es.forEach(en=>{if(!en.isIntersecting)return;const b=en.target;io.unobserve(b);const c=parseInt(getComputedStyle(b).gridColumnStart)||0;b.style.setProperty('--wd',Math.max(0,c-4)*28+'ms');b.classList.add('wpv')})},{rootMargin:'0px 0px -6% 0px'});
  const watch=()=>g.querySelectorAll(':is(.bar,.gbar,.dbar):not(.wpv)').forEach(b=>io.observe(b));new MutationObserver(watch).observe(g,{childList:true});watch()}
 /* 줄 띠: 마우스가 있는 세부 추진 과제 줄 전체에 연한 띠 */
 const band=document.createElement('div');band.className='rband';band.hidden=true;let cur=null;
 g.addEventListener('mousemove',e=>{const el=e.target.closest('#g > *');if(!el||el===band)return;const r=parseInt(getComputedStyle(el).gridRowStart)||0;if(r<5){band.hidden=true;cur=null;g.querySelectorAll('.hlr').forEach(x=>x.classList.remove('hlr'));return}
  const nm=[...g.querySelectorAll('.nm[data-r]')].find(n=>{const a=+n.dataset.r,cs=getComputedStyle(n),b=parseInt(cs.gridRowEnd)||a+1;return r>=a&&r<b});if(!nm||nm===cur)return;cur=nm;
  if(!band.isConnected)g.appendChild(band);band.hidden=false;band.style.top=nm.offsetTop+'px';band.style.height=nm.offsetHeight+'px';g.querySelectorAll('.hlr').forEach(x=>x.classList.remove('hlr'));nm.classList.add('hlr');g.querySelectorAll(`.hp[data-r="${nm.dataset.r}"],.bk[data-r="${nm.dataset.r}"],.wc[data-r="${nm.dataset.r}"]`).forEach(x=>x.classList.add('hlr'))});
 g.addEventListener('mouseleave',()=>{band.hidden=true;cur=null;g.querySelectorAll('.hlr').forEach(x=>x.classList.remove('hlr'))});
 /* 머리 줄 그림자: 머리가 화면 위에 붙어 있을 때만 */
 let q=0;addEventListener('scroll',()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;const r=g.getBoundingClientRect();g.classList.toggle('stk',r.top<-4&&r.bottom>120)})},{passive:true});
})();

/* 2층 진척 채움: 실행 과제 진척률을 단계 막대마다 같은 비율로 칠하지 않고, 단계를 이어 붙인 전체 기간에서 앞에서부터 채움 */
(function(){const g=document.getElementById('g');if(!g)return;let q=0;
 function fix(){q=0;const by={};g.querySelectorAll('.gbar[data-gid],.bar[data-gid]').forEach(b=>(by[b.dataset.gid]=by[b.dataset.gid]||[]).push(b));
  Object.values(by).forEach(bs=>{const f=bs.find(b=>b.querySelector(':scope>.pf'));if(!f)return;const pf=f.querySelector(':scope>.pf');const p=pf.dataset.p!=null?+pf.dataset.p:parseFloat(pf.style.width)||0;
   const L=bs.map(b=>{const cs=getComputedStyle(b);return{b,s:parseInt(cs.gridColumnStart)||0,n:Math.max(1,(parseInt(cs.gridColumnEnd)||0)-(parseInt(cs.gridColumnStart)||0))}}).sort((a,c)=>a.s-c.s);
   /* 단계형: 막대 수로 셈 — 끝난 막대는 꽉, 나머지는 비움 / 정량형: 전체 기간에 비율로 */
   const gid=bs[0].dataset.gid;let gg=null;if(typeof GRP!=='undefined')for(const k in GRP.c)(GRP.c[k]||[]).forEach(o=>{if(o.id===gid)gg=o});const step=!gg||gg.meas!=='정량';
   const tot=step?L.length:L.reduce((a,x)=>a+x.n,0);let left=step?Math.round(p/100*tot*10)/10:p/100*tot;
   L.forEach(x=>{let e=x.b.querySelector(':scope>.pf');if(!e){e=document.createElement('i');e.className='pf';x.b.prepend(e)}e.dataset.p=p;const u=step?1:x.n,w=Math.max(0,Math.min(1,left/u));left-=u;e.style.width=(w*100).toFixed(1)+'%';e.hidden=w<=0})})}
 new MutationObserver(()=>{if(!q)q=requestAnimationFrame(fix)}).observe(g,{childList:true});fix()})();

/* 2층 담당 열: 12. 11. TF 배정 + 3층에서 확정된 실행 과제의 담당(과목팀·TF)을 함께 보여 줌. 공통 '과목팀장'은 확정 담당이 있을 때만 실제 팀 이름으로 */
(function(){const g=document.getElementById('g');if(!g||typeof SUBMODE==='undefined'||!SUBMODE)return;
 function fill(){if(typeof GRP==='undefined')return;g.querySelectorAll('.nm[data-r]').forEach(nm=>{const wc=g.querySelector(`.wc[data-r="${nm.dataset.r}"]`);if(!wc)return;
  wc.querySelectorAll('.own,.wnone').forEach(x=>x.remove());
  const ids=String(nm.dataset.t||'').split(',').filter(Boolean),tfHave=new Set([...wc.querySelectorAll('.wt.wf')].map(x=>'TF'+String(x.dataset.w||'').slice(1))),own={};
  ids.forEach(id=>(GRP.c[id]||[]).forEach(gr=>String(gr.owner||'').split(/[,·\/]/).map(x=>x.trim()).filter(Boolean).forEach(o=>{if(/^TF\d/.test(o)&&tfHave.has(o.match(/^TF\d/)[0]))return;own[o]=(own[o]||0)+1})));
  const es=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ALL=['영어팀','수학팀','음악팀','체육팀','한문보건팀','정보실업팀'],teams=Object.keys(own).filter(o=>ALL.includes(o)),other=Object.keys(own).filter(o=>!ALL.includes(o)&&o!=='과목팀');
  const allT=own['과목팀']||ALL.every(t=>own[t]);
  if(allT)wc.insertAdjacentHTML('beforeend',`<span class="og own" title="${ALL.map(t=>t+(own[t]?' '+own[t]:'')).join(' · ')}">과목팀</span>`);
  else teams.forEach(o=>wc.insertAdjacentHTML('beforeend',`<span class="og own tc${ALL.indexOf(o)}" title="확정된 실행 과제 ${own[o]}개 담당">${es(o)}</span>`));
  other.forEach(o=>{const m=o.match(/^TF(\d)/),pm=m&&typeof WN!=='undefined'&&WN['t'+m[1]];wc.insertAdjacentHTML('beforeend',m?`<span class="wt wf own" title="확정된 실행 과제 ${own[o]}개 담당">TF${m[1]}${pm?`<small>${es(pm)}</small>`:''}</span>`:`<span class="og own" title="확정된 실행 과제 ${own[o]}개 담당">${es(o)}</span>`)});
  const src=nm.querySelector('.src'),nb=nm.querySelector('b');if(src&&nb&&!nb.title)nb.title=src.textContent.trim();
  /* 세부 추진 과제 진척: 번호 딱지 옆 한 줄 막대(확정 실행 과제 평균, 10대 전략 카드와 같은 계산) */
  {const tgs=nm.querySelector('.tgs');if(tgs){let r=nm.querySelector('.srow');if(!r){r=document.createElement('div');r.className='srow';tgs.before(r);r.append(tgs);r.insertAdjacentHTML('beforeend','<div class="smb"><i></i></div><b class="smp"></b>')}
   const cg=[];ids.forEach(id=>(GRP.c[id]||[]).forEach(x=>cg.push(x)));const SP=progSubs(ids),avg=SP.p;
   r.querySelector('.smb i').style.width=(avg||0)+'%';const pb=r.querySelector('.smp');pb.textContent=avg==null?'—':avg+'%';pb.classList.toggle('nz',avg==null);r.title=PV?'제안 미리보기에는 진척이 없어요':!cg.length?'확정된 실행 과제가 아직 없어요':avg==null?`확정 실행 과제 ${cg.length}개 · 아직 진척 입력 없음`:`진척 입력된 실행 과제 평균 ${avg}%`}}
  if(!wc.querySelector('.wt.wf,.own,.wt.co')){const ng=ids.reduce((a,id)=>a+((GRP.c[id]||[]).length),0),ni=((typeof DBD!=='undefined'&&DBD&&DBD.pool)||[]).filter(o=>ids.includes(String(o['세부 추진 과제 번호']||'').trim())).length;
   wc.insertAdjacentHTML('beforeend',`<span class="wnone">${!ni?'실행 방안 없음':!ng?'실행 과제 없음':'맡을 곳 미정'}</span>`)}})}
 new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.classList&&n.classList.contains('wc'))))fill()}).observe(g,{childList:true});fill();window.wcFill=fill;
})();

/* 2층: 일정표가 화면보다 넓을 때 헤드·전략 카드는 화면 폭에 맞춰 왼쪽에 붙어 있고, 일정표만 옆으로 넘어감 */
(function(){if(!document.getElementById('g'))return;const st=document.createElement('style');st.textContent=
 'body.hg{--gnbw:68px}@media (max-width:760px){body.hg{--gnbw:0px}}'+
 '.wrap{width:max-content;min-width:100%;box-sizing:border-box}'+'header.top,section.tf{position:sticky;left:calc(var(--gnbw,0px) + max(2.5vw,14px));width:var(--vwc,auto);max-width:none;box-sizing:border-box;z-index:20}';
 document.head.appendChild(st);
 const set=()=>{const pad=Math.max(innerWidth*.025,14),gw=document.body.classList.contains('hg')&&innerWidth>760?68:0;document.documentElement.style.setProperty('--vwc',Math.min(1840-2*pad,document.documentElement.clientWidth-gw-2*pad)+'px')};
 set();addEventListener('resize',set)})();

/* 3층 움직임: 계기판이 차오르고 숫자가 세어지며, 세부 평균 막대가 늘어나고, 실행 방안을 펼치면 한 줄씩 올라옴 */
(function(){const out=document.getElementById('out');if(!out||!('IntersectionObserver' in window))return;
 const RM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
 const st=document.createElement('style');st.textContent='.fxg{transition:stroke-dashoffset 1.6s cubic-bezier(.22,.9,.24,1)}.ggv.fxd{animation:fxd .7s ease-out}@keyframes fxd{0%{transform:scale(1)}40%{transform:scale(1.14)}100%{transform:scale(1)}}.ggv{transform-origin:50% 50%}.sjb{position:relative}.sjb i.fxb{transition:width 1.4s cubic-bezier(.22,.9,.24,1)}.sjb.fxs::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent);transform:translateX(-100%);animation:fxs 1s ease-out .2s}@keyframes fxs{to{transform:translateX(100%)}}.fxr{animation:fxr .55s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0)*60ms)}@keyframes fxr{from{opacity:0;transform:translateY(16px)}}.kbx.fxk,.ck.fxk{animation:fxk .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0)*90ms)}@keyframes fxk{from{opacity:0;transform:translateY(24px) scale(.985)}}.ck.fxw{opacity:0}@media print{.ck.fxw{opacity:1}}@media (prefers-reduced-motion:reduce){.fxr,.kbx.fxk{animation:none}.fxg,.sjb i.fxb{transition:none}}';document.head.appendChild(st);
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const e=en.target;io.unobserve(e);
  if(e.matches('svg.ggv')){const c=e.querySelectorAll('circle')[1],t=e.querySelector('text'),to=+e.dataset.to,p=+e.dataset.p,full=c?parseFloat(c.getAttribute('stroke-dasharray')):0;
   /* 숫자와 고리를 같은 박자로: 한 루프에서 둘 다 그림 */
   setTimeout(()=>{const t0=performance.now(),D=2100;const step=now=>{const k=Math.min(1,(now-t0)/D),ez=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;if(c)c.style.strokeDashoffset=(full-(full-to)*ez).toFixed(1);if(t&&p>0)t.textContent=Math.round(p*ez)+'%';if(k<1)requestAnimationFrame(step);else e.classList.add('fxd')};requestAnimationFrame(step)},350)}
  else if(e.matches('.sjb i')){e.classList.add('fxb');requestAnimationFrame(()=>e.style.width=e.dataset.w);const bx=e.closest('.sja'),b=bx&&bx.querySelector('b'),p=parseInt(e.dataset.w)||0;setTimeout(()=>e.parentElement.classList.add('fxs'),1300);if(b&&p>0){const t0=performance.now();const step=now=>{const k=Math.min(1,(now-t0)/1400);b.textContent=Math.round(p*(1-Math.pow(1-k,3)))+'%';if(k<1)requestAnimationFrame(step)};b.textContent='0%';requestAnimationFrame(step)}}
  else if(e.matches('.ck')){e.classList.remove('fxw');e.classList.add('fxk')}
  else if(e.matches('.kbx')){e.classList.add('fxk')}
 }),{threshold:.2});
 const io2=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const e=en.target;io2.unobserve(e);e.classList.remove('fxw');e.classList.add('fxk')}),{threshold:0,rootMargin:'0px 0px -8% 0px'});
 function arm(root){if(RM())return;
  root.querySelectorAll('svg.ggv:not([data-to])').forEach(s=>{const c=s.querySelectorAll('circle')[1];if(!c)return;const full=c.getAttribute('stroke-dasharray'),to=c.getAttribute('stroke-dashoffset'),t=s.querySelector('text');s.dataset.to=to;s.dataset.p=parseInt(t&&t.textContent)||0;c.style.strokeDashoffset=full;if(t&&+s.dataset.p>0)t.textContent='0%';io.observe(s)});
  root.querySelectorAll('.sjb i:not([data-w])').forEach(i=>{i.dataset.w=i.style.width||'0%';i.style.width='0';io.observe(i)});
  root.querySelectorAll('.kbx:not([data-fx])').forEach(k=>{k.dataset.fx=1;if(k.offsetParent)io.observe(k)});
  let ci=0;root.querySelectorAll('#out .ck:not([data-fx])').forEach(k=>{k.dataset.fx=1;const r=k.getBoundingClientRect();k.style.setProperty('--i',r.top<innerHeight?ci++:0);k.classList.add('fxw');io2.observe(k)})}
 new MutationObserver(ms=>{let re=false;ms.forEach(m=>{if(m.type==='childList'&&!(m.target.closest&&m.target.closest('svg')))re=true;
   if(m.type==='attributes'&&m.attributeName==='hidden'&&m.target.classList.contains('ptl')&&!m.target.hidden&&!RM()){
    [...m.target.querySelectorAll(':scope>.pi,:scope>.kbx,:scope>.gr,:scope>.ih')].slice(0,40).forEach((r,i)=>{r.classList.remove('fxr');void r.offsetWidth;r.style.setProperty('--i',i);r.classList.add('fxr')});
    arm(m.target)}});if(re)requestAnimationFrame(()=>arm(out))}).observe(out,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
 arm(out)})();

/* 보기 바꾸개: 화면 오른쪽 아래. 제안 미리보기일 땐 노란 띠로 알림 */
(function(){if(!/(index|roadmap|teams)\.html$|\/draft\/$/.test(location.pathname))return;
 /* 스타일은 site.css로 옮김 */;
 const go=v=>{try{sessionStorage.setItem('rmView',v)}catch(e){}const u=new URL(location.href);u.searchParams.set('view',v||'c');const nu=u.toString();if(nu===location.href)location.reload();else location.href=nu};
 const mk=()=>{const w=document.createElement('div');w.className='pvw';w.setAttribute('role','group');w.setAttribute('aria-label','보기');
  w.innerHTML='<span>보기</span>'+[['','pv-c','실행 과제'],['m','pv-m','통합안'],['s','pv-s','Claude 제안'],['g','pv-g','GPT 제안']].map(([v,c,t])=>`<button type="button" class="${c}" data-v="${v}" aria-pressed="${PV===v}"${v==='g'?' hidden':''}>${t}</button>`).join('');
  w.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(b&&b.dataset.v!==PV)go(b.dataset.v)});document.body.appendChild(w);
  if(PV){const b=document.createElement('div');b.className='pvb';b.innerHTML=`${PVN[PV]}대로 묶었을 때의 미리보기예요<small>확정 아님 · 진척은 비어 있어요 · 아래 ‘실행 과제’를 누르면 돌아가요</small>`;document.body.appendChild(b)}
  const chk=()=>{const g=w.querySelector('[data-v=g]');if(g)g.hidden=!(Object.keys(GRP.g||{}).length||PV==='g')};chk();setInterval(chk,1500)};
 if(document.body)mk();else document.addEventListener('DOMContentLoaded',mk)})();
