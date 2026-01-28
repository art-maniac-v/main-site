import { Hero } from "@/components/home/Hero";
import { CategoryPreview } from "@/components/home/CategoryPreview";
import { TrustSection } from "@/components/home/TrustSection";

export default function Home() {
  return (
    <div className="flex flex-col gap-8 md:gap-16 pb-16">
      <Hero />
      <CategoryPreview />
      <TrustSection />
    </div>
  );
}
