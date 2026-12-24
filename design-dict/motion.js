/* 디자인 용어 사전: 모션 스타일 견본(캔버스). index.html의 canvas[data-mv]에 그린다. */
(()=>{
const MASK='00000000000000000000000000000000000000000000000000000000000000000001fe0ff800000000000000000000000fe3fffc00d00000180000000000192fc7fff80000002003800000000018bec07ff800000201fff4100003c003cbf83fe0000c0037ffffff8087ffffffae3f80007fcff7ffffffff03ffffffbc1c0600effffffffffffe07fffff8300c0003dfffffffffff5c0083fff83a000022cfffffffffe0400000fffe3f0000209fffffffff80c000007fffbf80005ffffffffffff08000001ffffc00001ffffffffffff00000001ffffc00001ffd7bffffffd00000001ffff800005df877ffffff900000001fffe000007073fbfffff6000000001fffe000007097fbfffffa200000000fffc000003e00fffffff0c000000007ff8000007f98fffffff90000000001f0800000fffef7fffff80000000000f0000001fffff8fffff0000000000060400001ffff7f1fdfc0000000000072080001ffff3e0f1e8000000000001e000003ffffbc0e1f08000000000003000003fffff00607000000000000011d0001fffff80601000000000000003f0000fffff80000040000000000003fe00043fff00008300000000000003fe00001ffe00006e00000000000007ff80001ffc00002688000000000007ffe0000ff800002007000000000007fff0000ff800000c03800000000003fff0000ff800000000000000000001ffe0000ffc80000019000000000000ffe0000ff98000007d8000000000007fe0000ff1000000ff8000000000007fc00007f3000003ffc00000000000ff000007e0000003ffe00000000000ff000007e0000003ffe00000000000fe000003c0000001ffe00000000000fc0000020000000103c00000000001f80000000000000001c02000000001e00000000000000000002000000000c00000000000000000004000000001c000000000000000000080000000018000000000000000000000000000018000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001000000000000000000000000000004000000000f01fffff800000000000e000002efffefffffffc00000102f4f0001fffffffffffffff0001ffffff8001fffffffffffffffe0023fffffc01c3fffffffffffffffc0007fffffff3fffffffffffffffffe0ffdfffffffffffffffffffffffffffffffffffffffffffffffffffffffff';
const F='"Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif',PI=Math.PI,TAU=PI*2;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,4);
const sg=(t,a,b)=>io(cl((t-a)/(b-a))),so=(t,a,b)=>out(cl((t-a)/(b-a))),mix=(a,b,k)=>a+(b-a)*k;
const back=x=>{const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
let g;
function bg(c){g.fillStyle=c;g.fillRect(0,0,360,560)}
function T(s,x,y,z=16,c='#fff',a='left',w=700){g.font=`${w} ${z}px ${F}`;g.textAlign=a;g.textBaseline='alphabetic';g.fillStyle=c;g.fillText(s,x,y)}
function RR(x,y,w,h,r,c){g.beginPath();g.roundRect(x,y,w,h,r);if(c){g.fillStyle=c;g.fill()}}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);g.fillStyle=c;g.fill()}
function line(ps,c,w=2){g.beginPath();ps.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke()}
function poly(ps,c){g.beginPath();ps.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=c;g.fill()}
function part(ps,k){let L=0;const d=[];for(let i=1;i<ps.length;i++){d.push(Math.hypot(ps[i][0]-ps[i-1][0],ps[i][1]-ps[i-1][1]));L+=d[i-1]}let r=L*k;const o=[ps[0]];for(let i=0;i<d.length;i++){if(r>=d[i]){o.push(ps[i+1]);r-=d[i]}else{const q=d[i]?r/d[i]:0;o.push([mix(ps[i][0],ps[i+1][0],q),mix(ps[i][1],ps[i+1][1],q)]);break}}return o}
const view=(cx,cy,yaw,pit,s=1)=>{const c=Math.cos(yaw),n=Math.sin(yaw),sp=Math.sin(pit),cp=Math.cos(pit);return(x,y,z=0)=>[cx+s*(x*c-y*n),cy+s*((x*n+y*c)*sp-z*cp)]};
function face(p,o,u,v,fn){const a=p(...o),b=p(o[0]+u[0],o[1]+u[1],o[2]+u[2]),c=p(o[0]+v[0],o[1]+v[1],o[2]+v[2]);g.save();g.transform(b[0]-a[0],b[1]-a[1],c[0]-a[0],c[1]-a[1],a[0],a[1]);fn();g.restore()}

