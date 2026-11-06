import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, Calendar } from "lucide-react";
import { blogConfig } from "../config";
import { api } from "../lib/api";
import { useInView } from "../hooks/useInView";

interface DisplayPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  category: string;
}

export function Blog() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [posts, setPosts] = useState<DisplayPost[]>(blogConfig.posts);

  useEffect(() => {
    let active = true;
    api
      .getPosts(1, 2)
      .then((res) => {
        if (!active || res.data.length === 0) return;
        setPosts(
          res.data.map((p) => ({
            id: p.id,
            slug: p.slug,
            title: p.title,
            excerpt: p.excerpt,
            readTime: `${p.read_time} min`,
            date: p.published_at
              ? new Date(p.published_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : "—",
            image: p.image || "/blog-1.jpg",
            category: p.category,
          })),
        );
      })
      .catch(() => {
        // Fallback to static config posts when backend is offline
      });

    return () => {
      active = false;
    };
  }, []);

  if (!blogConfig.title || posts.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="relative py-24 lg:py-32 px-6 lg:px-12 bg-[#080808] border-t border-white/5"
    >
      <div
        className={`max-w-7xl mx-auto section-reveal ${inView ? "visible" : ""}`}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <div className="section-tag mb-4">News & Updates</div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-semibold mb-3">
              {blogConfig.title}
            </h2>
            <p className="text-base lg:text-lg text-white/60 max-w-xl">
              {blogConfig.subtitle}
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-highlight transition-colors duration-200 group self-start sm:self-auto"
          >
            {blogConfig.allPostsLabel}
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>
        </div>

        {/* Blog posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group block rounded-lg overflow-hidden bg-[#111111] border border-white/10 hover:border-highlight/40 transition-colors duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden bg-[#181818]">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute top-4 left-4 px-3 py-1 rounded bg-highlight text-xs font-semibold text-white">
                  {post.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-7">
                <div className="flex items-center gap-5 mb-3 text-xs text-white/45">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {blogConfig.readTimePrefix}
                    {post.readTime}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                </div>

                <h3 className="text-xl lg:text-2xl text-white font-semibold mb-2.5 group-hover:text-highlight transition-colors duration-200">
                  {post.title}
                </h3>

                <p className="text-sm lg:text-base text-white/60 leading-relaxed line-clamp-2 mb-4">
                  {post.excerpt}
                </p>

                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/50 group-hover:text-highlight transition-colors duration-200">
                  {blogConfig.readMoreLabel}
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
