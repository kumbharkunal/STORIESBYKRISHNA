# AI image prompts

Six supporting images for the STORIESBYKRISHNA demo. **None of them shows a person**, and none is presented as the studio's work: they are textures, light and still life only. Every photograph of people on the site is the studio's own, from their Instagram.

Generate each in a **new ChatGPT chat**. ChatGPT usually returns 1024×1024, 1536×1024 or 1024×1536, so check the real pixel size of each download before cropping. Source PNGs go in `assets-src/ai/`; `node scripts/process-images.mjs` turns them into the JPEG masters in `public/images/ai/`.

---

## 1. ai-paithani-silk.png

- **Used in:** footer background at 30–60% opacity, and behind "What we capture".
- **Request:** 1536×1024 (3:2). **Final:** 1536×1024, no crop.
- **Format:** PNG source → JPEG master (q82), served as AVIF/WebP.

```text
Create a photorealistic macro photograph of folded Maharashtrian Paithani silk: a deep maroon (#5A0F14) body with a wide woven gold zari border in a stylised peacock and lotus motif. One soft fold catches warm raking light from the left while the rest falls into near-black shadow (#0B0908). Full-frame camera, 100mm macro lens at f/4, shallow depth of field, crisp silk weave, subtle film grain, rich but not oversaturated colour. The border runs diagonally from lower left to upper right, leaving dark empty space in the right third for text. Landscape 3:2, deliver 1536×1024 px as a PNG. No text, no letters, no logos, no watermarks, no people, no hands, no jewellery, no frames or borders.
```

## 2. ai-camera-still-life.png

- **Used in:** "Behind the lens" (no studio frame shows Krishna at work).
- **Request:** 1024×1536 (2:3). **Final:** 4:5 crop at 1024×1280, camera kept in the upper two-thirds.
- **Format:** PNG source → JPEG master (q82).

```text
Create a photorealistic low-key still life of a modern full-frame mirrorless camera with an 85mm prime lens, completely unbranded (no logos and no text anywhere on the body or lens), resting on the sill of a carved teak jharokha window. A few fresh marigold petals (#E8A33D) and two jasmine buds lie beside it. One shaft of warm late-afternoon light from the window lights the lens barrel, and the background falls into deep brown-black (#0B0908). Shot from about 30 degrees above eye level, 50mm lens at f/2.8, gentle film grain, editorial magazine look. Keep the camera in the upper two-thirds and centred so the image can be cropped to 4:5. Portrait 2:3, deliver 1024×1536 px as a PNG. No text, no letters, no logos, no watermarks, no people, no hands, no frames or borders.
```

## 3. ai-ritual-flatlay.png

- **Used in:** nothing on the homepage since QA. It sat behind one "How it works" panel at low opacity and washed the darkroom-to-daylight ramp grey-brown. Kept for later pages.
- **Request:** 1536×1024 (3:2). **Final:** 1536×1024, no crop.
- **Format:** PNG source → JPEG master (q82).

```text
Create a photorealistic top-down flat lay on ivory handloom linen (#F2EBE0): a stack of green glass bangles, a pearl mundavalya (Maharashtrian bridal forehead strings), a small brass bowl of turmeric haldi paste, scattered orange marigold and red rose petals, and the folded corner of a pink and green paithani saree with gold zari. Soft diffused window light from the top left, gentle shadows, calm editorial styling, with generous empty linen on the right half for text. 50mm lens pointing straight down at f/5.6, true colours, fine film grain. Landscape 3:2, deliver 1536×1024 px as a PNG. No text, no letters, no logos, no watermarks, no people, no hands, no frames or borders.
```

## 4. ai-bokeh-lights.png

- **Used in:** background layer of the inquiry section at 25% opacity, under grain.
- **Request:** 1536×1024 (3:2). **Final:** 16:9 crop at 1536×864.
- **Format:** PNG source → JPEG master (q82).

```text
Create an abstract photograph of warm fairy lights completely out of focus against a near-black background (#0B0908): soft circular bokeh discs in haldi gold (#C9A15A), warm amber and a few deep sindoor red (#A3201C) ones, with larger discs at the top left fading to sparse small discs at the bottom right. Gentle halation and film grain, as if shot wide open at f/1.2 at a night wedding. Keep the composition readable when cropped to 16:9. Landscape 3:2, deliver 1536×1024 px as a PNG. No text, no letters, no logos, no watermarks, no people, no silhouettes, no frames or borders.
```

## 5. ai-darkroom.png

- **Used in:** the manifesto backdrop at about 10% opacity, and the 404 page.
- **Request:** 1536×1024 (3:2). **Final:** 1536×1024, no crop.
- **Format:** PNG source → JPEG master (q82).

```text
Create a photorealistic image of a traditional photographic darkroom lit only by a red safelight: three developing trays on a wet bench, the middle tray holding a blank sheet of photo paper under liquid, strips of film negatives hanging from a line with wooden clips, and droplets along the edge of the bench. Deep red (#A3201C) light falling into black (#0B0908) shadow, quiet and cinematic, shallow depth of field focused on the middle tray, 35mm lens at f/2, fine film grain. The negatives must show no recognisable images, only soft abstract tones. Landscape 3:2, deliver 1536×1024 px as a PNG. No text, no letters, no logos, no watermarks, no people, no hands, no frames or borders.
```

## 6. ai-marigold-petals.png

- **Used in:** desktop-only parallax overlay at the start of the inquiry section, with `mix-blend-mode: screen`.
- **Request:** 1024×1536 (2:3). **Final:** 1024×1536, no crop.
- **Format:** PNG source → JPEG master (q82); pure black disappears under the screen blend.

```text
Create a photograph of loose orange and yellow marigold petals and a few red rose petals falling through the air, isolated on a pure black background (#000000) so the image can be used with a screen blend mode. Petals at different depths: a few large, slightly motion-blurred ones in the foreground, smaller sharp ones behind, spread mostly along the left and right edges with the centre left empty. Flash-frozen motion, high detail, true colours. Portrait 2:3, deliver 1024×1536 px as a PNG. No text, no letters, no logos, no watermarks, no people, no hands, no garlands, no frames or borders, and nothing in the background except pure black.
```