function kinetic(t){
 if(t<2.5){bg('#15171b');const n=['민지','준호','서연','도윤','하은','지호'];for(let i=0;i<16;i++){const y=(i*44-t*150+7040)%704-60,a=n[i%6],b=n[(i*2+1)%6===i%6?(i+1)%6:(i*2+1)%6];T(`${a} → ${b}`,28,y,24,'#4c515c','left',700);T(`${(1+i*7%9)*1000}`.replace(/(\d)(\d{3})$/,'$1,$2')+'원',332,y,24,'#4c515c','right',700)}
  ['모두의','기록은'].forEach((s,i)=>{const k=cl((t-.55-i*.3)/.4);if(!k)return;const b=back(k);g.save();g.translate(28+(1-b)*-320,250+i*120);T(s,0,0,i?112:112,i?'#ffd83d':'#fff','left',900);g.restore()})}
 else if(t<4.4){const u=t-2.5;bg('#ffd83d');[...'어떻게'].forEach((s,i)=>{const k=cl((u-i*.2)/.45);if(!k)return;const b=back(k);g.save();g.translate(90+i*90,140+i*140);g.rotate((1-b)*2.4+Math.sin(u*3+i)*.07);g.scale(b,b);T(s,0,62,176,'#15171b','center',900);g.restore()})}
 else if(t<7){const u=t-4.4;bg('#e3ebff');const k=sg(u,.9,1.35),sh=u>1.35&&u<1.7?Math.sin(u*90)*6*(1.7-u)/.35:0;T('받은 돈은 분명',28,176,30,'#555b66','left',800);const hot=k>0?'#e5273f':'#15171b',z=mix(88,64,k);
  g.font=`900 ${z}px ${F}`;const w0=g.measureText('3').width,w1=g.measureText('0').width*k;T('3',28+sh,292,z,hot,'left',900);if(k){g.save();g.beginPath();g.rect(28+w0,200,w1,110);g.clip();T('0',28+w0+sh,292-(1-k)*90,z,hot,'left',900);g.restore()}T(',000원',28+w0+w1+sh,292,z,hot,'left',900);
  const a=sg(u,1.5,1.9);line(part([[30,316],[326,316]],a),'#e5273f',6);T('누가 몰래 고치면?',28,400,37,`rgba(21,23,27,${a})`,'left',900)}
 else{const u=t-7;bg('#1f4bff');['모두의 기록','어떻게','지킬 수','있을까'].forEach((s,i)=>{const k=so(u,i*.16,i*.16+.6);g.save();g.beginPath();g.rect(0,92+i*92,360,98);g.clip();T(s,26,170+i*92+(1-k)*100,i?80:66,i===2?'#ffd83d':'#fff','left',900);g.restore()});T('글자가 내용대로 움직인다',28,510,18,`rgba(211,222,255,${sg(u,1,1.4)})`,'left',700)}
}
const land=[];for(let la=-84;la<=84;la+=3){const n=Math.round(120*Math.cos(la*Math.PI/180));for(let i=0;i<n;i++){const lo=-180+(i+.5)*360/n,r=Math.floor((90-la)/3),c=Math.min(119,Math.floor((lo+180)/3)),b=r*120+c;if(parseInt(MASK[b>>2],16)>>(3-(b&3))&1)land.push([la,lo])}}
const vec=(la,lo)=>[Math.cos(la)*Math.cos(lo),Math.cos(la)*Math.sin(lo),Math.sin(la)],rad=PI/180;
const LV=land.map(p=>vec(p[0]*rad,p[1]*rad));
const CT=[['서울',37.57,126.98],['뭄바이',19.08,72.88],['나이로비',-1.29,36.82],['런던',51.51,-.13],['뉴욕',40.71,-74.01],['샌프란시스코',37.77,-122.42]].map(c=>[c[0],vec(c[1]*rad,c[2]*rad)]);
const sl=(A,B,s,h)=>{const o=Math.acos(A[0]*B[0]+A[1]*B[1]+A[2]*B[2]),a=Math.sin((1-s)*o)/Math.sin(o),b=Math.sin(s*o)/Math.sin(o);return A.map((v,i)=>(v*a+B[i]*b)*h)};
function globe(t){
 bg('#d6e6ff');const LO=[118,80,42,0,-66,-112],LA=[26,18,14,30,30,30],f=cl((t-1)/1.45,0,5),i0=Math.min(4,Math.floor(f)),e=io(f-i0),L=mix(LO[i0],LO[i0+1],e)*rad,la=mix(LA[i0],LA[i0+1],e)*rad,R=160,cx=180,cy=300;
 const E=[-Math.sin(L),Math.cos(L),0],N=[-Math.sin(la)*Math.cos(L),-Math.sin(la)*Math.sin(L),Math.cos(la)],V=vec(la,L);
 const pr=v=>[cx+R*(v[0]*E[0]+v[1]*E[1]),cy-R*(v[0]*N[0]+v[1]*N[1]+v[2]*N[2]),v[0]*V[0]+v[1]*V[1]+v[2]*V[2]];
 const gr=g.createRadialGradient(cx-55,cy-65,20,cx,cy,R);gr.addColorStop(0,'#3d74ff');gr.addColorStop(1,'#1235c4');dot(cx,cy,R,gr);
 g.fillStyle='#fff';for(const v of LV){const q=pr(v);if(q[2]<.03)continue;g.globalAlpha=.3+.6*q[2];g.beginPath();g.arc(q[0],q[1],.7+1.7*q[2],0,TAU);g.fill()}g.globalAlpha=1;
 for(let i=0;i<5;i++){const k=i<i0?1:i===i0?e:0;if(!k)continue;let run=[],last;for(let s=0;s<=48;s++){if(s/48>k)break;const q=pr(sl(CT[i][1],CT[i+1][1],s/48,1+.16*Math.sin(s/48*PI)));if(q[2]>0||Math.hypot(q[0]-cx,q[1]-cy)>R)run.push(q),last=q;else{if(run.length>1)line(run,'#ffd83d',4);run=[];last=0}}if(run.length>1)line(run,'#ffd83d',4);if(k<1&&last){RR(last[0]-9,last[1]-9,18,18,3,'#15171b');RR(last[0]-5,last[1]-5,10,10,1.5,'#ffd83d')}}
 const got=i=>i===0?t>.4:f>=i-.02;CT.forEach(([s,v],i)=>{if(!got(i))return;const q=pr(v);if(q[2]<.2)return;g.globalAlpha=cl((q[2]-.2)*5);dot(q[0],q[1],6.5,'#ffd83d');dot(q[0],q[1],3,'#15171b');g.font=`800 15px ${F}`;const w=g.measureText(s).width+16;RR(q[0]-w/2,q[1]+12,w,26,4,'#15171b');T(s,q[0],q[1]+30,15,'#fff','center',800);g.globalAlpha=1});
 T('장부를 모두가 나눠 갖는다',24,56,28,'#15171b','left',900);T('새 거래가 온 세계 컴퓨터로 퍼지는 과정',24,85,16,'#3c465c','left',600);
 for(let i=0;i<6;i++){const o=got(i),x=24+i*30;RR(x,488,24,30,3,o?'#1f4bff':'#b7cdf2');if(o)for(let j=0;j<3;j++)RR(x+5,496+j*7,j===2?14:14,2.5,1,j===2?'#ffd83d':'#fff')}
 T(CT.filter((_,i)=>got(i)).length+'곳',336,516,34,'#15171b','right',900);T('같은 기록을 가진 곳',336,540,14,'#3c465c','right',600)
}
function bento(t){
 bg('#eef1f6');T('학교 도서관의 한 해',22,54,28,'#15171b','left',900);T('예시 자료',338,54,14,'#555b66','right',600);
 const tile=(i,x,y,w,h,c,fn)=>{const k=cl((t-.15-i*.16)/.55);if(!k)return;const b=back(k);g.save();g.translate(x+w/2,y+h/2);g.scale(b,b);g.globalAlpha=cl(k*2);g.translate(-w/2,-h/2);g.beginPath();g.roundRect(0,0,w,h,14);g.clip();g.fillStyle=c;g.fillRect(0,0,w,h);fn(w,h,t-.3-i*.16);g.restore()};
 tile(0,18,76,324,158,'#1f4bff',(w,h,u)=>{const n=Math.round(129*sg(u,.1,1.8));for(let i=0;i<129;i++){const x=172+(i%13)*11,y=20+(i/13|0)*12.4;dot(x,y,3.6,i<n?(i%7===3?'#ffd83d':'#fff'):'#1236c0')}T(n,16,92,68,'#fff','left',900);T('새로 들어온 책(권)',17,128,15,'#d3deff','left',700)});
 tile(1,18,244,157,120,'#ffd83d',(w,h,u)=>{T(Math.round(2480*sg(u,.1,1.8)).toLocaleString('ko-KR'),14,66,46,'#15171b','left',900);T('한 해 대출 권수',15,96,15,'#4d4000','left',700)});
 tile(2,185,244,157,120,'#15171b',(w,h,u)=>{T(Math.round(24*sg(u,.1,1.5))+'명',14,60,44,'#ffd83d','left',900);T('함께 읽는',15,84,14,'#fff','left',700);T('독서 동아리',15,103,14,'#fff','left',700)});
 tile(3,18,374,324,168,'#fff',(w,h,u)=>{T('많이 빌린 분야',16,30,16,'#15171b','left',800);[['문학',42],['과학',31],['역사',18]].forEach(([s,n],i)=>{const y=48+i*39,k=sg(u,.3+i*.18,1.3+i*.18);RR(16,y,250*n/42*k,31,5,i?'#5d88ff':'#1f4bff');T(s,27,y+21,15,`rgba(255,255,255,${k})`,'left',800);T(Math.round(n*k)+'%',24+250*n/42*k,y+22,17,'#15171b','left',900)})});
}
function turn(t){
 bg('#ffd83d');const yaw=t/8*TAU-.5,p=view(180,318,yaw,.26,1.12),w=150,d=20,h=200;
 g.save();g.translate(180,428);g.scale(1,.27);dot(0,52,136,'#c99c00');dot(0,0,136,'#fff');for(let i=0;i<36;i++){const a=i/36*TAU+yaw;line([[126*Math.cos(a),126*Math.sin(a)],[132*Math.cos(a),132*Math.sin(a)]],'#15171b',2)}g.restore();
 poly([[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(q=>{const a=p(q[0]*1.12,q[1]*1.9,-h/2);return[a[0]+8,a[1]+3]}),'rgba(21,23,27,.22)');
 const c=Math.cos(yaw),s=Math.sin(yaw),sh=v=>{g.fillStyle=`rgba(0,0,20,${v})`};
 const link=(x,y,a,col)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.roundRect(-27,-14,54,28,14);g.strokeStyle=col;g.lineWidth=8;g.stroke();g.restore()};
 const front=()=>face(p,[-w/2,d/2,h/2],[1,0,0],[0,0,-1],()=>{g.save();g.beginPath();g.rect(0,0,w,h);g.clip();g.fillStyle='#1f4bff';g.fillRect(0,0,w,h);[[6,186,'#5d88ff'],[42,160,'#fff'],[78,134,'#ffd83d'],[114,108,'#fff'],[150,82,'#5d88ff']].forEach(([x,y,k])=>link(x,y,-.62,k));T('함께 읽는',12,34,17,'#fff','left',900);T('데이터',11,64,29,'#fff','left',900);g.restore();sh(.28*Math.max(0,-s)+.18*(1-c));g.fillRect(0,0,w,h)});
 const backf=()=>face(p,[w/2,-d/2,h/2],[-1,0,0],[0,0,-1],()=>{g.fillStyle='#1f4bff';g.fillRect(0,0,w,h);T('숫자 속에',14,42,19,'#fff','left',900);T('숨어 있는',14,67,19,'#fff','left',900);T('이야기',14,92,19,'#fff','left',900);RR(88,160,50,28,2,'#fff');for(let i=0;i<14;i++){g.fillStyle='#15171b';g.fillRect(92+i*3,164,rnd(i)>.5?2:1,20)}sh(.2*(1+c));g.fillRect(0,0,w,h)});
 const spine=()=>face(p,[-w/2,-d/2,h/2],[0,1,0],[0,0,-1],()=>{g.fillStyle='#1236c0';g.fillRect(0,0,d,h);[...'데이터'].forEach((q,i)=>T(q,d/2,30+i*17,13,'#fff','center',900))});
 const pages=()=>face(p,[w/2,d/2,h/2],[0,-1,0],[0,0,-1],()=>{g.fillStyle='#e9ebf0';g.fillRect(0,0,d,h);for(let i=3;i<d-2;i+=2.4){g.fillStyle='#c5c9d2';g.fillRect(i,0,.7,h)}g.fillStyle='#1f4bff';g.fillRect(0,0,2,h);g.fillRect(d-2,0,2,h)});
 s>0?pages():spine();c>0?front():backf();
 face(p,[-w/2,-d/2,h/2],[1,0,0],[0,1,0],()=>{g.fillStyle='#1f4bff';g.fillRect(0,0,w,d);g.fillStyle='#fff';g.fillRect(2,2,w-2,d-4)});
 T('돌려 보면 다 보인다',24,56,30,'#15171b','left',900);T('상상으로 그린 책 한 권',24,85,16,'#4d4000','left',600);
 T(c>.55?'앞표지':c<-.55?'뒤표지':s>0?'옆면':'책등',180,528,26,'#15171b','center',900)
}
const LK={sh:new Path2D('M-54 4V-34A54 54 0 0 1 54 -34V4H30V-34A30 30 0 0 0 -30 -34V4Z'),bd:new Path2D('M-60 0H60A14 14 0 0 1 74 14V100A14 14 0 0 1 60 114H-60A14 14 0 0 1 -74 100V14A14 14 0 0 1 -60 0ZM0 32A15 15 0 0 0 -8 60L-13 86H13L8 60A15 15 0 0 0 0 32Z'),
 ky:new Path2D('M0 -11H112A44 44 0 1 1 112 11H40V30H26V11H18V25H4V11H0ZM154 -21A21 21 0 1 0 154 21A21 21 0 1 0 154 -21Z')};
const px=document.createElement('canvas').getContext('2d'),DT={};for(const k in LK){const a=k==='ky'?.26:1.31,c=Math.cos(a),s=Math.sin(a);DT[k]=[];for(let i=-45;i<=45;i++)for(let j=-45;j<=45;j++){const x=(i*c-j*s)*5.4,y=(i*s+j*c)*5.4;if(px.isPointInPath(LK[k],x,y,'evenodd'))DT[k].push([x,y])}}
function riso(t){
 const f=Math.floor(t*9),q=f/9;bg('#f8f8f5');const j=n=>1.4*(rnd(f+n)-.5);
 g.save();g.globalCompositeOperation='multiply';
 const pt=(k,x,y,s,r,flat,ink,sz,n)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.save();g.translate(3.5+j(n),3+j(n+1));g.fillStyle=flat;g.fill(LK[k],'evenodd');g.restore();g.translate(j(n+2),j(n+3));g.fillStyle=ink;g.beginPath();for(const[a,b]of DT[k]){const r=sz*(.8+.35*cl((b+90)/200));g.moveTo(a+r,b);g.arc(a,b,r,0,TAU)}g.fill();g.restore()};
 const inn=so(q,1,2.2),turn=sg(q,2.4,2.9),op=back(cl((q-2.9)/.5)),en=so(q,0,.7),X=150,Y=250,S=1.28;
 pt('sh',X,Y-(q>2.9?op*16:0)+(1-en)*-300,S,0,'#ffe04a','#ff4f7d',2.3,1);
 pt('bd',X,Y+(1-en)*-300,S,q>2.9&&q<3.3?.03*(f%2?1:-1):0,'#ffcf2e','#ff4f7d',2.5,5);
 pt('ky',mix(420,X-4,inn),Y+58,1.02,-.0+turn*.5,'#5aa6ff','#0b3fae',2.4,9);
 const dbl=(s,x,y,z)=>{T(s,x+j(12),y,z,'#0074d9','left',900);T(s,x+2.5+j(13),y+2,z,'#ff4fa8','left',900)};
 dbl('정보 보안',24,76,58);T('비밀번호가 하는 일',25,106,17,'#0074d9','left',700);
 dbl(q<2.9?'열쇠가 맞을까':'열렸다!',24,492,42);T(q<2.9?'아무나 열 수 없어야 안전하다':'맞는 열쇠를 가진 사람만 연다',25,524,17,'#0074d9','left',700);g.restore();
 g.fillStyle='#f8f8f5';for(let i=0;i<420;i++)g.fillRect(rnd(i+f*3)*360,rnd(i*2.7+f)*560,1.1,1.1)
}
function holo(t){
 bg('#1c1d21');const a=Math.sin(t/6*TAU),b=Math.cos(t/6*TAU),W=236,H=350;
 T('움직이는 수료 카드',24,56,30,'#fff','left',900);T('기울이면 빛깔이 흐른다',24,85,16,'#b0b5bf','left',600);
 g.save();g.translate(180+a*4,316);g.transform(1-.1*Math.abs(a),a*.07,b*.06,1-.03*Math.abs(b),0,0);
 RR(-W/2-a*12,-H/2+16,W,H,18,'rgba(0,0,0,.45)');g.beginPath();g.roundRect(-W/2,-H/2,W,H,18);g.save();g.clip();
 const foil=(o,al,x0,y0,x1,y1)=>{const l=g.createLinearGradient(x0,y0,x1,y1);for(let i=0;i<=12;i++)l.addColorStop(i/12,`hsla(${(i*60+o+720)%360},95%,76%,${al})`);g.fillStyle=l;g.fillRect(-W/2,-H/2,W,H)};
 g.fillStyle='#dfe6f2';g.fillRect(-W/2,-H/2,W,H);foil(a*170+190,1,-W/2,-H/2,W/2,H/2);foil(-b*140,.45,W/2,-H/2,-W/2,H/2);
 g.lineWidth=1;for(let i=-40;i<60;i++){g.strokeStyle=`rgba(255,255,255,${.1+.35*Math.pow(Math.max(0,Math.sin(i*.28+a*4)),3)})`;g.beginPath();g.moveTo(i*9-W/2,-H/2);g.lineTo(i*9-W/2+H*.6,H/2);g.stroke()}
 T('수료',a*5,24,132,'rgba(255,255,255,.75)','center',900);T('수료',-a*3,20,132,'#15171b','center',900);
 T('모션 스타일 과정',-W/2+20,-H/2+36,17,'#15171b','left',800);T('10가지 완주',W/2-20,70,17,'#15171b','right',800);
 g.fillStyle='#15171b';g.fillRect(-W/2,H/2-86,W,86);T('움직이는',-W/2+20,H/2-52,20,'#ffd83d','left',900);T('디자인 사전',-W/2+20,H/2-24,24,'#ffd83d','left',900);T('2026',W/2-18,H/2-25,20,'#fff','right',800);
 const sx=a*210,s=g.createLinearGradient(sx-70,-60,sx+70,60);s.addColorStop(0,'rgba(255,255,255,0)');s.addColorStop(.5,'rgba(255,255,255,.6)');s.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=s;g.fillRect(-W/2,-H/2,W,H);g.restore();
 g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1.5;g.beginPath();g.roundRect(-W/2,-H/2,W,H,18);g.stroke();g.restore();
 T('끝까지 해낸 사람에게',180,536,18,'#fff','center',800)
}
const G=6,ek=(a,b)=>[a,b].sort((x,y)=>x-y).join('-'),id=(x,y)=>y*G+x,walls=[[[1,5],[2,5]],[[1,4],[1,3]],[[2,3],[2,2]],[[2,1],[3,1]],[[3,2],[3,1]],[[4,1],[5,1]],[[1,1],[1,0]]],ws=new Set(walls.map(w=>ek(id(...w[0]),id(...w[1]))));
function way(s,e){const D={[s]:0},V={},q=[s];while(q.length){const n=q.shift(),x=n%G,y=n/G|0;for(const[a,b]of[[1,0],[0,-1],[-1,0],[0,1]]){const X=x+a,Y=y+b,m=id(X,Y);if(X<0||Y<0||X>=G||Y>=G||m in D||ws.has(ek(n,m)))continue;D[m]=D[n]+1;V[m]=n;q.push(m)}}const r=[];for(let n=e;n!==undefined;n=V[n])r.unshift(n);return r}
const ST=[id(0,5),id(2,3),id(1,0),id(5,1)],LG=[0,1,2].map(i=>way(ST[i],ST[i+1])),TT=LG.reduce((a,r)=>a+r.length-1,0);
function map3(t){
 bg('#e6edf7');const p=view(180,308,mix(.42,.78,(1-Math.cos(t/10*TAU))/2),.82,.9),s=46,o=-s*2.5,P=n=>[o+(n%G)*s,o+(n/G|0)*s],m=20,Q=[[o-m,o-m],[-o+m,o-m],[-o+m,-o+m],[o-m,-o+m]];
 poly(Q.map(q=>p(...q,-10)),'#9fb0c9');poly(Q.map(q=>p(...q)),'#c9d5e6');
 for(let i=0;i<G;i++){line([p(o+i*s,o),p(o+i*s,-o)],'#fff',9);line([p(o,o+i*s),p(-o,o+i*s)],'#fff',9)}
 walls.forEach(([a,b])=>{const A=P(id(...a)),B=P(id(...b)),q=p((A[0]+B[0])/2,(A[1]+B[1])/2);line([[q[0]-6,q[1]-5],[q[0]+6,q[1]+5]],'#e5273f',3.5);line([[q[0]+6,q[1]-5],[q[0]-6,q[1]+5]],'#e5273f',3.5)});
 const ks=LG.map((_,i)=>sg(t,1.4+i*2.1,3.1+i*2.1)),rp=LG.map((r,i)=>part(r.map(n=>p(...P(n),1)),ks[i])),col=['#1f4bff','#1f4bff','#1f4bff'];rp.forEach((r,i)=>ks[i]&&line(r,col[i],8));
 const B=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++){const x=o+(i+.5)*s,y=o+(j+.5)*s;B.push([x,y,p(x,y)[1],i*5+j])}B.sort((a,b)=>a[2]-b[2]);
 for(const[x,y,,n]of B){const r=rnd(n+3),up=back(cl((t-n*.02)/.5)),park=r<.22,h=(park?2:7+r*22)*up,z=13,c=park?['#6fce8d','#4aa868','#3f955b']:n%6===1?['#ffe680','#e3bb1c','#cba512']:['#fff','#aebcd3','#8fa1bf'];
  poly([[x+z,y-z,0],[x+z,y+z,0],[x+z,y+z,h],[x+z,y-z,h]].map(q=>p(...q)),c[2]);poly([[x-z,y+z,0],[x+z,y+z,0],[x+z,y+z,h],[x-z,y+z,h]].map(q=>p(...q)),c[1]);poly([[x-z,y-z,h],[x+z,y-z,h],[x+z,y+z,h],[x-z,y+z,h]].map(q=>p(...q)),c[0])}
 rp.forEach((r,i)=>{if(!ks[i])return;g.globalAlpha=.55;line(r,'#1f4bff',5);g.globalAlpha=1;if(ks[i]<1){const e=r[r.length-1];dot(e[0],e[1],9,'#15171b');dot(e[0],e[1],4.5,'#ffd83d')}});
 ST.map((n,i)=>[n,i,p(...P(n))]).sort((a,b)=>a[2][1]-b[2][1]).forEach(([n,i,q])=>{const k=cl((t-.3-i*.15)/.5);if(!k)return;const on=i===0||ks[i-1]>=1,y=q[1]-34*(1-back(k));g.beginPath();g.moveTo(q[0],y);g.bezierCurveTo(q[0]-6,y-14,q[0]-19,y-20,q[0]-19,y-34);g.arc(q[0],y-34,19,PI,0);g.bezierCurveTo(q[0]+19,y-20,q[0]+6,y-14,q[0],y);g.fillStyle=i===0?'#15171b':on?'#1f4bff':'#fff';g.fill();if(!on){g.strokeStyle='#1f4bff';g.lineWidth=2;g.stroke()}T(i?i:'출발',q[0],y-(i?27:29),i?20:13,on?'#fff':'#1f4bff','center',900)});
 const dn=ks.filter(k=>k>=1).length;T('오늘 들를 곳은 세 곳',24,56,30,'#15171b','left',900);T('막힌 길을 피해 가장 짧은 동선으로',24,85,16,'#44516a','left',600);
 T(dn<3?`${dn}곳 방문 완료`:'오늘 방문 끝!',24,526,32,'#1f4bff','left',900);T('예시 지도',336,526,15,'#44516a','right',600)
}
const HG='가나다마바사아자차카타하고노도모보소오조',RW=[['0302','개학식','새 학년 시작'],['0504','운동회','운동장, 오전 9시'],['0717','방학식','여름 방학 시작'],['1023','학예회','강당, 오후 2시']];
function flap(x,y,w,h,cur,nxt,k,col,cn){
 const half=(s,top,sy,sh,c)=>{g.save();g.translate(x,y+h/2);g.scale(1,sy);g.beginPath();g.roundRect(0,top?-h/2:0,w,h/2,top?[6,6,0,0]:[0,0,6,6]);g.clip();g.fillStyle=top?'#34363c':'#2b2d32';g.fillRect(0,-h/2,w,h);T(s,w/2,h*.215,/[가-힣]/.test(s)?w*.8:w*.98,c,'center',800);if(sh){g.fillStyle=`rgba(0,0,0,${sh})`;g.fillRect(0,-h/2,w,h)}g.restore()};
 half(nxt,1,1,0,cn);half(cur,0,1,0,col);if(k<.5)half(cur,1,Math.max(.02,Math.cos(k*PI)),k,col);else half(nxt,0,Math.max(.02,-Math.cos(k*PI)),(1-k)*.6,cn);
 g.fillStyle='#15171b';g.fillRect(x,y+h/2-.5,w,1)}
