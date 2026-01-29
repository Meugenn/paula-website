"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

export const WhomWeHelped = () => {
  const { t } = useLanguage();

  return (
    <section id="whom-we-helped" className="py-24">
      <div className="container-custom text-center">
        <h2 className="text-4xl font-bold mb-4">{t.whomWeHelped.title}</h2>
        <p className="text-lg text-gray-600">{t.whomWeHelped.description}</p>
      </div>
    </section>
  );
};
