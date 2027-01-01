"""Draw the warm light shafts behind each section (needs Pillow and numpy).

Run from the project root:  python3 tools/build-light.py
"""
import numpy as np
from PIL import Image

W, H = 1200, 750
y, x = np.mgrid[0:H, 0:W].astype(float)
dx, dy = (x - W * 0.94) / W, (y + H * 0.10) / W
angle, distance = np.degrees(np.arctan2(dy, -dx)), np.hypot(dx, dy)

shafts = sum(power * np.exp(-((angle - center) / width) ** 2)
             for center, width, power in [(20, 4, .55), (31, 5, .9), (44, 3, .5), (54, 6, .8), (69, 4, .5)])
bloom = np.exp(-(distance / 0.26) ** 2)
fade = np.clip(1 - distance / 0.98, 0, 1) ** 1.25
top = np.clip(y / (H * 0.17), 0, 1)
edge = top * top * (3 - 2 * top) * np.clip((H - y) / (H * 0.3), 0, 1) * np.clip(x / (W * 0.15), 0, 1)
alpha = (shafts * fade * 0.31 + bloom * 0.26) * edge
alpha += np.random.default_rng(7).normal(0, 0.004, alpha.shape) * (alpha > 0.01)  # grain hides banding

image = np.empty((H, W, 4), np.uint8)
image[..., :3] = (255, 190, 108)
image[..., 3] = (np.clip(alpha, 0, 0.6) * 255).round()
Image.fromarray(image).save("assets/optimized/cinematic-light.webp", quality=70, alpha_quality=70, method=6)
