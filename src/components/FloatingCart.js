// components/FloatingCart.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaTimes } from 'react-icons/fa';
import { useCart } from './contexts/CartContext';
import './FloatingCart.css';

const FloatingCart = () => {
  const { cart, toggleCart, getCartItemsCount } = useCart();

  return (
    <>
      {cart.showNotification && (
        <div className="cart-notification">
          <span>✅ Product added to cart!</span>
        </div>
      )}

      <button className="floating-cart-btn" onClick={toggleCart}>
        <FaShoppingCart className="cart-icon" />
        {getCartItemsCount() > 0 && (
          <span className="cart-badge">{getCartItemsCount()}</span>
        )}
      </button>

      <div className={`cart-sidebar ${cart.isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>Your Shopping Cart</h3>
          <button className="close-cart" onClick={toggleCart}>
            <FaTimes />
          </button>
        </div>

        <div className="cart-content">
          {cart.items.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
              <span>Add some products to get started!</span>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.items.map(item => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
              <CartSummary />
            </>
          )}
        </div>
      </div>

      {cart.isCartOpen && <div className="cart-overlay" onClick={toggleCart} />}
    </>
  );
};

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p className="cart-item-price">${item.price}</p>
        <div className="quantity-controls">
          <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
        </div>
      </div>
      <button className="remove-item" onClick={() => removeFromCart(item.id)}>×</button>
    </div>
  );
};

const CartSummary = () => {
  const { getCartTotal, closeCart } = useCart();
  const navigate = useNavigate();

  const goToCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div className="cart-summary">
      <div className="cart-total">
        <span>Total: ${getCartTotal().toFixed(2)}</span>
      </div>
      <button className="checkout-btn" onClick={goToCheckout}>
        Proceed to Checkout
      </button>
    </div>
  );
};

export default FloatingCart;
