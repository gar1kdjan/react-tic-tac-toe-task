import { useState } from "react";
import GameLayout from "./GameLayout";

const WIN_PATTERNS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function Game() {
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [isGameEnded, setIsGameEnded] = useState(false);
  const [isDraw, setIsDraw] = useState(false);
  const [field, setField] = useState(Array(9).fill(""));

  function checkWinner(newField, player) {
    return WIN_PATTERNS.some((pattern) =>
      pattern.every((index) => newField[index] === player),
    );
  }

  function handleCellClick(index) {
    if (field[index] !== "" || isGameEnded || isDraw) {
      return;
    }

    const newField = [...field];
    newField[index] = currentPlayer;

    setField(newField);

    if (checkWinner(newField, currentPlayer)) {
      setIsGameEnded(true);
      return;
    }

    if (newField.every((cell) => cell !== "")) {
      setIsDraw(true);
      setIsGameEnded(true);
      return;
    }

    setCurrentPlayer(currentPlayer === "X" ? "0" : "X");
  }

  function handleRestart() {
    setCurrentPlayer("X");
    setIsGameEnded(false);
    setIsDraw(false);
    setField(Array(9).fill(""));
  }

  return (
    <GameLayout
      currentPlayer={currentPlayer}
      isGameEnded={isGameEnded}
      isDraw={isDraw}
      field={field}
      onCellClick={handleCellClick}
      onRestart={handleRestart}
    />
  );
}

export default Game;
