import "./pagetitle.css";

const PageTitle = ({ title, label, count, suffix }) => {
  return (
    <div className="page-title-section">
      <div className="container">
        <div className="page-title">
          <h1>{title}</h1>
          <span>
            {label}: {count} {suffix}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PageTitle;
