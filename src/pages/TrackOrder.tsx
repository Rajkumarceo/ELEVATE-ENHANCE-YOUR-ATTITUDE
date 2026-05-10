import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Truck, Package, CheckCircle, MapPin } from 'lucide-react';
import './TrackOrder.css';

export const TrackOrder = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress to 65% on load to simulate a package in transit
    const timer = setTimeout(() => {
      setProgress(65);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div 
      className="track-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="track-header">
        <h1>TRACK ORDER</h1>
        <p className="order-id">Order #ELV-98244</p>
      </div>

      <div className="track-status-card">
        <div className="status-header">
          <h2>In Transit</h2>
          <p>Estimated Delivery: Tomorrow, by 8:00 PM</p>
        </div>

        <div className="progress-container">
          <div className="progress-bar-bg">
            <motion.div 
              className="progress-bar-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>
          
          <div className="progress-steps">
            <div className="step completed">
              <div className="step-icon"><CheckCircle size={20} /></div>
              <span>Confirmed</span>
            </div>
            <div className="step completed">
              <div className="step-icon"><Package size={20} /></div>
              <span>Packed</span>
            </div>
            <div className="step active">
              <div className="step-icon"><Truck size={20} /></div>
              <span>On the way</span>
            </div>
            <div className="step">
              <div className="step-icon"><MapPin size={20} /></div>
              <span>Delivered</span>
            </div>
          </div>
        </div>

        <motion.div 
          className="truck-animation"
          initial={{ left: '0%' }}
          animate={{ left: `${progress}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Truck size={32} color="var(--accent-color)" />
        </motion.div>

        <div className="tracking-details">
          <h3>Activity</h3>
          <ul className="timeline">
            <li>
              <div className="time">Today, 10:30 AM</div>
              <div className="event">Arrived at local facility (Coimbatore Hub)</div>
            </li>
            <li>
              <div className="time">Yesterday, 6:45 PM</div>
              <div className="event">Departed from sorting center (Bangalore)</div>
            </li>
            <li>
              <div className="time">Yesterday, 9:00 AM</div>
              <div className="event">Order packed and handed to courier</div>
            </li>
            <li>
              <div className="time">Oct 24, 2:15 PM</div>
              <div className="event">Order Confirmed</div>
            </li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};
