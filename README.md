# 사라진 태양(빛)

[![Play](https://img.shields.io/badge/▶_지금_플레이-GitHub_Pages-ffe0a0?style=for-the-badge)](https://rhkrwnstjd19.github.io/lost-sun-game/)

Three.js로 만든 싱글 파일 3D 브라우저 게임입니다. 별도의 빌드나 설치 과정 없이 `index.html` 하나로 동작합니다.

## 규칙

> 빛을 쏘아 올려 꺼지기 전까지 WASD·방향키로 몰고 다니며 어두운 땅을 밝히고, 그렇게 모은 빛으로 스탯을 강화해 **한 판에 지역의 80% 이상을 밝히면** 다음 지역이 열립니다.

## 조작

| 키 | 동작 |
| --- | --- |
| `Space` / 화면 클릭 | 빛 쏘아 올리기 |
| `WASD` / 방향키 | 빛 이동 |
| `E` / `Shift` | 섬광 (주변 그림자를 밀어내고 태움) |
| `1` `2` `3` | 레벨업 카드 고르기 |
| `ESC` | 일시정지 |
| 터치 | 화면을 끌면 조이스틱, 오른쪽 아래 버튼이 섬광 |
| `Q` ×5 | 개발자 테스트 패널 열기 (기본 비활성) |

## 플레이

**설치 없이 바로 플레이 →  https://rhkrwnstjd19.github.io/lost-sun-game/**

## 로컬에서 실행

- **바로 실행**: `index.html` 파일을 브라우저로 열기
- **로컬 서버로 실행** (권장):
  ```bash
  python -m http.server 8000
  # 브라우저에서 http://localhost:8000 접속
  ```

## 구성

```
index.html   # 게임 전체 (HTML + CSS + JS)
```

## 기술

- Three.js (importmap CDN) + WebGL, UnrealBloom 후처리
- 절차적 생성 — 외부 모델·텍스처·사운드 에셋 없음 (Web Audio API로 BGM·효과음 합성)
- 진행 상황 localStorage 자동 저장