function split(t){
 bg('#15171b');T('학교 행사 안내판',24,56,30,'#fff','left',900);T('차르륵 넘어가는 예시 일정',24,85,16,'#b0b5bf','left',600);
 RW.forEach(([d,n,s],r)=>{const y=112+r*106,t0=.3+r*1.35,c0=r===0?'#ffd83d':'#fff';[...d,...n].forEach((v,c)=>{const N=7+c*2,u=(t-t0-c*.05)/.08,i=Math.floor(u),x=24+c*44+(c>1&&d[2]!=='월'?6:3)*(c>1)+(c>3?8:0),w=40-(c>3?0:3),se=j=>j<0?' ':j>=N?v:c>3||v==='월'?HG[(j*7+c*3)%HG.length]:v===' '?String(j%10):String((+v+j*3)%10);
   if(i<0)flap(x,y,w,64,' ',' ',0,c0,c0);else if(i>=N)flap(x,y,w,64,v,v,0,c0,c0);else flap(x,y,w,64,se(i-1),se(i),u-i,'#fff',i>=N-1?c0:'#fff')});
  if(d[2]!=='월'&&t>t0+1)dot(24+88+0,y+50,2.4,c0);
  T(s,24,y+87,15,`rgba(200,205,215,${sg(t,t0+1.4,t0+1.8)})`,'left',600)});
 if(t>7.2&&(t*1.6|0)%2===0||t>9)dot(330,49,8,'#ffd83d')
}
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]];
const BP=[[[[20,476],[340,476]],.6,1.2,3],[rect(44,380,250,96),1,1.6,2.6],[rect(44,284,250,96),1.4,2,2.6],[rect(44,188,250,96),1.8,2.4,2.6],[[[30,188],[169,140],[308,188],[30,188]],2.2,2.8,2.6]];
for(let i=0;i<10;i++)BP.push([rect(56+i*23.2,424,17,38),2.8+i*.05,3.2+i*.05,1.6]);
[[56,328,92],[96,342,120],[150,356,132]].forEach((r,i)=>BP.push([rect(r[0],r[1],r[2],9),3.3+i*.12,3.7+i*.12,1.6]));
for(let i=0;i<14;i++)BP.push([rect(56+(i%7)*33.3,232+(i/7|0)*24,27,17),3.8+i*.04,4.1+i*.04,1.5]);
function blue(t){
 bg('#1546c8');const q=sg(t,0,.7);for(let i=0;i<=36;i++){g.fillStyle=`rgba(255,255,255,${i%5?.07:.17})`;g.fillRect(i*10,0,1,560*q)}for(let i=0;i<=56;i++){g.fillStyle=`rgba(255,255,255,${i%5?.07:.17})`;g.fillRect(0,i*10,360*q,1)}
 g.fillStyle='#1546c8';g.fillRect(20,28,300,66);T('웹사이트 설계도',24,56,30,'#fff','left',900);T('3층 건물처럼 쌓은 구조',24,85,16,'#c8d6ff','left',600);
 for(const[p,a,b,w]of BP){const k=sg(t,a,b);if(k){const l=part(p,k);line(l,'#fff',w);if(k<1)dot(...l[l.length-1],3.2,'#ffd83d')}}
 [['3층  자료 입력',216,4.3],['2층  일정표',312,4.5],['1층  첫 화면',408,4.7]].forEach(([s,y,a])=>T(s,56,y,16,`rgba(255,255,255,${sg(t,a,a+.4)})`,'left',800));
 const k=sg(t,5,5.5);if(k){g.globalAlpha=k;line(part([[294,236],[326,236],[326,428],[300,428]],k),'#ffd83d',2);line([[326,332],[300,332]],'#ffd83d',2);for(const y of[332,428])poly([[296,y],[305,y-5],[305,y+5]],'#ffd83d');for(let i=0;i<3;i++){const v=((t*.6+i/3)%1);dot(326,mix(236,428,v),4,'#fff')}g.globalAlpha=1;
  const n=(t-5.4)*5;for(let i=0;i<14;i++)if(n>i)RR(58+(i%7)*33.3,234+(i/7|0)*24,23,13,0,'#ffd83d');[[56,328,92],[96,342,120],[150,356,132]].forEach((r,i)=>{g.fillStyle='#ffd83d';g.fillRect(r[0]+1.5,r[1]+1.5,(r[2]-3)*sg(t,6.2+i*.2,7.4+i*.2),6)});for(let i=0;i<10;i++)if(t>7.2+i*.1)RR(58+i*23.2,426,13,34,0,'#ffd83d')}
 T('3층에 적으면 아래층이 채워진다',24,524,20,`rgba(255,255,255,${sg(t,5.4,5.9)})`,'left',800)
}
function explode(t){
 bg('#23252a');const k=sg(t,.8,2.4)*(1-sg(t,7.4,8.6)),w=116,d=156,p=view(126,322,-.68+.06*Math.sin(t/9.6*TAU),.56,1);
 const TH=[5,8,24,6,5],lay=[
 ['뒤표지','책을 감싸는 마지막 장','#1236c0','#1f4bff',()=>{RR(62,122,44,24,2,'#fff')}],
 ['부록','참고 자료','#cfa91c','#ffd83d',()=>{RR(12,14,50,9,2,'#15171b');for(let i=0;i<7;i++)RR(12,36+i*14,i%3===2?60:92,4,2,'#8a7212')}],
 ['본문','읽고 해 보는 알맹이','#c3c8d2','#fff',()=>{RR(10,12,60,10,2,'#1f4bff');RR(10,30,96,46,4,'#d6e6ff');[24,58,92].forEach((x,i)=>{RR(x-9,44,18,18,3,i===1?'#ffd83d':'#1f4bff');if(i<2)RR(x+9,51,16,4,0,'#15171b')});for(let i=0;i<5;i++)RR(10,88+i*12,i===4?50:96,4,2,'#aab0bc')}],
 ['앞부속','차례와 책 안내','#aeb6c6','#eef1f6',()=>{T('차례',12,30,18,'#15171b','left',900);for(let i=0;i<5;i++){RR(12,46+i*20,10,10,2,'#1f4bff');RR(28,49+i*20,76,4,2,'#aab0bc')}}],
 ['앞표지','책의 첫인상','#1236c0','#1f4bff',()=>{T('함께 읽는',10,26,14,'#fff','left',900);T('데이터',10,50,24,'#fff','left',900);[[22,136,'#5d88ff'],[52,114,'#fff'],[82,92,'#ffd83d']].forEach(([x,y,c])=>{g.save();g.translate(x,y);g.rotate(-.62);g.beginPath();g.roundRect(-23,-12,46,24,12);g.strokeStyle=c;g.lineWidth=7;g.stroke();g.restore()})}]];
 const base=[];let z0=0;TH.forEach(h=>{z0+=h;base.push(z0)});const ex=i=>base[i]-24+(i-2)*62*k-(i<2?6*k:0)+(i>2?0:0);
 const q0=p(0,0,ex(0)-12);g.save();g.translate(q0[0]+4,q0[1]+8);g.scale(1,.52);dot(0,0,104,'rgba(0,0,0,.28)');g.restore();
 lay.forEach(([n,s,side,top,fn],i)=>{const z=ex(i),th=TH[i];for(let q=0;q<=th;q+=.5)face(p,[-w/2,-d/2,z+q-th],[1,0,0],[0,1,0],()=>{g.fillStyle=q===th?top:i===2&&(q*2|0)%4===0?'#e6e9ef':side;g.fillRect(0,0,w,d)});face(p,[-w/2,-d/2,z],[1,0,0],[0,1,0],fn);
  const j=4-i,a=sg(t,2+j*.22,2.5+j*.22)*(1-sg(t,7,7.4));if(a){const e=p(w/2,-d/2+10,z),y=e[1];line(part([[e[0]+2,y],[238,y]],a),'#ffd83d',1.5);dot(e[0]+2,y,3.2,'#ffd83d');g.globalAlpha=a;T(n,244,y+3,18,'#fff','left',900);if(s.length>10){const c=s.indexOf(' ',s.length/2-1);T(s.slice(0,c),244,y+21,13,'#c3c8d2','left',600);T(s.slice(c+1),244,y+37,13,'#c3c8d2','left',600)}else T(s,244,y+21,13,'#c3c8d2','left',600);g.globalAlpha=1}});
 T('책 분해도',24,56,30,'#fff','left',900);T('책 한 권을 겹겹이 열어 보면',24,85,16,'#c3c8d2','left',600)
}


