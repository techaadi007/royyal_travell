"""Make light WebP copies (max 960px wide) of the photos the site shows in cards.

Run from the project root:  python3 tools/build-optimized-images.py
The originals stay in place and are still used for full-size views.
"""
from pathlib import Path

from PIL import Image, ImageOps

SOURCES = ["tour-card-photos", "tour-banners", "destinations", "corporate-banners", "vehicles/gallery"]
SKIP_FOLDERS = {"gallery"}  # loose, unused camera uploads
MAX_WIDTH = 960

root = Path("assets")
for source in SOURCES:
    for path in sorted((root / source).rglob("*")):
        if path.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"} or path.parent.name in SKIP_FOLDERS:
            continue
        target = (root / "optimized" / path.relative_to(root)).with_suffix(".webp")
        if target.exists() and target.stat().st_mtime >= path.stat().st_mtime:
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        image = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
        image.thumbnail((MAX_WIDTH, MAX_WIDTH * 2))
        image.save(target, "WEBP", quality=76, method=5)
