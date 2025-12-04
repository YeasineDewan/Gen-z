import { Hero } from '@/components/commerce/Hero';
import { FeaturedCollections } from '@/components/commerce/FeaturedCollections';
import { FeaturedProducts } from '@/components/commerce/FeaturedProducts';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <FeaturedCollections />
      <FeaturedProducts />
    </div>
  );
}

