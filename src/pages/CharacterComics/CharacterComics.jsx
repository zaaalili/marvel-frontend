import "./charactercomics.css";

// Import components
import PageTitle from "../../components/PageTitle/PageTitle";
import Card from "../../components/Card/Card";

import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const CharacterComics = ({ favorites, handleToggleFavorite }) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const { characterId } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://site--marvel-backend--76lhlqrxwg68.code.run/comics/${characterId}`,
        );
        // console.log(response.data);
        setData(response.data);
        setIsLoading(false);
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchData();
  }, [characterId]);

  return isLoading ? (
    <div className="container">
      <p>Loading details...</p>
    </div>
  ) : (
    <>
      <PageTitle
        title={data.name}
        label="Appears in"
        count={data.comics.length}
        suffix={data.comics.length > 1 ? "comics" : "comic"}
      />

      <div className="container">
        <div className="cards-grid">
          {data.comics.map((comic) => {
            return (
              <Card
                key={comic._id}
                element={comic}
                title={comic.title}
                thumbnail={comic.thumbnail}
                description={comic.description}
                // linkTo={`/comic/${comic._id}`}
                favorites={favorites}
                handleToggleFavorite={handleToggleFavorite}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};

export default CharacterComics;
