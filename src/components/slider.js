// Update the handleAddToCart function in ProductSlider.js
import { useCart } from '../contexts/CartContext';

// Inside ProductSlider component:
const { addToCart } = useCart();

const handleAddToCart = (product) => {
  addToCart(product);
  // Remove the alert since we now have the notification
};