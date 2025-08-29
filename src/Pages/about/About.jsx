import React from "react";
import styles from "./about.module.css";
import Header from "../../components/header/Header";
import Hero from "../../components/hero/Hero";
import Footer from "../../components/footer/Footer";

const About = () => {
  return (
    <div className={styles.mainContainer}>
      <Header />
      <Hero title={"About"} />
      <section className={styles.container}>
        <div className={styles.contentContainer}>
          <h1 className={styles.heading}>About ReactCart</h1>
          <p>
            Welcome to ReactCart, your one-stop online store designed to make
            shopping simple, fast, and reliable. We believe shopping should be
            convenient, affordable, and enjoyable, which is why we’ve built a
            platform that brings together quality products, smooth navigation,
            and secure checkout – all in one place.
          </p>
        </div>
        <div className={styles.imgContainer}>
          <img src="/aboutBanner.jpg" alt="" />
        </div>
      </section>
      <section className={styles.container}>
        <div className={styles.imgContainer}>
          <img src="/ourMission.jpg" alt="" />
        </div>
        <div className={styles.contentContainer}>
          <h1 className={styles.heading}>Our Mission</h1>
          <p>
            At ReactCart, our mission is to provide you with:
            <li>Quality products</li>
            <li>you can trust.</li>
            <li>Affordable prices that fit your budget.</li>
            <li>
              Seamless shopping experience with easy browsing and quick
              delivery.
            </li>
            We work every day to make sure our customers enjoy an effortless and
            satisfying online shopping journey.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default About;
