import { getTranslations } from "next-intl/server";
import React from "react";
import logo from "../../../public/assets/images/hero.jpg";
import HeroSwiperHome from "./HeroSwiperHome";

async function HeaderSection({ locale, data }: { locale: string; data: any }) {
  const t = await getTranslations();
  return (
    <section
      className="relative min-h-svh flex justify-center items-center text-white"
      style={{
        backgroundImage: `url(${logo.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        // backgroundAttachment: "fixed",
      }}
    >
      <div className="w-full h-full bg-primary/60 absolute top-0 left-0 bottom-0 z-[0]" />
      <HeroSwiperHome
        className="!py-3"
        arrowUniqueClass="heroSwiperHome"
        items={data}
      />
    </section>
  );
}

export default HeaderSection;
