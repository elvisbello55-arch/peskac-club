 "use client";

import { useMemo, useState } from "react";

const SUITS = [
  { symbol: "♠", name: "spathi", red: false },
  { symbol: "♥", name: "zemra", red: true },
  { symbol: "♦", name: "rombi", red: true },
  { symbol: "♣", name: "gjethet", red: false }
];
const RANKS = ["A", "K", "Q", "J", "10", "9", "8", "7", "6", "5", "4", "3", "2"];
const FLOORS = [1, 2, 3, 4, 5];
const PLAYER_NAMES = ["Ti", "Lojtari BOT 2", "Lojtari BOT 3", "Lojtari BOT 4"];

function makeDeck() {
  return SUITS.flatMap(suit => RANKS.map(rank => ({
    id: `${rank}${suit.symbol}`,
    rank,
    suit: suit.symbol,
    suitName: suit.name,
    red: suit.red
  })));
}
function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function cardPoints(card) {
  if (card.rank === "Q" && card.suit === "♥") return -6;

  if (card.suit === "♥") return -2;

  if (card.rank === "K" && card.suit === "♣") return -16;

  if (
    card.rank === "Q" &&
    ["♦", "♣", "♠"].includes(card.suit)
  ) {
    return -4;
  }

  return 2
 
}
function Card({ card, onClick, disabled }) {
  return (
    <button
      className={`playing-card ${card.red ? "red" : "black"}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={`${card.rank} ${card.suitName}`}
      title={`${card.rank} ${card.suit}`}
    >
      <span>{card.rank}</span>
      <strong>{card.suit}</strong>
    </button>
  );
}function canPlaySevenCard(card, currentTable) {
  if (currentTable.length === 0) {
    return card.rank === "7";
  }

  if (card.rank === "7") {
    return true;
  }

  const cardIndex = RANKS.indexOf(card.rank);

  return currentTable.some(item => {
    return (
      item.card.suit === card.suit &&
      Math.abs(RANKS.indexOf(item.card.rank) - cardIndex) === 1
    );
  });
}
function countSevenChain(table) {
  let n = 0;
  for (let i = table.length - 1; i >= 0; i--) {
    const c = table[i].card;
    const r = c.rank ?? c.value ?? c.label ?? c.number;
    if (String(r) === '7') n++; else break;
  }
  return n;
}
export default function Home() {
  const [hands, setHands] = useState([[], [], [], []]);
  const [started, setStarted] = useState(false);
  const [floor, setFloor] = useState(1);
  const [game, setGame] = useState("Hearts");
  const [turn, setTurn] = useState(0);
  const [table, setTable] = useState([]);
  const [message, setMessage] = useState("Shtyp “Shpërndaj letrat” për të filluar demonstrimin.");
  const [scores, setScores] = useState([0, 0, 0, 0]);

  const hand = hands[0];
  const remaining = useMemo(() => hands.map(h => h.length), [hands]);

  function deal() {
    const deck = shuffle(makeDeck());
    const nextHands = [0, 1, 2, 3].map(i => deck.slice(i * 13, (i + 1) * 13));
    setHands(nextHands);
    setTable([]);
    setTurn(0);
    setStarted(true);
    setMessage("Letrat u shpërndanë: 13 për secilin lojtar. Është radha jote.");
  }
const isShtatash = game === 'Shtatash' || game === 'Seven';
const getRank = (c) => c.rank ?? c.value ?? c.label ?? c.number;
const isSeven = (c) => String(getRank(c)) === '7';
const lastPlayed = table.length
  ? table[table.length - 1].card : null;
const chain = isShtatash ? countSevenChain(workingTable) : 0;
// në playCard përdor table, jo workingTable:
// const chain = isShtatash ? countSevenChain(table) : 0;
const mustPlaySeven = isShtatash && chain > 0;
const penalty = chain * 2; // 1->2, 2->4, 3->6

if (isShtatash && mustPlaySeven) {
  const myHand = hands[0];
  const mySevens = myHand.filter(isSeven);
  const chosen = myHand[index];

  if (mySevens.length && !isSeven(chosen)) {
    setMessage("Ke 7! Duhet te hedhesh 7.");
    return; // bllokon, s'heq asgjë
  }
  if (!mySevens.length) {
    setMessage("S'ke 7 - merr 2 letra dhe kalon.");
    const drawn = [];
    const newDeck = [...deck];
    for (let d = 0; d < penalty; d++)
      if (newDeck.length) drawn.push(newDeck.pop());
    setDeck(newDeck);
    const newHands = hands.map((h, i) =>
      i === 0 ? [...h, ...drawn] : h);
    setHands(newHands);
    botTurn(newHands, table);
    return;
  }
}
// ... këtu vazhdon kodi yt i vjetër i playCard ...
  function playCard(index) {
    if (!started || turn !== 0 || !hand[index]) return;
    const card = hand[index];
   if (game === "Shtatat" && !canPlaySevenCard(card, table)) {
  setMessage(`S'ke 7 - merr ${penalty} letra.`);
  return;
}
   if (table.length > 0) {
  const leadSuit = table[0].card.suit;
const isShtatash = game === 'Shtatash' || game === 'Seven';
const getRank = (c) => c.rank ?? c.value ?? c.label ?? c.number;
const isSeven = (c) => String(getRank(c)) === '7';
const lastPlayed = workingTable.length
  ? workingTable[workingTable.length - 1].card : null;
const mustPlaySeven = isShtatash && lastPlayed && isSeven(lastPlayed);
  const hasLeadSuit = hand.some(
    item => item.suit === leadSuit
  );

  if (hasLeadSuit && card.suit !== leadSuit) {
    setMessage("Duhet të ndjekësh ngjyrën e parë!");
    return;
  }
}
    const nextHands = hands.map(h => [...h]);
    nextHands[0].splice(index, 1);
    const nextTable = [...table, { card, player: 0 }];
    setHands(nextHands);
    setTable(nextTable);
    setTurn(1);
    setMessage(`Ti hodhe ${card.rank}${card.suit}. Radha e BOT-it.`);
    window.setTimeout(() => botTurn(nextHands, nextTable), 450);
  }

  function botTurn(currentHands, currentTable) {
  let workingHands = currentHands.map(h => [...h]);
  let workingTable = [...currentTable];
let workingDeck = typeof deck !== 'undefined' ? [...deck] : [];
  let nextTurn = 1;
  while (nextTurn < 4) {
    if (workingHands[nextTurn].length) {
      const botHand = workingHands[nextTurn];
      const leadSuit = workingTable.length
        ? workingTable[0].card.suit : null;
      const isShtatash = game === 'Shtatash' || game === 'Seven';
      const getRank = (c) => c.rank ?? c.value ?? c.label ?? c.number;
      const isSeven = (c) => String(getRank(c)) === '7';
      const lastPlayed = workingTable.length
        ? workingTable[workingTable.length - 1].card : null;
      const mustPlaySeven = isShtatash && lastPlayed && isSeven(lastPlayed);
      const matchingCards = botHand
        .map((card, index) => ({ card, index }))
        .filter(item => item.card.suit === leadSuit);
      let choices = leadSuit && matchingCards.length
        ? matchingCards.map(i => i.index)
        : botHand.map((_, i) => i);

      if (isShtatash && mustPlaySeven) {
        const sevens = botHand
          .map((card, index) => ({ card, index }))
          .filter(item => isSeven(item.card))
          .map(item => item.index);
        if (sevens.length) {
          choices = sevens;
        } else {
          const drawn = [];
          for (let d = 0; d < 2; d++)
            if (workingDeck.length) drawn.push(workingDeck.pop());
          workingHands[nextTurn].push(...drawn);
          nextTurn++; continue;
        }
      }
      const idx = choices[Math.floor(Math.random() * choices.length)];
      const card = botHand.splice(idx, 1)[0];
      workingTable.push({ card, player: nextTurn });
      nextTurn++;
    } else { nextTurn++; }
  }
  setDeck(workingDeck);
  setHands(workingHands);
  setTable(workingTable);
  setTurn(0);
  setMessage("BOT-et luajtën në demonstrim.");
  if (workingTable.length >= 4) {
    if (game === "Hearts") { /* nuk preket */ }
  }
}
const leadSuit = workingTable.length
  ? workingTable[0].card.suit
  : null;
const isShtatash = game === 'Shtatash' || game === 'Seven';
const getRank = (c) => c.rank ?? c.value ?? c.label ?? c.number;
const isSeven = (c) => String(getRank(c)) === '7';

const lastPlayed = workingTable.length
  ? workingTable[workingTable.length - 1].card
  : null;
const mustPlaySeven = isShtatash && lastPlayed && isSeven(lastPlayed);
const matchingCards = botHand
  .map((card, index) => ({ card, index }))
  .filter(item => item.card.suit === leadSuit);

let choices = leadSuit && matchingCards.length
  ? matchingCards.map(item => item.index)
  : botHand.map((_, index) => index);
if (isShtatash && mustPlaySeven) {
  const sevens = botHand
    .map((card, index) => ({ card, index }))
    .filter(item => isSeven(item.card))
    .map(item => item.index);
  if (sevens.length) choices = sevens;//Ka 7 -> detyrimisht 7
} else {
 // S'ka 7 -> merr 2, nuk hedh, kalon
 const drawn = [];
 for (let d = 0; d < 2; d++) {
  if (workingDeck.length) drawn.push(workingDeck.pop());
 }
 workingHands[nextTurn].push(...drawn);
 nextTurn++;
 continue;//kalon te BOT-i tjeter, pa hedhur leter
}
      }
              
       
