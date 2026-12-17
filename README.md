# AI 타자 탐험
1. index.html을 더블클릭하면 로컬 연습 가능. 브라우저별 로컬 저장 정책에 따라 기록 저장은 제한될 수 있음.
2. GitHub 새 저장소에 index.html, config.js, game.js 업로드. Settings > Pages > Deploy from a branch > main / root > Save.
3. 공용 랭킹: https://console.firebase.google.com 에서 프로젝트 생성, 웹 앱 등록. 웹 앱의 firebaseConfig 객체를 config.js의 null 대신 붙여 넣기.
4. Authentication > Sign-in method > Anonymous 활성화. 필요시 Settings > Authorized domains에 본인의 GitHub Pages 호스트 추가.
5. Realtime Database 생성(잠금 모드), Rules 탭에 database.rules.json 내용 붙여넣고 게시. 데이터베이스 URL이 config.js의 databaseURL에 있는지 확인.
6. 수정된 config.js를 GitHub에 업로드. 사이트 상단 공용 랭킹 연결됨 확인. 두 브라우저에서 각각 완주 후 기록 공유 확인.
주의: 닉네임과 비식별 학급 코드만 사용. 인증된 모든 방문자가 랭킹을 읽을 수 있음. 익명 인증은 학생 신원 확인이 아니며 개발자 도구를 이용한 점수 조작을 막지 못함. 공식 평가용이 아닌 수업 활동용. 공용 기록 삭제는 Firebase 콘솔에서 관리. 사용량과 보안 설정을 점검할 것. 타수는 완성 글자 기준 자/분이며 일반 한글 자판 타수와 다름. 정확도는 조합 완료 입력 기준 추정값. 문장은 직접 작성한 교육용 설명이며 인물의 직접 인용이 아님.
