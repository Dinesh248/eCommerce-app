import React from 'react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import './ProductPage.css';

const ProductPage = () => {
  const { addToCart, getTotalItems } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Our Products</h1>
        <p>Discover amazing products at great prices</p>
        <div className="cart-badge">
          🛒 Cart ({getTotalItems()})
        </div>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-category">{product.category}</p>
              <p className="product-description">{product.description}</p>
              <div className="product-price">${product.price}</div>
              <button 
                className="btn btn-primary add-to-cart-btn"
                onClick={() => handleAddToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
