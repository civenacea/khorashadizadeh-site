"use client";

import React from 'react';
import { motion } from 'framer-motion';

const BentoGrid = () => {
  const items = [
    { title: "طراحی سایت", desc: "طراحی تجربه‌ی کاربری مدرن", size: "col-span-2 row-span-2", color: "bg-blue-500/10" },
    { title: "سئو", desc: "بهینه‌سازی برای گوگل", size: "col-span-1 row-span-1", color: "bg-purple-500/10" },
    { title: "رابط کاربری", desc: "طراحی با Tailwind", size: "col-span-1 row-span-1", color: "bg-pink-500/10" },
    { title: "انیمیشن", desc: "حرکات نرم با Framer Motion", size: "col-span-2 row-span-1", color: "bg-orange-500/10" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto">
      {items.map((item, index) => (
        <motion.div
          key={index}
          whileHover={{ y: -5 }}
          className={`${item.size} ${item.color} backdrop-blur-md border border-white/10 p-6 rounded-3xl flex flex-col justify-end min-h-[200px] shadow-xl`}
        >
          <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
          <p className="text-gray-400 text-sm">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default BentoGrid;
