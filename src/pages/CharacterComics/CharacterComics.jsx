import "./charactercomics.css";

// Import components
import PageTitle from "../../components/PageTitle/PageTitle";

import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const CharacterComics = () => {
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
        <div>
          {data.comics.map((comic, index) => {
            const imageUrl = `${comic.thumbnail.path}.${comic.thumbnail.extension}`;
            return (
              <article key={index} className="card">
                <div className="card-top">
                  <h2>{comic.title}</h2>
                </div>

                <div className="card-image">
                  <img src={imageUrl} alt={comic.title} />
                </div>

                <div className="card-bottom">
                  {comic.description ? <p>{comic.description}</p> : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default CharacterComics;
