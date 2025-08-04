import React from "react";
import { Link } from "react-router";

function NotFound() {
  return (
    <div style={style.container}>
      <h1 style={style.h1}>404</h1>
      <p style={style.p}>Page not found</p>
      <Link to={`/`} style={style.link}>
        ⬅ Go to home
      </Link>
    </div>
  );
}

const style = {
  container: {
    textAlign: "center",
    padding: "80px 20px",
    color: "#fff",
  },
  h1: {
    fontSize: "3rem",
    fontWeight: "bold",
    marginBottom: "1.3rem",
  },
  p: {
    fontSize: "1.16rem",
  },
  link: {
    color: "#007bff",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default NotFound;
