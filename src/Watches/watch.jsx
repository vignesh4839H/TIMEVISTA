import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Collections from "./components/Collections";
import Featured from "./components/Featured";
import About from "./components/About";
import Reviews from "./components/Reviews";
import Newsletter from "./components/Newsletter";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


import "./watch.css";
import Icons from "./components/Icons";

function WatchApp() {
  const [cartCount, setCartCount] = useState(0);

  const [totalPrice, setTotalPrice] = useState(0);

  const [showCart, setShowCart] = useState(false);

  const [viewMode, setViewMode] = useState("desktop");

  const addToCart = (price) => {
    setCartCount(cartCount + 1);

    setTotalPrice(totalPrice + price);
  };

  return (
    <>
      <Icons/>
      <Navbar
        cartCount={cartCount}
        totalPrice={totalPrice}
        showCart={showCart}
        setShowCart={setShowCart}
      />

      <Hero />

      <Collections />

      <Featured addToCart={addToCart} />

      <About />

      <Reviews />

      <Newsletter />

      <Contact />

      <Footer />
    </>
  );
}

export default WatchApp;