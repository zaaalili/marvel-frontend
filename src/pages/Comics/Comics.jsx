import "./comics.css";

// Import components
import PageTitle from "../../components/PageTitle/PageTitle";

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Comics = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://site--marvel-backend--76lhlqrxwg68.code.run/comics`,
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
    </>
  );
};

export default Comics;
