
import { Heart, Eye, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

interface ProductCardProps {
  id: number;
  image: string;
  title: string;
  originalPrice: number;
  currentPrice: number;
  discount: number;
  rating?: number;
  reviews?: number;
  colors?: string[];
}

export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  image,
  title,
  originalPrice,
  currentPrice,
  discount,
  rating = 4.8,
  reviews = 124,
  colors = ['#111111', '#888888', '#E1061C']
}) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      className="product-card"
      onClick={() => navigate(`/product/${id}`)}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
    >
      <div className="product-image-container">
        <img src={image} alt={title} />
        {discount > 0 && (
          <span className="discount-badge">-{discount}%</span>
        )}
        <button className="wishlist-btn">
          <Heart size={20} strokeWidth={1.5} />
        </button>
        <div className="quick-view-overlay">
          <button className="quick-view-btn">
            <Eye size={18} /> QUICK VIEW
          </button>
        </div>
      </div>
      <div className="product-info">
        <div className="product-meta">
          <div className="product-rating">
            <Star size={14} fill="currentColor" className="star-icon" />
            <span>{rating} ({reviews})</span>
          </div>
          <div className="product-colors">
            {colors.map((color, idx) => (
              <span key={idx} className="color-swatch" style={{ backgroundColor: color }} />
            ))}
          </div>
        </div>
        <h3 className="product-title">{title}</h3>
        <p className="product-description">Premium High-Fidelity Apparel</p>
        <div className="product-price">
          <span className="current-price">₹{currentPrice}</span>
          {originalPrice > currentPrice && (
            <span className="original-price">₹{originalPrice}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
