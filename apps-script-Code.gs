/**
 * 편집국 3년 로드맵 — 수정 요청 수집 (구글 시트 Apps Script 웹앱)
 * 로드맵 페이지의 '수정 요청 보내기'가 이 웹앱으로 요청을 보내면, '수정 요청' 시트에 한 줄씩 쌓입니다.
 * 처리 상태 칸은 재직 님이 직접 '대기 → 반영' 또는 '보류'로 바꿔 쓰면 됩니다. 페이지의 요청 현황에 그대로 보입니다.
 * 문의: 이재직 과장(520)
 */
const SHEET_ID = '12jRw2s1pTGWEeb7kGU627ygZ5jv4BMbG2m3DVsU850M'; // '편집국 3년 로드맵 수정 요청' 시트
const SHEET_NAME = '수정 요청';
const HEAD = ['접수번호', '접수 일시', '이름', '팀', '변경 건수', '변경 내용', '메모', '처리 상태', '처리 메모'];

function sheet_() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold').setBackground('#1e3a8a').setFontColor('#ffffff');
    sh.setColumnWidth(2, 140);
    sh.setColumnWidth(6, 560);
    sh.setColumnWidth(7, 240);
    sh.getRange('F:G').setWrap(true);
    const rule = SpreadsheetApp.newDataValidation().requireValueInList(['대기', '반영', '보류'], true).build();
    sh.getRange('H2:H').setDataValidation(rule);
  }
  return sh;
}

// 시트에 '=' 등으로 시작하는 글이 수식으로 읽히지 않게 막기
function safe_(v, max) {
  let s = String(v == null ? '' : v).slice(0, max).trim();
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const name = safe_(d.name, 40);
    const team = safe_(d.team, 40);
    const memo = safe_(d.memo, 1000);
    const lines = Array.isArray(d.lines) ? d.lines.slice(0, 200).map(function (x) { return String(x).slice(0, 500); }) : [];
    if (!name || !lines.length) return out_({ ok: false, error: '이름과 변경 내용이 필요해요.' });
    const sh = sheet_();
    const no = sh.getLastRow(); // 1행은 머리글이라 첫 요청이 1번
    sh.appendRow([no, new Date(), name, team, lines.length, safe_(lines.map(function (l) { return '- ' + l; }).join('\n'), 50000), memo, '대기', '']);
    return out_({ ok: true, no: no });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// 페이지의 '수정 요청 현황'용: 이름은 빼고 번호·일시·팀·건수·상태만 공개
function doGet() {
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  const rows = n > 0 ? sh.getRange(2, 1, n, HEAD.length).getValues() : [];
  const recent = rows.slice(-20).reverse().map(function (r) {
    return {
      no: r[0],
      at: r[1] ? Utilities.formatDate(new Date(r[1]), 'Asia/Seoul', 'M/d HH:mm') : '',
      team: String(r[3] || ''),
      count: r[4],
      status: String(r[7] || '대기')
    };
  });
  return out_({ ok: true, recent: recent });
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// 처음 한 번 실행하면 '수정 요청' 시트와 머리글이 만들어집니다(실행 권한 승인용).
function setup() {
  sheet_();
}
