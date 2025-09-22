import Image from "next/image";
import Link from "next/link";
import React from "react";
import AsideMenu from "./AsideMenu";
import Language from "./Language";

interface MobileNavbarProps {
  lang: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  setOpenSearch: (open: boolean) => void;
  menuItems: any[];
  t: (key: string) => string;
}

const MobileNavbar = ({
  lang,
  open,
  setOpen,
  setOpenSearch,
  menuItems,
  t,
}: MobileNavbarProps) => {
  return (
    <nav className="lg:hidden flex flex-col gap-3 justify-start items-center w-full mt-[13px] mb-[10px] lg:mx-auto">
      <div className="flex justify-between items-center w-full">
        <div className="login flex items-center justify-between gap-[7px] w-full rtl:ml-5 ltr:mr-5">
          <Link href={`/${lang}`} className="">
            <Image
              src="/assets/images/logo.png"
              alt="logo"
              width={124}
              height={124}
              className="w-[60px] h-[40px]"
            />
          </Link>{" "}
          <Language />
        </div>
        <AsideMenu
          iconColor={"black"}
          lang={lang}
          open={open}
          openSearch={() => setOpenSearch(true)}
          setOpen={setOpen}
          menuItems={menuItems}
        />
      </div>
    </nav>
  );
};

export default MobileNavbar;