const M={kinetic:[kinetic,10],globe:[globe,9],bento:[bento,7],turn:[turn,8],riso:[riso,8],holo:[holo,6],map:[map3,10],flap:[split,10],blue:[blue,10],explode:[explode,9.6]};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,live=new Set();
let last=0,run=0;
function paint(c){const m=M[c.dataset.mv],w=Math.round(c.clientWidth*Math.min(2,devicePixelRatio||1));if(!m||!w)return;const h=Math.round(w*560/360);if(c.width!==w||c.height!==h){c.width=w;c.height=h}g=c.getContext('2d');g.setTransform(w/360,0,0,w/360,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';m[0](c._t)}
function tick(n){run=0;const dt=Math.min(.05,(n-last)/1000);last=n;live.forEach(c=>{if(!c.isConnected){live.delete(c);return}if(!c._go)return;const d=M[c.dataset.mv][1];c._t+=dt;if(c._t>=d){if(still){c._t=d*.62;c._go=false}else c._t%=d}paint(c)});wake()}
function wake(){if(!run&&[...live].some(c=>c._go)){run=1;requestAnimationFrame(tick)}}
const io2=new IntersectionObserver(es=>{es.forEach(e=>{const c=e.target;if(e.isIntersecting){live.add(c);paint(c)}else live.delete(c)});wake()});
const scan=()=>document.querySelectorAll('canvas[data-mv]').forEach(c=>{if(c._on||!M[c.dataset.mv])return;c._on=1;c._t=still?M[c.dataset.mv][1]*.62:0;c._go=!still;io2.observe(c)});
const replay=c=>{c._t=0;c._go=true;wake()};
window.MV={html:(k,name)=>'<canvas class="mvc" data-mv="'+k+'" role="img" aria-label="'+name+' 움직이는 견본"></canvas>',replay:st=>st.querySelectorAll('canvas[data-mv]').forEach(replay)};
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('canvas[data-mv]');if(c)replay(c)});
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});scan();
const redraw=()=>live.forEach(paint);addEventListener('resize',redraw);if(document.fonts)document.fonts.addEventListener('loadingdone',redraw);
})();
