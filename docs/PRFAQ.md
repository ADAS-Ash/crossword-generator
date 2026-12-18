# Crossword Generator — PR/FAQ

> **Working-backwards draft, not for publication.** Written as if launch day has happened, to test
> the job in [JTBD.md](JTBD.md). Customer quotes are illustrative composites, not real people.
> Edit the quotes before any of this is reused.

## Press release

### Naik Labs launches Crossword Generator: a fresh crossword about anything, in under a minute

#### Football fans, teachers and quiz hosts can turn any topic into a playable, shareable crossword with clues that are actually right

**UK, launch day** — Naik Labs today launched Crossword Generator, a free web app that
turns any topic into a proper crossword in under a minute. Type a topic, choose a grid size, and
it writes the answers and clues, fits them into a numbered grid and lets you solve it in the
browser or share it with a link.

**The problem.** Crosswords are about whatever the setter chose. If you want one about your club's
transfer window, your book club's novel or Year 6's science topic, you have to make it, and
making one by hand takes an evening. Word-list tools still leave you to think of the words and
write the clues; chatbots give you a list, not a grid you can play.

**The solution.** Crossword Generator does the whole job. An AI model picks the answers and writes
the clues; for recent topics it checks facts against a web search first, so this week's news is
right. A grid builder fits the answers together, and the puzzle opens in a clean in-browser
player with a clue panel, keyboard navigation, a timer and scoring.

"The best puzzle is the one about the thing you were already talking about," said Ash Naik, Naik
Labs. "I wanted a crossword on the Premier League transfer window the week it closed. Now anyone
can make one about anything, while it's still news."

**How it works.**

1. Type a topic, from "PL transfers 2026" to "Grandma's 80th".
2. Pick a grid from 8×8 to 25×25 and how many words, from 5 to 40.
3. Solve it in the browser, or send the link to friends.

"I made the themed round for quiz night on the train home. Twelve words, all accurate, and nobody
had seen it before," said a pub quiz host (illustrative).

**Getting started.** Open the site, type a topic and press Generate. No account is needed.
Heavy users can add their own Gemini or Claude API key in Settings for unlimited puzzles.

## FAQ

### Customer FAQ

**Q: What does it cost?**
Free, supported by ads. There's a daily limit per visitor to keep running costs fair; adding your
own API key removes it.

**Q: Are the clues accurate?**
For current topics the model grounds its answers in a Google search before writing clues, and
grounded puzzles carry a "Verified with Google Search" badge. It's AI, so an odd clue is possible. Tell us and we'll
improve the prompts.

**Q: Can I share a puzzle?**
Yes. Every generated puzzle has its own ID and link.

**Q: What happens to my API key if I add one?**
It's saved in your browser only and sent with your own puzzle requests. The server uses it for
that request and doesn't store it.

**Q: Cryptic clues?**
Not yet. Clues are straight definitions and general-knowledge prompts.

### Internal FAQ

**Q: Why build this, and why now?**
Fast, cheap models with search grounding make topical, accurate clues possible for a fraction of
a penny per puzzle. A year ago the clues were either stale or wrong.

**Q: What does it cost to run?**
One container (FastAPI serving the React build), plus model calls per puzzle. Gemini is the
default, with fallback across cheaper models when one is overloaded; grounding falls back to
ungrounded generation when the search quota runs out. A per-IP daily limit caps the bill;
bring-your-own-key users pay for their own calls.

**Q: How will we know it's working?**
Puzzles completed (not just generated), shared links opened, returning visitors, and ad revenue
against model spend.

**Q: What are the biggest risks?**
Wrong clues on fast-moving topics; model outages (mitigated by retries, model fallback and demo
puzzles); ads degrading the experience; abuse of the free tier (rate limit).

**Q: What are we deliberately not doing?**
Accounts, leaderboards, cryptic clues and a puzzle archive. One topic, one puzzle, one link.

**Q: What has to be true for this to work?**
Generation has to feel instant (under a minute), clues have to be right far more often than not,
and topical moments (transfer deadline day, finals, Christmas) have to bring people back.
