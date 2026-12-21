import Hero from '@/components/Hero';
import BentoGrid from '@/components/BentoGrid'; // مطمئن شو این فایل هم در src/components هست

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between overflow-x-hidden">
      <Hero />
      <section className="w-full max-w-7xl px-4 py-20">
        <BentoGrid />
      </section>
    </main>
  );
}
