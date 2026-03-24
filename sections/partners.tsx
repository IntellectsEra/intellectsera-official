"use client";

import React from "react";
import { Container } from "../components/container";
import { motion } from "framer-motion";
import Image from "next/image";

import Partner1 from "../public/assets/partner/p-1.webp";
import Partner2 from "../public/assets/partner/p-2.webp";
import Partner3 from "../public/assets/partner/p-3.png";

import P1 from "../public/assets/partner/1.png";
import P2 from "../public/assets/partner/2.png";
import P3 from "../public/assets/partner/3.png";
import P4 from "../public/assets/partner/4.png";
import P5 from "../public/assets/partner/5.jpeg";
import P6 from "../public/assets/partner/6.jpeg";
import P7 from "../public/assets/partner/7.jpeg";

export default function Partners() {
  return (
    <div className="relative isolate -z-10 my-20 sm:my-48">
      <div className="absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center overflow-hidden [mask-image:radial-gradient(50%_45%_at_50%_55%,white,transparent)]">
        <svg
          aria-hidden="true"
          className="h-[40rem] w-[80rem] flex-none stroke-gray-200"
        >
          <defs>
            <pattern
              x="50%"
              y="50%"
              id="pattern-grid"
              width={200}
              height={200}
              patternUnits="userSpaceOnUse"
              patternTransform="translate(-100 0)"
            >
              <path d="M.5 200V.5H200" fill="none" />
            </pattern>
          </defs>
          <svg x="50%" y="50%" className="overflow-visible fill-gray-50">
            <path
              d="M-300 0h201v201h-201Z M300 200h201v201h-201Z"
              strokeWidth={0}
            />
          </svg>
          <rect
            fill="url(#pattern-grid)"
            width="100%"
            height="100%"
            strokeWidth={0}
          />
        </svg>
      </div>

      {/* Content */}
      <Container>
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center text-lg/8 font-semibold text-gray-900"
        >
          The Choice of Creators, Builders, and Trailblazers
        </motion.h2>

        <div className="mx-auto mt-10 grid max-w-lg grid-cols-2 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-4">
          {[
            <Image
              key="p1"
              alt="Transistor"
              src={P4}
              width={180}
              height={60}
              className="col-span-2 max-h-16 w-full object-contain lg:col-span-1 filter grayscale"
            />,
            <Image
              key="p1"
              alt="Transistor"
              src={P5}
              width={180}
              height={60}
              className="col-span-2 max-h-16 w-full object-contain lg:col-span-1 filter grayscale"
            />,
            <Image
              key="p1"
              alt="Transistor"
              src={P6}
              width={180}
              height={60}
              className="col-span-2 max-h-16 w-full object-contain lg:col-span-1 filter grayscale"
            />,
            <Image
              key="p1"
              alt="Transistor"
              src={P7}
              width={180}
              height={60}
              className="col-span-2 max-h-16 w-full object-contain lg:col-span-1 filter grayscale"
            />,
            <Image
              key="p1"
              alt="Transistor"
              src={P1}
              width={180}
              height={60}
              className="col-span-2 max-h-20 w-full object-contain lg:col-span-1 filter grayscale"
            />,
            <Image
              key="p1"
              alt="Transistor"
              src={P2}
              width={180}
              height={60}
              className="col-span-2 max-h-20 w-full object-contain lg:col-span-1 filter grayscale"
            />,
            <Image
              key="p1"
              alt="Transistor"
              src={P3}
              width={180}
              height={60}
              className="col-span-2 max-h-20 w-full object-contain lg:col-span-1 filter grayscale"
            />,
            <div key="p3" className="col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2">
                <Image
                  alt="Reform"
                  src={Partner2}
                  width={158}
                  height={48}
                  className="h-auto max-w-16 object-contain filter grayscale"
                />
                <h1 className="text-base md:text-2xl font-bold text-gray-950">
                  GK Exporters
                </h1>
              </div>
            </div>,
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}
