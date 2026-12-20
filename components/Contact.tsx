export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 max-w-3xl mx-auto">
      <div className="bg-white/[0.02] border border-white/10 p-8 md:p-12 rounded-[2.5rem] backdrop-blur-xl">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">ارتباط با من</h2>
        <form className="space-y-4">
          <input type="text" placeholder="نام شما" className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-blue-500" />
          <input type="email" placeholder="ایمیل شما" className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-blue-500" />
          <textarea rows={4} placeholder="پیام..." className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 resize-none" />
          <button type="submit" className="w-full py-4 rounded-2xl font-bold bg-blue-600 text-white hover:bg-blue-500 transition-all">ارسال پیام</button>
        </form>
      </div>
    </section>
  );
}
