/* eslint-disable @next/next/no-img-element */
import { dictionary } from "@/locales";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const BOOKING_URL = "https://calendar.app.google/SanatZsZWT7nCv6s5";

export default function Home({ initialLang, lang, onChangeLang }) {
  return (
    <>
      <Head>
        <title>
          Aram Martirosyan | Full Stack Developer for Fintech & Payments
        </title>
        <meta
          name="description"
          content="I am Aram Martirosyan, a full stack developer specializing in fintech and payments. I build checkout flows, payment widgets, Stripe integrations, and SDKs with React and Node.js. Open to contract work. Contact me today."
        />
      </Head>
      <div className="absolute top-10 right-10 md:top-4 md:right-4 flex gap-4 items-center">
        <div
          onClick={() => onChangeLang("en")}
          className="w-6 h-4 cursor-pointer shadow-md"
        >
          <img
            alt="english"
            className={`w-full h-full object-cover ${
              lang === "en" ? "border border-red-600" : ""
            }`}
            src="/images/flag-en.svg"
          />
        </div>
        <div
          onClick={() => onChangeLang("ru")}
          className="w-6 h-4 cursor-pointer shadow-md"
        >
          <img
            alt="russian"
            className={`w-full h-full object-cover ${
              lang === "ru" ? "border border-red-600" : ""
            }`}
            src="/images/flag-ru.svg"
          />
        </div>
      </div>
      <div className="flex flex-col items-center gap-14 p-16 md:p-10 min-h-full">
        {/* Top block: photo + intro (same layout as before) */}
        <div className="flex w-full max-w-5xl flex-row lg:flex-col items-center justify-center gap-16">
          <section className="flex flex-col justify-center items-center gap-6">
            <div className="relative overflow-hidden rounded-full min-w-[300px] shadow-md shadow-gray-600 min-h-[300px] sm:min-h-[220px] sm:min-w-[220px]">
              <Image
                src="/images/aram.jpg"
                className="h-auto scale-1 relative w-full object-center max-w-md max-h-80 object-cover"
                fill
                alt="Aram Martirosyan, full stack developer for fintech and payments"
                sizes="(max-width: 768px) 100vw,
                (max-width: 1200px) 50vw,
                33vw"
              />
            </div>
          </section>
          <section className="basis-1/2 flex flex-col gap-4 max-w-xl">
            <div className="flex flex-col gap-2 max-w-max">
              <span className="font-bold font-sans text-3xl tracking-wide">
                {dictionary[lang].name}
              </span>
              <hr className="w-full border-t-2" />
              <p className="text-lg font-medium">{dictionary[lang].role}</p>
              <p className="font-semibold">{dictionary[lang].aboutMe}</p>
            </div>
            <p className="text-base">{dictionary[lang].info}</p>

            <div className="flex flex-col gap-2">
              <p className="font-semibold">{dictionary[lang].contactMe}</p>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-max px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md"
              >
                {dictionary[lang].bookCall}
              </a>
              
              <p
                dangerouslySetInnerHTML={{
                  __html: dictionary[lang].contactHtml,
                }}
              ></p>
            </div>
            <div>
              <p className="font-semibold">Resume</p>
              <a
                href={`/aram_m_resume_${lang}.pdf`}
                download
                className="inline-block mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md"
              >
                {`aram_m_resume_${lang}.pdf`}
              </a>
            </div>
          </section>
        </div>

        {/* Bottom block: full-width cards */}
        <div className="flex w-full max-w-5xl flex-col gap-10">
          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold">
              {dictionary[lang].helpTitle}
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              {dictionary[lang].helpItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-gray-200 p-5 shadow-sm"
                >
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-base text-gray-700">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold">
              {dictionary[lang].workTitle}
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              {dictionary[lang].workItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-gray-200 p-5 shadow-sm"
                >
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-base text-gray-700">{item.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export const getServerSideProps = async (context) => {
  const lang = context.query.lang || "en";
  return {
    props: {
      initialLang: lang,
    },
  };
};
