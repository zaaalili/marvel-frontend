import "./header.css";

import { Link } from "react-router-dom";
import logo from "../../assets/marvel-logo.webp";

const Header = () => {
  return (
    <header>
      <div className="container">
        <Link to="/">
          <img src={logo} alt="Marvel" className="header-logo" />
        </Link>

        <nav className="nav-main">
          <Link to="/characters">Characters</Link>
          <Link to="/comics">Comics</Link>
        </nav>

        <nav className="nav-user">
          {/* <Link to="/login">Log in</Link>
          <Link to="/signup">Sign up</Link>
          <Link to="/">Sign out</Link> */}
          <Link to="/favorites">Favorites</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
