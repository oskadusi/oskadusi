import { Check } from "lucide-react";
import { pricingConfig } from "../config";
import { useInView } from "../hooks/useInView";

export function Pricing() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });

  if (!pricingConfig.title || pricingConfig.plans.length === 0) return null;

  const plans = pricingConfig.plans;

  return (
    <section
      ref={sectionRef}
      id="events"
      className="relative py-24 lg:py-32 px-6 lg:px-12 bg-[#0c0c0c] border-t border-white/5"
    >
      <div
        className={`max-w-6xl mx-auto section-reveal ${inView ? "visible" : ""}`}
      >
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="section-tag justify-center mb-4">Upcoming Events</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-semibold mb-4">
            {pricingConfig.title}
          </h2>
          <p className="text-base lg:text-lg text-white/60">
            {pricingConfig.subtitle}
          </p>
        </div>

        {/* Event cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between p-8 rounded-lg border transition-colors duration-300 ${
                plan.featured
                  ? "bg-[#140707] border-highlight/60 text-white"
                  : "bg-[#121212] border-white/10 text-white hover:border-white/25"
              }`}
            >
              {plan.featured && (
                <div className="accent-line absolute top-0 left-0 right-0 rounded-t-lg" />
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-xl font-semibold text-white">
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span className="px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider bg-highlight/20 text-highlight border border-highlight/30 rounded-full">
                      Featured
                    </span>
                  )}
                </div>

                {/* Price */}
                <div className="mb-6 pb-6 border-b border-white/10">
                  <span className="text-2xl lg:text-3xl font-bold tabular-nums text-white">
                    {plan.price === 0
                      ? "Gratis"
                      : `Rp ${plan.price.toLocaleString("id-ID")}`}
                  </span>
                  {plan.price !== 0 && (
                    <span className="text-sm ml-2 text-white/55">
                      / {plan.unit}
                    </span>
                  )}
                  {plan.price === 0 && (
                    <span className="text-sm ml-2 text-white/55">
                      ({plan.unit})
                    </span>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3.5 mb-8">
                  {plan.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-white/75"
                    >
                      <Check className="w-4 h-4 mt-0.5 flex-shrink-0 text-highlight" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Link */}
              <a
                href="#contact"
                className={`w-full py-3.5 rounded-md text-center text-sm font-semibold transition-colors duration-200 ${
                  plan.featured
                    ? "bg-highlight text-white hover:bg-[#b30000]"
                    : "border border-white/25 text-white hover:bg-white hover:text-black"
                }`}
              >
                {pricingConfig.ctaButtonText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
