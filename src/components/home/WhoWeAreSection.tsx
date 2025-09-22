"use client";
import { Icon } from "@iconify/react";
import Image from "next/image";
import React from "react";
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FadeUp } from "../motion";
import Container from "../shared/container";

function WhoWeAreSection({ locale }: { locale: string }) {
  const isAr = locale === "ar";

  // You can replace these with real data later or map from aboutData
  const teamMembers = [
    {
      name: isAr ? "الاسم هنا" : "Name Here",
      position: isAr ? "المسمى الوظيفي" : "Position Here",
      image: "/assets/images/hero.jpg",
      whatsapp: "966500000000",
      phone: "+966500000000",
      email: "member1@example.com",
    },
    {
      name: isAr ? "الاسم هنا" : "Name Here",
      position: isAr ? "المسمى الوظيفي" : "Position Here",
      image: "/assets/images/design-trip.png",
      whatsapp: "966500000001",
      phone: "+966500000001",
      email: "member2@example.com",
    },
    {
      name: isAr ? "الاسم هنا" : "Name Here",
      position: isAr ? "المسمى الوظيفي" : "Position Here",
      image: "/assets/images/trip1.png",
      whatsapp: "966500000002",
      phone: "+966500000002",
      email: "member3@example.com",
    },
    {
      name: isAr ? "الاسم هنا" : "Name Here",
      position: isAr ? "المسمى الوظيفي" : "Position Here",
      image: "/assets/images/hero.jpg",
      whatsapp: "966500000000",
      phone: "+966500000000",
      email: "member1@example.com",
    },
  ];

  const prevElClass = "teamSectionPrevBtn";
  const nextElClass = "teamSectionNextBtn";

  return (
    <FadeUp className="relative" as="section" id="whoWeAre" duration={1}>
      <Container className="py-12 md:py-16">
        {/* Title + Paragraph */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#4F3B2B]">
            {isAr ? "فريقنا" : "Our Team"}
          </h2>
          <p className="text-gray-600 mt-4 leading-relaxed">
            {isAr
              ? "لوريم إيبسوم هو ببساطة نص شكلي بمعنى أن الغاية هي الشكل وليس المحتوى. استخدم منذ القرن الخامس عشر كنموذج للنص."
              : "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text since the 1500s."}
          </p>
        </div>

        {/* Swiper */}
        <div className="relative mt-10 px-14">
          {/* Nav arrows */}
          <button
            className={`${prevElClass} absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-[40px] h-[40px] rounded-xl bg-white flex items-center justify-center border border-gray-200 shadow-sm cursor-pointer hover:bg-gray-200`}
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
            className={`${nextElClass} absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-[40px] h-[40px] rounded-xl bg-white flex items-center justify-center border border-gray-200 shadow-sm cursor-pointer hover:bg-gray-200`}
            aria-label={isAr ? "التالي" : "Next"}
          >
            <Icon
              icon="majesticons:arrow-left"
              width={22}
              height={22}
              className="ltr:rotate-180"
            />
          </button>

          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={3}
            speed={1000}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            navigation={{
              prevEl: `.${prevElClass}`,
              nextEl: `.${nextElClass}`,
            }}
            loop
            className="w-full"
          >
            {teamMembers.map((member, idx) => (
              <SwiperSlide key={idx} className="!h-auto">
                <div className="bg-white rounded-2xl p-4 h-full">
                  <div className="w-full h-[220px] rounded-xl overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <h3 className="text-lg font-semibold text-[#333]">
                      {member.name}
                    </h3>
                    <p className="text-[12px] tracking-[0.2em] uppercase text-gray-500 mt-1">
                      {member.position}
                    </p>

                    <div className="mt-4 flex items-center justify-center gap-5 text-gray-700">
                      <a
                        href={`https://wa.me/${member.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                        className="hover:text-[#25D366]"
                      >
                        <Icon icon="mdi:whatsapp" width={22} height={22} />
                      </a>
                      <a
                        href={`tel:${member.phone}`}
                        aria-label={isAr ? "اتصال" : "Phone"}
                        className="hover:text-[#0A66C2]"
                      >
                        <Icon icon="mdi:phone" width={22} height={22} />
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        aria-label={isAr ? "بريد إلكتروني" : "Email"}
                        className="hover:text-[#EA4335]"
                      >
                        <Icon icon="mdi:email-outline" width={22} height={22} />
                      </a>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </FadeUp>
  );
}

export default WhoWeAreSection;
