import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, User } from "lucide-react";
import { api } from "../lib/api";
import type { BlogPost } from "../lib/api";
import { blogConfig } from "../config";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatInline(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>");
}

// Safe, conventional line-based markdown renderer
function renderMarkdown(content: string): string {
  const lines = content.split(/\r?\n/);
  const html: string[] = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      closeList();
      continue;
    }

    if (line === "---") {
      closeList();
      html.push("<hr />");
    } else if (line.startsWith("### ")) {
      closeList();
      html.push(`<h3>${formatInline(line.slice(4))}</h3>`);
    } else if (line.startsWith("## ")) {
      closeList();
      html.push(`<h2>${formatInline(line.slice(3))}</h2>`);
    } else if (line.startsWith("# ")) {
      closeList();
      html.push(`<h1>${formatInline(line.slice(2))}</h1>`);
    } else if (line.startsWith("- ")) {
      if (!inList) {
        html.push("<ul>");
        inList = true;
      }
      html.push(`<li>${formatInline(line.slice(2))}</li>`);
    } else {
      closeList();
      html.push(`<p>${formatInline(line)}</p>`);
    }
  }

  closeList();
  return html.join("\n");
}

function getFallbackPost(slug: string): BlogPost | null {
  const found = blogConfig.posts.find((p) => p.slug === slug);
  if (!found) return null;
  return {
    id: found.id,
    slug: found.slug,
    title: found.title,
    excerpt: found.excerpt,
    content: `# ${found.title}\n\n${found.excerpt}`,
    image: found.image,
    category: found.category,
    author: "OSKADUSI",
    published: true,
    published_at: found.date,
    created_at: found.date,
    read_time: parseInt(found.readTime, 10) || 3,
  };
}

interface PostState {
  slug: string;
  post: BlogPost | null;
  error: string | null;
}

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [state, setState] = useState<PostState | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!slug) return;
    let active = true;

    api
      .getPost(slug)
      .then((p) => {
        if (!active) return;
        setState({ slug, post: p, error: null });
      })
      .catch((err) => {
        if (!active) return;
        const fallback = getFallbackPost(slug);
        if (fallback) {
          setState({ slug, post: fallback, error: null });
        } else {
          setState({ slug, post: null, error: err.message });
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const loading = Boolean(slug && state?.slug !== slug);
  const post = state && state.slug === slug ? state.post : null;
  const error = state && state.slug === slug ? state.error : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-highlight/30 border-t-highlight rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-[#080808] text-white flex flex-col items-center justify-center gap-6">
        <p className="text-white/50 text-lg">Artikel tidak ditemukan</p>
        <button
          type="button"
          onClick={() => navigate("/blog")}
          className="text-sm text-highlight hover:underline"
        >
          ← Kembali ke Blog
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      {/* Top bar */}
      <div className="border-b border-white/10 sticky top-0 z-40 bg-[#080808]/95 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link
            to="/blog"
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Semua Artikel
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

      {/* Article */}
      <article className="max-w-3xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        {/* Category */}
        <div className="mb-4">
          <span className="inline-block px-3 py-1 rounded bg-highlight text-white text-xs font-semibold tracking-wider uppercase">
            {post.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl lg:text-5xl font-semibold text-white leading-tight mb-6">
          {post.title}
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-white/45 pb-8 mb-8 border-b border-white/10">
          <span className="flex items-center gap-2">
            <User className="w-4 h-4" />
            {post.author}
          </span>
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {post.published_at
              ? new Date(post.published_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })
              : "—"}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            {post.read_time} menit membaca
          </span>
        </div>

        {/* Hero image */}
        {post.image && (
          <div className="w-full aspect-video rounded-lg overflow-hidden mb-10 border border-white/10 bg-[#141414]">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-lg text-white/70 leading-relaxed mb-8 border-l-2 border-highlight pl-4">
            {post.excerpt}
          </p>
        )}

        {/* Content */}
        <div
          className="prose-dark"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
        />

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-white/10 flex items-center justify-between">
          <Link
            to="/blog"
            className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Semua Artikel
          </Link>
          <Link
            to="/"
            className="text-sm text-white/60 hover:text-white transition-colors duration-200"
          >
            Beranda →
          </Link>
        </div>
      </article>
    </div>
  );
}
