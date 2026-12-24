import { FaqTeaser } from "@/components/home/FaqTeaser";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Products } from "@/components/home/Products";
import { QuickActions } from "@/components/home/QuickActions";
import { Trust } from "@/components/home/Trust";

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickActions />
      <Products />
      <HowItWorks />
      <Trust />
      <FaqTeaser />
    </>
  );
}
