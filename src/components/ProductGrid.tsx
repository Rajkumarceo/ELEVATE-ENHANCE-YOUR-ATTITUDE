import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { ProductCard } from './ProductCard';
import './ProductGrid.css';

const products = [
  { id: 1, image: '/images/product1.png', title: 'Onyx Techwear Jacket', originalPrice: 2499, currentPrice: 1299, discount: 48, category: 'Jackets' },
  { id: 2, image: '/images/product2.png', title: 'Crimson Accent Hoodie', originalPrice: 1899, currentPrice: 899, discount: 52, category: 'Men' },
  { id: 3, image: '/images/product3.png', title: 'Urban Stealth Cargo', originalPrice: 2199, currentPrice: 1099, discount: 50, category: 'Men' },
  { id: 4, image: '/images/product4.png', title: 'Nightfall Combo Set', originalPrice: 3499, currentPrice: 1499, discount: 57, category: 'Combo' },
  { id: 5, image: '/images/product1.png', title: 'Onyx Techwear Jacket V2', originalPrice: 2899, currentPrice: 1399, discount: 51, category: 'Jackets' },
  { id: 6, image: '/images/product2.png', title: 'Essential Core Hoodie', originalPrice: 1599, currentPrice: 699, discount: 56, category: 'Men' },
  { id: 7, image: '/images/product3.png', title: 'Tactical Utility Pants', originalPrice: 2299, currentPrice: 1199, discount: 47, category: 'Men' },
  { id: 8, image: '/images/product4.png', title: 'Weekend Essentials Combo', originalPrice: 2999, currentPrice: 1299, discount: 56, category: 'Combo' },
  { id: 9, image: '/images/product_shorts.png', title: 'Summer Breeze Shorts', originalPrice: 1299, currentPrice: 599, discount: 53, category: 'Men' },
  { id: 10, image: '/images/product_shirt.png', title: 'Classic Oxford Shirt', originalPrice: 1499, currentPrice: 799, discount: 46, category: 'Men' },
  { id: 11, image: '/images/product_tee.png', title: 'Graphic Oversized Tee', originalPrice: 999, currentPrice: 499, discount: 50, category: 'Men' }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const ProductGrid = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [activePrice, setActivePrice] = useState('All');
  const location = useLocation();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    
    if (category) {
      setActiveCategory(category);
      setSearchTerm('');
      setTimeout(() => {
        document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (search) {
      setSearchTerm(search);
      setActiveCategory('All');
      setTimeout(() => {
        document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location.search]);

  const categories = ['All', 'Men', 'Combo', 'Jackets'];

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesPrice = true;
    if (activePrice === 'Under ₹750') matchesPrice = p.currentPrice < 750;
    else if (activePrice === '₹750 - ₹1500') matchesPrice = p.currentPrice >= 750 && p.currentPrice <= 1500;
    else if (activePrice === '₹1500+') matchesPrice = p.currentPrice > 1500;

    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <section className="product-section" id="products-section">
      <div className="section-header">
        <h2 className="section-title">
          {searchTerm ? `SEARCH RESULTS FOR "${searchTerm.toUpperCase()}"` : 'NEW ARRIVALS'}
        </h2>
        <button 
          className="filter-toggle"
          onClick={() => setFilterOpen(!filterOpen)}
        >
          <SlidersHorizontal size={20} />
          FILTER & SORT
        </button>
      </div>

      <motion.div 
        className="filter-bar"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: filterOpen ? 'auto' : 0, opacity: filterOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="filter-content">
          <div className="filter-group">
            <h3>Categories</h3>
            <div className="filter-options">
              {categories.map(cat => (
                <button 
                  key={cat}
                  className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <h3>Price Range</h3>
            <div className="filter-options">
              <button 
                className={`filter-btn ${activePrice === 'All' ? 'active' : ''}`}
                onClick={() => setActivePrice('All')}
              >All</button>
              <button 
                className={`filter-btn ${activePrice === 'Under ₹750' ? 'active' : ''}`}
                onClick={() => setActivePrice('Under ₹750')}
              >Under ₹750</button>
              <button 
                className={`filter-btn ${activePrice === '₹750 - ₹1500' ? 'active' : ''}`}
                onClick={() => setActivePrice('₹750 - ₹1500')}
              >₹750 - ₹1500</button>
              <button 
                className={`filter-btn ${activePrice === '₹1500+' ? 'active' : ''}`}
                onClick={() => setActivePrice('₹1500+')}
              >₹1500+</button>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="product-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
      >
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} {...product} />
          ))
        ) : (
          <div style={{ padding: '40px', textAlign: 'center', gridColumn: '1 / -1' }}>
            <p style={{ color: 'var(--text-secondary)' }}>No products found matching your criteria.</p>
          </div>
        )}
      </motion.div>
    </section>
  );
};
