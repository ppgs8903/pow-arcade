# Reddit In-App Catalog / Directory listing — POW! FRUIT

## General
- Display name: `POW! FRUIT`
- Description (15–200 chars):
  `Fast arcade fruit-punching game: tap, mash, hold, swipe and drag fruit circles, dodge bombs, chain combos to trigger FEVER. Six 30-second levels plus endless mode.`
- Terms and conditions: `https://ppgs8903.github.io/pow-arcade/terms/`
- Privacy policy: `https://ppgs8903.github.io/pow-arcade/privacy/`
- Is this app NSFW?: `No`

## In-app catalog assets (all rendered from the real game)
| Field | File | Size |
|---|---|---|
| Promotional icon | `catalog/promo-icon-512.png` | 512×512 |
| Featuring asset (MP4, ≤3 MB) | `catalog/featuring-1500x1000.mp4` | 1500×1000, 14s, ~2.3 MB |
| Fallback asset | `catalog/fallback-1500x1000.png` | 1500×1000 |
| Tile image | `catalog/tile-560x256.png` | 560×256, cropped from apps/web/public/og-image.png |

- Featuring description (≤35 chars): `Punch fruit, chase combos & FEVER!` (34)
- Tile tagline (≤20 chars): `Punch fruit. Go POW!` (20)
- App category: `Games` (arcade / casual)

## Regenerate
```bash
cd games/pow-fruit/docs/assets
ffmpeg -y -i promo.mp4 -filter_complex "[0:v]scale=1500:1000:force_original_aspect_ratio=increase,crop=1500:1000,gblur=sigma=28,eq=brightness=-0.05[bg];[0:v]scale=-2:1000[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2" -t 14 -vf fps=24 -c:v libx264 -preset slow -crf 31 -maxrate 1300k -bufsize 2600k -movflags +faststart -c:a aac -b:a 64k ../../platforms/reddit/catalog/featuring-1500x1000.mp4
ffmpeg -y -ss 8 -i ../../platforms/reddit/catalog/featuring-1500x1000.mp4 -frames:v 1 ../../platforms/reddit/catalog/fallback-1500x1000.png
ffmpeg -y -i ../../apps/web/public/og-image.png -vf "crop=1200:549:0:40,scale=560:256" ../../platforms/reddit/catalog/tile-560x256.png
cp ../../platforms/reddit/icon-512.png ../../platforms/reddit/catalog/promo-icon-512.png
```

## Featured post configuration
- Featured subreddit: `pow_fruit_dev`
- Post sort order: `Hot` (default) — switch to `New` if you want the newest Update post featured
- Post flair names (≤5, ≤25 chars each, must exist as flairs in r/pow_fruit_dev): `Update`, `High Score`, `Feedback`
