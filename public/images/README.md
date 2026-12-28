# Image Management Guide

All original photographs for **Art of Capturing Nature** are stored here in category folders:

- `nature/` — Nature & botanical studies
- `macro/` — Macro & dewdrop studies
- `birds/` — Bird photography
- `wildlife/` — Wildlife & insect photography
- `landscape/` — Coastal & sky landscapes
- `creative/` — Creative light, bokeh & editorial framing studies

## How to Replace or Add a Photograph

1. Drop your JPG, JPEG, PNG, or WebP file into the matching category folder.
2. Open `src/data/photos.ts`.
3. Add or update an entry with its exact pixel `width` and `height` so every gallery frame preserves the true aspect ratio without stretching or cropping.
4. Set optional display flags:
   - `featured: true` and `featuredOrder: 1..6` to appear in **Featured Works**
   - `heroSlot: 1..6` to float around the **Hero headline**
   - `exhibitionSlot: 1..13` to appear in the **Floating 3D Digital Gallery**
   - `storySlot: 1..3` to appear in the **Visual Storytelling** triptych

Categories displayed in the Portfolio filter bar are automatically generated only from categories that contain photographs.
