# PICA — Picnic With Canopy

홍익대학교 산업디자인 제품폼펙터스튜디오(2) 팀 PICA의 프로젝트 아카이브 웹.

## 실행

```bash
npm install
npm run dev     # http://localhost:3000 → /ko 또는 /en 으로 이동
npm run build   # 배포 전 확인
```

## 구조

| 경로 | 내용 | 파일 |
|---|---|---|
| `/ko`, `/en` | PICA — 프로젝트 설명 | `src/app/[lang]/page.tsx` |
| `/ko/archive`, `/en/archive` | ARCHIVE — 디자인 과정 5개 챕터 (개요 / 관찰 / 형태·구조 / 소재·제작 / 결과·회고) | `src/app/[lang]/archive/page.tsx` |
| 메뉴의 Info | INFO — 디자이너 정보 (오버레이) | `src/components/InfoContent.tsx` |

## 텍스트 수정

코드를 건드리지 않고 `src/content/` 안의 파일만 고치면 됩니다. 모든 문구는 `{ ko: "...", en: "..." }` 한 쌍입니다.

- `pica.ts` — PICA 페이지
- `archive.ts` — ARCHIVE 챕터와 항목 (`chapters`의 `ids` 순서 = 화면 순서, 회고 문구는 `reflection`)
- `info.ts` — 디자이너 정보
- `ui.ts` — 메뉴, 버튼 문구

## 사진 · 영상

PICA 페이지 사진은 팀이 보정한 원본에서 웹용으로 잘라 만듭니다.

1. 원본을 `_originals/images/` (영상은 `_originals/videos/`)에 넣습니다. 이 폴더는 용량이 커서 git에 올라가지 않습니다.
2. `npm run images` 를 실행하면 `public/images/pica/`에 웹용 JPG/PNG가 생성됩니다.
3. 어느 부분을 잘라낼지(crop)는 [scripts/optimize-images.mjs](scripts/optimize-images.mjs)에 Figma 배치 기준으로 적혀 있습니다.

영상은 `_originals/videos/설치영상.mp4`를 `npm run video`(ffmpeg 필요)로 압축해 `public/videos/setup.mp4`(1080×1920, 30fps, 약 13MB)와 첫 프레임 `setup-poster.jpg`를 만듭니다.

## 사진 넣기 (ARCHIVE 등)

사진이 없는 자리에는 **회색 박스와 파일 경로**가 보입니다. 그 경로 그대로 `public/` 아래에 파일을 넣으면 자동으로 사진이 뜹니다.

```
public/images/pica/hero.jpg            ← PICA 메인
public/images/archive/proto-01/01.jpg  ← 1호기 첫 번째 사진 (리스트 호버 커버로도 사용)
public/videos/pica-film.mp4            ← 브랜딩 필름
```

- 사진 개수나 비율을 바꾸려면 `src/content/*.ts`에서 `imgs("proto-01", 3)`(개수)나 `ratio: "4/5"`를 수정합니다.
- 업로드 전에 긴 변 2400px 이하 JPG로 줄이는 것을 권장합니다. 웹용 변환(WebP/AVIF)은 Next.js가 자동으로 합니다.

## 디자인 토큰

컬러, 폰트 크기, 그리드(12컬럼), 여백은 `src/app/globals.css` 맨 위 `:root`에 모여 있습니다.
