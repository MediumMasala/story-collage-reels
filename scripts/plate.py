"""Clean background plate: inpaint where the cutout subject was, so parallax never
reveals a ghost of the subject.  usage: python3 scripts/plate.py src.png fg.png out.png"""
import sys
import cv2
import numpy as np

src, fg, out = sys.argv[1:4]
img = cv2.imread(src, cv2.IMREAD_COLOR)
a = cv2.imread(fg, cv2.IMREAD_UNCHANGED)[:, :, 3]
mask = (a > 8).astype(np.uint8) * 255
mask = cv2.dilate(mask, np.ones((21, 21), np.uint8))
# inpaint at half res (faster, smoother fill), then upsample the fill only
h, w = img.shape[:2]
small = cv2.resize(img, (w // 2, h // 2), interpolation=cv2.INTER_AREA)
msmall = cv2.resize(mask, (w // 2, h // 2), interpolation=cv2.INTER_NEAREST)
fill = cv2.inpaint(small, msmall, 12, cv2.INPAINT_TELEA)
fill = cv2.resize(fill, (w, h), interpolation=cv2.INTER_CUBIC)
fill = cv2.GaussianBlur(fill, (0, 0), 6)
m = cv2.GaussianBlur(mask, (0, 0), 4).astype(np.float32)[..., None] / 255.0
res = (img * (1 - m) + fill * m).astype(np.uint8)
cv2.imwrite(out, res)
print("wrote", out)
