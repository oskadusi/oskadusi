import { Quote } from "lucide-react";
import { testimonialsConfig } from "../config";
import { useInView } from "../hooks/useInView";

export function Testimonials() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });

  if (!testimonialsConfig.title || testimonialsConfig.testimonials.length === 0)
    return null;

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-24 lg:py-32 px-6 lg:px-12 bg-[#080808] border-t border-white/5"
    >
      <div
        className={`max-w-6xl mx-auto section-reveal ${inView ? "visible" : ""}`}
      >
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="section-tag justify-center mb-4">Student Voices</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-semibold">
            {testimonialsConfig.title}
          </h2>
        </div>

        {/* Conventional 3-column testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonialsConfig.testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative flex flex-col justify-between bg-[#111111] border border-white/10 rounded-lg p-7 hover:border-white/25 transition-colors duration-300"
            >
              <Quote className="w-8 h-8 text-highlight/40 mb-4" />

              <p className="text-base text-white/75 leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-3.5 pt-4 border-t border-white/10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 rounded-full object-cover border border-highlight/40 flex-shrink-0"
                />
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {testimonial.name}
                  </h3>
                  <p className="text-xs text-white/50">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
