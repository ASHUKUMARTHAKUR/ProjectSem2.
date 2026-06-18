import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>

      <p className="price">${product.price}</p>

      <button>Add to Cart</button>
    </div>
  );
};

export default ProductCard;