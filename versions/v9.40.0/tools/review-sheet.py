"""Review local screenshots in order. Requires Python 3.10+ and Pillow 10+.

From the version folder: python tools/review-sheet.py review.png images/*.jpg
For first-pass triage only. Inspect originals before signing off on details.
"""
import argparse
import glob
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="New .png file")
    parser.add_argument("inputs", nargs="+", help="Screenshots or glob patterns")
    args = parser.parse_args()
    if args.output.suffix.lower() != ".png" or args.output.exists():
        parser.error("choose a new PNG path")
    files = []
    for pattern in args.inputs:
        matches = [pattern] if Path(pattern).is_file() else sorted(glob.glob(pattern))
        if not matches:
            parser.error(f"no match for {pattern}")
        files.extend(matches)
    if len(files) > 16:
        parser.error("choose up to 16 screenshots per sheet")

    cols = min(3 if len(files) <= 12 else 4, len(files))
    rows = (len(files) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * 480, rows * 304), "#121923")
    draw = ImageDraw.Draw(sheet)
    for i, path in enumerate(files):
        left, top = i % cols * 480, i // cols * 304
        with Image.open(path) as src:
            size = src.size
            src.thumbnail((464, 264), Image.Resampling.LANCZOS)
            tile = ImageOps.exif_transpose(src).convert("RGBA")
        pos = (left + (480 - tile.width) // 2, top + (272 - tile.height) // 2)
        sheet.paste(tile, pos, tile)
        label = f"{i + 1:02d}   {size[0]} x {size[1]}"
        draw.text((left + 10, top + 276), label, fill="#b7e6ff", font_size=16)
        print(f"{i + 1:02d}  {path}")
    with args.output.open("xb") as stream:
        sheet.save(stream, format="PNG")


if __name__ == "__main__":
    main()
