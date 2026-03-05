import React from "react";

/**
 * @param {Object} props
 * @param {null|"X"|"O"} props.value
 * @param {()=>void} props.onClick
 * @param {boolean} props.isWinning
 * @param {number} props.index
 * @param {boolean} props.disabled
 */
// PUBLIC_INTERFACE
export default function Square({ value, onClick, isWinning, index, disabled }) {
  /** A single square in the board. Implemented as a button for accessibility. */
  const row = Math.floor(index / 3) + 1;
  const col = (index % 3) + 1;

  const ariaLabel = value
    ? `Square row ${row} column ${col}, ${value}`
    : `Square row ${row} column ${col}, empty`;

  const className = [
    "square",
    value ? "squareFilled" : "",
    isWinning ? "squareWinning" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      role="gridcell"
    >
      <span className="squareValue" aria-hidden="true">
        {value}
      </span>
    </button>
  );
}
