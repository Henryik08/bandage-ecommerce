import { Link } from "react-router-dom";
import "../styles/pages/NotFound.css";

function NotFound() {
  return (
    <div className="not-found container">
      <p className="not-found__code">404</p>
      <h1>Page not found</h1>
      <p className="not-found__message">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link to="/" className="not-found__link">
        Back to Homepage
      </Link>
    </div>
  );
}

export default NotFound;
