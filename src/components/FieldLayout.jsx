import PropTypes from "prop-types";
import styles from "./Game.module.css";

function FieldLayout({ field, isGameEnded, isDraw, onCellClick }) {
  return (
    <div className={styles.field}>
      {field.map((cell, index) => (
        <button
          key={index}
          type="button"
          className={[
            styles.cell,
            cell === "X" ? styles.cross : "",
            cell === "0" ? styles.nought : "",
          ]
            .filter(Boolean)
            .join(" ")}
          onClick={() => onCellClick(index)}
          disabled={cell !== "" || isGameEnded || isDraw}
          aria-label={`Клетка ${index + 1}${cell ? `: ${cell}` : ": пустая"}`}
        >
          {cell}
        </button>
      ))}
    </div>
  );
}

FieldLayout.propTypes = {
  field: PropTypes.arrayOf(PropTypes.string).isRequired,
  isGameEnded: PropTypes.bool.isRequired,
  isDraw: PropTypes.bool.isRequired,
  onCellClick: PropTypes.func.isRequired,
};

export default FieldLayout;
