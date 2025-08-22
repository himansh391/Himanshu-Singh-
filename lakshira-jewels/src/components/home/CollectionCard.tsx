import Image from 'next/image';
import Link from 'next/link';

interface CollectionCardProps {
  name: string;
  image: string;
  href: string;
}

const CollectionCard = ({ name, image, href }: CollectionCardProps) => {
  return (
    <Link href={href} className="group relative block overflow-hidden rounded-lg shadow-lg">
      <Image
        src={image}
        alt={name}
        width={400}
        height={500}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/50"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <h3 className="text-2xl font-serif text-ivory-background font-bold text-center p-4">
          {name}
        </h3>
      </div>
    </Link>
  );
};

export default CollectionCard;
