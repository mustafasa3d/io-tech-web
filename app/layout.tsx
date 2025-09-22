import localFont from "next/font/local";

import "../src/globals.css";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { headers } from "next/headers";
import { routing } from "../routing";

const montserratArabic = localFont({
  src: "../public/assets/fonts/Montserrat-Arabic-Regular.ttf",
  display: "swap",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Get the current locale from headers
  const headersList = await headers();
  const currentLocale =
    headersList.get("x-next-intl-locale") || routing.defaultLocale;

  return (
    <html
      lang={currentLocale}
      dir={currentLocale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <head>
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
          rel="stylesheet"
        />
        <link sizes="200x200" rel="icon" href={"/assets/images/logo.png"} />
      </head>
      <body
        className={`min-h-screen ${montserratArabic.className}`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
