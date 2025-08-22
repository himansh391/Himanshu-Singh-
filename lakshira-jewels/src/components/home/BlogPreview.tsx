import BlogPostCard from '../blog/BlogPostCard';
import { dummyPosts } from '@/lib/dummy-data';
import Link from 'next/link';

const BlogPreview = () => {
  const recentPosts = dummyPosts.slice(0, 3);

  return (
    <section className="py-20 bg-ivory-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-deep-green">From Our Journal</h2>
          <p className="text-lg text-deep-green/80 mt-2">Insights, stories, and style guides.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentPosts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="bg-deep-green text-ivory-background px-8 py-3 rounded-md font-semibold hover:bg-gold-accent hover:text-deep-green transition-colors duration-300"
          >
            Visit The Blog
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
