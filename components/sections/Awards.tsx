"use client";

import { motion } from "framer-motion";

export default function Awards() {
  return (
    <section id="awards" className="py-24 relative bg-white border-y border-slate-100">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-[0.2em] text-skeRed uppercase mb-3"
          >
            Our Proudest Moments
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-gray-900 mb-6"
          >
            Awards & Recognition
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto text-lg font-medium"
          >
            Our commitment to excellence has been recognized across the industry.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-slate-50 p-4 md:p-8 rounded-3xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-2xl hover:border-skeRed/20 transition-all duration-300"
        >
          <img 
            src="/images/award.jpeg" 
            alt="Awards and Recognition" 
            className="w-full h-auto max-h-[75vh] object-contain rounded-2xl transform transition-transform duration-700 hover:scale-105"
          />
        </motion.div>
      </div>
    </section>
  );
}
