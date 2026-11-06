import { aboutConfig } from "../config";
import { useInView } from "../hooks/useInView";

export function About() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.15 });

  if (!aboutConfig.titleLine1) return null;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 lg:py-32 px-6 lg:px-12 bg-[#080808]"
    >
      <div
        className={`max-w-7xl mx-auto section-reveal ${inView ? "visible" : ""}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left column - Conventional two-image composition */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 items-start">
            <div className="aspect-[3/4] overflow-hidden rounded-lg border border-white/10 bg-[#111]">
              <img
                src={aboutConfig.image1}
                alt={aboutConfig.image1Alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="aspect-[3/4] overflow-hidden rounded-lg border border-white/10 bg-[#111] mt-8">
              <img
                src={aboutConfig.image2}
                alt={aboutConfig.image2Alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right column - Content */}
          <div className="lg:col-span-7">
            <div className="section-tag mb-6">About Us</div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-white font-semibold leading-snug mb-6">
              {aboutConfig.titleLine1} {aboutConfig.titleLine2}
            </h2>

            <div className="w-20 accent-line mb-6" />

            <p className="text-base lg:text-lg text-white/70 leading-relaxed mb-10">
              {aboutConfig.description}
            </p>

            {/* President quote card */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 rounded-lg bg-[#111111] border border-white/10">
              <img
                src={aboutConfig.authorImage}
                alt={aboutConfig.authorName}
                loading="lazy"
                decoding="async"
                className="w-16 h-16 rounded-full object-cover border-2 border-highlight/50 flex-shrink-0"
              />

              <div>
                <p className="text-sm lg:text-base text-white/75 italic leading-relaxed mb-2">
                  "{aboutConfig.authorBio}"
                </p>
                <div className="text-sm font-semibold text-white">
                  {aboutConfig.authorName}{" "}
                  <span className="text-white/45 font-normal">
                    — {aboutConfig.authorRole}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
