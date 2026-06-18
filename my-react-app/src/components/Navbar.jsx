import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">amazon</div>

      <div className="search">
        <input type="text" placeholder="Search Amazon" />
        <button>🔍</button>
      </div>

      <div className="nav-links">
        <div>
          <span>Hello, Sign in</span>
          <h4>Account</h4>
        </div>

        <div>
          <span>Returns</span>
          <h4>& Orders</h4>
        </div>

        <div className="cart">
          🛒 Cart
        </div>
      </div>
    </nav>
  );
};

export default Navbar;