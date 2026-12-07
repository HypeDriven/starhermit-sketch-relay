# Known Issues — Sketch Relay

## Open

- Drawing practice is solo. Guessing other players' sketches and hosted rooms are pending.
- Gamepad-only players cannot type guesses.
- A relay that ends by time is checked by the rules tests only (a scripted run would take 36 min).

## Resolved history (browser build)

- Loading screen never cleared (missing three import map, wrong stylesheet path, screens never
  toggled) — fixed in 7573a28; the DOM client is gone since the engine port.
- `Rules.deserialize` dropped the game-over state — fixed, covered by `tests/rules.test.mjs`.
- `server.js` path traversal and fixed-port test — fixed, covered by `tests/server.test.mjs`.
