# Design direction

Reading this as: personal portfolio of a senior Android engineer, scanned quickly by recruiters
and engineering managers, in a dark, modern style with purposeful motion.

Dial: ENERGY 3 / RHYTHM 2 / MOTION 3

## Structure

- Home shows key points only, one screen per section with loose scroll snapping:
  Hero, Experience, Projects, Certificates and achievements, Contact.
- Details live on their own pages: `/about` (story and full skills), `/experience`,
  `/projects`, `/projects/[slug]`.
- No architecture explanations on the site.

## Tokens (why)

| Token | Light | Dark (default) | Reason |
|---|---|---|---|
| bg | `#f2f5fa` | `#070b12` | Deep blue-black reads futuristic without pure black |
| surface | `#e6ebf3` | `#0f1622` | Cards and image frames |
| line | `#cfd7e3` | `#1d2635` | Hairline borders |
| ink | `#0a1220` | `#e8eef7` | Text |
| ink-2 / ink-3 | `#3a4658` / `#556275` | `#a3b0c2` / `#7d8a9c` | Secondary text and metadata, AA on bg |
| accent | `#0b7a43` | `#3ddc84` | Android green: primary buttons, active states, years |
| accent-2 | `#0369a1` | `#38bdf8` | Cyan, only in gradients next to the green |

Dark is the default; the toggle stores the visitor's choice.

## Type

- Sora for everything: geometric, reads technical and modern.
- IBM Plex Mono only for small metadata (periods, labels, IDs).

## Effects and motion

- Glow: one soft light per screen at most (hero photo fade, primary button hover, card hover).
- Motion: headlines rise word by word, content reveals once on scroll, hero photo parallax,
  project filter re-flows with layout animation, full-screen menu wipes in.
- All motion respects `prefers-reduced-motion` through `MotionConfig reducedMotion="user"`.

## Content rules

- No invented numbers or claims; every role and project statement must match what was done.
- Tech logos per role are picked by hand in `data/experience.ts` (`stack`).
