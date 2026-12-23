# 끝말잇기 온라인 대결

- 기존 사이트의 config.js와 같은 단계에 word-chain 폴더를 둡니다. index.html, online.html, online.js, style.css를 함께 배포합니다.
- Firebase Authentication의 익명 로그인을 사용합니다. Realtime Database 운영 규칙을 먼저 백업하고 현재 규칙과 비교한 뒤 rules 아래에 database.rules.json의 wordChainV1만 병합합니다. 기존 aiTourV1 등 다른 경로의 규칙을 보존합니다.
- 배포 후 https://jneonline.github.io/ai-typing-tour/word-chain/online.html 에서 별명을 입력하고 방을 만듭니다. 링크나 8자리 코드를 친구 한 명에게만 전달합니다. 다른 기기 또는 독립 브라우저 프로필을 사용합니다.
- 같은 프로필에서 새로고침한 경우 기존 방 코드와 별명을 입력하고 참가 / 다시 접속을 누릅니다. 원래 별명이 유지됩니다. 연결이 끊겨도 시간은 흐릅니다.
- 서버가 제출 시각과 차례, 끝 글자, 중복 여부를 확인합니다. 사전 검증과 두음법칙은 지원하지 않습니다.
- 나가기는 방 전체를 삭제합니다. 탭만 닫으면 익명 UID, 별명과 단어 기록이 남습니다. 생성 1시간 뒤에는 참가와 제출이 차단되며 자동 삭제 작업은 없습니다. 운영 시 만료 방을 정기적으로 정리하세요.
