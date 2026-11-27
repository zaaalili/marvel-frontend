import "./comics.css";

import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";

// Import components
import PageTitle from "../../components/PageTitle/PageTitle";
import Pagination from "../../components/Pagination/Pagination";

const Comics = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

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
          `https://site--marvel-backend--76lhlqrxwg68.code.run/comics?page=${page}`,
        );
        // console.log(response.data);
        setData(response.data);
        setIsLoading(false);
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchData();
  }, []);

  return isLoading ? (
    <div className="container">
      <p>Loading comics...</p>
    </div>
  ) : (
    <>
      <PageTitle title="Comics" label="Total comics" count={data.count} />

      <div className="container">
        <div>
          {data.results.map((comic) => {
            const imageUrl = `${comic.thumbnail.path}.${comic.thumbnail.extension}`;
            return (
              <article key={comic._id} className="card">
                <div className="card-top">
                  <h2>{comic.title}</h2>
                </div>

                <div className="card-image">
                  <img src={imageUrl} alt={comic.name} />
                </div>

                <div className="card-bottom">
                  {comic.description ? <p>{comic.description}</p> : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <Pagination data={data} page={page} setPage={setPage} />
    </>
  );
};

export default Comics;
