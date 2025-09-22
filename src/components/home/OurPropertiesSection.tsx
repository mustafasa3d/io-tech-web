"use client";

import { Icon } from "@iconify/react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Container from "../shared/container";

function OurPropertiesSection({
  locale,
  className,
}: {
  locale?: string;
  className?: any;
}) {
  const t = useTranslations();

  const isAr = locale === "ar";

  const testimonials = [
    {
      image: "/assets/images/profile2.svg",
      quote: isAr
        ? '"بمساعدة فريق العمل تمكنت من إنجاز عملي دون أي عناء. لقد ساعدني الدعم كثيراً في تجاوز التحديات التي واجهتها، وتمت الإجابة على جميع استفساراتي."'
        : '"With the help of the hospitable staff I was able to get my work done without any hassle. The help I received helped me a great deal to overcome the issues that I faced. I was always updated and my queries never went unanswered."',
      name: isAr ? "محمد سيف" : "Mohammed Saif",
      position: isAr ? "CEO/الشركة" : "CEO/Company",
    },
    {
      image: "/assets/images/profile.svg",
      quote: isAr
        ? '"خدمة رائعة وتجربة مميزة، أنصح بالتعامل معهم."'
        : '"Great service and an outstanding experience. Highly recommended!"',
      name: isAr ? "سارة علي" : "Sarah Ali",
      position: isAr ? "مديرة تسويق" : "Marketing Manager",
    },
    {
      image: "/assets/images/profile-circle.svg",
      quote: isAr
        ? '"استجابة سريعة ونتائج ممتازة."'
        : '"Quick response and excellent results."',
      name: isAr ? "أحمد عمر" : "Ahmed Omar",
      position: isAr ? "مدير مشاريع" : "Project Manager",
    },
  ];

  const prevElClass = "testimonialsPrevBtn";
  const nextElClass = "testimonialsNextBtn";

  return (
    <section
      id="ourProperties"
      className={`py-16 bg-primary ${className || ""}`}
    >
      <Container>
        <div className="relative text-white rounded-2xl p-6 md:p-10 pb-24 overflow-hidden">
          {/* Title + Paragraph */}
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-semibold">
              {isAr ? "آراء عملائنا" : "What our clients are saying"}
            </h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              {isAr
                ? "عملاؤنا يتراوحون من المستثمرين الأفراد إلى الشركات المحلية والدولية وكذلك شركات فورتشن 500."
                : "Our clients range from individual investors, to local, international as well as Fortune 500 companies."}
            </p>
          </div>

          {/* Swiper */}
          <div className="mt-10">
            <Swiper
              modules={[Navigation, Autoplay]}
              speed={1000}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              loop
              spaceBetween={24}
              slidesPerView={1}
              navigation={{
                prevEl: `.${prevElClass}`,
                nextEl: `.${nextElClass}`,
              }}
              className="w-full"
            >
              {testimonials.map((item, idx) => (
                <SwiperSlide key={idx} className="!h-auto">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    {/* Left Image */}
                    <div className="md:col-span-4">
                      <div className="w-full h-[260px] md:h-[320px] rounded-xl overflow-hidden bg-white/5">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={500}
                          height={500}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Right Text -> paragraph then name then position */}
                    <div className="md:col-span-8">
                      <p className="text-white/90 text-lg md:text-xl leading-8">
                        {item.quote}
                      </p>
                      <div className="mt-6">
                        <h3 className="text-xl md:text-2xl font-semibold">
                          {item.name}
                        </h3>
                        <p className="text-white/70">{item.position}</p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Bottom navigation arrows */}
          <div className="absolute bottom-6 right-6 flex items-center gap-3 z-10">
            <button
              className={`${prevElClass} w-12 h-12 rounded-full flex items-center justify-center bg-white/15 text-white hover:bg-white/25 transition`}
              aria-label={isAr ? "السابق" : "Previous"}
            >
              <Icon
                icon="majesticons:arrow-left"
                width={22}
                height={22}
                className="rtl:rotate-180"
              />
            </button>
            <button
              className={`${nextElClass} w-12 h-12 rounded-full flex items-center justify-center bg-white text-[#4F3B2B] hover:bg-gray-100 transition`}
              aria-label={isAr ? "التالي" : "Next"}
            >
              <Icon
                icon="majesticons:arrow-left"
                width={22}
                height={22}
                className="ltr:rotate-180"
              />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default OurPropertiesSection;
