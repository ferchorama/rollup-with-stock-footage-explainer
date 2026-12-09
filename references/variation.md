# Keeping two Style A films apart

Same style, different films. A viewer who saw the last one must not feel they are watching it again.
Every film writes `1 script and facts/variation.json`:

```json
{"title": "481 Secrets", "accent": "#E5484D", "object": "confidential document (hook only)",
 "hook": "headline over one stock clip", "closer": "black card question",
 "stock_ids": [349087, 72883, 215751]}
```

`scripts/variation_check.py <variation.json>` compares it with every film in `registry/films.json`:

| Axis | Rule |
|---|---|
| accent | hue at least 40° away from the previous film's accent |
| recurring object | never the same as any earlier film |
| hook device | differs from the previous film (headline-over-montage, cold-open stock, counter-first, question card…) |
| closer | differs from the previous film (question card, split verdict, counter reset, timeline…) |
| stock clips | no Pixabay id (`stock_ids`) or Envato clip (`envato`: file-name stems, no date suffix) reused from any earlier film |

When it passes, append the film to the registry (the script does it with `--register`).
