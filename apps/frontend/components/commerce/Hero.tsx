import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative w-full h-[600px] md:h-[800px] flex items-center justify-center bg-gradient-to-br from-black to-gray-900 text-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Welcome to GEN Z
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto">
          Premium streetwear for the next generation. Built for global scale.
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild size="lg" className="text-lg px-8">
            <Link href="/collection">Shop Now</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-transparent border-white text-white hover:bg-white hover:text-black">
            <Link href="/collection">View Collections</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

