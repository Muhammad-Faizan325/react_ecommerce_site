import React from "react";
import styles from "./hero.module.css";
import { Link } from "react-router-dom";

const Hero = ({ title }) => {
  return (
    <div className={styles.heroSection}>
      <Link to={"/"}>Home</Link> / {title}
    </div>
  );
};

export default Hero;
