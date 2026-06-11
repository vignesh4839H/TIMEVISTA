import { useState } from "react";

function Navbar({ cartCount, totalPrice, showCart, setShowCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <h1 className="logo">WatchVerse</h1>

      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li>
          <a href="#home">Home</a>
        </li>

        <li>
          <a href="#collections">Collections</a>
        </li>

        <li>
          <a href="#about">About</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>

        <li
          className="cart-btn"
          onClick={() => setShowCart(!showCart)}
        >
          Cart ({cartCount})
        </li>
      </ul>

      {showCart && (
        <div className="cart-panel">
          <h3>Shopping Cart</h3>

          <p>Items : {cartCount}</p>

          <p>Total : ${totalPrice}</p>

          <button
            className="close-cart"
            onClick={() => setShowCart(false)}
          >
            Close
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;