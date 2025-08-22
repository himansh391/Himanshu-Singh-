import CollectionCard from './CollectionCard';

const collections = [
  {
    name: 'Bridal Collection',
    image: 'https://placehold.co/400x500/6A0F1A/F9F6F1?text=Bridal',
    href: '/shop/bridal',
  },
  {
    name: 'Heritage Jewellery',
    image: 'https://placehold.co/400x500/0F3D3E/F9F6F1?text=Heritage',
    href: '/shop/heritage',
  },
  {
    name: 'Modern Elegance',
    image: 'https://placehold.co/400x500/C9A227/0F3D3E?text=Modern',
    href: '/shop/modern',
  },
  {
    name: 'Everyday Luxe',
    image: 'https://placehold.co/400x500/F9F6F1/0F3D3E?text=Everyday',
    href: '/shop/everyday',
  },
];

const Collections = () => {
  return (
    <section className="py-20 bg-ivory-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-deep-green">Our Collections</h2>
          <p className="text-lg text-deep-green/80 mt-2">Crafted with passion, designed for you.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((collection) => (
            <CollectionCard
              key={collection.name}
              name={collection.name}
              image={collection.image}
              href={collection.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
