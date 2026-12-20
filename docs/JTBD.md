# Crossword Generator — Job to be done

> **Executive summary.** People who want a crossword about something they care about (a team's
> transfer window, a friend's birthday, this week's lesson) can't get one: newspaper puzzles are
> about whatever the setter chose, and hand-making one takes hours. Crossword Generator makes a
> playable crossword on any topic in under a minute. Type the topic, pick the size, and an AI
> writes the words and clues, checking current facts against search when the topic is recent.
> Solve it in the browser or share it with a link.

| | |
|---|---|
| **Status** | Live at [crosswords.naiklabs.dev](https://crosswords.naiklabs.dev) (FastAPI + React, self-hosted in Docker); public repo; ad-supported, with bring-your-own-key |
| **Last reviewed** | 2026-12-18 |
| **PR/FAQ** | [PRFAQ.md](PRFAQ.md) |

## The job

**When** I want a puzzle about something specific to me or my group, **I want to** get a proper
crossword on that topic straight away, **so I can** enjoy it, or share it, while the topic is
still fresh.

## Who hires it

- **Primary:** casual puzzlers and fans who want a crossword about their thing: a club, a show, a
  season, a hobby.
- **Also:** teachers and parents making topic revision fun; people making a puzzle for a party,
  card or quiz night.
- **Not for:** cryptic-crossword purists who want a human setter's wordplay.

## What they do today

| Today they… | Why it falls short |
|---|---|
| Do the newspaper or app crossword | Fixed topics, not theirs |
| Use a word-list crossword maker | They still have to think of every word and write every clue |
| Ask a chatbot for a crossword | Gets a word list, not a fitted grid they can actually play |

## Struggling moments

- The transfer window shuts and you want a puzzle on who moved where, this week, not next year.
- Thursday evening, quiz night is tomorrow and the themed round still needs making.

## What "done" looks like

- **Functional:** a fitted, numbered grid with fair clues on my topic, playable in the browser
  with a timer and checking, and a link to share.
- **Emotional:** "It's about *my* thing, and the clues are actually right."
- **Signal:** puzzles generated and completed; shared puzzles opened.

## How Crossword Generator does the job

1. **Any topic, any size.** Type a topic and choose an 8–25 grid with 5–40 words.
2. **Accurate on recent topics.** The model can ground words and clues in a web search, so
   current events are right.
3. **Play and share.** An in-browser grid with clue panel, keyboard navigation, timer and score;
   each puzzle gets an ID you can share. Demo puzzles keep it playable if generation is down.

## Marketing kit

| | |
|---|---|
| **Tagline** | A crossword about anything, in a minute |
| **One-liner** | Type any topic and get a playable, shareable crossword with AI-written clues in under a minute. |
| **Elevator pitch** | Want a crossword on your football club's summer signings, your best friend's life or this week's spelling list? Type the topic, pick a size, and Crossword Generator writes the words and clues, checks recent facts against search, and fits them into a grid you can solve in your browser or send to a friend. |
| **Message pillars** | 1. Your topic, not the setter's. 2. Fresh: grounded in what's true this week. 3. Play now, share in a link. |
| **Proof points** | Grids from 8×8 to 25×25; search-grounded clues; demo puzzles; free to play; bring your own API key for unlimited puzzles. |
| **Problem line** | "Every crossword is about someone else's interests." |
| **Search keywords** | crossword generator, make a crossword on any topic, AI crossword maker, custom crossword |
