"use client";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import placeholderLogo from "../../../public/assets/images/p-hero.png";
import Container from "../shared/container";

function HeroSwiperHome({
  arrowUniqueClass,
  className,
  items,
}: {
  arrowUniqueClass: string;
  className?: string;
  items: any[];
}) {
  // Example logos - replace with actual brand logos
  console.log("itemsitemsitemsitems", items);

  const prevElClass = `${arrowUniqueClass}PrevBtn`;
  const nextElClass = `${arrowUniqueClass}NextBtn`;
  const paginationRef = useRef<HTMLDivElement>(null);

  return (
    <Container className={`${className || ""}`}>
      <div className="grid grid-cols-12 rtl mx-auto md:flex-row flex-col">
        {/* Left navigation arrows section */}
        <div className="hidden md:flex col-span-12 md:col-span-1 flex-col gap-10 items-center !justify-center md:justify-start md:w-auto md:mt-0 mt-4 md:text-left text-center z-10">
          <button
            // ref={navigationNextRef}
            className={`${nextElClass} w-[40px] h-[40px] rounded-xl flex items-center justify-center border border-gray-300 cursor-pointer transition-colors hover:bg-[#e0e0e0]`}
          >
            <Icon
              icon="majesticons:arrow-left"
              size={24}
              className="rtl:rotate-180"
            />
          </button>
          {/* Custom pagination container: move this div anywhere you want */}
          <div
            ref={paginationRef}
            className="custom-pagination flex flex-col gap-3 items-center"
          />
        </div>

        {/* Center swiper section */}
        <div className="col-span-12 md:col-span-7 ccccc">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={7}
            speed={1000}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            loop
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 1,
              },
            }}
            pagination={{ clickable: true }}
            navigation={{
              //   prevEl: navigationPrevRef.current,
              //   nextEl: navigationNextRef.current,
              prevEl: `.${prevElClass}`,
              nextEl: `.${nextElClass}`,
            }}
            onBeforeInit={(swiper) => {
              // Attach external pagination element before init
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-ignore
              swiper.params.pagination.el = paginationRef.current;
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-ignore
              swiper.params.pagination.clickable = true;
            }}
            loop={true}
            className="hero1-swiper w-full h-full [&_.swiper-pagination]:absolute [&_.swiper-pagination]:flex [&_.swiper-pagination]:!flex-col [&_.swiper-pagination]:gap-3 [&_.swiper-pagination]:left-8 [&_.swiper-pagination]:right-auto [&_.swiper-pagination]:top-1/2 [&_.swiper-pagination]:transform-[translateY(-50%)] [&_.swiper-pagination]:z-5 [&_.swiper-pagination-bullet]:w-3 [&_.swiper-pagination-bullet]:h-3 [&_.swiper-pagination-bullet]:border-[2px] [&_.swiper-pagination-bullet]:border-white [&_.swiper-pagination-bullet]:bg-transparent [&_.swiper-pagination-bullet]:opacity-1 [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:margin-0 [&_.swiper-pagination-bullet-active]:!bg-white [&_.swiper-pagination-bullet-active]:border-[2px] [&_.swiper-pagination-bullet-active]:border-white [&_.swiper-pagination-bullet-active]:opacity-1 [&_.swiper-pagination-bullet-active]:z-10"
          >
            {items?.map((item, index) => (
              <SwiperSlide
                key={index}
                className="flex justify-center items-center"
              >
                <div className="w-full h-full flex flex-col justify-center p-4 md:p-6 lg:p-10 text-white relative z-10">
                  <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-sm">
                    Lorem Ipsum
                  </h2>
                  <p className="max-w-3xl text-sm md:text-base leading-relaxed opacity-90 mb-6">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's
                    standard dummy text ever since the 1500s
                  </p>
                  <Link
                    href={"#"}
                    className="inline-flex w-fit items-center justify-center px-6 py-3 rounded-lg bg-white text-primary font-medium shadow hover:bg-white/90 transition mt-10"
                  >
                    Read More
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* Styles for the external pagination container bullets */}
          <style jsx global>{`
            .custom-pagination.swiper-pagination {
              display: flex;
              flex-direction: column;
              gap: 12px;
            }
            .custom-pagination .swiper-pagination-bullet {
              width: 12px;
              height: 12px;
              border: 2px solid #fff;
              background: transparent;
              opacity: 1;
              border-radius: 9999px;
            }
            .custom-pagination .swiper-pagination-bullet-active {
              background: #fff;
            }
          `}</style>
        </div>

        {/* Right text section */}
        <div className="col-span-12 md:col-span-4 flex justify-center items-center text-xl font-medium text-[#333] m-0">
          <Image
            src={placeholderLogo}
            alt={`Brand Logo`}
            width={380}
            height={380}
            className="w-full max-w-[380px] max-h-[380px] object-contain bg-primary/95 z-10"
            // Placeholder in case the image doesn't load
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/placeholder-logo.png";
            }}
          />
        </div>
      </div>
    </Container>
  );
}

export default HeroSwiperHome;
