import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Works } from "./sections/Works";
import { FAQ } from "./sections/FAQ";
import { Pricing } from "./sections/Pricing";
import { Footer } from "./sections/Footer";
import { siteConfig } from "./config";

// Temporarily disabled until blogging system is ready
// const BlogPage = lazy(() =>
//   import("./pages/BlogPage").then((m) => ({ default: m.BlogPage })),
// );
// const BlogPostPage = lazy(() =>
//   import("./pages/BlogPostPage").then((m) => ({ default: m.BlogPostPage })),
// );
const AdminPage = lazy(() =>
  import("./pages/AdminPage").then((m) => ({ default: m.AdminPage })),
);

function HomePage() {
  useEffect(() => {
    if (siteConfig.title) document.title = siteConfig.title;
    if (siteConfig.language)
      document.documentElement.lang = siteConfig.language;
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080808] text-white overflow-x-hidden">
      <Navigation />

      <main>
        <Hero />
        <About />
        <Works />
        <Pricing />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}

function PageLoader() {
  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#ea0000]/30 border-t-[#ea0000] rounded-full animate-spin" />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<Navigate to="/" replace />} />
          <Route path="/blog/*" element={<Navigate to="/" replace />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
