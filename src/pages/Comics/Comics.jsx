import "./comics.css";

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

// Import components
import PageTitle from "../../components/PageTitle/PageTitle";
import SearchBar from "../../components/SearchBar/SearchBar";
import Card from "../../components/Card/Card";
import Pagination from "../../components/Pagination/Pagination";

const Comics = ({ favorites, handleToggleFavorite }) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Gestion de l'URL (queries)
  const [currentQueryParameters, setSearchParams] = useSearchParams();
  const page = Number(currentQueryParameters.get("page")) || 1;

  // Fonction setPage qui change l'URL
  const setPage = (newPage) => {
    setSearchParams((prev) => {
      prev.set("page", newPage);
      return prev;
    });
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://site--marvel-backend--76lhlqrxwg68.code.run/comics?title=${search}&page=${page}`,
        );
        // console.log(response.data);
        setData(response.data);
        setIsLoading(false);
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchData();
  }, [page, search]);

  return isLoading ? (
    <div className="container">
      <p>Loading comics...</p>
    </div>
  ) : (
    <>
      <PageTitle title="Comics" label="Total comics" count={data.count} />
      <SearchBar
        search={search}
        setSearch={setSearch}
        queryKey="title"
        placeholder="Search a comic..."
      />

      <div className="container">
        <div className="cards-grid">
          {data.results.map((comic) => {
            return (
              <Card
                key={comic._id}
                title={comic.title}
                element={comic}
                thumbnail={comic.thumbnail}
                description={comic.description}
                favorites={favorites}
                handleToggleFavorite={handleToggleFavorite}
              />
            );
          })}
        </div>
      </div>

      <Pagination data={data} page={page} setPage={setPage} />
    </>
  );
};

export default Comics;
