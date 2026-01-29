"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

export const Updates = () => {
  const { t } = useLanguage();

  return (
    <section id="updates" className="py-24 bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight uppercase">
            {t.updates.title}
          </h2>
          <div className="w-20 h-1 bg-[var(--fosa-blue)] mx-auto" />
          <p className="text-lg md:text-xl leading-relaxed text-gray-800 font-light">
            {t.updates.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
