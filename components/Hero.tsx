"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="min-h-[90vh] flex items-center justify-center pt-20 pb-10">
      <div className="container-custom">
        <div className="relative w-full h-96">
                      <Image
                        src="/logo.png"
                        alt="FOSA Logo"
                        fill
                        className="object-contain"
                        unoptimized
                      />        </div>
      </div>
    </section>
  );
};
