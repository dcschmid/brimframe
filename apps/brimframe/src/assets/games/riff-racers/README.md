# Riffcharged Racing production assets

The game was called Riff Racers until December 2026; the folder keeps the
internal game id. `logo.png` is the transparent Riffcharged Racing logo supplied
by the owner in the rebranding package v1.0 (`riffcharged-logo-master.png`). It
is copied unchanged: 2172 × 724 pixels, RGBA PNG. The SHA-256 of the original and repository copy is:

```text
bd9c02c25b1a32b6c8acc57e29e295ca42bd9b76bf382e0b6eb62a7371479c20
```

`src/config/games.ts` imports the original metadata. Astro's `Picture`
component generates responsive derivatives at 240, 360, 540 and 900 pixels wide in
AVIF and WebP, with a lossless PNG fallback row for browsers that support
neither. The ladder covers the rendered widths (roughly 524 CSS px on mobile,
448 px on desktop) plus the 2x device-pixel density of the largest of them, so
no derivative upscales the source. The
AVIF and WebP rows keep the logo's alpha channel; the lossless PNG row is the
transparency guarantee for older browsers: it sets no numeric `quality`, which
avoids enabling Sharp's palette quantisation. The browser picks AVIF first,
then WebP, then PNG; the 1.2 MB source is never served. Its empty alt avoids
repeating the adjacent game heading.
Design boards are references only and are not used as production artwork.

Optional owned artwork can be imported into the `artwork` field with descriptive
`artworkAlt`. That image uses Astro's responsive optimisation pipeline.

## Race captures

The four `grid-fights-back-*.webp` files are native 2560×1440 frames from the
running game (Defold 1.14.0, 12-racer Headliner races, every kart driven by the
AI), none edited, composited or generated. Each website copy is the lossless PNG
resized to 1920×1080 (Lanczos) and saved as WebP at quality 88. The originals
stay in the owner's Downloads folder.

| Website asset                                    | Source (`.png`)                            | Source SHA-256                                                     |
| ------------------------------------------------ | ------------------------------------------ | ------------------------------------------------------------------ |
| `grid-fights-back-hero.webp`                     | `cover-recommended-iron-chorus-launch`     | `bded3ef327312b990139e7a2362f19d36d9887730d24caa6261a742f443f16b2` |
| `grid-fights-back-cathedral-pack.webp`           | `hero-01-cathedral-three-abreast`          | `153a61006b365e0259acf7e088db40387e142a444594b6a61c3d74162a500827` |
| `grid-fights-back-frostfire-attack.webp`         | `hero-02-frostfire-mika-attacks-the-pack`  | `4e1278c5c88d4edbb305c242621f7a9b88e38f6c162066ed23ca454aadb817c4` |
| `grid-fights-back-iron-chorus-side-by-side.webp` | `select-08-iron-chorus-imani-side-by-side` | `0d33a5a3d5e4414c950b645e2a036add69567a421f53e830ec96e244cb880225` |

The Riff Racers devlog posts and the other devlog images moved to
`riff-racers.brimframe.de` (2026-11-29); these four stayed for the home page, the
games page and the game record. `grid-fights-back-hero.webp` is not used since the
rename: its start gantry shows the former name. It stays unedited.
