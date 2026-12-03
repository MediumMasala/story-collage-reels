"""Prepare layered plates for MuskTeaser v2 (every still split into depth planes).
All outputs are 1080x1920 canvases (or 4:3 video for the CRT), saved in public/musk/v2/.
usage: python3 scripts/prep_musk_v2.py"""
import os, subprocess
import cv2
import numpy as np

R = "public/musk/real"
O = "public/musk/v2"
os.makedirs(O, exist_ok=True)
W, H = 1080, 1920


def cover(img, cx=0.5, cy=0.5, w=W, h=H, extra=1.0):
    """scale to cover w x h (times `extra` for move headroom) and crop around (cx, cy)."""
    ih, iw = img.shape[:2]
    s = max(w / iw, h / ih) * extra
    im = cv2.resize(img, (int(iw * s + 0.5), int(ih * s + 0.5)), interpolation=cv2.INTER_LANCZOS4)
    ih, iw = im.shape[:2]
    x0 = int(np.clip(cx * iw - w / 2, 0, iw - w))
    y0 = int(np.clip(cy * ih - h / 2, 0, ih - h))
    return im[y0 : y0 + h, x0 : x0 + w]


def rgba(img, mask):
    out = cv2.cvtColor(img, cv2.COLOR_BGR2BGRA)
    out[..., 3] = mask
    return out


