import { Hero } from '../components/Hero';
import { ProductGrid } from '../components/ProductGrid';
import { Features } from '../components/Features';

export const Home = () => {
  return (
    <main>
      <Hero />
      <ProductGrid />
      <Features />
    </main>
  );
};
