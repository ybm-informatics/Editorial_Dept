/**
 * 학교 방문 일정 내보내기 (구글 시트 '인천 지역 학교 방문 건'을 읽는 Apps Script 웹앱)
 * 방문이 확정됐거나 끝난 줄만 내보냅니다. 나머지 줄과 다른 탭은 내보내지 않습니다.
 *  - '편집부 추가 섭외 학교 목록' 탭: 방문여부가 '확정' 또는 '완료'인 줄. 선생님 성함과 연락처도 내보냅니다.
 *  - '1차 방문 대상 학교' 탭: 방문여부에 날짜와 시각이 있거나 '완료'가 들어간 줄. 성함, 연락처, 이메일은 내보내지 않습니다.
 * 열 순서가 바뀌어도 머리글 이름으로 찾습니다.
 */
const SHEET_ID = '시트 주소에서 /d/ 다음에 있는 글자'; // 공개 저장소에는 적지 않는다
const TAB_ADD = '편집부 추가 섭외 학교 목록';
const TAB_FIRST = '1차 방문 대상 학교';

function doGet() {
  try {
    return out_({ ok: true, rows: rows_() });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}

function rows_() {
  const now = new Date();
  const out = [];
  read_(TAB_ADD, '학교명', function (txt, get) {
    const state = txt('방문여부');
    if (state !== '확정' && state !== '완료') return;
    const when = when_(get('방문 희망일'), now);
    out.push({
      n: txt('학교명'), state: state, date: when.date, t: when.t, raw: when.raw, v: txt('방문자'),
      p: txt('교사 성함'), r: txt('교사 유형'), tel: txt('연락처'), rel: txt('관계'),
      via: [txt('섭외팀'), txt('섭외자')].filter(String).join(' '), place: txt('미팅 장소'), memo: txt('비고')
    });
  });
  read_(TAB_FIRST, '학교명(*)', function (txt, get) {
    const done = /완료/.test(txt('방문여부'));
    const when = when_(get('방문여부'), now);
    if (!done && (!when.date || !when.t)) return;
    out.push({ n: txt('학교명(*)'), state: done ? '완료' : '확정', date: when.date, t: when.t, raw: '', v: txt('방문자'), place: txt('접선장소'), first: 1 });
  });
  return out;
}

function read_(tab, nameHead, each) {
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(tab);
  if (!sh) throw new Error("'" + tab + "' 탭을 찾지 못했습니다.");
  const all = sh.getDataRange().getValues();
  const trim = function (x) { return String(x).trim(); };
  const top = all.findIndex(function (r) { const h = r.map(trim); return h.indexOf(nameHead) >= 0 && h.indexOf('방문여부') >= 0; });
  if (top < 0) throw new Error("'" + tab + "' 탭의 머리글 줄을 찾지 못했습니다.");
  const head = all[top].map(trim);
  all.slice(top + 1).forEach(function (r) {
    const get = function (name) { const i = head.indexOf(name); return i < 0 ? '' : r[i]; };
    const txt = function (name) { return trim(get(name)); };
    if (txt(nameHead)) each(txt, get);
  });
}

// '12/24 10시(이때만 가능)' 같은 글과 날짜 칸을 모두 읽는다. 못 읽으면 date와 t를 비우고 원래 글(raw)을 준다.
function when_(v, now) {
  if (Object.prototype.toString.call(v) === '[object Date]') {
    return { date: Utilities.formatDate(v, 'Asia/Seoul', 'yyyy-MM-dd'), t: Utilities.formatDate(v, 'Asia/Seoul', 'HH:mm'), raw: '' };
  }
  const s = String(v).trim();
  const d = s.match(/(\d{1,2})\s*(?:\/|월)\s*(\d{1,2})/);
  if (!d) return { date: '', t: '', raw: s };
  const two = function (n) { return ('0' + n).slice(-2); };
  const rest = s.slice(d.index + d[0].length);
  const h = rest.match(/(오후)?\s*(\d{1,2})\s*(?::|시)\s*(?:(\d{1,2})\s*분?|(반))?/);
  let t = '';
  if (h) t = two(h[1] && +h[2] < 12 ? +h[2] + 12 : +h[2]) + ':' + (h[4] ? '30' : two(h[3] || 0));
  // 연도가 없으므로 오늘과 가장 가까운 해로 본다.
  let y = now.getFullYear();
  const gap = (+d[1]) - (now.getMonth() + 1);
  if (gap < -6) y += 1; else if (gap > 6) y -= 1;
  return { date: y + '-' + two(d[1]) + '-' + two(d[2]), t: t, raw: s };
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
