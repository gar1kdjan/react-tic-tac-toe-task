import PropTypes from "prop-types";
import FieldLayout from "./FieldLayout";

function Field({ field, isGameEnded, isDraw, onCellClick }) {
  return (
    <FieldLayout
      field={field}
      isGameEnded={isGameEnded}
      isDraw={isDraw}
      onCellClick={onCellClick}
    />
  );
}

Field.propTypes = {
  field: PropTypes.arrayOf(PropTypes.string).isRequired,
  isGameEnded: PropTypes.bool.isRequired,
  isDraw: PropTypes.bool.isRequired,
  onCellClick: PropTypes.func.isRequired,
};

export default Field;
