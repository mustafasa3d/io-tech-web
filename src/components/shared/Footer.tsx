"use client";

import apiServiceCall from "@/lib/apiServiceCall";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";
import { AOSWrapper } from "../motion";
import Container from "./container";
import Socials from "./Socials";

const Footer = ({ locale }: { locale: string }) => {
  const t = useTranslations("navbarFooter");

  const menuItems: any[] = [
    { value: t("home"), path: "#" },
    { value: t("ourPartners"), path: "#" },
    { value: t("aboutUs"), path: "#" },
    { value: t("contact_us"), path: "#" },
    { value: t("services"), path: "#" },
  ];

  // return <div className="text-center bg-primary py-5 text-white">footer</div>;

  return (
    <>
      <AOSWrapper
        as="footer"
        className="bg-primary bg-cover bg-no-repeat w-screen mt-[20px] md:mt-[30px]"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        {/* <footer className="bg-white/[0.03] border-t border-white/20 pt-[32px] pb-8 text-white"> */}
        <Container className="flex flex-col justify-center items-center gap-[40px] w-full text-white">
          {/* top separator */}
          <div className="w-full" />

          {/* subscribe + contacts row */}
          <div className="w-full flex flex-col md:flex-row items-center justify-end gap-6 pt-6">
            {/* subscribe */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="w-full max-w-sm"
            >
              <div className="flex items-center gap-2 bg-white rounded-full px-3 py-1.5">
                <input
                  type="email"
                  placeholder="Email"
                  className="flex-1 bg-transparent px-3 py-2 text-secondary placeholder:text-secondary/70 outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white rounded-full"
                >
                  Subscribe
                </button>
              </div>
            </form>

            {/* contacts + socials */}
            <div className="flex items-center gap-4">
              <span className="text-white/80">{t("contactUs")}</span>
              <Socials footer />
            </div>
          </div>

          {/* bottom separator */}
          <div className="w-full border-t border-white/20 mt-6" />

          {/* links + copyright */}
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 pt-6 pb-8 text-white/80">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {menuItems?.map((item: any, idx: number) => (
                <Link
                  key={`${item.path}-${idx}`}
                  href={item.path}
                  className="hover:text-white transition-colors"
                >
                  {item.value}
                </Link>
              ))}
            </div>

            <div className="text-sm whitespace-nowrap">
              &copy; {new Date().getFullYear()} . All rights reserved.
            </div>
          </div>
        </Container>
      </AOSWrapper>
    </>
  );
};

export default Footer;
