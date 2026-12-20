export default function Blog() {
  const posts = [
    { title: "چگونه تجربه کاربری را بهبود بخشیم؟", date: "۲۰ آذر" },
    { title: "آینده توسعه وب مدرن", date: "۱۵ آذر" },
  ];

  return (
    <section className="py-32 px-6 bg-[#080808]/50 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-12">مقالات و یادداشت‌ها</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((post, i) => (
          <div key={i} className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-all cursor-pointer">
            <span className="text-xs text-gray-500 mb-2 block">{post.date}</span>
            <h3 className="text-lg font-bold text-white">{post.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
