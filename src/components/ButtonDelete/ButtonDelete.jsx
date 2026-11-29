import "./buttondelete.css";

import { IoMdClose as DeleteIcon } from "react-icons/io";

const ButtonDelete = ({ onClick }) => {
  return (
    <button
      className="delete-btn"
      onClick={(event) => {
        event.preventDefault(); // Empêche <Link> de s'ouvrir au clic sur la croix
        onClick();
      }}
    >
      <DeleteIcon />
    </button>
  );
};

export default ButtonDelete;
