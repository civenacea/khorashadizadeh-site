"use client";
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center px-4 z-10">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-28 h-28 rounded-full bg-gradient-to-tr from-blue-600 to-purple-500 mb-8 shadow-2xl shadow-blue-500/20 border border-white/10"
      />
      <motion.h1 
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter"
      >
        خُـرشادزاده
      </motion.h1>
      <motion.p 
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-gray-400 text-lg md:text-2xl font-light max-w-2xl leading-relaxed"
      >
        توسعه‌دهنده و متخصص خلق تجربه‌های دیجیتال مدرن.
      </motion.p>
    </section>
  );
}
