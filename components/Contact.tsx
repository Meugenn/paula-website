"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

export const Contact = () => {
  const { t } = useLanguage();
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      // Reset after 3 seconds
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[var(--fosa-blue)] text-white">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">
              {t.contact.title}
            </h2>

          </div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6 bg-white p-8 md:p-12 text-black shadow-2xl"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-bold uppercase mb-2">
                {t.contact.name}
              </label>
              <input
                type="text"
                id="name"
                required
                className="w-full bg-gray-50 border-b-2 border-gray-200 p-3 focus:outline-none focus:border-[var(--fosa-blue)] transition-colors"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-bold uppercase mb-2">
                {t.contact.email}
              </label>
              <input
                type="email"
                id="email"
                required
                className="w-full bg-gray-50 border-b-2 border-gray-200 p-3 focus:outline-none focus:border-[var(--fosa-blue)] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-bold uppercase mb-2">
                {t.contact.message}
              </label>
              <textarea
                id="message"
                rows={4}
                required
                className="w-full bg-gray-50 border-b-2 border-gray-200 p-3 focus:outline-none focus:border-[var(--fosa-blue)] transition-colors resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={status !== "idle"}
              className="w-full bg-black text-white font-bold uppercase py-4 hover:bg-gray-800 transition-colors disabled:opacity-50"
            >
              {status === "submitting" 
                ? t.contact.sending 
                : status === "success" 
                  ? t.contact.success 
                  : t.contact.submit
              }
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
