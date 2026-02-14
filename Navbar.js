import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar-nav ms-auto py-0">
      <Link to="/" className="nav-item nav-link active">
        Home
      </Link>
      <Link to="/about" className="nav-item nav-link">
        About
      </Link>
      <Link to="/service" className="nav-item nav-link">
        Service
      </Link>

      <div className="nav-item dropdown">
        <a href="#" className="nav-link" data-bs-toggle="dropdown">
          <span className="dropdown-toggle">Pages</span>
        </a>
        <div className="dropdown-menu m-0">
          <Link to="/feature" className="dropdown-item">
            Feature
          </Link>
          <Link to="/countries" className="dropdown-item">
            Countries
          </Link>
          <Link to="/testimonial" className="dropdown-item">
            Testimonial
          </Link>
          <Link to="/training" className="dropdown-item">
            Training
          </Link>
          <Link to="/404" className="dropdown-item">
            404 Page
          </Link>
        </div>
      </div>

      <Link to="/contact" className="nav-item nav-link">
        Contact
      </Link>

      {/* 🔹 Add Login and Register here */}
      <Link to="/login" className="nav-item nav-link">
        Login
      </Link>
      <Link to="/register" className="nav-item nav-link">
        Register
      </Link>
    </div>
  );
}

export default Navbar;
