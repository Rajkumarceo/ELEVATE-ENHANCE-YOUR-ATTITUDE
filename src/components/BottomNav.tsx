import { Home, Search, ShoppingBag, Info, Truck } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import './BottomNav.css';

export const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveTab = (): string => {
    if (location.pathname === '/') return 'home';
    if (location.pathname === '/cart' || location.pathname === '/checkout') return 'cart';
    if (location.pathname === '/about') return 'about';
    if (location.pathname === '/track') return 'track';
    if (location.pathname.startsWith('/product')) return 'search';
    return '';
  };

  const activeTab = getActiveTab();

  return (
    <div className="bottom-nav">
      <button 
        className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
        onClick={() => navigate('/')}
      >
        <Home size={24} />
        <span>Shop</span>
      </button>
      
      <button 
        className={`nav-item ${activeTab === 'search' ? 'active' : ''}`}
        onClick={() => navigate('/product/1')}
      >
        <Search size={24} />
        <span>Discover</span>
      </button>
      
      <button 
        className={`nav-item ${activeTab === 'cart' ? 'active' : ''}`}
        onClick={() => navigate('/cart')}
      >
        <div className="cart-icon-wrapper">
          <ShoppingBag size={24} />
          <span className="cart-badge">2</span>
        </div>
        <span>Cart</span>
      </button>
      
      <button 
        className={`nav-item ${activeTab === 'about' ? 'active' : ''}`}
        onClick={() => navigate('/about')}
      >
        <Info size={24} />
        <span>About</span>
      </button>

      <button 
        className={`nav-item ${activeTab === 'track' ? 'active' : ''}`}
        onClick={() => navigate('/track')}
      >
        <Truck size={24} />
        <span>Track</span>
      </button>
    </div>
  );
};
