import "./home.css";
import heroImg from "../../assets/team-marvel.png";

const Home = () => {
  return (
    <div className="home-section">
      <img
        src={heroImg}
        alt="Group illustration of Marvel characters"
        className="hero-img"
      />
      <h1>
        Discover marvel <br />
        universe
      </h1>
    </div>
  );
};

export default Home;
