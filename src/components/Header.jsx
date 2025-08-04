import { Link } from "react-router";
import crypto from "../assets/crypto.png";

const Header = () => {
  return (
    <div className="header" style={styles.header}>
      <div className="logo" style={styles.logo}>
        <Link to={`/`} style={styles.logoLink}>
          <img src={crypto} alt="" style={{ width: "80px", height: "auto", display: "block"}} />
        </Link>
      </div>
      <div style={styles.topNav}>
        <Link to={`/`} style={styles.navLink}>
          Home
        </Link>
        <Link to={`/about`} style={styles.navLink}>
          About
        </Link>
      </div>
    </div>
  );
};

export default Header;

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: ".5rem 2rem",
    backgroundColor: "rgba(39, 38, 38, 0.1)",
    backdropFilter: "blur(5px)",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    marginBottom: "3rem",
    position: "sticky",
    top: 0,
        zIndex: 100,
    borderRadius: "10px"
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  logoLink: {
    color: "#00ff88",
    textDecoration: "none",
    transition: "color 0.3s ease",
    "&:hover": {
      color: "#00cc6a",
    },
  },
  topNav: {
    display: "flex",
    gap: "2rem",
  },
  navLink: {
    color: "#00ff88",
    textDecoration: "none",
    fontSize: "1rem",
    transition: "color 0.3s ease",
    "&:hover": {
      color: "#00ff66",
    },
  },
};

/*
.top-nav {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-bottom: 1rem;
}

.top-nav a {
  color: #58a6ff;
  text-decoration: none;
  font-weight: bold;
  transition: color 0.2s ease;
}

.top-nav a:hover {
  color: #4090db;
}   
*/
