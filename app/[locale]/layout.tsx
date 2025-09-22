import { ToastContainer } from "react-toastify";
import MotionProvider from "@/components/MotionProvider";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import Providers from "@/providers/providers";
import { NextIntlClientProvider } from "next-intl";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import React from "react";
import { locales } from "../../navigation";

import "react-photo-view/dist/react-photo-view.css";

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string | any }>;
}) {
  const resolvedParams = await (params instanceof Promise
    ? params
    : Promise.resolve(params));
  const { locale: currentLocale } = resolvedParams;

  if (!locales.includes(currentLocale as any)) {
    notFound();
  }

  let messages;
  try {
    messages = (await import(`../../messages/${currentLocale}.json`)).default;
  } catch (error) {
    notFound();
  }

  return (
    <NextIntlClientProvider
      locale={currentLocale || "en"}
      messages={messages}
      timeZone="Asia/Dubai"
    >
      <MotionProvider>
        <ToastContainer position="bottom-right" />
        <Providers locale={currentLocale || "en"}>
          <div
            dir={currentLocale === "ar" ? "rtl" : "ltr"}
            lang={currentLocale}
            className="min-h-screen overflow-hidden"
          >
            <Navbar userName={"userName"} />
            {/* <WhatsApp locale={currentLocale}/> */}
            <div className="mt-10 md:mt-[140px] lg:mt-[100px] xl:mt-[120px]">
              {children}
            </div>
            <Footer locale={currentLocale || "ar"} />
          </div>
        </Providers>
      </MotionProvider>
    </NextIntlClientProvider>
  );
}
