import Hero from "@/components/Hero";
import FeatureStrip from "@/components/FeatureStrip";
import Categories from "@/components/Categories";
import Testimonials from "@/components/Testimonials";
import CtaBanner from "@/components/CtaBanner";

export default function HomePage() {
  return (
    <main className="bg-black text-white">
      <Hero />
      <FeatureStrip />
      <Categories />
      <Testimonials />
      <CtaBanner />
    </main>
  );
}