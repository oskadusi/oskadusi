import { worksConfig } from "../config";
import { useInView } from "../hooks/useInView";

export function Works() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });

  if (!worksConfig.title || worksConfig.projects.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      id="programs"
      className="relative py-24 lg:py-32 px-6 lg:px-12 bg-[#0c0c0c] border-t border-white/5"
    >
      <div
        className={`max-w-7xl mx-auto section-reveal ${inView ? "visible" : ""}`}
      >
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <div className="section-tag mb-4">Our Programs</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-semibold mb-4">
            {worksConfig.title}
          </h2>
          <p className="text-base lg:text-lg text-white/60">
            {worksConfig.subtitle}
          </p>
        </div>

        {/* Conventional 3-column responsive program grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {worksConfig.projects.map((project) => (
            <article
              key={project.id}
              className="group relative rounded-lg overflow-hidden bg-[#141414] border border-white/10 hover:border-highlight/50 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-highlight mb-1.5">
                    {project.category}
                  </span>
                  <h3 className="text-lg lg:text-xl text-white font-semibold leading-snug">
                    {project.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
