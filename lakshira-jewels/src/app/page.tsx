import HeroSlider from "@/components/home/HeroSlider";
import Collections from "@/components/home/Collections";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Testimonials from "@/components/home/Testimonials";
import InstagramGrid from "@/components/home/InstagramGrid";
import Newsletter from "@/components/home/Newsletter";
import BlogPreview from "@/components/home/BlogPreview";

export default function Home() {
  return (
    <main>
      <HeroSlider />
      <Collections />
      <FeaturedProducts />
      <Testimonials />
      <BlogPreview />
      <InstagramGrid />
      <Newsletter />
    </main>
  );
}
