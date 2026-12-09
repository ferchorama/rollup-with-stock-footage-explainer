# Beat type → component

Each scene is `{from, bg, cap, draw(t)}` in `SCENES` (see `template/remotion/src/Film.tsx`).
`bg`: `dark` | `light` | `stock` | `black`. `cap`: `word` (one word at top), `build` (clause under the
chip), `center` (black text card), `none` (the scene draws its own text).

| Beat in the script | 481 Secrets v4 device (each used once) |
|---|---|
| hook claim | one full-screen stock clip (no montage), 96 px headline over it, number in accent |
| a number (first time) | document stack + 330 px counter |
| the same number again | a wall of that many squares filling the frame, lit in accent, number on a card |
| "Not a rumor." | giant word struck through with an accent bar |
| a place / institution | full-screen stock + glass chip with icon |
| a person who changed sides | big initials profile + two full-width career rows joined by an accent arrow |
| an action on things | two 360 px laptops, files flying along an arc, giant phrase below |
| concealment | a file-list window whose CONFIDENTIAL tags get blacked out row by row |
| "Then the hiring." | 300 px icon + giant word |
| a list of things | two full-width rows of 360 px tiles sliding opposite ways, active tile in accent |
| data in a document | full-frame slide with redacted bars |
| a "why" question | left-aligned stack, one key word in accent, words on their onsets |
| a deal amount | 250 px amount + a bar rising to fill the lower frame, name inside |
| a dispute that flips | case title "A v. B" whose names swap places on "sued back" |
| "Nothing is proven yet." | an empty verdict box + giant line |
| the closing question | stacked 190 px words over a giant faded accent "?" |
| CTA | 300 px avatar, 110 px name, Follow button flipping to Following |

Rules when adding a new component:
- It reveals on a word (`r(t, T.x, T.x + 0.3)`), never on a fixed time.
- Highlighted cells of a grid/wall light up IN their cell (colour + a centred scale pulse); never translate them out of the
  grid: a 26 px lift read as "offset squares" (user 2026-12-08, The Challenger v2).
- Curves drawn from data are revealed continuously (clip rect moving every frame, value read from a dense smoothed
  sample), never one data point per step: a point-per-step chart read as "not smooth" (The Challenger v1).
- A downsampled series keeps every point the film labels (2026-12-09, Who Blinked: every-3rd-hour sampling turned bitcoin's
  $41,334 low into $42,899 and the bounce from +23% into +19%). Force the true min/max/last into the samples and print them.
- Glass (`backdropFilter`) fades by its OWN opacity; a parent's `pop()`/opacity disables the blur until the fade ends.
- It uses `ACC` for one element at most.
- Text inside it is ≥ 40 px and it fills the frame.
- It is not a reskin of another scene in the same film.
- Real pictures over drawings (user 2026-12-08): companies use their OFFICIAL downloaded logo files via `LogoBadge`
  (never an X avatar, never a redraw; SKILL.md "Company logos"); named people use their X profile picture; real posts are
  rebuilt word for word with avatar + handle + date; user screenshots are shown flat-on with measured highlight boxes.
  Never a stock look-alike standing in for a named person. Icons: Lucide only (https://github.com/lucide-icons/lucide via
  `lucide-react`), each icon once per film.
- Put it in `kit.tsx` only if it is film-agnostic; otherwise keep it in `Film.tsx`.
