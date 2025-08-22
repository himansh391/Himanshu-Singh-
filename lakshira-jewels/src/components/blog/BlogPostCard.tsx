import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/types';

interface BlogPostCardProps {
  post: Post;
}

const BlogPostCard = ({ post }: BlogPostCardProps) => {
  return (
    <Link href={`/blog/${post.slug}`} className="group block overflow-hidden rounded-lg shadow-lg bg-white">
      <div className="relative w-full h-48">
        <Image
          src={post.imageUrl}
          alt={post.title}
          layout="fill"
          objectFit="cover"
          className="transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <p className="text-sm text-gray-500 mb-2">{post.date} &bull; {post.author}</p>
        <h3 className="text-xl font-serif font-bold text-deep-green mb-2 group-hover:text-gold-accent transition-colors">
          {post.title}
        </h3>
        <p className="text-deep-green/80 mb-4">{post.excerpt}</p>
        <span className="font-semibold text-royal-maroon group-hover:underline">
          Read More
        </span>
      </div>
    </Link>
  );
};

export default BlogPostCard;
