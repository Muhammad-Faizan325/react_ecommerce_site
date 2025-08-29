import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import styles from "./header.module.css";
import "../../index.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.container}>
      <h1 className="headStyle1">
        <Link to="/" style={{ textDecoration: "none", color: "#1a1a1a" }}>
          ReactCart
        </Link>
      </h1>
      <div className={styles.hamburger} onClick={() => setOpen(!open)}>
        <FontAwesomeIcon icon={faBars} />
      </div>
      <ul className={`${styles.navlinks} ${open ? styles.active : ""}`}>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/Allproducts">All Products</NavLink>
        </li>
        <li>
          <NavLink to="/About">About</NavLink>
        </li>
        <li>
          <NavLink to="/Contact">Contact</NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Header;
