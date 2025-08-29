import axios from "axios";
import React, { useEffect, useState } from "react";
import Header from "../../components/header/Header";
import styles from "./allProducts.module.css";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleUp } from "@fortawesome/free-solid-svg-icons";
import Hero from "../../components/hero/Hero";
import Footer from "../../components/footer/Footer";

const Allproducts = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [category, setCategory] = useState([]);

  // Products Per Page
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 15;

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = allProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const totalPages = Math.ceil(allProducts.length / productsPerPage);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products");
      setAllProducts(res.data.products);
      // For Categories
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
      <Hero title={"All Products"} />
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
          {currentProducts.map((obj, index) => (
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
      <div className={styles.pagination}>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={currentPage === index + 1 ? styles.activePage : ""}
          >
            {index + 1}
          </button>
        ))}
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
      <Footer />
    </div>
  );
};

export default Allproducts;
