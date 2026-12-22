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
| Featuring asset (MP4) | `catalog/featuring-1500x1000.mp4` | 1500×1000, 18.4s |
| Fallback asset | `catalog/fallback-1500x1000.png` | 1500×1000 |
| Tile image | `catalog/tile-560x256.png` | 560×256 |

- Featuring description (≤35 chars): `Punch fruit, chase combos & FEVER!` (34)
- Tile tagline (≤20 chars): `Punch fruit. Go POW!` (20)
- App category: `Games` (arcade / casual)

## Regenerate
```bash
cd games/pow-fruit/docs/assets
ffmpeg -y -i promo.mp4 -filter_complex "[0:v]scale=1500:1000:force_original_aspect_ratio=increase,crop=1500:1000,gblur=sigma=28,eq=brightness=-0.05[bg];[0:v]scale=-2:1000[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2" -c:v libx264 -preset medium -crf 23 -movflags +faststart -c:a aac -b:a 128k -t 18.4 ../../platforms/reddit/catalog/featuring-1500x1000.mp4
ffmpeg -y -ss 8 -i ../../platforms/reddit/catalog/featuring-1500x1000.mp4 -frames:v 1 ../../platforms/reddit/catalog/fallback-1500x1000.png
ffmpeg -y -i ../../platforms/reddit/catalog/fallback-1500x1000.png -vf "crop=1500:686:0:157,scale=560:256" ../../platforms/reddit/catalog/tile-560x256.png
cp ../../platforms/reddit/icon-512.png ../../platforms/reddit/catalog/promo-icon-512.png
```
