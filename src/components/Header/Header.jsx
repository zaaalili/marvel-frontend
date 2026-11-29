import "./header.css";

import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/marvel-logo.webp";

const Header = () => {
  const location = useLocation();

  return (
    <header>
      <div className="container">
        <Link to="/">
          <img src={logo} alt="Marvel" className="header-logo" />
        </Link>

        <nav className="nav-main">
          <ul>
            <li>
              <Link
                to="/characters"
                className={location.pathname === "/characters" ? "active" : ""}
              >
                Characters
              </Link>
            </li>
            <li>
              <Link
                to="/comics"
                className={location.pathname === "/comics" ? "active" : ""}
              >
                Comics
              </Link>
            </li>
          </ul>
        </nav>

        <nav className="nav-user">
          <ul>
            {/* <li><Link to="/login">Log in</Link></li>
            <li><Link to="/signup">Sign up</Link></li>
            <li><Link to="/">Sign out</Link></li> */}
            <li>
              <Link
                to="/favorites"
                className={location.pathname === "/favorites" ? "active" : ""}
              >
                Favorites
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
