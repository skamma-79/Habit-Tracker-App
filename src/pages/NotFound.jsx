import { Link } from "react-router-dom";
import { House, SearchX } from "lucide-react";

function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <div className="not-found-icon">
          <SearchX size={36} />
        </div>
        <p className="not-found-code">404</p>
        <h1>Page not found</h1>
        <p className="muted">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link className="add-btn not-found-link" to="/">
          <House size={17} />
          Back to Today
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
