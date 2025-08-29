import React, { useEffect, useState } from "react";
import styles from "./categories.module.css";
import axios from "axios";
import { Link } from "react-router-dom";

const Categories = () => {
  const [category, setCategory] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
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
      <h1 className={styles.heading}>Our Categoriess</h1>
      <div className={styles.categoriesContainer}>
        {category.slice(0, 10).map((obj, index) => (
          <div className={styles.categoryCard} key={index}>
            <Link
              to={`/products/category/${obj.slug}`}
              className={styles.cateName}
            >
              {obj.name}
            </Link>
            {/* <p className={styles.cateName}>{obj.name}</p> */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
