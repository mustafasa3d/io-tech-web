import WhoWeAreSection from "@/components/home/WhoWeAreSection";
import React from "react";

// import { getHomeData } from "@/lib/serverActions";
import HeaderSection from "../../src/components/home/HeaderSection";
import OurPropertiesSection from "../../src/components/home/OurPropertiesSection";
import ScrollToSection from "../../src/components/shared/ScrollToSection";
interface LayoutProps {
  params: Promise<{ locale: string | any }>;
}

export default async function Home({ params }: LayoutProps) {
  const { locale } = await params;
  // example for get data from api (server side)
  // const homeData = await getHomeData(locale);

  const fakeDataHeroSection = [
    {
      id: 1,
      name: "kims",
      image: "https://brands.almasader.net/storage/92/كيمس.png",
    },
    {
      id: 2,
      name: "kims2",
      image: "https://brands.almasader.net/storage/92/كيمس.png",
    },
  ];

  return (
    <div className="mt-[78px] md:mt-[-62px] lg:mt-[-37px]">
      <ScrollToSection />

      <HeaderSection locale={locale} data={fakeDataHeroSection} />

      <WhoWeAreSection locale={locale} />

      <OurPropertiesSection locale={locale} />
    </div>
  );
}