const idx = choices[
  Math.floor(Math.random() * choices.length)
];

const card = botHand.splice(idx, 1)[0];
        workingTable.push({ card, player: nextTurn });
      }
      nextTurn++;
    }
    setHands(workingHands);
    setTable(workingTable);
    setTurn(0);
    setMessage("BOT-et luajtën në demonstrim. Është përsëri radha jote.");
   if (workingTable.length >= 4) {
  if (game === "Hearts") {
    const leadSuit = workingTable[0].card.suit;

    const eligible = workingTable.filter(
      item => item.card.suit === leadSuit
    );

    const winner = eligible.reduce((best, current) =>
      RANKS.indexOf(current.card.rank) <
      RANKS.indexOf(best.card.rank)
        ? current
        : best
    );

    const values = workingTable.map(
      item => cardPoints(item.card)
    );

    const points = values.every(value => value === 2)
      ? 2
      : values.reduce((sum, value) => sum + value, 0);

    setScores(previous =>
      previous.map((score, index) =>
        index === winner.player ? score + points : score
      )
    );

    setMessage(
      `${PLAYER_NAMES[winner.player]} fitoi dorën me ${points} pikë!`
    );
  }

  setTable([]);
}
  }

  function changeFloor(nextFloor) {
    setFloor(nextFloor);
    setStarted(false);
    setHands([[], [], [], []]);
    setTable([]);
    setTurn(0);
    setMessage(`Kati ${nextFloor}: zgjidh HEARTS ose SHTATAT dhe shpërndaj letrat.`);
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark">♠ <span>PESKAÇ</span> <b>CLUB</b> ♣</div>
        <div className="top-tag">CARD GAME · 4 PLAYERS</div>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">MIRË SE ERDHE NË</p>
          <h1>PESKAÇ CLUB</h1>
          <p className="hero-copy">Pesë kate. Dy lojëra. Katër lojtarë.</p>
        </div>
        <div className="suit-art" aria-hidden="true"><span>♠</span><span>♥</span><span>♦</span><span>♣</span></div>
      </section>

      <section className="game-panel">
        <div className="section-heading">
          <div><p className="eyebrow">PROGRESI I NDESHJES</p><h2>Pesë katet</h2></div>
          <span className="status-pill">PROTOTIP</span>
        </div>
        <div className="floor-tabs">
          {FLOORS.map(n => <button key={n} className={floor === n ? "floor-tab active" : "floor-tab"} onClick={() => changeFloor(n)}>Kati {n}</button>)}
        </div>

        <div className="mode-tabs">
          <button className={game === "Hearts" ? "mode active" : "mode"} onClick={() => setGame("Hearts")}>♥ HEARTS</button>
          <button className={game === "Shtatat" ? "mode active" : "mode"} onClick={() => setGame("Shtatat")}>♠ SHTATAT</button>
        </div>

        <div className="table-area">
          <div className="table-center">
            <div className="seat seat-top"><span className="avatar">B2</span><b>Lojtari BOT 2</b><small>{remaining[1]} letra</small></div>
            <div className="seat seat-left"><span className="avatar">B3</span><b>Lojtari BOT 3</b><small>{remaining[2]} letra</small></div>
            <div className="seat seat-right"><span className="avatar">B4</span><b>Lojtari BOT 4</b><small>{remaining[3]} letra</small></div>
            <div className="center-play">
              <span className="center-label">KATI {floor} · {game.toUpperCase()}</span>
              <div className="played-cards">
                {table.length ? table.map((item, i) => <div key={`${item.card.id}-${i}`} className="played-item"><Card card={item.card} disabled /><small>{PLAYER_NAMES[item.player]}</small></div>) : <div className="empty-table">♠<br/><small>TAVOLINA</small></div>}
              </div>
            </div>
            <div className="seat seat-bottom"><span className="avatar you">TI</span><b>Ti</b><small>{remaining[0]} letra · {turn === 0 && started ? "Radha jote" : "Në pritje"}</small></div>
          </div>
        </div>

        <div className="message-bar">{message}</div>
        <div className="hand-heading"><h3>Letrat e tua</h3><span>{hand.length}/13</span></div>
        <div className="hand">
          {hand.length ? hand.map((card, i) => <Card key={card.id} card={card} onClick={() => playCard(i)} disabled={!started || turn !== 0} />) : <p className="muted">{started ? "Nuk ke më letra në dorë." : "Letrat do të shfaqen këtu pasi të shpërndahen."}</p>}
        </div>
        <div className="actions">
          <button className="primary-btn" onClick={deal}>♣ Shpërndaj letrat</button>
          <button className="secondary-btn" onClick={() => { setStarted(false); setHands([[], [], [], []]); setTable([]); setScores([0,0,0,0]); setMessage("Demonstrimi u rivendos."); }}>Rivendos</button>
        </div>
        <p className="notice">Ky është demonstrim lokal në një pajisje. Lidhja online, dhomat private dhe BOT-et me strategji do të shtohen në fazat pasuese.</p>
      </section>

      <section className="scores-panel">
        <div className="section-heading"><div><p className="eyebrow">REZULTATET</p><h2>Tabela e pikëve</h2></div><span className="status-pill muted-pill">5 KATE</span></div>
        <div className="score-grid">
          {PLAYER_NAMES.map((name, i) => <div className="score-card" key={name}><span>{name}</span><strong>{scores[i]}</strong><small>Pikët e konfirmuara</small></div>)}
        </div>
      </section>
      <footer>© 2026 PESKAÇ CLUB · Lojë me letra për katër lojtarë</footer>
    </main>
  );
}
