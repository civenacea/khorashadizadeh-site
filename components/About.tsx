"use client";
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-[#080808]/50">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="aspect-square rounded-[2.5rem] bg-gradient-to-b from-gray-800 to-gray-900 border border-white/10 flex items-center justify-center text-gray-500">
          [ عکس شما ]
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white mb-6">درباره من</h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            من عاشق تبدیل ایده‌ها به کدهای تمیز، سریع و بهینه هستم. هدف من ساخت محصولاتی است که هم از نظر ظاهری چشم‌نواز باشند و هم از نظر فنی بی‌نقص.
          </p>
        </div>
      </div>
    </section>
  );
}
