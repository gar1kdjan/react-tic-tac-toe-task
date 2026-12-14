import PropTypes from "prop-types";
import Information from "./Information";
import Field from "./Field";
import styles from "./Game.module.css";

function GameLayout({
  currentPlayer,
  isGameEnded,
  isDraw,
  field,
  onCellClick,
  onRestart,
}) {
  return (
    <main className={styles.page}>
      <div className={styles.game}>
        <h1 className={styles.title}>Крестики-нолики</h1>

        <Information
          currentPlayer={currentPlayer}
          isGameEnded={isGameEnded}
          isDraw={isDraw}
        />

        <Field
          field={field}
          isGameEnded={isGameEnded}
          isDraw={isDraw}
          onCellClick={onCellClick}
        />

        <button className={styles.restart} onClick={onRestart}>
          Начать заново
        </button>
      </div>
    </main>
  );
}

GameLayout.propTypes = {
  currentPlayer: PropTypes.oneOf(["X", "0"]).isRequired,
  isGameEnded: PropTypes.bool.isRequired,
  isDraw: PropTypes.bool.isRequired,
  field: PropTypes.arrayOf(PropTypes.string).isRequired,
  onCellClick: PropTypes.func.isRequired,
  onRestart: PropTypes.func.isRequired,
};

export default GameLayout;
