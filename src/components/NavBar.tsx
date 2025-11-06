import { Link, useLocation } from "react-router-dom";
import "./NavBar.css";

const navLinks = [
  { path: "/work-permit", label: "Work Permit" },
  { path: "/work-experience", label: "Work Experience" },
  { path: "/recommendations", label: "Recommendations" },
  { path: "/skills", label: "Skills" },
  { path: "/projects", label: "Projects" },
  { path: "/contact-me", label: "Contact Me" },
  { path: "/music", label: "Music" },
  { path: "/reading", label: "Reading" },
  { path: "/blogs", label: "Blogs" },
  { path: "/certifications", label: "Certifications" },
  { path: "/places-visited", label: "Places Visited" },
];

const NavBar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/browse" className="navbar-logo">
          ISHAAN ARCHIT
        </Link>
        <ul className="navbar-menu">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`navbar-link ${
                  location.pathname === link.path ? "active" : ""
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
