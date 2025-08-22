import Image from 'next/image';
import Link from 'next/link';

const instaPosts = [
  { id: 1, src: 'https://placehold.co/300x300/F9F6F1/6A0F1A?text=Jewel-1', alt: 'Jewelry post 1' },
  { id: 2, src: 'https://placehold.co/300x300/F9F6F1/0F3D3E?text=Jewel-2', alt: 'Jewelry post 2' },
  { id: 3, src: 'https://placehold.co/300x300/F9F6F1/C9A227?text=Jewel-3', alt: 'Jewelry post 3' },
  { id: 4, src: 'https://placehold.co/300x300/6A0F1A/F9F6F1?text=Jewel-4', alt: 'Jewelry post 4' },
  { id: 5, src: 'https://placehold.co/300x300/0F3D3E/F9F6F1?text=Jewel-5', alt: 'Jewelry post 5' },
  { id: 6, src: 'https://placehold.co/300x300/C9A227/0F3D3E?text=Jewel-6', alt: 'Jewelry post 6' },
];

const InstagramGrid = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-deep-green">Follow Our Journey</h2>
          <Link href="#" className="text-lg text-gold-accent mt-2 hover:underline">
            @LakshiraJewels
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-4">
          {instaPosts.map((post) => (
            <Link key={post.id} href="#" className="group block overflow-hidden">
              <Image
                src={post.src}
                alt={post.alt}
                width={300}
                height={300}
                className="w-full h-full object-cover aspect-square group-hover:scale-110 transition-transform duration-300"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramGrid;
