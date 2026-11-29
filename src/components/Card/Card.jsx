import "./card.css";

import { Link } from "react-router-dom";

// Import components
import ButtonFavorite from "../../components/ButtonFavorite/ButtonFavorite";
import ButtonDelete from "../../components/ButtonDelete/ButtonDelete";

const Card = ({
  element,
  title,
  thumbnail,
  description,
  linkTo,
  favorites,
  handleToggleFavorite,
  isDelete,
}) => {
  const imageUrl = `${thumbnail.path}.${thumbnail.extension}`;

  let isFavorite = false;
  if (favorites && element) {
    for (let i = 0; i < favorites.length; i++) {
      if (favorites[i] && favorites[i]._id === element._id) {
        isFavorite = true;
      }
    }
  }

  const cardContent = (
    <article className="card">
      {isDelete ? (
        <ButtonDelete onClick={() => handleToggleFavorite(element)} />
      ) : handleToggleFavorite ? (
        <ButtonFavorite
          isFavorite={isFavorite}
          onClick={() => handleToggleFavorite(element)}
        />
      ) : null}

      <div className="card-image">
        <img src={imageUrl} alt={title} />
      </div>

      <div className="card-infos">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
    </article>
  );

  return linkTo ? (
    <Link to={linkTo} className="card-link">
      {cardContent}
    </Link>
  ) : (
    cardContent
  );
};

export default Card;
