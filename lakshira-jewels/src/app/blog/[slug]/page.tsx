import { dummyPosts } from '@/lib/dummy-data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

// Generate metadata for the page
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = dummyPosts.find((p) => p.slug === params.slug);
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }
  return {
    title: `${post.title} - Lakshira Jewels`,
    description: post.excerpt,
  };
}

const SinglePostPage = ({ params }: Props) => {
  const { slug } = params;
  const post = dummyPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        <article className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif text-deep-green mb-4 text-center">{post.title}</h1>
          <p className="text-center text-gray-500 mb-8">
            By {post.author} on {post.date}
          </p>
          <div className="relative w-full h-96 rounded-lg overflow-hidden mb-8">
            <Image
              src={post.imageUrl}
              alt={post.title}
              layout="fill"
              objectFit="cover"
            />
          </div>
          <div className="prose lg:prose-xl max-w-none text-deep-green/90">
            <p>{post.excerpt}</p>
            <p>
              This is where the full content of the blog post would go. For now, this is just placeholder text.
              A full implementation would involve fetching Markdown or HTML content from a CMS and rendering it here.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed doeiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <p>
              The styles for this text would typically be handled by a plugin like `@tailwindcss/typography`. Since I cannot install new dependencies, the styling is basic.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
};

export default SinglePostPage;

// This function tells Next.js which slugs to pre-render at build time.
export async function generateStaticParams() {
  return dummyPosts.map((post) => ({
    slug: post.slug,
  }));
}