def inpaint(img, mask, r=9, blur=5):
    small = cv2.resize(img, (img.shape[1] // 2, img.shape[0] // 2))
    ms = cv2.resize(mask, (img.shape[1] // 2, img.shape[0] // 2), interpolation=cv2.INTER_NEAREST)
    f = cv2.inpaint(small, ms, r, cv2.INPAINT_TELEA)
    f = cv2.GaussianBlur(cv2.resize(f, (img.shape[1], img.shape[0])), (0, 0), blur)
    m = cv2.GaussianBlur(mask, (0, 0), 3).astype(np.float32)[..., None] / 255
    return (img * (1 - m) + f * m).astype(np.uint8)


def vision_cut(src_png, dst_png):
    r = subprocess.run(["./scripts/cutout", src_png, dst_png], capture_output=True, text=True)
    return r.returncode == 0


# --- 1) Flight 3 on the pad at night: rocket + gantry (fg) vs starry sky (bg) -----------
im = cv2.imread(f"{R}/flight3_pad_2008_jurvetson.jpg")
c = cover(im, cx=0.40, cy=0.55, extra=1.0)
g = cv2.cvtColor(c, cv2.COLOR_BGR2GRAY)
lit = (g > 38).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(lit, 8)
keep = np.zeros_like(lit)
for i in range(1, n):
    if st[i, 4] > 4000:  # big lit structures only (stars are tiny)
        keep[lab == i] = 1
keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8))
keep = cv2.dilate(keep, np.ones((5, 5), np.uint8)) * 255
cv2.imwrite(f"{O}/f3_fg.png", rgba(c, cv2.GaussianBlur(keep, (5, 5), 0)))
sky = c.copy()
sky[keep > 0] = (12, 8, 6)
sky = cv2.GaussianBlur(sky, (0, 0), 1.2) if False else sky
cv2.imwrite(f"{O}/f3_bg.png", sky)
print("f3 fg area %.1f%%" % (keep.mean() / 2.55))

# --- 2) Flight 4 launch (real, CC0): smoke/trees fg, rocket puppet, sky plate ----------------
im = cv2.imread(f"{R}/flight4_launch_2008_spacex.jpg")
c = cover(im, cx=0.49, cy=0.5)
hsv = cv2.cvtColor(c, cv2.COLOR_BGR2HSV)
yy = np.mgrid[0:H, 0:W][0]
skyblue = (hsv[..., 0] > 95) & (hsv[..., 0] < 125) & (hsv[..., 1] > 55)
smoke = (~skyblue) & (yy > H * 0.42)
smoke = cv2.morphologyEx(smoke.astype(np.uint8) * 255, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8))
smoke = cv2.morphologyEx(smoke, cv2.MORPH_CLOSE, np.ones((31, 31), np.uint8))
# keep components touching the bottom half only
n, lab, st, _ = cv2.connectedComponentsWithStats((smoke > 0).astype(np.uint8), 8)
sm = np.zeros_like(smoke)
for i in range(1, n):
    if st[i, 4] > 20000:
        sm[lab == i] = 255
cv2.imwrite(f"{O}/f4_fg.png", rgba(c, cv2.GaussianBlur(sm, (9, 9), 0)))
# rocket + flame: non-sky pixels in the upper area
rk = ((~skyblue) & (yy < H * 0.42)).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(rk, 8)
big = 1 + int(np.argmax(st[1:, 4])) if n > 1 else 0
rmask = ((lab == big) * 255).astype(np.uint8)
x, y, w, h = cv2.boundingRect(rmask)
rmask = cv2.dilate(rmask, np.ones((5, 5), np.uint8))
cv2.imwrite(f"{O}/f4_rocket.png", rgba(c, cv2.GaussianBlur(rmask, (3, 3), 0)))
plate = inpaint(c, cv2.dilate(rmask, np.ones((15, 15), np.uint8)), r=15, blur=3)
cv2.imwrite(f"{O}/f4_bg.png", plate)
print("f4 rocket box", x, y, w, h, " smoke area %.1f%%" % (sm.mean() / 2.55))

# --- 3) Flight 1 webcast photo (2006): crop to the webcast window, for the card ghost/montage --
im = cv2.imread(f"{R}/flight1_2006_jurvetson.jpg")
ih, iw = im.shape[:2]
web = im[int(ih * 0.04) : int(ih * 0.9), int(iw * 0.50) : int(iw * 0.97)]
cv2.imwrite(f"{O}/f1_webcast.png", web)

# --- 4) Factory 2008: Musk (fg) vs factory (bg) -----------------------------------------------
im = cv2.imread(f"{R}/musk_factory_2008_jurvetson.jpg")
c = cover(im, cx=0.62, cy=0.5)
cv2.imwrite("/tmp/_fac.png", c) if False else None
tmp = f"{O}/_fac_src.png"
cv2.imwrite(tmp, c)
if vision_cut(tmp, f"{O}/fac_fg_all.png"):
    a = cv2.imread(f"{O}/fac_fg_all.png", cv2.IMREAD_UNCHANGED)
    al = a[..., 3]
    n, lab, st, _ = cv2.connectedComponentsWithStats((al > 8).astype(np.uint8), 8)
    print("factory components", [int(s) for s in st[1:, 4]])
    # keep the component whose centre is nearest Musk (x ~ 0.62*... after crop ~ centre)
    best, bd = 0, 1e9
    for i in range(1, n):
        cx_, cy_ = st[i, 0] + st[i, 2] / 2, st[i, 1] + st[i, 3] / 2
        d = abs(cx_ - W * 0.5) + 0.2 * abs(cy_ - H * 0.55)
        if st[i, 4] > 5000 and d < bd:
            best, bd = i, d
    m = ((lab == best) * 255).astype(np.uint8) if best else (al > 8).astype(np.uint8) * 255
    cv2.imwrite(f"{O}/fac_fg.png", rgba(c, cv2.bitwise_and(al, m)))
    cv2.imwrite(f"{O}/fac_bg.png", inpaint(c, cv2.dilate(m, np.ones((21, 21), np.uint8)), r=12, blur=6))
os.remove(tmp)

# --- 5) AI launch at dusk: island (fg, straight horizon) + sky/plume (bg) ----------------------
im = cv2.imread("public/musk/m1.png")
c = cover(im, cx=0.5, cy=0.5)
g = cv2.cvtColor(c, cv2.COLOR_BGR2GRAY)
# horizon: darkest long row band in the lower half (island silhouette top)
rows = g[int(H * 0.5) :, :].mean(1)
hz = int(H * 0.5) + int(np.argmin(rows)) - 60
mask = np.zeros((H, W), np.uint8)
mask[hz:, :] = 255
mask = cv2.GaussianBlur(mask, (1, 61), 0)
cv2.imwrite(f"{O}/m1_fg.png", rgba(c, mask))
cv2.imwrite(f"{O}/m1_bg.png", c)
print("m1 horizon y", hz)

# --- 6) CRT clip: the real 2008 lecture, B&W-ish, 12 fps, 4:3 for the big monitor ------------
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", "-ss", "24", "-t", "6", "-i", f"{R}/musk_raes_2008.webm",
     "-vf", "crop=300:225:120:30,scale=640:480:flags=lanczos,fps=12,eq=contrast=1.15:saturation=0.35",
     "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "16", f"{O}/crt_musk_2008.mp4"],
    check=True,
)
print("done")
