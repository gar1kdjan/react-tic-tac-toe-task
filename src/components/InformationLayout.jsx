import PropTypes from "prop-types";
import styles from "./Game.module.css";

function InformationLayout({ message, isGameEnded, isDraw }) {
  const className = [
    styles.information,
    isGameEnded && styles.finished,
    isDraw && styles.draw,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className} role="status">
      {message}
    </div>
  );
}

InformationLayout.propTypes = {
  message: PropTypes.string.isRequired,
  isGameEnded: PropTypes.bool.isRequired,
  isDraw: PropTypes.bool.isRequired,
};

export default InformationLayout;
