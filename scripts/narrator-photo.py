#!/usr/bin/env python3
"""Turn a narrator photo into the round avatar used on the site.

Every avatar gets the same treatment so the faces line up across the team page:
the head is levelled (eyes horizontal), the face is centred, the eyes sit 45% down
the frame and the face is the same size in every photo.

Usage:  python3 scripts/narrator-photo.py <source image> <slug> [--right 0.04] [--down 0.02]
Writes: public/img/narrators/<slug>.jpg (400px square). Then set "photo" in src/data/team.json.

--right and --down nudge the face by a fraction of the frame when the automatic centring looks off
(negative values go left or up). Nudges in use: chikondi --right 0.033 (gives equal gaps either side of his head; Ben checks this).

Needs: pip install mediapipe "opencv-python-headless<5" pillow numpy, the libegl1 system package, and the
MediaPipe face model saved as /tmp/models/face_landmarker.task (or pass its path with --model):
https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task
"""
import argparse
import math
import sys

import cv2
import mediapipe as mp
import numpy as np
from mediapipe.tasks import python as mpp
from mediapipe.tasks.python import vision
from PIL import Image, ImageOps

FACE_SCALE = 1.9   # frame width as a multiple of the face size
EYE_LINE = 0.45    # eyes sit this far down the frame
SIZE = 400

args = argparse.ArgumentParser()
args.add_argument('src')
args.add_argument('slug')
args.add_argument('--right', type=float, default=0.0)
args.add_argument('--down', type=float, default=0.0)
args.add_argument('--model', default='/tmp/models/face_landmarker.task')
args = args.parse_args()
src, slug, model = args.src, args.slug, args.model

im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
W, H = im.size
shrink = 1024 / max(W, H)
small = np.ascontiguousarray(np.array(im.resize((round(W * shrink), round(H * shrink)))))
detector = vision.FaceLandmarker.create_from_options(
    vision.FaceLandmarkerOptions(base_options=mpp.BaseOptions(model_asset_path=model), num_faces=1))
found = detector.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=small)).face_landmarks
if not found:
    sys.exit('No face found in ' + src)
lm = found[0]
pt = lambda i: (round(lm[i].x * W, 1), round(lm[i].y * H, 1))
dist = lambda a, b: math.hypot(a[0] - b[0], a[1] - b[1])

eye_r, eye_l = pt(468), pt(473)             # iris centres
top, chin = pt(10), pt(152)                 # hairline and chin
cheek_r, cheek_l = pt(234), pt(454)         # edges of the face outline
eye = ((eye_r[0] + eye_l[0]) / 2, (eye_r[1] + eye_l[1]) / 2)
side = FACE_SCALE * math.sqrt(dist(top, chin) * dist(cheek_r, cheek_l))
tilt = math.degrees(math.atan2(eye_l[1] - eye_r[1], eye_l[0] - eye_r[0]))

# Level the head by rotating about the point between the eyes.
matrix = cv2.getRotationMatrix2D(eye, tilt, 1.0)
arr = np.array(im)
im = Image.fromarray(cv2.warpAffine(arr, matrix, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT_101))

# Centre halfway between the middle of the face outline and the eyes, which suits turned heads.
a = math.radians(-tilt)
ox = (cheek_r[0] + cheek_l[0]) / 2 - eye[0]
oy = (cheek_r[1] + cheek_l[1]) / 2 - eye[1]
cx = eye[0] + (ox * math.cos(a) - oy * math.sin(a)) * 0.5
left, upper = cx - side / 2 - args.right * side, eye[1] - EYE_LINE * side - args.down * side
if left < 0 or upper < 0 or left + side > W or upper + side > H:
    print('Warning: the crop runs past the edge of the photo; check the result or use a wider shot.')

out = f'public/img/narrators/{slug}.jpg'
crop = im.crop((round(left), round(upper), round(left + side), round(upper + side))).resize((SIZE, SIZE), Image.LANCZOS)
crop.save(out, quality=84, optimize=True, progressive=True)
print(f'{out}: crop {round(side)}px at ({round(left)}, {round(upper)}), head levelled by {round(tilt, 1)} degrees')
