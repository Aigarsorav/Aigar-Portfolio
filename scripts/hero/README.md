# Hero clip tools

How `public/hero/waterfall-*.{jpg,mp4}` were made from the original photo
(`IMG_0666.HEIC`, kept outside the repo in `~/Projects/claude-apps/Hero_Backgrounds/originals/`).
The person, plants and ledge stay still; only the water falls.

Needs macOS (Vision framework), `ffmpeg`, `bc` and mozjpeg's `cjpeg` (`brew install ffmpeg mozjpeg`).

```sh
W=~/hero-work; mkdir -p $W            # work folder, outside the repo (large files)
sips -s format jpeg -s formatOptions 92 IMG_0666.HEIC --out $W/full.jpg
ffmpeg -y -i $W/full.jpg $W/full.png  # 3024x4032

# person cutout (white = person), from Apple's Vision foreground segmentation
swiftc -O scripts/hero/personmask.swift -o $W/personmask
$W/personmask $W/full.png $W/person.png

# clips: <name> <crop w:h:x:y of the photo> <size> <crf> <ledge> <rightwater>
#   ledge      = fraction of the height where the rock ledge starts (no water below)
#   rightwater = fraction of the width right of which water keeps falling past the ledge
HERO_WORK=$W scripts/hero/waterloop.sh desk 2500:1667:0:2365 1920x1280 34 0.68 0.93
HERO_WORK=$W scripts/hero/waterloop.sh mob  2268:4032:556:0  1080x1920 35 0.855 0.80
cp $W/desk.mp4 public/hero/waterfall-desktop.mp4
cp $W/mob.mp4  public/hero/waterfall-mobile.mp4
```

Posters are the still base frames (`desk-base.png`, `mob-base.png`, the phone one scaled to
720x1280), saved with mozjpeg, e.g.
`ffmpeg -i $W/desk-base.png $W/d.ppm && cjpeg -quality 72 -progressive -optimize $W/d.ppm > public/hero/waterfall-desktop.jpg`.
Keep the poster and the clip from the same crop, so the fade from one to the other is invisible.
Each clip should stay around 1 MB.
