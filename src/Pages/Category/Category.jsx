import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import styles from "./category.module.css";
import axios from "axios";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleUp } from "@fortawesome/free-solid-svg-icons";
import Hero from "../../components/hero/Hero";

const Category = () => {
  const { name } = useParams();

  const [singleCategory, setSingleCategory] = useState([]);
  const [category, setCategory] = useState([]);

  useEffect(() => {
    fetchSingCateProduct();
  }, [name]);

  const fetchSingCateProduct = async () => {
    try {
      const res = await axios.get(
        `https://dummyjson.com/products/category/${name}`
      );
      setSingleCategory(res.data.products);
      const categories = await axios.get(
        "https://dummyjson.com/products/categories"
      );
      setCategory(categories.data);
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <div className={styles.mainContainer}>
      <Header />
      <Hero title={name} />
      <div className={styles.container}>
        <div className={styles.sidebar}>
          <h1 className={styles.heading}>Categories</h1>
          {category.map((cat, index) => (
            <div className={styles.categoryCard} key={index}>
              <Link
                to={`/products/category/${cat.slug}`}
                className={styles.cateName}
              >
                {cat.name}
                <FontAwesomeIcon
                  icon={faAngleUp}
                  className={styles.arrowIcon}
                />
              </Link>
              {/* <p className={styles.cateName}>{obj.name}</p> */}
            </div>
          ))}
        </div>
        <div className={styles.productsContainer}>
          {singleCategory.map((obj, index) => (
            <div className={styles.productCard} key={index}>
              <img src={obj.thumbnail} alt={obj.title} />
              <div className={styles.productContent}>
                <Link to={`/products/${obj.id}`} className={styles.title}>
                  {obj.title}
                </Link>
                <p className={styles.category}>{obj.category}</p>
                <div className={styles.pricing}>
                  <p className={styles.price}>${obj.price}</p>
                  {obj.discountPercentage && (
                    <p className={styles.discPrice}>
                      {obj.discountPercentage}% Off
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Category;
