import "./characters.css";

import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";

// Import components
import PageTitle from "../../components/PageTitle/PageTitle";
import Pagination from "../../components/Pagination/Pagination";

const Characters = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  //   const [search, setSearch] = useState("");

  // Récupération query "page" dans l'URL
  const [currentQueryParameters, setSearchParams] = useSearchParams();
  const page = Number(currentQueryParameters.get("page")) || 1;

  // Fonction setPage qui change l'URL
  const setPage = (newPage) => {
    setSearchParams({ page: newPage });
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://site--marvel-backend--76lhlqrxwg68.code.run/characters?page=${page}`,
        );
        // console.log(response.data);
        setData(response.data);
        setIsLoading(false);
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchData();
  }, [page]);

  return isLoading ? (
    <div className="container">
      <p>Loading characters...</p>
    </div>
  ) : (
    <>
      <PageTitle
        title="Characters"
        label="Total characters"
        count={data.count}
      />

      <div className="container">
        <div>
          {data.results.map((character) => {
            const imageUrl = `${character.thumbnail.path}.${character.thumbnail.extension}`;
            return (
              <Link
                key={character._id}
                to={`/comics/${character._id}`}
                className="card-link"
              >
                <article className="card">
                  <div className="card-top">
                    <h2>{character.name}</h2>
                  </div>

                  <div className="card-image">
                    <img src={imageUrl} alt={character.name} />
                  </div>

                  <div className="card-bottom">
                    {character.description ? (
                      <p>{character.description}</p>
                    ) : null}
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
      <Pagination data={data} page={page} setPage={setPage} />
    </>
  );
};

export default Characters;
