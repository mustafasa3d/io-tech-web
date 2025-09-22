import React from "react";

import { getTranslations } from "next-intl/server";
import Link from "next/link";
import HeaderSection from "../../../../src/components/home/HeaderSection";
import Container from "../../../../src/components/shared/container";

interface LayoutProps {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Page({ params, searchParams }: LayoutProps) {
  const { locale, slug } = await params;
  // example of using getTranslations
  // const t = await getTranslations("anyKey in messages");
  const sp = await searchParams;
  const tabParam = sp?.tab;
  const tab = Array.isArray(tabParam) ? tabParam[0] : tabParam;
  const activeTab = tab === "team" ? "team" : "services";

  const fakeDataHeroSection = [
    {
      id: 1,
      name: "kims",
      image: "https://brands.almasader.net/storage/92/كيمس.png",
    },
    {
      id: 2,
      name: "kims2",
      image: "https://brands.almasader.net/storage/92/كيمس.png",
    },
  ];

  return (
    <div className="mt-[78px] md:mt-[-62px] lg:mt-[-37px]">
      <HeaderSection locale={locale} data={fakeDataHeroSection} />
      <Container>
        <div className="grid grid-cols-12 gap-8 py-10">
          {/* Left vertical tabs */}
          <aside className="col-span-12 md:col-span-3">
            <div className="bg-gray-50 rounded-xl p-6">
              <nav className="flex md:flex-col gap-3">
                <Link
                  href={`/${locale}/services/${slug}?tab=services`}
                  className={`px-4 py-2 rounded-lg font-medium transition border ${
                    activeTab === "services"
                      ? "bg-white text-[#4F3B2B]"
                      : "text-[#4F3B2B] hover:bg-white/60"
                  }`}
                  scroll={false}
                >
                  Services
                </Link>
                <Link
                  href={`/${locale}/services/${slug}?tab=team`}
                  className={`px-4 py-2 rounded-lg font-medium transition border ${
                    activeTab === "team"
                      ? "bg-white text-[#4F3B2B]"
                      : "text-[#4F3B2B] hover:bg-white/60"
                  }`}
                  scroll={false}
                >
                  Team
                </Link>
              </nav>
            </div>
          </aside>

          {/* Right content */}
          <main className="col-span-12 md:col-span-9">
            {activeTab === "services" ? (
              <section id="services">
                <h1 className="text-3xl md:text-4xl font-semibold text-[#4F3B2B]">
                  Legal Consultation Services
                </h1>
                <p className="mt-4 text-gray-600 leading-7">
                  Law Firm is one of the leading legal offices that offer
                  exceptional advisory services for both individuals and
                  companies. Our mission is to provide comprehensive and
                  specialized legal support to meet our clients' needs and offer
                  the best legal solutions in various cases and legal fields, we
                  provide our legal consultations services as a follow:
                </p>

                <div className="mt-8 space-y-10">
                  {/* General Legal Consultations */}
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-[#4F3B2B]">
                      General Legal Consultations
                    </h3>
                    <div className="mt-3 flex items-start gap-3">
                      <span className="mt-2 inline-block w-2 h-2 rounded-sm bg-[#4F3B2B]"></span>
                      <p className="text-gray-700 leading-7">
                        At Law Firm, we provide comprehensive legal
                        consultations covering all legal aspects that our
                        clients may encounter in their daily lives or business
                        activities. Our goal is to offer accurate legal advice
                        based on a deep understanding of local and international
                        laws.
                      </p>
                    </div>
                  </div>

                  {/* Corporate Legal Consultations */}
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-[#4F3B2B]">
                      Corporate Legal Consultations
                    </h3>
                    <div className="mt-3 flex items-start gap-3">
                      <span className="mt-2 inline-block w-2 h-2 rounded-sm bg-[#4F3B2B]"></span>
                      <div>
                        <p className="text-gray-700 leading-7">
                          We at the Law Firm understand the importance of legal
                          consultations for companies in building and enhancing
                          their businesses.
                        </p>
                        <p className="text-gray-700 mt-4">
                          Our advisory services about:
                        </p>
                        <ul className="mt-3 space-y-2 ps-4 border-s-2 border-gray-200">
                          <li className="text-gray-700">
                            - Establishing and registering companies.
                          </li>
                          <li className="text-gray-700">
                            - All kinds of contracts and agreements.
                          </li>
                          <li className="text-gray-700">
                            - Commercial disputes.
                          </li>
                          <li className="text-gray-700">
                            - Compliance with local and international laws and
                            regulations.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Individual Legal Consultations */}
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-[#4F3B2B]">
                      Individual Legal Consultations
                    </h3>
                    <div className="mt-3 flex items-start gap-3">
                      <span className="mt-2 inline-block w-2 h-2 rounded-sm bg-[#4F3B2B]"></span>
                      <div>
                        <p className="text-gray-700 leading-7">
                          Law Firm offers customized advisory services for
                          individuals, including:
                        </p>
                        <ul className="mt-3 space-y-2 ps-4 border-s-2 border-gray-200">
                          <li className="text-gray-700">
                            - Family issues such as divorce, alimony, and
                            custody.
                          </li>
                          <li className="text-gray-700">
                            - Real estate matters like buying, selling, and
                            renting properties.
                          </li>
                          <li className="text-gray-700">
                            - Employment issues such as hiring and wrongful
                            termination.
                          </li>
                          <li className="text-gray-700">
                            - Criminal cases and defending personal rights.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 leading-7">
                    At Law Firm, we aim to provide the best legal services to
                    ensure your rights and offer effective legal solutions.
                    Contact us today to receive professional and comprehensive
                    legal consultation.
                  </p>
                </div>
              </section>
            ) : (
              <section id="team" aria-label="Team terms list" className="mt-2">
                <div className="divide-y divide-gray-200">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="py-6">
                      <h3 className="text-[#4F3B2B] font-medium">
                        Law Firm is one of the leading legal offices
                      </h3>
                      <Link
                        href={`/${locale}/services/${slug}?tab=team&item=${i}`}
                        className="inline-block mt-3 underline text-[#4F3B2B]"
                      >
                        Read more
                      </Link>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </main>
        </div>
      </Container>
    </div>
  );
}
