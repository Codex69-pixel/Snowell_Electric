// components/Checkout.js
import React, { useState } from 'react';
import { useCart } from './contexts/CartContext';
import { FaCreditCard, FaPaypal, FaApple, FaLock } from 'react-icons/fa';
import '../App.css';

// Helper validation functions
const luhnCheck = (value = '') => {
  const digits = value.replace(/\s+/g, '');
  if (!/^[0-9]{13,19}$/.test(digits)) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = parseInt(digits.charAt(i), 10);
    if (shouldDouble) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
};

const validExpiry = (mmyy = '') => {
  const parts = mmyy.split('/').map(p => p.trim());
  if (parts.length !== 2) return false;
  const mm = parseInt(parts[0], 10);
  let yy = parseInt(parts[1], 10);
  if (isNaN(mm) || isNaN(yy)) return false;
  if (mm < 1 || mm > 12) return false;
  if (yy < 100) {
    // support YY format
    const currentYear = new Date().getFullYear();
    const prefix = Math.floor(currentYear / 100) * 100;
    yy = prefix + yy;
  }
  const lastDay = new Date(yy, mm, 0, 23, 59, 59);
  return lastDay > new Date();
};

const validCVC = (cvc = '') => /^[0-9]{3,4}$/.test(cvc);

const Checkout = () => {
  const { cart, clearCart, getCartTotal } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const [shipping, setShipping] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zip: ''
  });

  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [errors, setErrors] = useState({});

  const cartIsEmpty = !cart || !cart.items || cart.items.length === 0;

  const validate = () => {
    const e = {};
    // shipping
    if (!shipping.firstName) e.firstName = 'First name is required';
    if (!shipping.lastName) e.lastName = 'Last name is required';
    if (!shipping.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(shipping.email)) e.email = 'Valid email required';
    if (!shipping.address) e.address = 'Address is required';
    if (!shipping.city) e.city = 'City is required';
    if (!shipping.state) e.state = 'State is required';
    if (!shipping.zip) e.zip = 'ZIP code is required';

    // payment
    if (!cartIsEmpty && paymentMethod === 'credit-card') {
      if (!luhnCheck(card.number)) e.cardNumber = 'Invalid card number';
      if (!validExpiry(card.expiry)) e.expiry = 'Invalid expiry date';
      if (!validCVC(card.cvc)) e.cvc = 'Invalid CVC';
      if (!card.name) e.cardName = 'Name on card required';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartIsEmpty) {
      setErrors({ form: 'Your cart is empty. Add items before checking out.' });
      return;
    }
    if (!validate()) return;

    setProcessing(true);

    // Simulate processing delay
    setTimeout(() => {
      const id = `ORD-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

      const order = {
        id,
        items: cart.items,
        subtotal: getCartTotal(),
        shipping: 5.99,
        tax: +(getCartTotal() * 0.08).toFixed(2),
        total: +(getCartTotal() + 5.99 + getCartTotal() * 0.08).toFixed(2),
        shippingDetails: shipping,
        paymentMethod,
        placedAt: new Date().toISOString()
      };

      // Save to localStorage as mock order history
      try {
        const existing = JSON.parse(localStorage.getItem('mock_orders') || '[]');
        existing.push(order);
        localStorage.setItem('mock_orders', JSON.stringify(existing));
      } catch (err) {
        // ignore storage errors
      }

      clearCart();
      setOrderId(id);
      setOrderPlaced(true);
      setProcessing(false);

      // Redirect after short delay
      setTimeout(() => {
        window.location.href = '/';
      }, 4500);
    }, 1500);
  };

  if (orderPlaced) {
    return (
      <div className="checkout-container">
        <div className="order-success">
          <div className="success-icon">🎉</div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for your purchase. Your order ID is <strong>{orderId}</strong>.</p>
          <p>You will receive a confirmation email shortly. Redirecting to home...</p>
          <button className="continue-shopping" onClick={() => window.location.href = '/'}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-grid">
        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="order-items">
            {cart.items.length === 0 ? (
              <div className="empty-cart">Your cart is empty</div>
            ) : (
              cart.items.map(item => (
                <div key={item.id} className="order-item">
                  <img src={item.image} alt={item.name} />
                  <div className="order-item-details">
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                  </div>
                  <div className="order-item-price">${(item.price * item.quantity).toFixed(2)}</div>
                </div>
              ))
            )}
          </div>

          <div className="order-totals">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            <div className="total-row">
              <span>Shipping:</span>
              <span>$5.99</span>
            </div>
            <div className="total-row">
              <span>Tax:</span>
              <span>${(getCartTotal() * 0.08).toFixed(2)}</span>
            </div>
            <div className="total-row grand-total">
              <span>Total:</span>
              <span>${(getCartTotal() + 5.99 + (getCartTotal() * 0.08)).toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="checkout-form">
          <h2>Checkout</h2>
          {errors.form && <div className="form-error">{errors.form}</div>}
          <form onSubmit={handlePlaceOrder}>
            <div className="form-section">
              <h3>Shipping Information</h3>
              <div className="form-row">
                <input type="text" placeholder="First Name" value={shipping.firstName} onChange={e => setShipping(s => ({ ...s, firstName: e.target.value }))} required disabled={processing} />
                <input type="text" placeholder="Last Name" value={shipping.lastName} onChange={e => setShipping(s => ({ ...s, lastName: e.target.value }))} required disabled={processing} />
              </div>
              {errors.firstName && <div className="field-error">{errors.firstName}</div>}
              {errors.lastName && <div className="field-error">{errors.lastName}</div>}
              <input type="email" placeholder="Email Address" value={shipping.email} onChange={e => setShipping(s => ({ ...s, email: e.target.value }))} required disabled={processing} />
              {errors.email && <div className="field-error">{errors.email}</div>}
              <input type="text" placeholder="Address" value={shipping.address} onChange={e => setShipping(s => ({ ...s, address: e.target.value }))} required disabled={processing} />
              {errors.address && <div className="field-error">{errors.address}</div>}
              <div className="form-row">
                <input type="text" placeholder="City" value={shipping.city} onChange={e => setShipping(s => ({ ...s, city: e.target.value }))} required disabled={processing} />
                <input type="text" placeholder="State" value={shipping.state} onChange={e => setShipping(s => ({ ...s, state: e.target.value }))} required disabled={processing} />
                <input type="text" placeholder="ZIP Code" value={shipping.zip} onChange={e => setShipping(s => ({ ...s, zip: e.target.value }))} required disabled={processing} />
              </div>
            </div>

            <div className="form-section">
              <h3>Payment Method</h3>
              <div className="payment-methods">
                <label className={`payment-option ${paymentMethod === 'credit-card' ? 'selected' : ''}`}>
                  <input type="radio" name="payment" value="credit-card" checked={paymentMethod === 'credit-card'} onChange={(e) => setPaymentMethod(e.target.value)} disabled={processing} />
                  <FaCreditCard />
                  <span>Credit Card</span>
                </label>
                <label className={`payment-option ${paymentMethod === 'paypal' ? 'selected' : ''}`}>
                  <input type="radio" name="payment" value="paypal" checked={paymentMethod === 'paypal'} onChange={(e) => setPaymentMethod(e.target.value)} disabled={processing} />
                  <FaPaypal />
                  <span>PayPal</span>
                </label>
                <label className={`payment-option ${paymentMethod === 'apple-pay' ? 'selected' : ''}`}>
                  <input type="radio" name="payment" value="apple-pay" checked={paymentMethod === 'apple-pay'} onChange={(e) => setPaymentMethod(e.target.value)} disabled={processing} />
                  <FaApple />
                  <span>Apple Pay</span>
                </label>
              </div>

              {paymentMethod === 'credit-card' && (
                <div className="credit-card-form">
                  <input type="text" placeholder="Card Number" value={card.number} onChange={e => setCard(c => ({ ...c, number: e.target.value }))} required disabled={processing} />
                  {errors.cardNumber && <div className="field-error">{errors.cardNumber}</div>}
                  <div className="form-row">
                    <input type="text" placeholder="MM/YY" value={card.expiry} onChange={e => setCard(c => ({ ...c, expiry: e.target.value }))} required disabled={processing} />
                    <input type="text" placeholder="CVC" value={card.cvc} onChange={e => setCard(c => ({ ...c, cvc: e.target.value }))} required disabled={processing} />
                  </div>
                  {errors.expiry && <div className="field-error">{errors.expiry}</div>}
                  {errors.cvc && <div className="field-error">{errors.cvc}</div>}
                  <input type="text" placeholder="Cardholder Name" value={card.name} onChange={e => setCard(c => ({ ...c, name: e.target.value }))} required disabled={processing} />
                  {errors.cardName && <div className="field-error">{errors.cardName}</div>}
                </div>
              )}
            </div>

            <button type="submit" className="place-order-btn" disabled={processing || cartIsEmpty}>
              <FaLock />
              {processing ? ' Processing...' : ` Place Order - $${(getCartTotal() + 5.99 + (getCartTotal() * 0.08)).toFixed(2)}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
