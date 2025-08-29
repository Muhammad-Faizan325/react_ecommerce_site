import "./App.css";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Header from "./components/header/Header";
import Home from "./Pages/homepage/Home";
import Allproducts from "./Pages/AllProducts/Allproducts";
import About from "./Pages/about/About";
import Contact from "./Pages/contact/Contact";
import ProductDetails from "./Pages/productDetails/ProductDetails";
import Category from "./Pages/Category/Category";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Allproducts" element={<Allproducts />} />
      <Route path="/About" element={<About />} />
      <Route path="/Contact" element={<Contact />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="/products/category/:name" element={<Category />} />
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
}

export default App;
