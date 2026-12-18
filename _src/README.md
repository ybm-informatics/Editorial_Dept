# draft 페이지 원본

`/draft/`(작업본)만 고친다. 저장소 맨 위의 공개 1·2·3층(index.html, roadmap.html, teams.html, guide.html, data.js, db.js)은 건드리지 않는다.
공개 루트와 draft는 같은 Apps Script 데이터 주소를 쓴다.

| 화면 | 고치는 파일 |
|---|---|
| 1층 10대 전략 (draft/index.html) | `_src/all_tpl.html` (+ `nav.css`, `all_data.js`) |
| 2층 3개년 실행 일정 (draft/roadmap.html) | `draft/roadmap.html` 직접 |
| 3층 팀·TF별 실행 방안 (draft/teams.html) | `_src/teams_tpl.html` |
| 사용 설명서 (draft/guide.html) | `draft/guide.html` 직접 |
| 회의 자료 (draft/meeting.html) | `_src/meeting_tpl.html` (+ `meeting.json`) |
| 공통 스타일·사이드바·불러오기 | `draft/site.css`, `draft/db.js` 직접 |

고친 뒤 `python3 _src/build.py` → 각 페이지 `<script>` 문법 검사 → 화면 확인 → 커밋·푸시.

- 서체: Pretendard Variable(jsDelivr CDN), h1·h2 900, h3 800
- 색: Claude 제안 `--cl` 주황, GPT 제안 `--gp` 초록
- 관리 페이지는 Apps Script 화면이라 이 저장소 밖에 있다.
