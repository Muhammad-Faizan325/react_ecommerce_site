import React, { useEffect, useState } from "react";
import styles from "./productDetails.module.css";
import Header from "../../components/header/Header";
import { useParams } from "react-router-dom";
import axios from "axios";
import Footer from "../../components/footer/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const ProductDetails = () => {
  const params = useParams();

  const [singleProduct, setSingleProduct] = useState({});

  useEffect(() => {
    fetchSingProduct();
  }, []);

  const fetchSingProduct = async () => {
    try {
      const res = await axios.get(
        `https://dummyjson.com/products/${params.id}`
      );
      setSingleProduct(res.data);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className={styles.mainContainer}>
      <Header />
      <div className={styles.container}>
        <div className={styles.imgContainer}>
          <img src={singleProduct.thumbnail} alt={singleProduct.title} />
        </div>
        <div className={styles.detailContainer}>
          <h1 className={styles.pHeading}>{singleProduct.title}</h1>
          <p className={styles.desc}>{singleProduct.description}</p>
          <p className={styles.category}>
            Category :{" "}
            <span style={{ fontWeight: 400 }}>{singleProduct.category}</span>
          </p>
          <div className={styles.pricing}>
            <p className={styles.price}>${singleProduct.price}</p>
            {singleProduct.discountPercentage && (
              <p className={styles.discPrice}>
                {singleProduct.discountPercentage}% Off
              </p>
            )}
          </div>
          <p className={styles.rating}>
            Rating:{" "}
            {Array.from({ length: 5 }, (_, index) => (
              <span key={index}>
                {index + 1 <= Math.floor(singleProduct.rating) ? (
                  <FontAwesomeIcon icon={faStar} className={styles.starFull} />
                ) : index < singleProduct.rating ? (
                  <FontAwesomeIcon icon={faStar} className={styles.starEmpty} />
                ) : (
                  <FontAwesomeIcon icon={faStar} className={styles.starEmpty} />
                )}
              </span>
            ))}
          </p>

          <p className={styles.category}>
            SKU : <span style={{ fontWeight: 400 }}>{singleProduct.sku}</span>
          </p>
          <button className={styles.buyButton}>Buy Now</button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetails;
