import { Hero } from "@/components/Hero";
import { Philosophy } from "@/components/Philosophy";
import { MonthlyPicks } from "@/components/MonthlyPicks";
import { StoreInfo } from "@/components/StoreInfo";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Philosophy />
      <MonthlyPicks />
      <StoreInfo />
      <Footer />
    </>
  );
}
