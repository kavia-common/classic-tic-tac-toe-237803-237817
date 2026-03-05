import React from "react";
import Square from "./Square";

/**
 * @param {Object} props
 * @param {(null|"X"|"O")[]} props.squares
 * @param {(index:number)=>void} props.onSquareClick
 * @param {null|number[]} props.winningLine
 * @param {boolean} props.disabled
 */
// PUBLIC_INTERFACE
export default function Board({ squares, onSquareClick, winningLine, disabled }) {
  /** Renders a 3x3 tic-tac-toe board with optional winning-line highlight. */
  const winningSet = new Set(winningLine || []);

  return (
    <div className="boardWrap" aria-label="Tic Tac Toe board">
      <div className="board" role="grid" aria-rowcount={3} aria-colcount={3}>
        {squares.map((value, idx) => (
          <Square
            key={idx}
            value={value}
            onClick={() => onSquareClick(idx)}
            isWinning={winningSet.has(idx)}
            index={idx}
            disabled={disabled || value !== null}
          />
        ))}
      </div>
    </div>
  );
}
