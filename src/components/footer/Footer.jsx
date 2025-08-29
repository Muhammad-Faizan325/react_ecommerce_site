import React, { useEffect, useState } from "react";
import styles from "./footer.module.css";
import { NavLink, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import axios from "axios";

const Footer = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products/categories");
      setCategories(res.data);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <>
      <footer>
        <div className={styles.column}>
          <h1 className="headStyle1">ReactCart</h1>
          <p>
            Welcome to ReactCart, your one-stop online store designed to make
            shopping simple, fast, and reliable.
          </p>
        </div>
        <div className={styles.column}>
          <h2 className={styles.secHeading}>Useful Links</h2>
          <ul className={styles.navlinks}>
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
        <div className={styles.column}>
          <h2 className={styles.secHeading}>Categories</h2>
          <div className={styles.navlinks}>
            {categories.slice(0, 3).map((cat, index) => (
              <Link
                to={`/products/category/${cat.slug}`}
                className={styles.catName}
                key={index}
              >
                {cat.name}
              </Link>
            ))}
            <Link to={"/Allproducts"} className={styles.catName}>
              View All{" "}
              <FontAwesomeIcon icon={faArrowRight} className={styles.icon} />
            </Link>
          </div>
          {/* <ul className={styles.navlinks}>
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
        </ul> */}
        </div>
        <div className={styles.column}>
          <h2 className={styles.secHeading}>Contact</h2>
          <p className={styles.catName}>
            <FontAwesomeIcon icon={faPhone} className={styles.icon} /> +92 333
            0472132
          </p>
          <p>
            <FontAwesomeIcon icon={faEnvelope} className={styles.icon} />{" "}
            faizantechm@gmail.com
          </p>
        </div>
      </footer>
      <div className={styles.copy}>
        Designed & Developed By{" "}
        <Link to={"https://faizancodes.site/"}>Muhammad Faizan Aslam</Link>
      </div>
    </>
  );
};

export default Footer;
