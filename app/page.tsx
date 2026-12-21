"use client";
// استفاده از مسیر نسبی برای اطمینان از کارکرد در همه جا
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Blog from '../components/Blog';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main className="relative bg-[#050505] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
      
      <Hero />
      <About />
      <Projects />
      <Blog />
      <Testimonials />
      <Contact />
      
      <footer className="py-10 text-center text-gray-600 text-sm border-t border-white/5">
        © {new Date().getFullYear()} Khorashadizadeh. All rights reserved.
      </footer>
    </main>
  );
}
