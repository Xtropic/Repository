"""The painted grain of an army field: six squares side by side (grass, earth, stone, sand, paving, water), each quilted from the
finished town paintings like any other ground (collage.py), grey, evened out and joined edge to edge, so src/army/ground.ts can
lay one over any region's colours. Writes public-godlee/painted/army/ground.webp. Run from the repository's top folder."""
import os, sys
sys.argv = sys.argv[:1]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
import collage as C

N, SIZE, LAP = 640, 320, 96
def odd(a): g = a.mean(-1); return float((abs(g - np.median(g)) > 45).mean()) + float(((a[..., 1] - a[..., 0]).std())) / 200
pats = C.harvest(); print({k: len(v) for k, v in pats.items()})
out = Image.new("L", (SIZE * 6, SIZE))
for i, names in enumerate((("grass",), ("cavefloor",), ("rock",), ("sand",), ("cobble",), ("water",))):
    kind = next(k for k in names if pats.get(k)); ps = pats[kind]
    if kind in ("grass", "cavefloor"): ps = sorted(ps, key=odd)[:14]  # nothing half cut off in them
    a = C.quilt(N + LAP, N + LAP, ps, kind, "puddle").mean(-1)
    a = a - gaussian_filter(a, 60)  # no big light or dark patches: they would show as a pattern
    t = np.linspace(0, 1, LAP); a[:LAP] = a[:LAP] * t[:, None] + a[N:] * (1 - t)[:, None]; a = a[:N]; a[:, :LAP] = a[:, :LAP] * t + a[:, N:] * (1 - t); a = a[:, :N]
    a = a / max(a.std(), 1e-3) * (20 if i < 2 else 26); print(kind)
    out.paste(Image.fromarray(np.clip(128 + a, 0, 255).astype(np.uint8)).resize((SIZE, SIZE), Image.LANCZOS), (i * SIZE, 0))
to = "public-godlee/painted/army/ground.webp"; out.convert("RGB").save(to, quality=62, method=6); print(os.path.getsize(to) // 1024, "KB")
