"""Extract frames from an animated WebP into public/frames/frame_0001.jpg, ...

Usage:
    python scripts/extract_frames.py <input.webp> [--out public/frames] [--quality 90]
"""
import argparse
import os
import sys
from PIL import Image


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("src", help="path to animated WebP (or any Pillow-readable animated image)")
    parser.add_argument("--out", default="public/frames", help="output directory")
    parser.add_argument("--quality", type=int, default=90, help="JPEG quality 1-95")
    args = parser.parse_args()

    if not os.path.isfile(args.src):
        sys.exit(f"Source not found: {args.src}")

    os.makedirs(args.out, exist_ok=True)

    img = Image.open(args.src)
    n_frames = getattr(img, "n_frames", 1)
    print(f"Found {n_frames} frame(s) in {args.src}")

    count = 0
    for i in range(n_frames):
        img.seek(i)
        frame = img.convert("RGB")
        path = os.path.join(args.out, f"frame_{i + 1:04d}.jpg")
        frame.save(path, "JPEG", quality=args.quality, optimize=True)
        count += 1

    print(f"Wrote {count} frame(s) to {args.out}")


if __name__ == "__main__":
    main()
