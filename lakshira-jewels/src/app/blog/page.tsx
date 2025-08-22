import BlogPostCard from '@/components/blog/BlogPostCard';
import { dummyPosts } from '@/lib/dummy-data';

export const metadata = {
  title: 'Blog - Lakshira Jewels',
  description: 'Explore articles on jewellery trends, styling tips, and the cultural heritage of Indian adornments.',
};

const BlogPage = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-deep-green">Our Journal</h1>
          <p className="text-lg text-deep-green/80 mt-2">
            Your source for jewellery inspiration, stories, and style guides.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dummyPosts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
