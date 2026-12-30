/* 디사블 작업실 사이드바 — 새 페이지는 PAGES에 한 줄만 더하면 모든 페이지 메뉴에 나타남 */
(function () {
  var PAGES = [
    { step: 1, group: '단원 구성', items: [
      { href: '', title: '단원 구성 교차 검증', note: '사람·클로드·GPT 세 안, 차시 합의안', date: '12. 18.' }
    ] },
    { step: 2, group: '목차 확정', items: [
      { href: 'toc/', title: '목차 구성안', note: '확정 목차, 제목안 비교, 집필 키워드', date: '12. 18.' },
      { href: 'plan/', title: '목차·재배치·플랫폼 한눈에', note: '확정 목차, 초고 재배치도, 플랫폼 노선도', date: '12. 23.' },
      { href: 'map/', title: '책 구조 한눈에', note: '관계도·흐름도·보안 등 그림 9장', date: '12. 18.' }
    ] },
    { step: 3, group: '집필 세목', items: [
      { href: 'detail/', title: '세부 목차', note: '소단원·본문·그림·활동 (클로드·GPT 합의안)', date: '12. 23.' }
    ] },
    { step: 4, group: '원고 집필', items: [
      { href: 'terms/', title: '편수자료 검색', note: '교과서 용어와 표기 찾기', date: '12. 23.' }
    ] },
    { step: 5, group: '편집·조판', items: [
      { href: 'sample/', title: '교과서 견본·실습 화면', note: '해시함수 중단원 견본과 비밀번호 실습실', date: '12. 30.' }
    ] },
    { step: 6, group: '인정 심의', items: [] },
    { step: 7, group: '발행', items: [] },
    { room: '디사블 자료실', group: '보고와 시장 조사', items: [
      { href: 'review/', title: '개발 검토 보고', note: '비밀번호 필요', date: '12. 23.' },
      { href: 'survey/', title: '시장 조사', note: '비밀번호 필요', date: '12. 23.' }
    ] },
    { group: '인천 관내 현황', items: [
      { href: '../incheon-subjects/', title: '고시 외 과목 통계', note: '고등학교 129교 개설 현황', date: '' },
      { href: '../incheon-subjects/search/', title: '학교별 개설 과목 검색', note: '학교 이름과 지도로 찾기', date: '' }
    ] }
  ];

  var me = document.currentScript;
  var base = new URL('.', me.src).pathname; // .../blockchain/
  var here = location.pathname.replace(/index\.html$/, '');

  var css = '' +
    ':root{--sw:252px}' +
    '.sb{position:fixed;z-index:40;top:0;left:0;bottom:0;width:var(--sw);display:flex;flex-direction:column;background:light-dark(rgba(241,245,249,.82),rgba(15,23,42,.82));-webkit-backdrop-filter:blur(20px) saturate(170%);backdrop-filter:blur(20px) saturate(170%);border-right:1px solid light-dark(#c3cdd9,#334155);font-family:"Pretendard Variable",Pretendard,-apple-system,system-ui,"Malgun Gothic",sans-serif;word-break:keep-all}' +
    '.sb .sbh{padding:20px 18px 14px;border-bottom:1px solid light-dark(#dbe2ea,#334155)}' +
    '.sb .sbh b{display:block;font-size:17px;font-weight:900;letter-spacing:-.02em;color:light-dark(#0b1220,#e2e8f0)}' +
    '.sb .sbh span{display:block;font-size:12.5px;color:light-dark(#36445a,#94a3b8);margin-top:2px}' +
    '.sb nav{flex:1;overflow-y:auto;padding:10px 10px 20px}' +
    '.sb .gr{font-size:12px;font-weight:800;color:light-dark(#0e7490,#5ec1d8);padding:12px 8px 6px;letter-spacing:.02em}' +
    '.sb .gr.st{display:flex;align-items:center;gap:8px;font-size:13px}' +
    '.sb .gr em{font-style:normal;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#0e7490;color:#fff;font-size:11.5px}' +
    '.sb .gr i{font-style:normal;font-size:11.5px;font-weight:600;margin-left:auto}' +
    '.sb .gr.no{color:light-dark(#36445a,#94a3b8);padding-block:5px}.sb .gr.no em{background:none;color:inherit;box-shadow:inset 0 0 0 1.5px light-dark(#94a3b8,#64748b)}' +
    '.sb .rm{margin:18px -10px 0;padding:16px 18px 2px;border-top:1px solid light-dark(#c3cdd9,#334155);font-size:17px;font-weight:900;letter-spacing:-.02em;color:light-dark(#0b1220,#e2e8f0)}' +
    '.sb a{position:relative;display:block;text-decoration:none;color:light-dark(#0b1220,#e2e8f0);border-radius:10px;padding:9px 10px 9px 14px;margin:2px 0;transition:background .2s,transform .15s}' +
    '.sb a:hover{background:light-dark(rgba(14,116,144,.08),rgba(94,193,216,.1))}' +
    '.sb a:active{transform:scale(.97)}' +
    '.sb a b{display:flex;justify-content:space-between;gap:8px;font-size:14.5px;font-weight:800}' +
    '.sb a b i{font-style:normal;font-size:11.5px;font-weight:700;color:light-dark(#36445a,#94a3b8)}' +
    '.sb a small{display:block;font-size:12.5px;color:light-dark(#36445a,#94a3b8);margin-top:1px;line-height:1.4}' +
    '.sb a[aria-current=page]{background:linear-gradient(120deg,#0b5a72,#0e7490);color:#fff}' +
    '.sb a[aria-current=page] small,.sb a[aria-current=page] b i{color:#cdeef6}' +
    '.sb a[aria-current=page]::before{content:"";position:absolute;left:5px;top:10px;bottom:10px;width:3px;border-radius:2px;background:#fde047}' +
    '.sb .sbf{padding:12px 18px;font-size:12px;color:light-dark(#36445a,#94a3b8);border-top:1px solid light-dark(#dbe2ea,#334155)}' +
    '.sbb{display:none}' +
    '.sbs{display:none}' +
    '@media(min-width:1100px){body{padding-left:var(--sw)}}' +
    '@media(max-width:1099px){' +
      '.sb{width:min(300px,84vw);transform:translateX(-102%);transition:transform .45s cubic-bezier(.2,.8,.2,1);box-shadow:8px 0 30px rgba(2,12,27,.18)}' +
      '.sb.on{transform:none}' +
      '.sbs{display:block;position:fixed;inset:0;z-index:39;background:rgba(2,12,27,.38);opacity:0;pointer-events:none;transition:opacity .3s}' +
      '.sbs.on{opacity:1;pointer-events:auto}' +
      '.sbb{display:flex;align-items:center;gap:7px;position:fixed;z-index:38;left:14px;bottom:18px;border:0;border-radius:999px;padding:10px 16px;font:800 14px/1 "Pretendard Variable",Pretendard,system-ui,sans-serif;color:#fff;background:rgba(11,90,114,.82);-webkit-backdrop-filter:blur(16px) saturate(170%);backdrop-filter:blur(16px) saturate(170%);box-shadow:0 6px 20px rgba(2,12,27,.25);cursor:pointer;transition:transform .15s}' +
      '.sbb:active{transform:scale(.95)}' +
      '.sbb svg{width:16px;height:16px}' +
    '}' +
    '@media (prefers-reduced-motion:reduce){.sb,.sbs,.sbb,.sb a{transition:none}}' +
    '@media (prefers-reduced-transparency:reduce){.sb{background:light-dark(#f1f5f9,#0f172a);backdrop-filter:none}.sbb{background:#0b5a72;backdrop-filter:none}}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var html = PAGES.map(function (g) {
    return (g.room ? '<div class="rm">' + esc(g.room) + '</div>' : '') +
      '<div class="gr' + (g.step ? ' st' : '') + (g.items.length ? '' : ' no') + '">' + (g.step ? '<em>' + g.step + '</em>' : '') + esc(g.group) + (g.items.length ? '' : '<i>페이지 없음</i>') + '</div>' + g.items.map(function (p) {
      var href = base + p.href;
      var cur = here === href ? ' aria-current="page"' : '';
      return '<a href="' + href + '"' + cur + '><b>' + esc(p.title) + '<i>' + esc(p.date || '') + '</i></b>' + (p.note ? '<small>' + esc(p.note) + '</small>' : '') + '</a>';
    }).join('');
  }).join('');

  var sb = document.createElement('aside');
  sb.className = 'sb';
  sb.id = 'sb';
  sb.setAttribute('aria-label', '페이지 메뉴');
  sb.innerHTML = '<div class="sbh"><b>디사블 작업실</b><span>고등학교 「디지털 사회와 블록체인」</span></div><nav>' + html + '</nav><div class="sbf">정보실업팀 · 팀 내부 검토용</div>';

  var scrim = document.createElement('div');
  scrim.className = 'sbs';

  var btn = document.createElement('button');
  btn.className = 'sbb';
  btn.type = 'button';
  btn.setAttribute('aria-controls', 'sb');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>메뉴';

  document.body.appendChild(scrim);
  document.body.appendChild(sb);
  document.body.appendChild(btn);

  var open = function (on) {
    sb.classList.toggle('on', on);
    scrim.classList.toggle('on', on);
    btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) { var a = sb.querySelector('a[aria-current]') || sb.querySelector('a'); if (a) a.focus({ preventScroll: true }); }
    else btn.focus({ preventScroll: true });
  };
  btn.addEventListener('click', function () { open(!sb.classList.contains('on')); });
  scrim.addEventListener('click', function () { open(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && sb.classList.contains('on')) open(false); });
})();
