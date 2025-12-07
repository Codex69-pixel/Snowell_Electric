import React from 'react';
import './products.css';
// Import images from your actual paths
import product1 from '../../assets/program-1.png';
import product2 from '../../assets/program-2.png';
import product3 from '../../assets/program-3.png';
import productIcon1 from '../../assets/program-icon-1.png';
import productIcon2 from '../../assets/program-icon-2.png';
import productIcon3 from '../../assets/program-icon-3.png';

const productsData = [
  {
    id: 1,
    image: product1,
    icon: productIcon1,
    title: 'Safety Training',
    description: 'Comprehensive safety training programs for all industries',
    alt: 'Safety training program illustration'
  },
  {
    id: 2,
    image: product2,
    icon: productIcon2,
    title: 'Safety Tools',
    description: 'High-quality safety equipment and tools',
    alt: 'Safety tools and equipment'
  },
  {
    id: 3,
    image: product3,
    icon: productIcon3,
    title: 'Safety Apparel',
    description: 'Protective clothing and safety wear',
    alt: 'Safety apparel and protective clothing'
  }
];

const Products = () => {
  return (
    <div className="products-container">
      <div className="products-grid">
        {productsData.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-image-container">
              <img 
                src={product.image} 
                alt={product.alt}
                className="product-main-image"
              />
              <div className="product-overlay">
                <img 
                  src={product.icon} 
                  alt="" 
                  className="product-icon"
                  aria-hidden="true"
                />
                <h3 className="product-title">{product.title}</h3>
                <p className="product-description">{product.description}</p>
              </div>
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.title}</h3>
              <p className="product-summary">{product.description}</p>
              <button className="product-view-btn">View Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;