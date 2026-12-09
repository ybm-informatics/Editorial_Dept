/* 구글 시트 「편집2국 로드맵 DB」 읽기 — data.js의 값 위에 시트 내용을 덮어쓴다.
   시트가 정하는 것: 전략과제·세부과제(이름·산출물·KPI), 과제 묶음 이름, 막대의 기간·단계·이름·정의·PM, TFT와 PM.
   아직 코드에 있는 것(시트에 칸이 없음): 세부과제 설명글, 부서별 역할 설명, 줄 설명, 협업 배지, 연도 목표, 막대가 놓이는 줄 위치. */
const DB_URL='https://script.google.com/macros/s/AKfycbxog7kR2HB1wa2Ui3jmExu9ZX-m_Kh7uqpRXrZcRwgA2lJZ1ftdswNP5yC9kTcUQRJB/exec';
function dbApply(d){
 const K={'기획':'p','개발·제작':'m','적용·확정':'a','검증·운영':'u'},idx={};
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
  if(x['주요 산출물·완료 기준'])o.o=x['주요 산출물·완료 기준'];if(x['연결 KPI'])o.k=x['연결 KPI']});
 const gt={};(d.bars||[]).forEach(b=>{if(b['과제 묶음']&&b['묶음 이름'])gt[b['과제 묶음']]=b['묶음 이름']});
 G.forEach(gr=>{if(gt[gr.g])gr.t=gt[gr.g]});
 (d.org||[]).forEach(o=>{const m=String(o['이름']||'').match(/^TFT(\d+)$/);if(o['구분']==='TFT'&&m)TN[m[1]]=[o['맡는 일']||'',o['PM·팀장']||'']});
 for(const k in TN)WN['t'+k]=TN[k][1].split('·').map(x=>x.replace(/ (부장|차장|과장|이사|상무)$/,'')).join('·');
 for(const k in BARS)delete BARS[k];
 G.forEach(gr=>gr.r.forEach(r=>(BI[r[0]]||[]).forEach((id,i)=>{const b=r[4][i];if(b)BARS[id]={s:b[0],e:b[1],row:r[0]}})));
}
let DBD=null;
function dbLoad(){dbSkel(true);const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),15000);return fetch(DB_URL,{signal:ac.signal}).finally(()=>clearTimeout(tm)).then(r=>r.json()).then(d=>{if(!d||!d.ok)throw new Error(d&&d.error||'시트를 읽지 못함');dbApply(d);DBD=d;return d})}
/* 화면에서 올리기: 실행 항목·분기 진척을 '대기'로 쌓는다(팀장·PM 승인 뒤 화면에 나옴) */
function dbPost(data){return fetch(DB_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)}).then(r=>r.json())}
/* 팀장·PM 관리 페이지(구글 계정 로그인) */
const ADMIN_URL='https://script.google.com/macros/s/AKfycbzAhHmcmFazARddMcNylTsnwBJPOiDq9GKVdhH4DPd4BhOMq5OWt8dUg8UvzVts_WLO/exec?page=admin';
function dbStamp(d,ok){dbSkel(false);const el=document.getElementById('dbst');if(!el)return;el.textContent=ok?`구글 시트 연결됨 · ${new Date(d.updated).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})} 기준`:'구글 시트를 읽지 못해 저장된 값으로 표시 중';el.className='dbst '+(ok?'on':'off')}

/* 시트를 읽는 동안: 실제 화면 배치는 그대로 두고 흐리게(뼈대처럼) 보여 준다 */
(function(){const st=document.createElement('style');st.textContent=
 '.dbsk{display:none}.dbl .dbsk{display:flex;justify-content:center;margin:10px 0 -4px}'+
 '.dbsk span{display:inline-flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700;border-radius:999px;padding:5px 14px;background:light-dark(#ecfdf5,#06281f);color:light-dark(#065f46,#a7f3d0);border:1px solid light-dark(#a7f3d0,#065f46)}'+
 '.dbsk span::before{content:"";width:12px;height:12px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:dbsp .8s linear infinite}'+
 '.dbsk::after{content:"";position:fixed;z-index:50;top:0;left:0;height:3px;width:35%;background:#10b981;animation:dbsl 1.1s ease-in-out infinite}'+
 '.dbl header.top~*:not(.dbsk){filter:grayscale(1) blur(3.5px);pointer-events:none;user-select:none;animation:dbpu 1s ease-in-out infinite alternate}'+
 '@keyframes dbsp{to{transform:rotate(360deg)}}@keyframes dbsl{from{transform:translateX(-100%)}to{transform:translateX(300%)}}@keyframes dbpu{from{opacity:.38}to{opacity:.62}}'+
 '@media (prefers-reduced-motion:reduce){.dbsk span::before,.dbsk::after,.dbl header.top~*:not(.dbsk){animation:none}.dbl header.top~*:not(.dbsk){opacity:.5}}';
 document.head.appendChild(st)})();
function dbSkel(on){const hd=document.querySelector('header.top');if(!hd)return;let sk=hd.parentNode.querySelector('.dbsk');
 if(!sk){sk=document.createElement('div');sk.className='dbsk';sk.setAttribute('role','status');sk.innerHTML='<span>구글 시트에서 최신 내용을 읽고 있어요…</span>';hd.insertAdjacentElement('afterend',sk)}
 hd.parentNode.classList.toggle('dbl',!!on)}
