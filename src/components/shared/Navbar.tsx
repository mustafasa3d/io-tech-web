"use client";

// import { useTranslations } from "next-intl";

import Image from "next/image";

import { usePathname } from "next/navigation";
import { useState } from "react";

import useCurrentLang from "@/hooks/useCurrentLang";
import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";
import { toast } from "react-toastify";
import Container from "./container";
import Language from "./navbar/Language";
import MobileNavbar from "./navbar/MobileNavbar";
import SearchModal from "./SearchModal";

const Navbar = () => {
  const { lang } = useCurrentLang();
  // const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openMobile, setOpenMobile] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const t = useTranslations("navbarFooter");

  const menuItems: any[] = [
    { value: t("home"), path: "#home" },
    { value: t("aboutUs"), path: "#whoWeAre" },
    { value: t("services"), path: "#services" },
    { value: t("blog"), path: "#" },
    { value: t("ourTeam"), path: "#" },
    { value: t("contact_us"), path: "#" },
  ];

  const pathname = usePathname();

  // Function to check if a menu item is active
  const isActiveMenuItem = (itemPath: string) => {
    // Remove language prefix from pathname
    const cleanPathname = pathname.replace(/^\/(en|ar)/, "") || "/";

    // Handle hash-based navigation
    if (itemPath.startsWith("#")) {
      // Check if we're on the home page and the hash matches
      if (cleanPathname === "/") {
        // Check if the current URL hash matches the item path
        if (typeof window !== "undefined") {
          return window.location.hash === itemPath;
        }
      }
      return false;
    }

    // Exact match for home page
    if (itemPath === "/" && cleanPathname === "/") {
      // Only show home as active if there's no hash in the URL
      if (typeof window !== "undefined") {
        return !window.location.hash;
      }
      return true;
    }

    // For other pages, check if the current path starts with the item path
    if (itemPath !== "/" && cleanPathname.startsWith(itemPath)) {
      return true;
    }

    return false;
  };

  return (
    <>
      <div
        className={
          "bg-primary fixed w-full z-[99] text-white text-[12px] shadow-[0px_0px_60px_#00000029]"
        }
      >
        <Container className="!py-0  flex  justify-center items-center  relative w-full">
          {/* desktop menu */}
          <nav className="w-full hidden lg:flex flex-col items-center gap-[40px] lg:mx-auto ">
            <div className="topItems flex justify-between items-center w-full">
              <Link
                href={`/${lang}`}
                className="socials hidden lg:block pb-5 pt-3"
              >
                <Image
                  src="/assets/images/logo.png"
                  alt="logo"
                  width={200}
                  height={71}
                  className="w-[100px] h-[71px]"
                />
                {/* <Socials /> */}
              </Link>

              <div className="main-menu hidden lg:flex flex-1 items-center justify-center gap-10 text-[14px] text-white">
                {menuItems.map((item, idx) => {
                  if (item.path === "#services") {
                    {
                      /* Services with dropdown */
                    }
                    return (
                      <div className="group" key={idx}>
                        <Link
                          href={`/${lang}#services`}
                          className={`py-5 ${isActiveMenuItem("#services") ? "font-semibold opacity-100" : "opacity-90"} flex items-center gap-1 transition hover:opacity-80`}
                        >
                          <span>Services</span>
                          <svg
                            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </Link>
                        {/* Dropdown */}
                        <div className="absolute left-0 right-0 top-[80px] z-[100] hidden group-hover:block bg-primary text-white/90">
                          <div className="container mx-auto px-4 md:px-5 xl:px-24 2xl:px-[139px] py-6">
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-3">
                              <Link
                                href={`/${lang}/services/legal-consultation-services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Legal Consultation Services
                              </Link>
                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                .......... and Defense in All Cases
                              </Link>
                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Services for Companies and Institutions
                              </Link>
                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Establishing National and Foreign Companies
                              </Link>

                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Foreign Investment Services
                              </Link>
                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Banks and Financial Institutions
                              </Link>
                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Arbitration
                              </Link>
                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Commercial Agencies
                              </Link>

                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Contracts
                              </Link>
                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Corporate Governance Services
                              </Link>
                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Intellectual Property
                              </Link>
                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Supporting Vision 2030
                              </Link>

                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Notarization
                              </Link>
                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Companies Liquidation
                              </Link>
                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Corporate Restructuring and Reorganization
                              </Link>
                              <Link
                                href={`/${lang}#services`}
                                className="block py-1.5 text-sm hover:text-white"
                              >
                                Estates
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={idx}
                      href={`/${lang}/${item.path}`}
                      className={`py-5 ${isActiveMenuItem(item.path) ? "font-semibold opacity-100" : "opacity-90"} transition hover:opacity-80`}
                    >
                      {item.value}
                    </Link>
                  );
                })}

                {/* Our Team */}
                {/* <Link
                  href={`/${lang}#team`}
                  className={`py-5 ${isActiveMenuItem("#team") ? "font-semibold opacity-100" : "opacity-90"} transition hover:opacity-80`}
                >
                  Our Team
                </Link> */}
              </div>

              <div
                className="w-[40px] h-[40px] ltr:mr-3 rtl:ml-3 rounded-full 
                                              flex items-center justify-center"
                onClick={() => {
                  setOpenSearch(true);
                  setOpen(false);
                }}
              >
                <Image
                  src="/assets/images/search.svg"
                  alt="logo"
                  width={24}
                  height={24}
                  className="w-[24px] h-[24px]"
                />
              </div>

              <div className="flex items-center gap-[18px]">
                <div className="logo flex justify-between items-center gap-[80px]">
                  <div className="login flex  items-center justify-center gap-5">
                    <Language />
                    <button className="border border-white px-2 py-2 rounded-md text-white">
                      Book Appointment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {/* mobile menu */}
          <MobileNavbar
            lang={lang}
            open={open}
            setOpen={setOpen}
            openMobile={openMobile}
            setOpenMobile={setOpenMobile}
            setOpenSearch={setOpenSearch}
            menuItems={menuItems}
            t={t}
          />
          {openSearch && (
            <SearchModal lang={lang} onClose={() => setOpenSearch(false)} />
          )}
        </Container>
      </div>
    </>
  );
};

export default Navbar;
