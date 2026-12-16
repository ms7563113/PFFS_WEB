/**
 * 원본 사진(_originals/images)을 Figma 디자인에서 보이는 영역대로 잘라
 * 웹용 JPG/PNG로 public/images/pica 에 저장합니다.
 *
 * 실행: npm run images
 *
 * 레티나(2배) 화면 기준 해상도로 만들고, 최종 압축은 Next.js(next/image, 품질 90)가 합니다.
 *
 * 사진은 팀이 보정한 원본을 사용하고, Figma는 배치(어느 부분이 보이는지)만 참고합니다.
 * crop 값은 원본 픽셀 기준(left, top, width, height)입니다.
 * view 는 Figma 프레임 안에서 사진이 놓인 위치(rect)로 보이는 영역을 계산합니다.
 * Figma에서 사진 위치를 바꾸면 이 값을 다시 계산해야 합니다.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "_originals";
const OUT = "public/images/pica";

const OUTDOOR = "images/drive-download-20261209T101939Z-1-001/";
/** 팀 후보정 완료본. 같은 컷이 여기 있으면 이쪽을 씁니다 */
const EDITED = "후보정완/";

/**
 * cover: [가로비, 세로비] — 목표 비율로 최대한 크게 자름. focus: [x, y] (0~1) 자를 때 중심(기본 0.5, 0.5)
 */
const jobs = [
  // Figma 1748:122 — 히어로 1920×1080
  // hero.jpg 는 "MAIN PAGE_1면(후보정).jpg" 로 따로 맞춰 만들었습니다. 이 스크립트로 덮어쓰지 않음
  // 1752:597 — 가방 930×1068
  { src: "images/가방_스튜디오_sellect.jpg", out: "bag.jpg", crop: [1544, 0, 2739, 3146], width: 2048 },
  // 1752:602 — 잔디 930×1068
  // 원본이 업스케일본이라 Figma만큼 확대하면 흐려짐 → 같은 지점 중심으로 약 1.4배 넓게 자름
  { src: "images/DSC02804 1.png", out: "grass-wide.jpg", crop: [8601, 1740, 4800, 5512], width: 2048 },
  // 1752:604 — 코어 디테일 930×1068
  // 후보정본은 사방이 조금 잘려 있어 조인트 위치를 기준으로 맞추고, 모자란 왼쪽 끝(배경)만 이어 붙임
  { src: EDITED + "코어디테일(4)_스튜디오_sellect.jpg", out: "core.jpg", pad: { left: 98 }, crop: [0, 1299, 3773, 4333], width: 2048 },
  // 1752:713 — 사람 1920×615
  { src: "images/Person_수정본.jpg", out: "person-edited.jpg", crop: [0, 291, 11174, 3579], width: 3840 },
  // 1752:598 — 그래픽 4장 (반복 애니메이션)
  { src: "images/Frame 2147227990.png", out: "graphic-1.png", width: 2048 },
  { src: "images/Frame 2147227989.png", out: "graphic-2.png", width: 2048 },
  { src: "images/Frame 2147227987.png", out: "graphic-3.png", width: 2048 },
  { src: "images/Frame 2147227988.png", out: "graphic-4.png", width: 2048 },
  // Figma 1756:11439 — 새 배치 (프레임 안에서 보이는 영역만 자름: view = { frame:[w,h], rect:[x,y,w,h] })
  // 손잡이 / 체결 / 모서리 디테일 3장 (613×868)
  { src: OUTDOOR + "손잡이디테일_야촬.JPG", out: "detail-1.jpg", view: { frame: [613, 868], rect: [-24, -33, 661, 992] }, width: 1400 },
  { src: EDITED + "체결클로즈업(3)_스튜디오_sellect.jpg", out: "detail-2.jpg", view: { frame: [613, 868], rect: [0, -269, 695, 1236] }, width: 1400 },
  { src: EDITED + "디테일1_야촬.jpg", out: "detail-3.jpg", view: { frame: [613, 868], rect: [-7, -36, 627, 940] }, width: 1400 },
  // 설명서 읽는 뒷모습 — 전체 폭 (1978×1113)
  { src: EDITED + "설명서 읽는 뒷모습_ 스튜디오.jpg", out: "manual.jpg", cover: [16, 9], width: 3840 },
  // 이동씬 2장 (613×655 / 1247×655)
  { src: EDITED + "이동씬_야촬2.jpg", out: "move-1.jpg", view: { frame: [613, 655], rect: [0, -145, 613, 920] }, width: 1400 },
  { src: EDITED + "이동씬_야촬5.jpg", out: "move-2.jpg", view: { frame: [1247, 655], rect: [0, -23, 1247, 831] }, width: 2560 },
  // 설치 영상 다음 2장 (613×926 / 1236×696)
  { src: OUTDOOR + "스치고가기_야촬.jpg", out: "after-1.jpg", view: { frame: [613, 926], rect: [-12, -6, 626, 938] }, width: 1400 },
  { src: EDITED + "설명서와 코어 디테일_스튜디오.jpg", out: "after-2.jpg", cover: [1236, 696], width: 2560 },
  // 설치 일러스트에 마우스를 올리면 나타나는 스틸컷 8장 (crop = 원본 픽셀 left, top, width, height)
  { src: OUTDOOR + "가방디테일_야촬.jpg", out: "setup/still-01.jpg", crop: [88, 87, 6789, 4454], width: 1600 },
  { src: OUTDOOR + "글자디테일_야촬.JPG", out: "setup/still-02.jpg", crop: [0, 44, 7008, 4585], width: 1600 },
  { src: "images/겁나 힘들어보이네 ㅋㅋㅋ.JPG", out: "setup/still-03.jpg", crop: [0, 375, 7008, 2716], width: 2000 },
  { src: EDITED + "체결클로즈업(4)_스튜디오_sellect.jpg", out: "setup/still-04.jpg", crop: [42, 1246, 3271, 4690], width: 1200 },
  { src: OUTDOOR + "삼각대 끼우기_ 야촬.jpg", out: "setup/still-05.jpg", crop: [131, 87, 6789, 3930], width: 1600 },
  { src: EDITED + "설치 오른쪽끼우기 _ 스튜디오.jpg", out: "setup/still-06.jpg", crop: [0, 0, 6000, 3338], width: 1800 },
  { src: EDITED + "자석을 챱! _ 스튜디오.jpg", out: "setup/still-07.jpg", crop: [0, 0, 6000, 3338], width: 1800 },
  { src: EDITED + "사용씬(1)_야촬_sellect.jpg", out: "setup/still-08.jpg", crop: [131, 87, 6789, 4497], width: 1600 },
];

