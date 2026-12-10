import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { contactConfig } from "../config";
import { useInView } from "../hooks/useInView";

export function Contact() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  if (!contactConfig.title) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      projectType: "",
      message: "",
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    if (submitted) setSubmitted(false);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 lg:py-32 px-6 lg:px-12 bg-[#080808] border-t border-white/5"
    >
      <div
        className={`max-w-7xl mx-auto section-reveal ${inView ? "visible" : ""}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Form side */}
          <div className="lg:col-span-7">
            <div className="section-tag mb-4">Contact</div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-semibold mb-4">
              {contactConfig.title}
            </h2>
            <p className="text-base lg:text-lg text-white/60 mb-8">
              {contactConfig.subtitle}
            </p>

            {submitted && (
              <div
                role="status"
                className="mb-6 p-4 rounded-md bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-sm flex items-center gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span>
                  Terima kasih! Pesan Anda telah kami terima dan akan segera
                  ditindaklanjuti.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-white/60 mb-2"
                  >
                    {contactConfig.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Nama lengkap Anda"
                    className="w-full rounded-md bg-[#141414] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-highlight transition-colors"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-white/60 mb-2"
                  >
                    {contactConfig.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="email@sekolah.sch.id"
                    className="w-full rounded-md bg-[#141414] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-highlight transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Inquiry Type */}
              <div>
                <label
                  htmlFor="contact-projectType"
                  className="block text-xs font-medium uppercase tracking-wider text-white/60 mb-2"
                >
                  {contactConfig.projectTypeLabel}
                </label>
                <select
                  id="contact-projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  className="w-full rounded-md bg-[#141414] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-highlight transition-colors"
                >
                  <option value="" className="bg-[#141414] text-white/50">
                    {contactConfig.projectTypePlaceholder || "Pilih kategori..."}
                  </option>
                  {contactConfig.projectTypeOptions.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                      className="bg-[#141414] text-white"
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-white/60 mb-2"
                >
                  {contactConfig.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Tulis pesan, ide, atau pertanyaan Anda..."
                  className="w-full rounded-md bg-[#141414] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-highlight transition-colors resize-y"
                  required
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-md bg-highlight text-white text-sm font-semibold hover:bg-[#b30000] transition-colors duration-200"
              >
                <span>{contactConfig.submitButtonText}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Image side */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden border border-white/10 bg-[#141414]">
              <img
                src={contactConfig.image}
                alt="Contact OSKADUSI"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
