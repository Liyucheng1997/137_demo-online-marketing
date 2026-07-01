import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import EditorialBanner from "@/components/home/EditorialBanner";
import FeatureStrip from "@/components/home/FeatureStrip";
import Testimonials from "@/components/home/Testimonials";
import InstagramGallery from "@/components/home/InstagramGallery";
import NewsletterCTA from "@/components/home/NewsletterCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <CategoryGrid />
      <FeaturedProducts />
      <EditorialBanner />
      <FeatureStrip />
      <Testimonials />
      <InstagramGallery />
      <NewsletterCTA />
    </>
  );
}
