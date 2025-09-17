import { reels, paylines, payouts } from "./config";

// spin reels
export function spinReels(): string[][] {
  return reels.map(reel => {
    const idx = Math.floor(Math.random() * reel.length);
    return [reel[idx], reel[(idx+1)%reel.length], reel[(idx+2)%reel.length]];
  });
}

// expand wild reels
export function applyExpandedWilds(board: string[][]): string[][] {
  for (let r = 0; r < board.length; r++) {
    if (board[r].includes("sym_wild_expanded")) {
      board[r] = ["sym_wild_expanded","sym_wild_expanded","sym_wild_expanded"];
    }
  }
  return board;
}

// evaluate line wins
export function evaluateLines(board: string[][], betPerLine: number) {
  let totalWin = 0;
  const lineWins: any[] = [];

  paylines.forEach((line, i) => {
    let first: string | null = board[0][line[0]];
    let matchCount = 1;
if (first === "sym_wild" || first === "sym_wild_expanded") first = null;


    for (let r = 1; r < board.length; r++) {
      const symbol = board[r][line[r]];
      if (
        symbol === first || 
        symbol.startsWith("sym_wild") || 
        first === null
      ) {
        if (first === null && !symbol.startsWith("sym_wild")) first = symbol;
        matchCount++;
      } else break;
    }

    if (first && payouts[first] && payouts[first][matchCount]) {
        const win = payouts[first][matchCount] * betPerLine;
        totalWin += win;
        lineWins.push({ line: i, symbol: first, count: matchCount, win });
      }      
  });

  return { totalWin, lineWins };
}

// scatter check
export function checkScatters(board: string[][]) {
  const scatters = board.flat().filter(s => s === "sym_scatter_free_spins").length;
  let freeSpins = 0;
  if (scatters === 3) freeSpins = 10;
  if (scatters === 4) freeSpins = 15;
  if (scatters >= 5) freeSpins = 20;
  return { scatters, freeSpins };
}
