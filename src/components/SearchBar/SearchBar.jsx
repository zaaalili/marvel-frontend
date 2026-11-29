import "./searchbar.css";

import { useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";

const SearchBar = ({ search, setSearch, queryKey, placeholder }) => {
  const location = useLocation();
  const [currentQueryParameters, setSearchParams] = useSearchParams();
  const newQueryParameters = new URLSearchParams();

  useEffect(() => {
    const searchQuery = currentQueryParameters.get(queryKey);
    if (searchQuery) {
      setSearch(searchQuery);
    }
  }, [currentQueryParameters, setSearch, queryKey]);

  return (
    <div className="searchbar-section">
      <div className="container">
        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder={placeholder}
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);

              if (event.target.value) {
                if (location.search.length > 0) {
                  setSearchParams((prev) => {
                    prev.set(queryKey, event.target.value);
                    prev.set("page", 1);
                    return prev;
                  });
                } else {
                  newQueryParameters.set(queryKey, event.target.value);
                  newQueryParameters.set("page", 1);
                  setSearchParams(newQueryParameters);
                }
              } else {
                newQueryParameters.delete(queryKey);
                setSearchParams((prev) => {
                  prev.delete(queryKey);
                  prev.set("page", 1);
                  return prev;
                });
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
