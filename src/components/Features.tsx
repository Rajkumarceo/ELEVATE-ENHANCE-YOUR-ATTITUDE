import { ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import './Features.css';

export const Features = () => {
  return (
    <section className="features-section">
      <div className="features-container">
        <div className="feature-item">
          <Truck size={32} className="feature-icon" />
          <h3>FREE SHIPPING</h3>
          <p>On all orders over ₹1500</p>
        </div>
        <div className="feature-item">
          <ShieldCheck size={32} className="feature-icon" />
          <h3>PREMIUM QUALITY</h3>
          <p>Crafted with high-fidelity materials</p>
        </div>
        <div className="feature-item">
          <RotateCcw size={32} className="feature-icon" />
          <h3>EASY RETURNS</h3>
          <p>30-day hassle-free return policy</p>
        </div>
      </div>
    </section>
  );
};
