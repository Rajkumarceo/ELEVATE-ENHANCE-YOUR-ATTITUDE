import { useState } from 'react';
import { Search, ShoppingBag, User, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

export const Header = () => {
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="header-wrapper">
      <div className="announcement-bar">
        <p>ENHANCE YOUR ATTITUDE — DOWNLOAD APP FOR 10% OFF FIRST ORDER</p>
      </div>
      <nav className="glass-nav main-nav">
        <div className="nav-container">
          <div className="nav-left">
            <ul className="nav-links">
              <li><Link to="/?category=All">NEW</Link></li>
              <li><Link to="/?category=Men">MEN</Link></li>
              <li><Link to="/?category=Combo">COMBOS</Link></li>
            </ul>
          </div>
          <div className="nav-center">
            <Link to="/" className="logo">ELEVATE</Link>
          </div>
          <div className="nav-right">
            {isSearchOpen ? (
              <form className="search-form" onSubmit={handleSearchSubmit}>
                <input 
                  type="text" 
                  placeholder="Search..." 
                  autoFocus 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="icon-btn" style={{ padding: '4px' }}>
                  <Search size={18} />
                </button>
                <button type="button" className="icon-btn" style={{ padding: '4px' }} onClick={() => setIsSearchOpen(false)}>
                  <X size={18} />
                </button>
              </form>
            ) : (
              <button className="icon-btn" onClick={() => setIsSearchOpen(true)}><Search size={20} /></button>
            )}
            <button className="icon-btn" onClick={() => navigate('/login')}><User size={20} /></button>
            <button className="icon-btn" onClick={() => navigate('/cart')}><ShoppingBag size={20} /></button>
          </div>
        </div>
      </nav>
    </header>
  );
};
