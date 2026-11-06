import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqConfig } from "../config";
import { useInView } from "../hooks/useInView";

export function FAQ() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqConfig.title || faqConfig.faqs.length === 0) return null;

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative py-24 lg:py-32 px-6 lg:px-12 bg-[#0c0c0c] border-t border-white/5"
    >
      <div
        className={`max-w-3xl mx-auto section-reveal ${inView ? "visible" : ""}`}
      >
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-tag justify-center mb-4">FAQ</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-semibold">
            {faqConfig.title}
          </h2>
        </div>

        {/* Conventional aligned accordion items */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqConfig.faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(index)}
                  className="w-full py-6 flex items-center justify-between gap-4 text-left group"
                >
                  <span
                    className={`text-base sm:text-lg font-medium transition-colors duration-200 ${
                      isOpen
                        ? "text-highlight"
                        : "text-white group-hover:text-white/80"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 text-white/60 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-highlight" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="pb-6 pr-8">
                    <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
