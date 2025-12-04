import Link from 'next/link';

const collections = [
  {
    id: '1',
    title: 'New Arrivals',
    handle: 'new-arrivals',
    image: '/api/placeholder/600/400',
    description: 'The latest drops',
  },
  {
    id: '2',
    title: 'Best Sellers',
    handle: 'best-sellers',
    image: '/api/placeholder/600/400',
    description: 'Customer favorites',
  },
  {
    id: '3',
    title: 'Sale',
    handle: 'sale',
    image: '/api/placeholder/600/400',
    description: 'Limited time offers',
  },
];

export function FeaturedCollections() {
  return (
    <section className="py-16 container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-8 text-center">Featured Collections</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {collections.map((collection) => (
          <Link
            key={collection.id}
            href={`/collection/${collection.handle}`}
            className="group relative overflow-hidden rounded-lg aspect-[4/3] bg-muted"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-2xl font-bold mb-2">{collection.title}</h3>
              <p className="text-sm text-gray-300">{collection.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

