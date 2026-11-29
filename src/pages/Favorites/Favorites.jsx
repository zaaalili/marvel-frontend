import "./favorites.css";

import PageTitle from "../../components/PageTitle/PageTitle";
import Card from "../../components/Card/Card";

const Favorites = ({
  favorites,
  handleToggleFavorite,
  handleClearFavorite,
}) => {
  const favoriteCharacters = [];
  const favoriteComics = [];

  for (let i = 0; i < favorites.length; i++) {
    if (favorites[i]) {
      if (favorites[i].name) {
        favoriteCharacters.push(favorites[i]);
      } else {
        favoriteComics.push(favorites[i]);
      }
    }
  }

  return (
    <>
      <PageTitle
        title="Favorites"
        label="Total favorites"
        count={favorites.length}
      />

      <div className="container">
        {favorites.length === 0 ? (
          <p className="empty-favorites">No favorites yet.</p>
        ) : (
          <>
            {favoriteCharacters.length > 0 ? (
              <section className="favorites-section">
                <div className="favorites-title">
                  <h2>Characters</h2>
                  <span>({favoriteCharacters.length})</span>
                </div>
                <div className="cards-grid">
                  {favoriteCharacters.map((character) => {
                    return (
                      <Card
                        key={character._id}
                        element={character}
                        title={character.name}
                        thumbnail={character.thumbnail}
                        description={character.description}
                        linkTo={`/comics/${character._id}`}
                        handleToggleFavorite={handleToggleFavorite}
                        isDelete={true}
                      />
                    );
                  })}
                </div>

                <div className="clear-btn-wrapper">
                  <button
                    type="button"
                    className="clear-btn"
                    onClick={() => handleClearFavorite("characters")}
                  >
                    Clear favorite characters
                  </button>
                </div>
              </section>
            ) : null}

            {favoriteComics.length > 0 ? (
              <section className="favorites-section">
                <div className="favorites-title">
                  <h2>Comics</h2>
                  <span>({favoriteComics.length})</span>
                </div>
                <div className="cards-grid">
                  {favoriteComics.map((comic) => {
                    return (
                      <Card
                        key={comic._id}
                        element={comic}
                        title={comic.title}
                        thumbnail={comic.thumbnail}
                        description={comic.description}
                        handleToggleFavorite={handleToggleFavorite}
                        isDelete={true}
                      />
                    );
                  })}
                </div>

                <div className="clear-btn-wrapper">
                  <button
                    type="button"
                    className="clear-btn"
                    onClick={() => handleClearFavorite("comics")}
                  >
                    Clear favorite comics
                  </button>
                </div>
              </section>
            ) : null}
          </>
        )}
      </div>
    </>
  );
};

export default Favorites;
