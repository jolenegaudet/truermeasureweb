# assets

Image masters. **Nothing in this folder is served.**

Next.js publishes `public/` and nothing else, so a file here is in version
control and out of the deploy. That is the point: the masters are large, they
are needed again whenever a size or a format changes, and no visitor should
ever be able to download one.

| File | What it is | Where it is used |
|---|---|---|
| `founder-3375.png` | The founder's photo, 3375x3375, 4.4 MB. It was `public/founder.png` until 5 December 2026 and every visitor downloaded all of it to look at a 280px circle. | `public/founder-600.{avif,webp,jpg}`, built from this |

## Rebuilding a web size

With `sharp`, which the repository already has:

```js
const sharp = require("sharp");
const src = "assets/founder-3375.png";
const pipe = () => sharp(src).resize({ width: 600, height: 600, fit: "cover" });
await pipe().avif({ quality: 60, effort: 6 }).toFile("public/founder-600.avif");
await pipe().webp({ quality: 85, effort: 6 }).toFile("public/founder-600.webp");
await pipe()
  .jpeg({ quality: 88, mozjpeg: true, progressive: true, chromaSubsampling: "4:4:4" })
  .toFile("public/founder-600.jpg");
```

The demo screenshots in `public/demo/` have no master here: they are her own
captures of the live demo, kept only at the size the page uses.
