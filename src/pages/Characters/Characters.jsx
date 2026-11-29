import "./characters.css";

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

// Import components
import PageTitle from "../../components/PageTitle/PageTitle";
import SearchBar from "../../components/SearchBar/SearchBar";
import Card from "../../components/Card/Card";
import Pagination from "../../components/Pagination/Pagination";

const Characters = ({ favorites, handleToggleFavorite }) => {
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
          `https://site--marvel-backend--76lhlqrxwg68.code.run/characters?name=${search}&page=${page}`,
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
      <p>Loading characters...</p>
    </div>
  ) : (
    <>
      <PageTitle
        title="Characters"
        label="Total characters"
        count={data.count}
      />
      <SearchBar
        search={search}
        setSearch={setSearch}
        queryKey="name"
        placeholder="Search a character..."
      />
      <div className="container">
        <div className="cards-grid">
          {data.results.map((character) => {
            return (
              <Card
                key={character._id}
                title={character.name}
                element={character}
                thumbnail={character.thumbnail}
                description={character.description}
                linkTo={`/comics/${character._id}`}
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

export default Characters;
