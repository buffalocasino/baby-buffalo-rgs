import express from "express";
import cors from "cors";
import { spinReels, applyExpandedWilds, evaluateLines, checkScatters } from "./math";
import { paylines } from "./config";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// keep game state in memory
let gameState = {
  balance: 1000,
  freeSpinsRemaining: 0
};

app.post("/spin", (req, res) => {
  const { betPerLine = 1 } = req.body;
  const bet = gameState.freeSpinsRemaining > 0 ? 0 : betPerLine * paylines.length;

  let board = spinReels();
  board = applyExpandedWilds(board);

  const { totalWin, lineWins } = evaluateLines(board, betPerLine);
  const { scatters, freeSpins } = checkScatters(board);

  if (freeSpins > 0) {
    gameState.freeSpinsRemaining += freeSpins;
  }

  if (gameState.freeSpinsRemaining > 0) {
    gameState.freeSpinsRemaining--;
  }

  gameState.balance += (totalWin - bet);

  const result = {
    board,
    lineWins,
    totalWin,
    scatters,
    freeSpinsAwarded: freeSpins,
    freeSpinsRemaining: gameState.freeSpinsRemaining,
    balance: gameState.balance,
    balanceChange: totalWin - bet
  };

  res.json(result);
});

app.listen(PORT, () => console.log(`Baby Buffalo RGS running on http://localhost:${PORT}`));
