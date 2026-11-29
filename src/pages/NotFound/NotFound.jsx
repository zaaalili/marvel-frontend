import { Link } from "react-router-dom";
import "./notfound.css";

const NotFound = () => {
  return (
    <div className="notfound-section">
      <div className="container">
        <div className="notfound-text">
          <p>This battle is not yours to fight. Turn back.</p>
          <span>{"\u{21A9}"}</span>
        </div>
        <div className="notfound-buttons">
          <Link to="/characters" className="nav-btn">
            Go to all Characters
          </Link>
          <Link to="/comics" className="nav-btn">
            Go to all Comics
          </Link>
          <Link to="/" className="nav-btn">
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
