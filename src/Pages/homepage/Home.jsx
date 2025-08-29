import React, { useEffect, useState } from "react";
import Header from "../../components/header/Header";
import SliderHome from "../../components/slider/SliderHome";
import styles from "./home.module.css";
import "../../index.css";
import axios from "axios";
import Categories from "../../components/categories/Categories";
import { Link } from "react-router-dom";
import Footer from "../../components/footer/Footer";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [menProducts, setMenProducts] = useState([]);
  const [womenProducts, setWomenProducts] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/products");
      setProducts(response.data.products);
      const menResponse = await axios.get(
        "https://dummyjson.com/products/category/mens-shirts"
      );
      setMenProducts(menResponse.data.products);
      const womenResponse = await axios.get(
        "https://dummyjson.com/products/category/womens-dresses"
      );
      setWomenProducts(womenResponse.data.products);
    } catch (error) {
      alert(error.message);
    }
  };

  const renderProducts = (list) =>
    list.slice(0, 5).map((obj) => (
      <div className={styles.productCard} key={obj.id}>
        <img src={obj.thumbnail} alt={obj.title} />
        <div className={styles.productContent}>
          <Link to={`/products/${obj.id}`} className={styles.title}>
            {obj.title}
          </Link>
          {/* <p className={styles.category}>{obj.category}</p> */}
          <Link
            to={`/products/category/${obj.category}`}
            className={styles.category}
          >
            {obj.category}
          </Link>
          <div className={styles.pricing}>
            <p className={styles.price}>${obj.price}</p>
            {obj.discountPercentage && (
              <p className={styles.discPrice}>{obj.discountPercentage}% Off</p>
            )}
          </div>
        </div>
      </div>
    ));
  return (
    <div className="main-container">
      <Header />
      <SliderHome />
      <Categories />
      <div className={styles.productSection}>
        <h1 className={styles.heading}>Trending Products</h1>
        <div className={styles.productsContainer}>
          {renderProducts(products)}
        </div>
      </div>
      <div className={styles.productSection}>
        <h1 className={styles.heading}>Men Wear</h1>
        <div className={styles.productsContainer}>
          {renderProducts(menProducts)}
        </div>
      </div>
      <div className={styles.productSection}>
        <h1 className={styles.heading}>Women's wear</h1>
        <div className={styles.productsContainer}>
          {renderProducts(womenProducts)}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
