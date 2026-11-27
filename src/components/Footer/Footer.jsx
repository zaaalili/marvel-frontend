import "./footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <p>
          Made with React at{" "}
          <span>
            <a href="https://www.lereacteur.io/" target="_blank">
              Le Reacteur
            </a>
          </span>{" "}
          by{" "}
          <span>
            <a href="https://github.com/zaaalili" target="_blank">
              Lisa Contenti
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