sharp.cache(false);
fs.mkdirSync(OUT, { recursive: true });

for (const job of jobs) {
  const input = path.join(SRC, job.src);
  if (!fs.existsSync(input)) {
    console.warn(`skip (없음): ${input}`);
    continue;
  }
  let img = sharp(input, { limitInputPixels: false }).rotate();
  if (job.pad) img = sharp(await img.extend({ ...job.pad, extendWith: "mirror" }).png().toBuffer(), { limitInputPixels: false });
  if (job.crop) {
    const [left, top, width, height] = job.crop;
    img = img.extract({ left, top, width, height });
  } else if (job.view) {
    const meta = await sharp(input, { limitInputPixels: false }).metadata();
    const swap = (meta.orientation ?? 1) >= 5;
    const W = swap ? meta.height : meta.width;
    const H = swap ? meta.width : meta.height;
    const [fw, fh] = job.view.frame;
    const [rx, ry, rw, rh] = job.view.rect;
    const left = Math.max(0, Math.round((-rx / rw) * W));
    const top = Math.max(0, Math.round((-ry / rh) * H));
    const width = Math.min(W - left, Math.round((fw / rw) * W));
    const height = Math.min(H - top, Math.round((fh / rh) * H));
    img = img.extract({ left, top, width, height });
  } else if (job.cover) {
    const meta = await sharp(input, { limitInputPixels: false }).metadata();
    const swap = (meta.orientation ?? 1) >= 5; // EXIF 회전 반영
    const W = swap ? meta.height : meta.width;
    const H = swap ? meta.width : meta.height;
    const [rw, rh] = job.cover;
    let cw = W;
    let ch = Math.round((W * rh) / rw);
    if (ch > H) {
      ch = H;
      cw = Math.round((H * rw) / rh);
    }
    const [fx, fy] = job.focus ?? [0.5, 0.5];
    const left = Math.min(Math.max(Math.round(fx * W - cw / 2), 0), W - cw);
    const top = Math.min(Math.max(Math.round(fy * H - ch / 2), 0), H - ch);
    img = img.extract({ left, top, width: cw, height: ch });
  }
  img = img.resize({ width: job.width, withoutEnlargement: true });
  img = job.out.endsWith(".png")
    ? img.png({ compressionLevel: 9 }) // 선 가장자리 보존을 위해 색 수 줄이지 않음
    : img.jpeg({ quality: 92, mozjpeg: true, progressive: true, chromaSubsampling: "4:4:4" });
  fs.mkdirSync(path.dirname(path.join(OUT, job.out)), { recursive: true });
  const info = await img.toFile(path.join(OUT, job.out));
  console.log(`${job.out}  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
}
