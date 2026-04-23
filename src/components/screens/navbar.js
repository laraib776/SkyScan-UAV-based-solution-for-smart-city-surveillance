// src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";
import logo from "../images/drone1.png"; // Adjust path if needed



const Navbar = () => {
  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>
        <img src={logo} alt="SkyScan Logo" style={styles.logoImage} />
        SkyScan
      </div>
      <ul style={styles.navList}>
        <li><Link to="/home" style={styles.navLink}>Home</Link></li>
        <li><Link to="/dashboard" style={styles.navLink}>About</Link></li>
        <li><Link to="/services" style={styles.navLink}>Services</Link></li>
        <li><Link to="/contact" style={styles.navLink}>Contact</Link></li>
        <li><Link to="/" style={styles.navLink}>LogOut</Link></li>
      </ul>
    </nav>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1e1e2f",
    padding: "15px 20px",
    position: "fixed",
    width: "100%",
    top: 0,
    zIndex: 1000,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "white",
    fontSize: "24px",
    fontWeight: "bold",
  },
  logoImage: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    border: "2px solid white",
    objectFit: "cover",
  },
  navList: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
  },
  navLink: {
    textDecoration: "none",
    color: "white",
    fontWeight: "bold",
  },
};

export default Navbar;
