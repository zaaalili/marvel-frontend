import "./App.css";
import Cookies from "js-cookie";
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Import components
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

// Import pages
import Home from "./pages/Home/Home";
import Characters from "./pages/Characters/Characters";
import CharacterComics from "./pages/CharacterComics/CharacterComics";
import Comics from "./pages/Comics/Comics";
import Favorites from "./pages/Favorites/Favorites";
import NotFound from "./pages/NotFound/NotFound";

function App() {
  // const [userToken, setUserToken] = useState(Cookies.get("userToken") || null);

  // Cookies pour favoris
  const savedFavorites = Cookies.get("favorites");
  const [favorites, setFavorites] = useState(
    savedFavorites ? JSON.parse(savedFavorites) : [],
  );

  // Ajout character ou comic aux favoris
  const handleToggleFavorite = (element) => {
    // if (!element) return; // sécurité

    const newFavorites = [];
    let isAlreadyFavorite = false;

    for (let i = 0; i < favorites.length; i++) {
      if (favorites[i]._id === element._id) {
        isAlreadyFavorite = true;
      } else {
        newFavorites.push(favorites[i]);
      }
    }

    if (!isAlreadyFavorite) {
      newFavorites.push(element);
    }

    setFavorites(newFavorites);
    Cookies.set("favorites", JSON.stringify(newFavorites));
  };

  // Suppressions des favoris
  const handleClearFavorite = (category) => {
    const newFavorites = [];

    for (let i = 0; i < favorites.length; i++) {
      if (favorites[i]) {
        if (category === "characters" && !favorites[i].name) {
          newFavorites.push(favorites[i]);
        }
        if (category === "comics" && favorites[i].name) {
          newFavorites.push(favorites[i]);
        }
      }
    }

    setFavorites(newFavorites);
    Cookies.set("favorites", JSON.stringify(newFavorites));
  };

  return (
    <>
      <Router>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/characters"
              element={
                <Characters
                  favorites={favorites}
                  handleToggleFavorite={handleToggleFavorite}
                />
              }
            />
            <Route
              path="/comics/:characterId"
              element={
                <CharacterComics
                  favorites={favorites}
                  handleToggleFavorite={handleToggleFavorite}
                />
              }
            />
            <Route
              path="/comics"
              element={
                <Comics
                  favorites={favorites}
                  handleToggleFavorite={handleToggleFavorite}
                />
              }
            />
            <Route
              path="/favorites"
              element={
                <Favorites
                  favorites={favorites}
                  handleToggleFavorite={handleToggleFavorite}
                  handleClearFavorite={handleClearFavorite}
                />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </>
  );
}

export default App;
