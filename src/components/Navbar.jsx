import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 50px", backgroundColor: "#333", color: "#fff" }}>
      <h2 style={{ margin: 0 }}>MySite</h2>
      <div>
        <Link to="/post" style={{ marginRight: "20px", color: "#fff", textDecoration: "none" }}>Post</Link>
        <Link to="/login" style={{ color: "#fff", textDecoration: "none" }}>Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
