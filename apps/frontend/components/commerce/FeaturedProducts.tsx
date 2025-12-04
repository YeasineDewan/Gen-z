import Link from 'next/link';
import Image from 'next/image';

const products = [
  {
    id: '1',
    title: 'Product 1',
    slug: 'product-1',
    price: { amount: 99.99, currency: 'USD', formatted: '$99.99' },
    image: '/api/placeholder/400/400',
  },
  {
    id: '2',
    title: 'Product 2',
    slug: 'product-2',
    price: { amount: 129.99, currency: 'USD', formatted: '$129.99' },
    image: '/api/placeholder/400/400',
  },
  {
    id: '3',
    title: 'Product 3',
    slug: 'product-3',
    price: { amount: 149.99, currency: 'USD', formatted: '$149.99' },
    image: '/api/placeholder/400/400',
  },
  {
    id: '4',
    title: 'Product 4',
    slug: 'product-4',
    price: { amount: 79.99, currency: 'USD', formatted: '$79.99' },
    image: '/api/placeholder/400/400',
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className="group"
            >
              <div className="aspect-square relative overflow-hidden rounded-lg bg-background mb-4">
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
              </div>
              <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                {product.title}
              </h3>
              <p className="text-lg font-bold">{product.price.formatted}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

