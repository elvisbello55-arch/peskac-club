# PESKAÇ CLUB

Starter web prototype for the PESKAÇ CLUB card game.

## Included in this first prototype
- Next.js application
- Four-player table layout
- 52-card deck and 13 cards dealt to each seat
- Five floor navigation
- Hearts / Shtatat mode tabs
- Basic local card-play demonstration with three simple BOT placeholders
- Scoreboard shell

## Run locally
1. Install Node.js (LTS).
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Deploy to Vercel
Import this repository into Vercel. Framework preset should be **Next.js**. Root directory: `./`. Build command and output settings can remain at their defaults.

## Important development notes
This is a local interface prototype, not yet a complete rules engine or online multiplayer game. It does not yet implement authoritative trick-taking, card-transfer validation, final Hearts scoring allocation, five-floor score aggregation, accounts, private rooms, or real-time networking. Those details will be added after the remaining rules are confirmed.
