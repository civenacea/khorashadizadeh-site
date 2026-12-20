"use client";
import { motion } from 'framer-motion';

const projects = [
  { id: 1, title: "پروژه هوشمند", category: "Web App", size: "md:col-span-2 md:row-span-2" },
  { id: 2, title: "طراحی UI", category: "Design", size: "md:col-span-1 md:row-span-1" },
  { id: 3, title: "سیستم مدیریت", category: "SaaS", size: "md:col-span-1 md:row-span-1" },
  { id: 4, title: "اپلیکیشن موبایل", category: "Mobile", size: "md:col-span-2 md:row-span-1" },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-12">آثار و نمونه کارها</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[220px]">
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`${p.size} group relative overflow-hidden rounded-[2rem] border border-white/5 bg-white/[0.02] backdrop-blur-md p-8 flex flex-col justify-end hover:border-blue-500/50 transition-all`}
          >
            <span className="text-blue-400 text-xs font-mono mb-2">{p.category}</span>
            <h3 className="text-xl font-bold text-white">{p.title}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
