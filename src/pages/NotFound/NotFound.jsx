import "./notfound.css";

const NotFound = () => {
  return (
    <div className="container">
      <h1>
        Ce combat ne vous appartient pas. Faites demi-tour.{" "}
        <span>{"\u{21A9}"}</span>
      </h1>
    </div>
  );
};

export default NotFound;
