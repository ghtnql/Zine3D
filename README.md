# 지네 — 랭킹과 다운로드

**https://ghtnql.github.io/Zine3D/**

지네(Zine) 앱의 다운로드 링크와 공개 랭킹을 제공하는 홈페이지입니다.

- [Google Play](https://play.google.com/store/apps/details?id=com.HSV.Jine)
- [App Store](https://apps.apple.com/kr/app/id6819955326)
- [개인정보 처리방침 및 지원](https://ghtnql.github.io/Zine3D/privacy-policy.html)

## 홈페이지

- 제공받은 게임 GIF를 전체 화면 반투명 배경으로 표시하고, 상단 랭킹보드를 전경에 배치
- 배경 일시정지·동작 감소 설정 지원
- 기존 랭킹 서버의 공개 기록 최대 100개 조회
- 수동 새로고침 및 화면이 보일 때 60초 간격 갱신
- 로딩·빈 목록·오류 안내, 갱신 실패 시 마지막 조회 결과 유지
- 휴대폰 세로 화면을 포함한 반응형 레이아웃

홈페이지는 공개 랭킹을 조회하며 참가자 생성이나 점수 등록을 하지 않습니다. API 응답은 서비스 워커에 저장하지 않습니다.

## 배포와 유지관리

정적 HTML·CSS·JavaScript로 구성되며 별도 의존성이나 빌드 과정이 필요하지 않습니다. GitHub Pages는 `main` 브랜치의 루트에서 배포합니다.

- `index.html`: 홈페이지 및 조회 동작
- `leaderboard-config.js`: 공개 HTTPS API 주소
- `ServiceWorker.js`: 홈페이지 오프라인 안내와 정적 미디어 캐시
- `manifest.webmanifest`: 설치 시 세로·가로 화면을 지원하는 홈페이지 정보
- `TemplateData/zine-motion-20261127.gif`: 사용자가 제공한 게임 애니메이션 원본

기존 WebGL 산출물은 저장소에 보존되어 있지만 홈페이지에서 불러오지 않습니다. Unity 원본 프로젝트와 서명 파일은 포함하지 않습니다. 서비스 워커를 갱신할 때는 이 앱의 캐시 접두사만 사용하고 다른 앱의 캐시를 삭제하지 않습니다.
