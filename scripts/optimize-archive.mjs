/**
 * ARCHIVE 사진 변환
 *
 * _originals/archive/<단계 id>/ 안의 사진을 웹용 JPG로 줄여
 * public/images/archive/<단계 id>/01.jpg, 02.jpg … 로 저장하고,
 * 사진별 가로세로 비율을 src/content/archive-media.json 에 기록합니다.
 * (archive.ts 가 이 파일을 읽어 보드에 사진을 채웁니다)
 *
 * 실행: npm run archive
 *
 * - 파일 이름 순서(숫자는 자연스러운 순서: 2 < 10)가 보드에 나오는 순서입니다.
 * - 단계 id 폴더 이름은 src/content/archive.ts 의 id 와 같아야 합니다.
 * - 사진이 들어 있는 폴더만 처리하고, 비어 있는 단계는 회색 자리표시로 남습니다.
 * - 이름이 "_" 로 시작하는 파일/폴더는 건너뜁니다 (쓰지 않을 사진은 앞에 _ 를 붙이세요. 예: _DSC02838.JPG)
 * - 단계 폴더 안의 하위 폴더(예: interview/인터뷰지)는 한 장짜리 "플립북"이 됩니다.
 *   그 안의 사진들이 따다다닥 빠르게 넘어가는 하나의 타일로 보이고, 파일 이름 순서가 프레임 순서입니다.
 *   (출력: public/images/archive/<id>/flip-1/01.jpg …, 일반 사진 뒤에 붙습니다)
 * - 영상(.mov .mp4 .m4v .webm)은 소리를 살린 채 웹용 H.264/AAC mp4로 변환해 public/videos/archive/<id>/ 에 저장하고,
 *   첫 화면(포스터) 사진을 함께 만듭니다. 사진·플립북 뒤에 붙고, 상세 화면에서 재생 컨트롤과 함께 소리가 나옵니다 (ffmpeg 필요)
 * - 긴 변 2400px, JPG 품질 90 (최종 압축은 Next.js가 합니다)
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import sharp from "sharp";

const SRC = "_originals/archive";
const OUT = "public/images/archive";
const MANIFEST = "src/content/archive-media.json";
const LONG_SIDE = 2400;
const EXT = /\.(jpe?g|png|webp|tiff?|heic)$/i;
const VIDEO_EXT = /\.(mov|mp4|m4v|webm)$/i;
const VIDEO_OUT = "public/videos/archive";

sharp.cache(false);
const collator = new Intl.Collator("ko", { numeric: true, sensitivity: "base" });

if (!fs.existsSync(SRC)) {
  console.error(`${SRC} 폴더가 없습니다.`);
  process.exit(1);
}

const manifest = {};
for (const id of fs.readdirSync(SRC).filter((f) => !f.startsWith("_")).sort(collator.compare)) {
  const dir = path.join(SRC, id);
  if (!fs.statSync(dir).isDirectory()) continue;
  const entries = fs.readdirSync(dir).filter((f) => !/^[._]/.test(f)).sort(collator.compare);
  const files = entries.filter((f) => EXT.test(f));
  const flipDirs = entries.filter((f) => fs.statSync(path.join(dir, f)).isDirectory());
  const videos = entries.filter((f) => VIDEO_EXT.test(f));
  if (files.length === 0 && flipDirs.length === 0 && videos.length === 0) continue;

  const outDir = path.join(OUT, id);
  fs.rmSync(outDir, { recursive: true, force: true }); // 지운 사진이 남지 않게 새로 만듦
  fs.mkdirSync(outDir, { recursive: true });

  const convert = async (from, toDir, name) => {
    fs.mkdirSync(toDir, { recursive: true });
    return sharp(from, { limitInputPixels: false })
      .rotate()
      .resize({ width: LONG_SIDE, height: LONG_SIDE, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 92, mozjpeg: true, progressive: true, chromaSubsampling: "4:4:4" })
      .toFile(path.join(toDir, name));
  };

  manifest[id] = [];
  let n = 0;
  for (const f of files) {
    n += 1;
    const name = `${String(n).padStart(2, "0")}.jpg`;
    const info = await convert(path.join(dir, f), outDir, name);
    manifest[id].push({ src: `/images/archive/${id}/${name}`, ratio: `${info.width}/${info.height}` });
    console.log(`${id}/${name}  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)}KB  ← ${f}`);
  }

  let fi = 0;
  for (const d of flipDirs) {
    const frames = fs
      .readdirSync(path.join(dir, d))
      .filter((f) => EXT.test(f) && !f.startsWith("."))
      .sort(collator.compare);
    if (frames.length === 0) continue;
    fi += 1;
    const sub = `flip-${fi}`;
    const urls = [];
    let ratio = "3/2";
    let k = 0;
    for (const f of frames) {
      k += 1;
      const name = `${String(k).padStart(2, "0")}.jpg`;
      const info = await convert(path.join(dir, d, f), path.join(outDir, sub), name);
      if (k === 1) ratio = `${info.width}/${info.height}`;
      urls.push(`/images/archive/${id}/${sub}/${name}`);
    }
    manifest[id].push({ src: urls[0], ratio, frames: urls });
    console.log(`${id}/${sub}  플립북 ${urls.length}프레임  ratio ${ratio}  ← ${d}/`);
  }

  // 영상: 소리 포함 H.264/AAC 로 변환 + 포스터 사진
  let vi = 0;
  if (videos.length) fs.rmSync(path.join(VIDEO_OUT, id), { recursive: true, force: true });
  for (const f of videos) {
    vi += 1;
    const vname = `${String(vi).padStart(2, "0")}`;
    const vdir = path.join(VIDEO_OUT, id);
    fs.rmSync(path.join(vdir, `${vname}.mp4`), { force: true });
    fs.mkdirSync(vdir, { recursive: true });
    const outMp4 = path.join(vdir, `${vname}.mp4`);
    const enc = spawnSync(
      "ffmpeg",
      ["-y", "-i", path.join(dir, f), "-c:v", "libx264", "-crf", "20", "-preset", "slow", "-pix_fmt", "yuv420p",
        "-vf", "scale='min(1920,iw)':-2", "-c:a", "aac", "-b:a", "160k", "-ar", "44100", "-movflags", "+faststart", outMp4],
      { stdio: "ignore" },
    );
    if (enc.status !== 0) {
      console.error(`${id}/${f}: ffmpeg 변환 실패 (brew install ffmpeg 로 설치되어 있는지 확인하세요)`);
      continue;
    }
    const posterDir = path.join(OUT, id);
    const posterName = `video-${vname}.jpg`;
    spawnSync("ffmpeg", ["-y", "-ss", "0.5", "-i", outMp4, "-frames:v", "1", "-q:v", "2", path.join(posterDir, posterName)], { stdio: "ignore" });
    const pm = await sharp(path.join(posterDir, posterName)).metadata();
    manifest[id].push({
      src: `/images/archive/${id}/${posterName}`,
      ratio: `${pm.width}/${pm.height}`,
      video: `/videos/archive/${id}/${vname}.mp4`,
    });
    console.log(`${id}/${vname}.mp4  영상  ${pm.width}×${pm.height}  ← ${f}`);
  }
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`\n${Object.keys(manifest).length}개 단계, ${Object.values(manifest).flat().length}개 타일 → ${MANIFEST}`);
