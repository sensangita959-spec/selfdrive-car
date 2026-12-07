import { getPublicCars, getWebsiteSettings } from "@/lib/data";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeSections } from "@/components/home/HomeSections";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ data: settings }, { data: cars }] = await Promise.all([
    getWebsiteSettings(),
    getPublicCars(),
  ]);

  return (
    <>
      <HeroSection settings={settings} />
      <HomeSections cars={cars} settings={settings} />
    </>
  );
}
