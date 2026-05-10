import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import './ProductDetails.css';

// Mock product data to find details based on ID
const productsData = [
  { id: 1, image: '/images/product1.png', title: 'Onyx Techwear Jacket', originalPrice: 2499, currentPrice: 1299, discount: 48, category: 'Jackets', description: 'The ultimate urban stealth jacket. Water-resistant, breathable, and designed for the modern lifestyle.' },
  { id: 2, image: '/images/product2.png', title: 'Crimson Accent Hoodie', originalPrice: 1899, currentPrice: 899, discount: 52, category: 'Men', description: 'Premium oversized hoodie with vibrant red accents. Extremely comfortable for all-day wear.' },
  { id: 3, image: '/images/product3.png', title: 'Urban Stealth Cargo', originalPrice: 2199, currentPrice: 1099, discount: 50, category: 'Men', description: 'High-utility cargo pants with multiple discrete pockets. Tactical aesthetic with premium comfort.' },
  { id: 4, image: '/images/product4.png', title: 'Nightfall Combo Set', originalPrice: 3499, currentPrice: 1499, discount: 57, category: 'Combo', description: 'A perfect combination of our best-selling t-shirt and light jacket. Unbeatable value.' },
  { id: 5, image: '/images/product1.png', title: 'Onyx Techwear Jacket V2', originalPrice: 2899, currentPrice: 1399, discount: 51, category: 'Jackets', description: 'Upgraded version of our classic Onyx jacket. Better materials, more durability.' },
  { id: 6, image: '/images/product2.png', title: 'Essential Core Hoodie', originalPrice: 1599, currentPrice: 699, discount: 56, category: 'Men', description: 'Your daily driver hoodie. Simple, clean, and extremely warm.' },
  { id: 7, image: '/images/product3.png', title: 'Tactical Utility Pants', originalPrice: 2299, currentPrice: 1199, discount: 47, category: 'Men', description: 'Made for the outdoors, styled for the streets. Heavy-duty construction.' },
  { id: 8, image: '/images/product4.png', title: 'Weekend Essentials Combo', originalPrice: 2999, currentPrice: 1299, discount: 56, category: 'Combo', description: 'Everything you need for a stylish weekend. Includes top and bottom.' },
  { id: 9, image: '/images/product_shorts.png', title: 'Summer Breeze Shorts', originalPrice: 1299, currentPrice: 599, discount: 53, category: 'Men', description: 'Lightweight and breathable shorts perfect for hot weather.' },
  { id: 10, image: '/images/product_shirt.png', title: 'Classic Oxford Shirt', originalPrice: 1499, currentPrice: 799, discount: 46, category: 'Men', description: 'A timeless classic. Comfortable, stylish, and perfect for any occasion.' },
  { id: 11, image: '/images/product_tee.png', title: 'Graphic Oversized Tee', originalPrice: 999, currentPrice: 499, discount: 50, category: 'Men', description: 'Make a statement with this premium oversized graphic tee.' }
];

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = productsData.find(p => p.id === Number(id)) || productsData[0];

  return (
    <motion.div 
      className="pdp-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="pdp-image-section">
        <img src={product.image} alt={product.title} className="pdp-image" />
      </div>
      <div className="pdp-info-section">
        <h1 className="pdp-title">{product.title}</h1>
        <div className="pdp-meta">
          <div className="pdp-rating">
            <Star size={16} fill="#FFB800" color="#FFB800" />
            <Star size={16} fill="#FFB800" color="#FFB800" />
            <Star size={16} fill="#FFB800" color="#FFB800" />
            <Star size={16} fill="#FFB800" color="#FFB800" />
            <Star size={16} fill="#FFB800" color="#FFB800" />
            <span>(124 Reviews)</span>
          </div>
          <span className="pdp-sku">SKU: ELV-{product.id}00</span>
        </div>
        
        <div className="pdp-price-container">
          <span className="pdp-current-price">₹{product.currentPrice}</span>
          {product.originalPrice > product.currentPrice && (
            <span className="pdp-original-price">₹{product.originalPrice}</span>
          )}
          {product.discount > 0 && (
            <span className="pdp-discount-badge">SAVE {product.discount}%</span>
          )}
        </div>
        
        <p className="pdp-description">{product.description}</p>
        
        <div className="pdp-options">
          <div className="pdp-option-group">
            <h3>Select Size</h3>
            <div className="pdp-sizes">
              <button className="size-btn">S</button>
              <button className="size-btn active">M</button>
              <button className="size-btn">L</button>
              <button className="size-btn">XL</button>
            </div>
          </div>
          <div className="pdp-option-group">
            <h3>Select Color</h3>
            <div className="pdp-colors">
              <button className="color-btn" style={{ backgroundColor: '#111' }}></button>
              <button className="color-btn" style={{ backgroundColor: '#888' }}></button>
              <button className="color-btn" style={{ backgroundColor: '#E1061C' }}></button>
            </div>
          </div>
        </div>
        
        <div className="pdp-actions">
          <button className="btn-add-cart" onClick={() => navigate('/cart')}>ADD TO CART</button>
          <button className="btn-buy-now" onClick={() => navigate('/checkout')}>BUY IT NOW</button>
        </div>
        
        <div className="pdp-features">
          <div className="pdp-feature">
            <Truck size={20} /> <span>Free Shipping on this item</span>
          </div>
          <div className="pdp-feature">
            <RotateCcw size={20} /> <span>30 Days Easy Returns</span>
          </div>
          <div className="pdp-feature">
            <ShieldCheck size={20} /> <span>Secure Payment Guarantee</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
