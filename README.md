# Gaelion 🌊

A daily Queen's trivia dive. You get 7 prompts with 25 seconds each, and rarer answers score more. A wrong guess doesn't end the round: you can keep guessing until the clock runs out.

| Tier | Points |
|---|---|
| 🟨 Frosh | 10 |
| 🟦 Upper Year | 30 |
| 🟥 Alumni | 60 |
| 🌟 One in a Gael | 100 |

Every prompt is about Queen's and has a closed, complete answer list taken from an official source (sources are listed at the top of `prompts.js`). Everyone gets the same 7 prompts each day, and a new set starts at midnight Kingston time.

The site is fully static: plain HTML, CSS and JavaScript with no build step.

## 1. Put it on GitHub Pages

1. Create a new public repo on GitHub, for example `gaelion`.
2. Upload everything in this folder to the root of the repo. You can drag and drop on github.com, or use:
   ```bash
   git init && git add . && git commit -m "Gaelion v1"
   git branch -M main
   git remote add origin https://github.com/<you>/gaelion.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**. Under **Source**, choose *Deploy from a branch*, then pick `main` and `/ (root)`, and click Save.
4. After about a minute the game is live at `https://<you>.github.io/gaelion/`.

The game works right away using the hand-written rarity tiers in `prompts.js`.

## 2. (Optional) Turn on real crowd rarity

Crowd rarity is how Krillion actually works: the score for an answer depends on how many other players gave it. To enable it:

1. Create a free project at supabase.com.
2. Open the **SQL Editor**, paste `schema.sql`, and click Run.
3. Go to **Project Settings → API**. Copy the **Project URL** and the **publishable / anon key** into `config.js`. Do **not** use the secret / service_role key.
4. Commit and push the change.

How the scoring works once it's on:
- Every daily answer is recorded, one per player per prompt per day.
- After a prompt has `minCrowd` answers (30 by default), its tiers come from the real share of players who gave each answer:
  - 15% or more: Frosh
  - 5% or more: Upper Year
  - 1.5% or more: Alumni
  - less than that: One in a Gael
- Before a prompt reaches that threshold, it uses the hand-written tiers.
- Practice games are never recorded.
- Answers that aren't on the list are stored too. Run the query at the bottom of `schema.sql` to find popular missing answers to add.

Limitation: there are no accounts, so a determined person could spam answers to skew rarity. For a campus game that's usually fine. If it becomes a problem, add Supabase anonymous auth or a rate limit.

## 3. Edit prompts

Everything lives in `prompts.js`:

```js
{
  id: 'residence', q: "Name a Queen's residence building",
  tiers: {
    1: ['Victoria Hall|vic|vic hall', ...],  // common
    4: ['Ban Righ Hall|ban righ'],           // deep cut
  },
}
```

- `Canonical|alias|alias`: aliases are other names that also count.
- Answer matching ignores case, accents, punctuation, plurals, small typos, and filler words (the, hall, house, street/st, avenue/ave, library, centre).
- The bank is walked through in a fixed shuffled order, 7 prompts a day. **The more prompts you add, the longer before repeats.** Stick to closed sets (lists with a definite, complete answer) so a correct answer is never rejected.
- Keep `id`s stable once crowd mode is live, because the recorded data is stored under them.
- Settings like 7 rounds, 25 seconds and the Kingston time zone are at the top of `engine.js`.

## 4. Test locally

Just double-click `index.html`. Or run the checks:

```bash
node engine.test.mjs   # answer matching + prompt bank checks
```

If you only see a blue screen with "Loading…", one of the .js files isn't next to `index.html`.

## Notes

- Don't use the Queen's crest or official logos. Queen's colours are fine.
- This is fan-made and not affiliated with Krillion. The game mechanic is fine to borrow; their name and artwork are not.
