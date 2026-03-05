import React, { useMemo, useState } from "react";
import Board from "./components/Board";

/**
 * Returns the winner, winning line indices, and whether the board is full.
 * @param {(null|"X"|"O")[]} squares
 */
function evaluateGame(squares) {
  const lines = [
    // rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // cols
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // diagonals
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const line of lines) {
    const [a, b, c] = line;
    const v = squares[a];
    if (v && v === squares[b] && v === squares[c]) {
      return { winner: v, winningLine: line, isDraw: false };
    }
  }

  const isBoardFull = squares.every((s) => s !== null);
  return { winner: null, winningLine: null, isDraw: isBoardFull };
}

// PUBLIC_INTERFACE
export default function App() {
  /** Main app component providing game state and layout. */
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const { winner, winningLine, isDraw } = useMemo(
    () => evaluateGame(squares),
    [squares]
  );

  const statusText = useMemo(() => {
    if (winner) return `Winner: ${winner}`;
    if (isDraw) return "It's a draw!";
    return `Current turn: ${xIsNext ? "X" : "O"}`;
  }, [winner, isDraw, xIsNext]);

  function handleSquareClick(index) {
    // Ignore clicks after game is over or on an occupied square.
    if (winner || isDraw || squares[index]) return;

    const next = squares.slice();
    next[index] = xIsNext ? "X" : "O";
    setSquares(next);
    setXIsNext((v) => !v);
  }

  function handleReset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div className="app">
      <main className="shell">
        <header className="header">
          <div className="brand">
            <div className="logo" aria-hidden="true">
              T
            </div>
            <div>
              <h1 className="title">Tic Tac Toe</h1>
              <p className="subtitle">Classic 3×3 • Local two-player</p>
            </div>
          </div>

          <section className="statusCard" aria-live="polite">
            <span className="statusLabel">Status</span>
            <div className="statusValue">{statusText}</div>
          </section>
        </header>

        <section className="content">
          <Board
            squares={squares}
            onSquareClick={handleSquareClick}
            winningLine={winningLine}
            disabled={Boolean(winner || isDraw)}
          />

          <div className="actions">
            <button className="btn btnPrimary" onClick={handleReset}>
              New game
            </button>

            <div className="hint" role="note">
              {winner || isDraw ? (
                <span>
                  Tap <strong>New game</strong> to play again.
                </span>
              ) : (
                <span>
                  Tip: First to get <strong>3 in a row</strong> wins.
                </span>
              )}
            </div>
          </div>
        </section>

        <footer className="footer">
          <span className="footerText">
            Built with React • Responsive • Light theme
          </span>
        </footer>
      </main>
    </div>
  );
}
