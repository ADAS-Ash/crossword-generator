# Gridword

**A crossword about anything, in a minute.** Type any topic and get a playable, shareable
crossword with AI-written clues.

Play it at **[gridword.naiklabs.dev](https://gridword.naiklabs.dev)**.

A crossword grid, and the grid you start a race from.

## Job to be done

**When** I want a puzzle about something specific to me or my group, **I want to** get a proper
crossword on that topic straight away, **so I can** enjoy it, or share it, while the topic is
still fresh.

[Executive summary](docs/JTBD.md) · [PR/FAQ](docs/PRFAQ.md)

## What it does

- Generates a crossword on any topic, on a grid from 8×8 to 25×25 with 5 to 40 words.
- Grounds answers and clues in Google Search for current topics (Gemini), and marks those puzzles
  "Verified with Google Search".
- Plays in the browser: clue panel, keyboard navigation, timer and score. Each puzzle gets an ID
  you can share.
- Rate-limits free puzzles per visitor per day; visitors can add their own Gemini or Claude key in
  Settings for unlimited puzzles. Demo puzzles keep it playable if generation fails.

Backend: FastAPI (`backend/`), with Gemini, Claude and a mock provider. Frontend: React + Vite
(`frontend/`).

## Run it

With Docker:

```sh
cp .env.example .env      # set LLM_PROVIDER and an API key; "mock" needs no key
docker compose up -d --build
```

Then open http://localhost:8099.

For frontend development, `npm run dev` in `frontend/` starts Vite on port 5173.

## Licence

[MIT](LICENSE)

---

A NaikLabs project · [naiklabs.dev](https://naiklabs.dev)
