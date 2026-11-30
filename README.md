# Gridlock! TransModeler Trivia

A Jeopardy-style classroom quiz about traffic microsimulation and Caliper's
TransModeler. The board goes on the projector, players join from their phones
with a 4-letter code and use the phone as a buzzer. Whoever buzzes first
answers out loud, and the host marks it right or wrong.

It is a set of plain web pages: no build step and no server of your own.

| Page | Who uses it |
| --- | --- |
| `host.html` | The host. Shows the board, the join code and the scores. Put this on the projector. |
| `index.html` | Players. The join screen and the buzzer. This is the link people open on their phones. |
| `edit.html` | The host. A form for adding and changing questions. |

## Run a game

1. Open the hosted `host.html` on the computer connected to the projector
   (see "Put it online" below for the address).
2. The screen shows a QR code, the address and a 4-letter code. Players scan
   the QR code, or open the address and type the code, then enter a name.
   One phone per player or per team.
3. Click **Start the game**. People can still join later: click the join code
   at the top of the board to show the QR code again.
4. Click a square to show a clue. Read it out, then click **Open the buzzers**
   (or press Space). The first phone to buzz gets to answer out loud.
5. Click **Correct** to give them the points, or **Wrong** to take the points
   away and reopen the buzzers for everyone else. If you are not sure, click
   **Show the answer first** and then decide.
6. **Final round**: everyone types a wager and then an answer on their phone.
   You mark each answer right or wrong on the host screen.

Other things worth knowing:

- One clue per board is a hidden **Double Down**: the player who picked it
  says a wager and plays alone.
- Type over a score to correct it. Click a name to rename a player. Click
  the × on a player to remove them.
- If the host page or a phone is refreshed, the game carries on where it was.
  Use the same computer and browser for the whole game.
- **New game** lets you keep the same players or start with a new join code.

## Add or change questions

Click **Edit questions** on the host board (or open `edit.html`). Add, change
and delete categories, clues and final-round questions in the form. Changes
save automatically in that browser and are used the next time you start a
**New game** from the same computer and browser.

- **Export** saves all questions to a file. **Import** loads that file on
  another computer.
- The same page has the game settings: how many categories, the point values,
  whether wrong answers lose points, and whether buzzers open automatically.
- Each game shows the categories marked "always on the board" first and fills
  the rest at random. If a category has several clues for the same value, one
  is picked at random each game.

Questions you edit this way stay in your browser. The built-in questions in
`questions.js` are public for anyone who goes looking, answers included. To
change the built-in set, use **Download questions.js** at the bottom of the
editor and replace the file in this repository.

## Put it online

The pages need to be on the web so phones can reach them. GitHub Pages does
this for free:

1. Push these files to a GitHub repository.
2. In the repository, go to **Settings > Pages**, set Source to "Deploy from
   a branch", pick `main` and `/ (root)`, and save.
3. After a minute the game is live:
   - Host board: `https://<your-username>.github.io/<repo-name>/host.html`
   - Players: `https://<your-username>.github.io/<repo-name>/`

Any other static web host works the same way.

## How the phones reach the board

The host page and the phones exchange small messages through free public
message relays (MQTT brokers run by EMQX, HiveMQ and Eclipse Mosquitto). Every
message goes through all three at once, so the game keeps working if one is
down. Nothing needs to be installed and there is no account to create.

- The green dot next to the join code (and on each phone) shows the
  connection is up.
- Everyone needs internet access. If a network blocks the relays, try
  another network or a phone hotspot.
- Only player names, scores and the clue on screen pass through the relays,
  under a random room code. It is meant for classroom games, not for anything
  that needs to be secret or tamper-proof.

The relay addresses are at the top of `shared.js`.

## Note on accuracy

The pinned categories are the author's own questions. The extra categories
were written from Caliper's public TransModeler pages and FHWA's Traffic
Analysis Toolbox Volume III. Check them against your own TransModeler version
and agency guidelines before using the game for training.
