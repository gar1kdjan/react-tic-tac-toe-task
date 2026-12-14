import PropTypes from "prop-types";
import InformationLayout from "./InformationLayout";

function Information({ currentPlayer, isGameEnded, isDraw }) {
  let message;

  if (isDraw) {
    message = "Ничья";
  } else if (isGameEnded) {
    message = `Победа: ${currentPlayer}`;
  } else {
    message = `Ходит: ${currentPlayer}`;
  }

  return (
    <InformationLayout
      message={message}
      isGameEnded={isGameEnded}
      isDraw={isDraw}
    />
  );
}

Information.propTypes = {
  currentPlayer: PropTypes.oneOf(["X", "0"]).isRequired,
  isGameEnded: PropTypes.bool.isRequired,
  isDraw: PropTypes.bool.isRequired,
};

export default Information;
