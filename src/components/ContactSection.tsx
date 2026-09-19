import { useState, type FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Mail, MapPin, Check, Send, Linkedin, Github, Instagram, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { Dock, DockIcon } from "./magicui/dock";

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
    botField: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;

    // Honeypot spam check
    if (formState.botField) {
      setIsSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const serviceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined)?.trim();
    const templateId = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined)?.trim();
    const publicKey = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined)?.trim();

    if (!serviceId || !templateId || !publicKey) {
      setErrorMessage(
        "Email service is currently awaiting configuration. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY."
      );
      setIsSubmitting(false);
      return;
    }

    try {
      const templateParams = {
        name: formState.name.trim(),
        from_name: formState.name.trim(),
        email: formState.email.trim(),
        from_email: formState.email.trim(),
        reply_to: formState.email.trim(),
        message: formState.message.trim(),
        to_email: "gadikishore44@gmail.com",
      };

      const result = await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        publicKey
      );

      if (result.status === 200 || result.text === "OK") {
        setIsSubmitted(true);
        setFormState({
          name: "",
          email: "",
          message: "",
          botField: "",
        });
      } else {
        setErrorMessage("Failed to deliver message. Please try again or email directly.");
      }
    } catch (err: unknown) {
      console.error("EmailJS dispatch error:", err);
      const errText =
        err && typeof err === "object" && "text" in err && typeof (err as { text: unknown }).text === "string"
          ? (err as { text: string }).text
          : "Failed to deliver message. Please check your connection or email directly at gadikishore44@gmail.com";
      setErrorMessage(errText);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#121212] dark:bg-[#0E0E0E] text-[#F4F4F2] scroll-mt-12 rounded-3xl my-8 px-6 sm:px-12 border border-[#262626] dark:border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block font-mono text-xs tracking-widest text-[#999999] uppercase mb-4">
            LET'S CONNECT
          </span>
          <h2 className="font-display text-5xl sm:text-7xl lg:text-9xl tracking-tight uppercase text-white max-w-4xl mx-auto leading-[0.95]">
            HAVE A PROJECT OR INTERNSHIP?
          </h2>
        </div>

        {/* Contact White Container */}
        <div className="bg-white dark:bg-[#151515] text-[#121212] dark:text-[#F4F4F2] rounded-2xl p-8 sm:p-12 shadow-2xl max-w-4xl mx-auto border border-black/5 dark:border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Left Col */}
            <div className="md:col-span-5 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-4xl sm:text-5xl tracking-wide uppercase mb-3">
                  GET IN TOUCH
                </h3>
                <p className="text-sm sm:text-base text-[#555555] dark:text-[#A0A0A0] leading-relaxed mb-8">
                  I am open to summer internships, student research collaborations, and software engineering opportunities.
                </p>

                {/* Location & Email Details */}
                <div className="space-y-4 border-b border-[#EAEAEA] dark:border-white/10 pb-6 mb-6">
                  <div className="flex items-start gap-3 text-sm">
                    <MapPin className="w-4 h-4 text-[#E10600] shrink-0 mt-1" />
                    <div>
                      <div className="font-mono text-[10px] text-[#777777] dark:text-[#999999] uppercase tracking-wider">
                        LOCATION
                      </div>
                      <div className="font-medium text-[#222] dark:text-white">
                        Visakhapatnam, Andhra Pradesh, India
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-sm">
                    <Mail className="w-4 h-4 text-[#E10600] shrink-0 mt-1" />
                    <div>
                      <div className="font-mono text-[10px] text-[#777777] dark:text-[#999999] uppercase tracking-wider">
                        EMAIL
                      </div>
                      <a
                        href="mailto:gadikishore44@gmail.com"
                        className="font-medium text-[#111] dark:text-white hover:text-[#E10600] transition-colors"
                      >
                        gadikishore44@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Profiles with MagicUI Dock Animation */}
              <div>
                <div className="font-mono text-[11px] text-[#888888] dark:text-[#999999] uppercase tracking-wider mb-2.5 font-semibold">
                  SOCIAL PROFILES // DOCK
                </div>
                <div className="pt-1">
                  <Dock
                    magnification={58}
                    distance={110}
                    className="mx-0 w-fit h-14 bg-[#F4F4F2] dark:bg-[#202020] border border-[rgba(18,18,18,0.14)] dark:border-white/10 px-2.5 shadow-sm"
                  >
                    <DockIcon
                      href="https://www.linkedin.com/in/kishore-gadi-688a74384"
                      target="_blank"
                      label="LinkedIn"
                      className="bg-white dark:bg-[#2C2C2C] text-[#121212] dark:text-white hover:bg-[#0A66C2] hover:text-white dark:hover:bg-[#0A66C2] transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </DockIcon>
                    <DockIcon
                      href="https://github.com/Kishoregadi44"
                      target="_blank"
                      label="GitHub"
                      className="bg-white dark:bg-[#2C2C2C] text-[#121212] dark:text-white hover:bg-[#181717] hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </DockIcon>
                    <DockIcon
                      href="https://www.instagram.com/gadikishore286?stkn=MWN2Y2F0N3ZmYnBuZA=="
                      target="_blank"
                      label="Instagram"
                      className="bg-white dark:bg-[#2C2C2C] text-[#121212] dark:text-white hover:bg-[#E1306C] hover:text-white dark:hover:bg-[#E1306C] transition-colors"
                    >
                      <Instagram className="w-4 h-4" />
                    </DockIcon>
                    <DockIcon
                      href="mailto:gadikishore44@gmail.com"
                      label="Email"
                      className="bg-white dark:bg-[#2C2C2C] text-[#121212] dark:text-white hover:bg-[#E10600] hover:text-white dark:hover:bg-[#E10600] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                    </DockIcon>
                  </Dock>
                </div>
              </div>
            </div>

            {/* Right Col: Interactive Form */}
            <div className="md:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#555555] dark:text-[#A0A0A0] mb-1.5">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 rounded-md bg-[#F9F9F8] dark:bg-[#1E1E1E] border border-[#D8D8D4] dark:border-white/15 text-sm text-[#121212] dark:text-white focus:border-[#FF5A1F] dark:focus:border-[#FF5A1F] focus:bg-white dark:focus:bg-[#252525] focus:outline-hidden transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#555555] dark:text-[#A0A0A0] mb-1.5">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-md bg-[#F9F9F8] dark:bg-[#1E1E1E] border border-[#D8D8D4] dark:border-white/15 text-sm text-[#121212] dark:text-white focus:border-[#FF5A1F] dark:focus:border-[#FF5A1F] focus:bg-white dark:focus:bg-[#252525] focus:outline-hidden transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#555555] dark:text-[#A0A0A0] mb-1.5">
                    MESSAGE / OPPORTUNITY
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    placeholder="Hi Kishore, I'd like to discuss an opportunity..."
                    className="w-full px-4 py-3 rounded-md bg-[#F9F9F8] dark:bg-[#1E1E1E] border border-[#D8D8D4] dark:border-white/15 text-sm text-[#121212] dark:text-white focus:border-[#FF5A1F] dark:focus:border-[#FF5A1F] focus:bg-white dark:focus:bg-[#252525] focus:outline-hidden transition-colors"
                  />
                </div>

                {/* Honeypot field for anti-spam bots */}
                <input
                  type="text"
                  name="_honey"
                  value={formState.botField}
                  onChange={(e) =>
                    setFormState({ ...formState, botField: e.target.value })
                  }
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <AnimatePresence>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-3 rounded-md bg-[#16A34A]/10 border border-[#16A34A]/30 text-[#16A34A] text-xs font-mono flex items-center gap-2"
                    >
                      <Check className="w-4 h-4 shrink-0" />
                      <span>Message delivered successfully! I will respond to your email soon.</span>
                    </motion.div>
                  )}

                  {errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-3 rounded-md bg-[#E10600]/10 border border-[#E10600]/30 text-[#E10600] text-xs font-mono flex items-start gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <p>{errorMessage}</p>
                        <p className="mt-1">
                          You can also reach me directly at{" "}
                          <a
                            href="mailto:gadikishore44@gmail.com"
                            className="underline hover:text-white font-semibold"
                          >
                            gadikishore44@gmail.com
                          </a>
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: -2,
                          scale: 1.015,
                          transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                        }
                  }
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#121212] hover:bg-[#FF5A1F] dark:bg-[#F4F4F2] dark:hover:bg-[#FF5A1F] dark:hover:text-white text-white dark:text-[#121212] font-display text-xl tracking-wider py-3.5 rounded-md flex items-center justify-center gap-2 transition-colors duration-300 cursor-pointer disabled:opacity-70 shadow-sm"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>DISPATCHING...</span>
                    </>
                  ) : (
                    <>
                      <span>SEND MESSAGE</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
