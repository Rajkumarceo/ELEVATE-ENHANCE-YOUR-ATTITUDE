import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Lock, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

export const Checkout = () => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <motion.div 
        className="checkout-success"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="success-icon">✓</div>
        <h2>Payment Successful!</h2>
        <p>Thank you for shopping with ELEVATE. Your order is being processed.</p>
        <button className="btn-return" onClick={() => navigate('/')}>RETURN TO SHOP</button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="checkout-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back
      </button>
      
      <div className="checkout-content">
        <div className="checkout-form-section">
          <h2>Secure Checkout</h2>
          <form onSubmit={handlePayment} className="checkout-form">
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" required placeholder="you@example.com" />
            </div>
            
            <div className="form-section-title">Shipping Address</div>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input type="text" required />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" required />
              </div>
            </div>
            <div className="form-group">
              <label>Address</label>
              <input type="text" required />
            </div>
            
            <div className="form-section-title">Payment Method</div>
            <div className="payment-methods">
              <div className="payment-method active">
                <CreditCard size={20} />
                <span>Credit Card</span>
              </div>
            </div>
            
            <div className="form-group">
              <label>Card Number</label>
              <input type="text" required placeholder="0000 0000 0000 0000" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Expiry (MM/YY)</label>
                <input type="text" required placeholder="MM/YY" />
              </div>
              <div className="form-group">
                <label>CVC</label>
                <input type="text" required placeholder="123" />
              </div>
            </div>
            
            <button type="submit" className="btn-pay" disabled={isProcessing}>
              {isProcessing ? 'PROCESSING...' : 'PAY ₹1299'}
            </button>
            <div className="secure-badge">
              <Lock size={14} /> <span>Secured by Stripe</span>
            </div>
          </form>
        </div>
        
        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="summary-items">
            <div className="summary-item">
              <img src="/images/product1.png" alt="Product" />
              <div className="item-details">
                <h4>Onyx Techwear Jacket</h4>
                <p>Size: M, Color: Black</p>
                <p>Qty: 1</p>
              </div>
              <div className="item-price">₹1299</div>
            </div>
          </div>
          
          <div className="summary-totals">
            <div className="total-row">
              <span>Subtotal</span>
              <span>₹1299</span>
            </div>
            <div className="total-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="total-row grand-total">
              <span>Total</span>
              <span>₹1299</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
