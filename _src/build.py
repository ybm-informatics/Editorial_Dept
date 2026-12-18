"""draft 페이지 빌드: python3 _src/build.py (저장소 맨 위에서)
- _src/all_tpl.html  -> draft/index.html (1층)
- _src/teams_tpl.html -> draft/teams.html (3층)
- _src/meeting_tpl.html + meeting.json -> draft/meeting.html (회의 자료, index.html 첫 <style>과 #hxcss를 가져다 씀)
- draft/roadmap.html, guide.html, site.css, db.js 는 직접 고침
- 끝에 data.js·db.js·site.css 캐시 꼬리표(?v=)를 새로 붙임
공개 루트(저장소 맨 위 index.html 등)는 건드리지 않음."""
import json,os,re,time
S=os.path.dirname(os.path.abspath(__file__))+'/';O=os.path.join(S,'..','draft')+'/'
navcss=open(S+'nav.css',encoding='utf8').read()
def nav(cur):
    L=[('index.html','1','10대 전략'),('roadmap.html','2','3개년 실행 일정'),('teams.html','3','팀·TF별 실행 방안')]
    return '<nav class="fl" aria-label="로드맵 층"><span class="fx">로드맵 층</span>'+'<i>›</i>'.join(f'<a href="{h}"{" aria-current=\"page\"" if h==cur else ""}><b>{n}</b>{t}</a>' for h,n,t in L)+'</nav>'
for tpl,out,data in [('all_tpl.html','index.html','all_data.js'),('teams_tpl.html','teams.html',None)]:
    s=open(S+tpl,encoding='utf8').read().replace('/*NAV*/',navcss).replace('<!--NAVHTML-->',nav(out))
    if data: s=s.replace('<!--DATA-->',open(S+data,encoding='utf8').read())
    open(O+out,'w',encoding='utf8').write(s);print('built',out)
idx=open(O+'index.html',encoding='utf8').read();base=idx[idx.index('<style>')+7:idx.index('</style>')]
a=idx.index('<style id="hxcss">');base+='\n'+idx[a+len('<style id="hxcss">'):idx.index('</style>',a)]
t=open(S+'meeting_tpl.html',encoding='utf8').read();m=json.load(open(S+'meeting.json',encoding='utf8'))
t=t.replace('/*BASE*/',base).replace('__NITEMS__',str(m['nitems'])).replace('__NSUBS__',str(m['nsubs'])).replace('__AGREE__',str(m['agree'])).replace('__DATA__',json.dumps(m,ensure_ascii=False).replace('</','<\\/'))
open(O+'meeting.html','w',encoding='utf8').write(t);print('built meeting.html')
v=time.strftime('%m%d%H%M')
for f in ['index','roadmap','teams','guide','meeting']:
    p=O+f+'.html';s=open(p,encoding='utf8').read()
    s=re.sub(r'(src|href)="(data\.js|db\.js|site\.css)(\?v=\d+)?"',lambda x:f'{x.group(1)}="{x.group(2)}?v={v}"',s)
    open(p,'w',encoding='utf8').write(s)
print('stamped',v)
