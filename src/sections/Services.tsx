import { servicesConfig } from "../config";
import { useInView } from "../hooks/useInView";

export function Services() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });

  if (!servicesConfig.title || servicesConfig.services.length === 0)
    return null;

  return (
    <section
      ref={sectionRef}
      id="structure"
      className="relative py-24 lg:py-32 px-6 lg:px-12 bg-[#080808] border-t border-white/5"
    >
      <div
        className={`max-w-7xl mx-auto section-reveal ${inView ? "visible" : ""}`}
      >
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <div className="section-tag mb-4">Structure</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-semibold mb-4">
            {servicesConfig.title}
          </h2>
          <p className="text-base lg:text-lg text-white/60">
            {servicesConfig.subtitle}
          </p>
        </div>

        {/* Conventional 2-column organization structure cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {servicesConfig.services.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col sm:flex-row overflow-hidden rounded-lg bg-[#111111] border border-white/10 hover:border-highlight/40 transition-colors duration-300"
            >
              <div className="sm:w-44 aspect-[4/3] sm:aspect-auto flex-shrink-0 overflow-hidden bg-[#181818]">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex flex-col justify-center">
                <span className="text-xs font-mono text-highlight tracking-widest uppercase mb-2">
                  Division {service.id}
                </span>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-white/65 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
