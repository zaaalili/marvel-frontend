import "./buttonfavorite.css";
import { useState } from "react";
import {
  IoStarOutline as StarUnactive,
  IoStar as StarActive,
} from "react-icons/io5";

const ButtonFavorite = ({ isFavorite, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      type="button"
      className={isFavorite ? "fav-btn active" : "fav-btn"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={(event) => {
        event.preventDefault(); // Empêche <Link> de s'ouvrir au clic sur la croix
        onClick();
      }}
    >
      {isFavorite || isHovered ? <StarActive /> : <StarUnactive />}
    </button>
  );
};

export default ButtonFavorite;
