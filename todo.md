# Features to add

Researched 2026-12-02. Comparables are current top performers in this genre. Ranks and player counts appear only when a page opened for this note stated them.

## Comparables

- **Gartic Phone** (Gartic) — the official how-to-play page for the telephone drawing game. No player count on the page, and it was not on the opened Steam Most Played portion (ranks 1–57). Page: https://garticphone.com/
  Advertises: a nickname and character, write a quirky sentence, draw the sentence you receive, describe someone else’s drawing, then watch the chain of results.
- **skribbl.io** — the live drawing-and-guessing site. No player count on the page, and it was not on the opened Steam chart portion. Page: https://skribbl.io/
  Advertises: rounds where one player draws a chosen word and the others guess for points, a winner by score, private rooms, custom word lists, 2–20 players, draw time, round count, one to five word choices, hints, normal, hidden, and combination word modes, kick and votekick.
- **The Jackbox Party Pack** (Jackbox Games) — Very Positive, 90% of 1,471 reviews on the store page. No recent-review split and no rank on the opened chart portion. Page: https://store.steampowered.com/app/331670/The_Jackbox_Party_Pack/
  Advertises: Drawful, where 3–8 players draw a prompt on their own device with little skill required, and Fibbage, a bluffing game where players write lies. Phones join with a room code. Players can be in other places if they share the screen.

## Already in this game

- A solo typing relay: 36 prompts, 60 seconds each, twelve named studio artists, and a board of words solved.
- The store pitch is draw-and-guess. The shipped game has no drawing and no other players.

## Add

## Blocked

Each item needs other live players, a hosted room service, or a guessing mode with sketches from other people. This game is solo, its platform server only serves static files (`server.js`), and the engine host API offers no peer or room transport to a shipped script game. Needs a hosted multiplayer backend before it can be built.

- [ ] **Guess the sketch.** Advertised by skribbl.io. Everyone else types what they think the drawing is, and a correct guess scores. Not already present: nobody sees another player’s picture.
- [ ] **The telephone.** Advertised by Gartic Phone. A round passes a sentence to a drawing, that drawing to a new sentence, and so on, then plays the chain back. Not already present: a prompt never changes hands.
- [ ] **The reveal.** Advertised by Gartic Phone. After the last step the studio watches each chain from the original line to the last guess. Not already present: there is no playback.
- [ ] **Letter hints.** Advertised by skribbl.io. As the draw clock runs, unguessed letters of the prompt can appear for the guessers. Not already present: a prompt is all or nothing.
- [ ] **Two-word prompts.** Advertised by skribbl.io’s combination mode. A brief can be two ordinary words stuck together, which the artists still have to draw. Not already present: prompts are single lines from a fixed list.
- [ ] **Decoy titles.** Advertised by Fibbage in The Jackbox Party Pack. Guessers also submit a fake title, and picking someone else’s fake gives that player the points. Not already present: a guess is only right or wrong.
- [ ] **A room of artists.** Advertised by skribbl.io and Gartic Phone. Friends join with a link, take nicknames, and sit with the twelve studio names as the cast. Not already present: play is solo.
- [ ] **Room dials.** Advertised by skribbl.io. The host sets how many players, how long the draw lasts, and how many rounds. Not already present: the relay is fixed at 36 prompts of 60 seconds.
- [ ] **Your own briefs.** Advertised by skribbl.io. The host can paste a list and use only those prompts. Not already present: the word list is built in.
- [ ] **Points, then a winner.** Advertised by skribbl.io. Each round scores guesses and drawings, and the last round crowns one artist. Not already present: the board counts words solved alone.
- [ ] **Ask someone to leave.** Advertised by skribbl.io. The host can remove a seat that is scribbling over the prompt. Not already present: there are no other seats to remove.
