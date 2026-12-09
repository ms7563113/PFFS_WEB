#!/bin/sh
# 설치 영상 원본(_originals/videos)을 웹용으로 압축합니다. ffmpeg 필요 (brew install ffmpeg)
# 실행: npm run video
set -e
ffmpeg -y -v error -i "_originals/videos/설치영상.mp4" \
  -vf "fps=30,scale=1080:-2" -c:v libx264 -preset slower -crf 28 \
  -profile:v high -pix_fmt yuv420p -movflags +faststart -an \
  public/videos/setup.mp4
ffmpeg -y -v error -i public/videos/setup.mp4 -frames:v 1 -q:v 3 public/videos/setup-poster.jpg
ls -la public/videos/setup.mp4 public/videos/setup-poster.jpg
