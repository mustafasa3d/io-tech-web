import Link from "next/link";
import React from "react";
import { Icon } from "@iconify/react";
import { useTranslations } from "next-intl";

const Socials = ({ footer }: { footer?: boolean }) => {
  const t = useTranslations("navbarFooter");
  const socialIcons: { key: string; icon: string; value?: string }[] = [
    {
      key: "facebook",
      icon: "iconoir:facebook",
      value: "https://www.facebook.com/",
    },
    { key: "whatsapp", icon: "iconoir:whatsapp", value: "01111074122" },
  ];

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {socialIcons?.map((item, index) => {
          if (item.key === "whatsapp") {
            return (
              <Link
                key={item.key}
                href={`https://wa.me/${item.value}` || "#"}
                target="_blank"
                className={`${
                  footer
                    ? "text-white hover:bg-primary/90 hover:text-white hover:fill-[#415483]"
                    : "hover:fill-white"
                } w-[40px] h-[40px] rounded-full hover:bg-[#415483] fill-current text-[#415483]  transition-all duration-300 flex items-center justify-center`}
              >
                <Icon icon={item.icon} className="text-2xl" />
              </Link>
            );
          }

          return (
            <Link
              key={item.key}
              href={`${item.value}` || "#"}
              target="_blank"
              className={`${
                footer
                  ? "text-white hover:bg-primary/90 hover:text-white hover:fill-[#415483]"
                  : "hover:fill-white"
              } w-[40px] h-[40px] rounded-full hover:bg-[#415483] fill-current text-[#415483]  transition-all duration-300 flex items-center justify-center`}
            >
              <Icon icon={item.icon} className="text-2xl" />
            </Link>
          );
        })}
      </div>
    </>
  );
};

export default Socials;
