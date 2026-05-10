import { motion } from 'framer-motion';
import './About.css';

export const About = () => {
  return (
    <motion.div 
      className="about-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="about-hero">
        <h1>OUR STORY</h1>
        <p className="subtitle">Enhance Your Attitude</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>The Genesis of ELEVATE</h2>
          <p>
            ELEVATE was born from a simple yet powerful idea: clothing should do more than just cover you; it should project your inner attitude to the world. Founded in 2024, our journey began in the vibrant streets where fashion meets function. We noticed a gap in the market for premium, high-fidelity streetwear that didn't compromise on quality or break the bank.
          </p>
        </section>

        <div className="about-image-grid">
          <img src="/images/product1.png" alt="Brand imagery 1" />
          <img src="/images/product3.png" alt="Brand imagery 2" />
        </div>

        <section className="about-section">
          <h2>Our Philosophy</h2>
          <p>
            We believe in "Digital Nature" - a harmonious blend of cutting-edge techwear functionality with organic, comfortable materials. Every piece in our collection is meticulously crafted to be a versatile daily driver. Whether you are navigating the urban jungle or stepping out for a weekend, ELEVATE is designed to move with you.
          </p>
          <p>
            We don't just sell clothes; we engineer confidence. From our signature Onyx jackets to our essential core hoodies, every stitch is a testament to our commitment to excellence. We use only premium materials that offer breathability, durability, and a flawless fit.
          </p>
        </section>
        
        <section className="about-section">
          <h2>The Future</h2>
          <p>
            As we continue to grow, our core mission remains unchanged: to provide you with the armor you need to conquer your day. We are constantly exploring new sustainable fabrics and innovative designs to push the boundaries of what modern streetwear can be. Join us, and enhance your attitude.
          </p>
        </section>
      </div>
    </motion.div>
  );
};
