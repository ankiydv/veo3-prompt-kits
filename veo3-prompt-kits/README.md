# VEO3 Prompt Kits

Reusable, production-ready prompt packs for VO3/VEO3:
- **/prompts/** – JSON prompts (scene, sound, camera, voice)
- **/scripts/** – small helpers (optional)
- **/packs/** – themed bundles (e.g., “Elegance With Edges”, “Seeding Wisdom”)
- **/assets/** – reference images/thumbnails (no IP/brand files)

## Why
Keep prompts consistent, remixable, and versioned by tags.

## Structure
```
prompts/
  0001-elegance-with-edges.json
  0002-seeding-wisdom.json
packs/
  elegance-with-edges/
    readme.md
assets/
  thumbs/
scripts/
  validate.js
```

## How to use
1. Pick a prompt JSON.
2. Drop into VO3/VEO3.
3. Tweak voice/sound cues as needed.
4. Commit changes and tag a release.

## Tagging
- `v0.1.0` – first public kit
- `v0.2.0` – new pack added
- `v0.2.1` – fixes/typos

## License
MIT
