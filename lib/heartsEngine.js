const RANKS = [
  "2", "3", "4", "5", "6", "7",
  "8", "9", "10", "J", "Q", "K", "A"
];

export function getCardPoints(card) {
  if (card.suit === "hearts") {
    return card.rank === "Q" ? -6 : -2;
  }

  if (card.suit === "clubs" && card.rank === "K") {
    return -16;
  }

  if (card.rank === "Q") {
    return -4;
  }

  return 2;
}

export function canPlayCard(hand, card, leadSuit) {
  if (!leadSuit) return true;

  const hasLeadSuit = hand.some(
    item => item.suit === leadSuit
  );

  return !hasLeadSuit || card.suit === leadSuit;
}

export function getTrickWinner(cards) {
  if (!cards || cards.length !== 4) {
    throw new Error("Duhen 4 letra për të përcaktuar fituesin.");
  }

  const leadSuit = cards[0].card.suit;

  const eligible = cards.filter(
    item => item.card.suit === leadSuit
  );

  eligible.sort(
    (a, b) =>
      RANKS.indexOf(b.card.rank) -
      RANKS.indexOf(a.card.rank)
  );

  return eligible[0].playerId;
}

export function calculateTrickPoints(cards) {
  const values = cards.map(item =>
    getCardPoints(item.card)
  );

  if (values.every(value => value === 2)) {
    return 2;
  }

  return values.reduce((total, value) => total + value, 0);
}
