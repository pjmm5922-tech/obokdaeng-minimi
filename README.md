# 🐹 오복댕미니미

귀여운 햄스터 비서와 함께하는 하루 도구 모음 — Android Chrome에서 **홈 화면에 추가**하면 앱처럼 열립니다.

- 라이브: https://pjmm5922-tech.github.io/obokdaeng-minimi/
- 오늘의 건설·안전보건 브리핑: `briefing.json` (페이지의 **🔄 새로고침** 버튼으로 다시 불러옴)
- 할 일 · 메모 · 해바라기씨 · 25분 집중 타이머: 이 기기 브라우저 `localStorage`에만 저장
- 공개 페이지이므로 사적인 일정·예약·금액·근무지 정보는 넣지 않습니다.

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 페이지 본체 (매니페스트·폰트·서비스 워커 등록 포함) |
| `briefing.json` | 오늘의 브리핑 데이터 (`date`, `items[]`) |
| `manifest.webmanifest` | PWA 매니페스트 (이름·아이콘·standalone) |
| `sw.js` | 서비스 워커 (network-first, 오프라인 시 캐시) |
| `office.png` | 원본 그림 (아이콘 소스) |
| `office.jpg` | 화면용으로 줄인 그림 (약 200KB) |
| `icon-192.png` / `icon-512.png` / `icon-maskable-512.png` | 앱 아이콘 |
| `apple-touch-icon.png` / `favicon.png` | iOS·탭 아이콘 |

## 배포 메모

GitHub Pages는 **`gh-pages` 브랜치(루트)** 를 바라봅니다.
GitHub App 권한상 저장소 설정 API로 Pages 소스를 `main`으로 바꿀 수 없어서 이렇게 운영합니다.

수정할 때:

```bash
git add -A && git commit -m "..." && git push origin main
git checkout gh-pages && git merge --ff-only main && git push origin gh-pages && git checkout main
```

`main`만 올리면 사이트는 그대로이니, 위처럼 `gh-pages`까지 같이 올려 주세요.
(저장소 설정 → Pages → Source를 `main`으로 바꿀 수 있게 되면 `gh-pages`는 지워도 됩니다.)
