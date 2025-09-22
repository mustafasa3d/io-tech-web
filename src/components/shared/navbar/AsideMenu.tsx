// @ts-nocheck

"use client";
import { useState } from "react";
import { Icon } from "@iconify/react";

import { useTranslations } from "next-intl";
import { NavbarMenueItem } from "@/types/shared";
import RadioGroup from "@/app/components/filter/components/RadioGroup";

import Image from "next/image";

import Language from "./Language";
import Customsearch from "../reusableComponents/CustomSearch";
import menu from "@/public/assets/menu.svg";
import Socials from "../Socials";
import Link from "next/link";

function AsideMenu({
  lang,
  iconColor,
  token,
  register,
  openSearch,
  open,
  setOpen,
  menuItems,
}: {
  lang: string;
  iconColor?: string;
  token?: string;
  open: boolean;
  openSearch: () => void;
  register?: any;
  setOpen: (open: boolean) => void;
  menuItems: Record<string, string>[];
}) {
  const t = useTranslations("navbarFooter");
  const [openServices, setOpenServices] = useState(false);
  const servicesLinks = [
    {
      label: "Legal Consultation Services",
      href: `/${lang}/services/legal-consultation-services`,
    },
    { label: ".......... and Defense in All Cases", href: `/${lang}#services` },
    {
      label: "Services for Companies and Institutions",
      href: `/${lang}#services`,
    },
    {
      label: "Establishing National and Foreign Companies",
      href: `/${lang}#services`,
    },
    { label: "Foreign Investment Services", href: `/${lang}#services` },
    { label: "Banks and Financial Institutions", href: `/${lang}#services` },
    { label: "Arbitration", href: `/${lang}#services` },
    { label: "Commercial Agencies", href: `/${lang}#services` },
    { label: "Contracts", href: `/${lang}#services` },
    { label: "Corporate Governance Services", href: `/${lang}#services` },
    { label: "Intellectual Property", href: `/${lang}#services` },
    { label: "Supporting Vision 2030", href: `/${lang}#services` },
    { label: "Notarization", href: `/${lang}#services` },
    { label: "Companies Liquidation", href: `/${lang}#services` },
    {
      label: "Corporate Restructuring and Reorganization",
      href: `/${lang}#services`,
    },
    { label: "Estates", href: `/${lang}#services` },
  ];

  return (
    <>
      <div
        className=" cursor-pointer lg:hidden "
        onClick={() => setOpen(!open)}
      >
        <Image
          className="min-w-[25px] min-h-[25px]"
          src={iconColor === "black" ? menu : menu}
          width={25}
          height={25}
          alt="currency"
        />
      </div>
      {/* aside*/}
      <div
        className={`  [&_*]:text-[#415483] fixed top-0 ${
          lang == "ar"
            ? "right-0 rounded-tl-3xl rounded-bl-3xl"
            : "left-0 rounded-tr-3xl rounded-br-3xl"
        }  w-[70%] sm:w-[calc(100%-100px)] md:w-[calc(100%-150px)] max-w-[350px] min-w-[250px] h-svh bg-white backdrop-blur-sm z-[100] flex justify-center items-start duration-500 ${
          open
            ? "translate-x-0"
            : lang == "ar"
              ? "translate-x-full"
              : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-1  items-start w-full px-4 sm:px-6 md:px-8 text-base sm:text-lg md:text-xl font-medium">
          <div
            className="mt-8 sm:mt-10 md:mt-12 mb-5 flex gap-2 items-center justify-start w-full cursor-pointer"
            onClick={() => setOpen(false)}
          >
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24px"
                height="24px"
                viewBox="0 0 32 32"
              >
                <path
                  fill="#415483"
                  d="M16 2C8.2 2 2 8.2 2 16s6.2 14 14 14s14-6.2 14-14S23.8 2 16 2m0 26C9.4 28 4 22.6 4 16S9.4 4 16 4s12 5.4 12 12s-5.4 12-12 12"
                />
                <path
                  fill="#415483"
                  d="M21.4 23L16 17.6L10.6 23L9 21.4l5.4-5.4L9 10.6L10.6 9l5.4 5.4L21.4 9l1.6 1.6l-5.4 5.4l5.4 5.4z"
                />
              </svg>
            </span>{" "}
            {/* close */}
          </div>{" "}
          <ul className="flex flex-col gap-3 items-start pb-4 sm:pb-6 w-full">
            {menuItems?.map((item, i) => {
              const baseItemClasses = `${lang === "ar" ? "translate-x-[100%]" : "translate-x-[-100%]"} ${open ? "!translate-x-0" : ""} text-sm sm:text-base md:text-lg transition-transform duration-500`;
              const durationStyle = {
                transitionDuration: `${300 * (i + 1)}ms`,
              } as React.CSSProperties;

              if (item.path === "#services") {
                return (
                  <li
                    key={item?.value}
                    className={baseItemClasses}
                    style={durationStyle}
                  >
                    <button
                      type="button"
                      className="w-full flex items-center justify-between py-1.5"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenServices((prev) => !prev);
                      }}
                    >
                      <span>{item.value}</span>
                      <svg
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${openServices ? "rotate-180" : ""}`}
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
                    </button>
                    <div
                      className={`${openServices ? "max-h-96 mt-1.5" : "max-h-0"} overflow-hidden transition-[max-height] duration-300 ease-in-out w-full`}
                    >
                      <ul className="ltr:pl-4 rtl:pr-4 flex flex-col gap-1.5 text-sm">
                        {servicesLinks.map((s, idx) => (
                          <Link
                            key={idx}
                            href={s.href}
                            className="block py-1.5 hover:text-primary"
                            onClick={() => setOpen(false)}
                          >
                            {s.label}
                          </Link>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              }

              return (
                <li
                  key={item?.value}
                  className={baseItemClasses}
                  style={durationStyle}
                  onClick={() => setOpen(false)}
                >
                  {item.path?.includes("#") ? (
                    <Link
                      href={{
                        pathname: "/",
                        query: { scrollTo: item.path.replace("#", "") },
                      }}
                    >
                      {item.value}
                    </Link>
                  ) : (
                    <Link
                      href={`${lang}/${item.path}`}
                      className="text-white"
                      onClick={() => setOpen(false)}
                    >
                      {item.value}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="flex items-center justify-between w-full mb-3">
            <div
              className="w-[40px] h-[40px] bg-white rounded-full 
                                flex items-center justify-center"
              onClick={() => {
                openSearch();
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
          </div>
        </div>
      </div>
      {open && (
        <div
          className={`fixed top-0 left-0 right-0 bottom-0 bg-[#00000000]/20 z-10 duration-500`}
          onClick={() => setOpen(false)}
        ></div>
      )}
    </>
  );
}

export default AsideMenu;
