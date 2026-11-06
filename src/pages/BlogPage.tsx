import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, ArrowUpRight } from "lucide-react";
import { api } from "../lib/api";
import type { BlogPostSummary } from "../lib/api";
import { blogConfig } from "../config";

const CATEGORIES = ["All", "Events", "Programs", "Umum", "Announcement"];

const FALLBACK_POSTS: BlogPostSummary[] = blogConfig.posts.map((p) => ({
  id: p.id,
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  image: p.image,
  category: p.category,
  author: "OSKADUSI",
  published: true,
  published_at: p.date,
  created_at: p.date,
  read_time: parseInt(p.readTime, 10) || 3,
}));

export function BlogPage() {
  const [posts, setPosts] = useState<BlogPostSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<string>("All");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    let active = true;
    window.scrollTo(0, 0);

    api
      .getPosts(page, 9, category === "All" ? undefined : category)
      .then((result) => {
        if (!active) return;
        setPosts(result.data);
        setTotalPages(result.totalPages);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        const filtered =
          category === "All"
            ? FALLBACK_POSTS
            : FALLBACK_POSTS.filter((p) => p.category === category);
        setPosts(filtered);
        setTotalPages(1);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page, category]);

  const handleCategoryChange = (cat: string) => {
    if (cat === category && page === 1) return;
    setLoading(true);
    setCategory(cat);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === page) return;
    setLoading(true);
    setPage(clamped);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      {/* Header bar */}
      <div className="border-b border-white/10 sticky top-0 z-40 bg-[#080808]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
          <Link to="/">
            <img
              src="/LOGO_OSKADUSI.png"
              alt="OSKADUSI"
              className="h-8 w-auto object-contain"
            />
          </Link>
        </div>
      </div>

      {/* Hero area */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-10">
        <div className="section-tag mb-4">Blog & Berita</div>
        <h1 className="text-4xl lg:text-6xl font-semibold text-white mb-4 leading-tight">
          News & <span className="text-highlight">Updates</span>
        </h1>
        <p className="text-white/60 text-base lg:text-lg max-w-xl">
          Informasi terkini dari OSKADUSI — kegiatan, program, dan pengumuman
          resmi.
        </p>
      </div>

      {/* Category filter */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-10">
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 border ${
                category === cat
                  ? "bg-highlight border-highlight text-white"
                  : "border-white/15 text-white/60 hover:text-white hover:border-white/30 bg-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Content area */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-video rounded-lg bg-white/5 mb-4" />
                <div className="h-4 rounded bg-white/5 mb-2 w-2/3" />
                <div className="h-6 rounded bg-white/5 mb-2" />
                <div className="h-4 rounded bg-white/5 w-3/4" />
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-24 rounded-lg border border-white/10 bg-[#111111]">
            <p className="text-white/50 text-lg">
              Belum ada artikel di kategori ini.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group flex flex-col rounded-lg overflow-hidden bg-[#111111] border border-white/10 hover:border-highlight/40 transition-colors duration-300"
                >
                  {/* Image */}
                  <div className="aspect-video overflow-hidden relative bg-[#181818]">
                    {post.image ? (
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-white/15 text-4xl font-bold">
                          {post.category[0]}
                        </span>
                      </div>
                    )}
                    <div className="absolute top-3 left-3 px-3 py-1 rounded bg-highlight text-white text-xs font-semibold">
                      {post.category}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      {/* Meta */}
                      <div className="flex items-center gap-4 text-xs text-white/45 mb-3">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {post.read_time} min
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.published_at
                            ? new Date(post.published_at).toLocaleDateString(
                                "id-ID",
                                {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                },
                              )
                            : "—"}
                        </span>
                      </div>

                      {/* Title */}
                      <h2 className="text-lg font-semibold text-white mb-2 group-hover:text-highlight transition-colors duration-200 leading-snug">
                        {post.title}
                      </h2>

                      {/* Excerpt */}
                      <p className="text-white/60 text-sm leading-relaxed line-clamp-3 mb-4">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Read more */}
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-white/50 group-hover:text-highlight transition-colors duration-200">
                      Baca selengkapnya
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-16">
                <button
                  type="button"
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-md border border-white/15 text-white/60 hover:text-white hover:border-white/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm"
                >
                  ← Prev
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handlePageChange(i + 1)}
                    className={`w-10 h-10 rounded-md text-sm font-medium transition-colors ${
                      page === i + 1
                        ? "bg-highlight text-white"
                        : "border border-white/15 text-white/60 hover:text-white hover:border-white/30"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-md border border-white/15 text-white/60 hover:text-white hover:border-white/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
