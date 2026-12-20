import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { EXPERIENCE_PACKAGES } from '../data/experience';
import { STUDIO_CONFIG } from '../data/studio';
import type { InquiryFormData } from '../types';
import {
  EDITORIAL_EASE,
  VIEWPORT_CONFIG,
  fadeUpVariants,
} from '../hooks/useMotionConfig';

interface InquiryFormProps {
  selectedPackage: string;
}

const INITIAL_FORM: InquiryFormData = {
  coupleNames: '',
  email: '',
  phone: '',
  eventDate: '',
  venue: '',
  packageInterest: '',
  story: '',
};

type FormErrors = Partial<Record<keyof InquiryFormData, string>>;

export function InquiryForm({ selectedPackage }: InquiryFormProps) {
  const [form, setForm] = useState<InquiryFormData>({
    ...INITIAL_FORM,
    packageInterest: selectedPackage || EXPERIENCE_PACKAGES[1].name,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPackage) {
      setForm((prev) => ({ ...prev, packageInterest: selectedPackage }));
      setSubmitted(false);
    }
  }, [selectedPackage]);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.coupleNames.trim()) {
      next.coupleNames = 'Please share both of your names.';
    }
    if (!form.email.trim()) {
      next.email = 'Please provide an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.eventDate.trim()) {
      next.eventDate = 'Please share your wedding date or preferred season.';
    }
    if (!form.venue.trim()) {
      next.venue = 'Please tell us the city or venue you are considering.';
    }
    if (!form.story.trim() || form.story.trim().length < 20) {
      next.story = 'Please share a brief note about your celebration (20+ characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    field: keyof InquiryFormData,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      ...INITIAL_FORM,
      packageInterest: EXPERIENCE_PACKAGES[1].name,
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="inquire"
      aria-labelledby="inquire-heading"
      className="bg-[#FAF9F6] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5">
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0}
              className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#C5A880]"
            >
              <span>07</span>
              <span className="h-px w-8 bg-[#C5A880]/70" />
              <span>Begin a Conversation</span>
            </motion.p>

            <motion.h2
              id="inquire-heading"
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0.1}
              className="mt-6 font-serif text-[clamp(2.35rem,4.2vw,3.8rem)] font-light leading-[1.12] text-[#1C1C1C]"
            >
              Reserve Your <em className="italic">Date</em>
            </motion.h2>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0.2}
              className="mt-6 text-[14.5px] font-light leading-[1.85] text-[#6E6A66]"
            >
              We respond personally to every inquiry within twenty-four hours
              with availability, our full editorial lookbook, and curated
              investment details.
            </motion.p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpVariants}
              custom={0.3}
              className="mt-12 space-y-6 border-t border-[#E5E0D8] pt-8 text-[13px]"
            >
              <div>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#C5A880]">
                  Direct Studio
                </p>
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="mt-1.5 inline-block text-[#1C1C1C] editorial-link"
                >
                  {STUDIO_CONFIG.email}
                </a>
              </div>

              <div>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#C5A880]">
                  Telephone / WhatsApp
                </p>
                <p className="mt-1.5 text-[#1C1C1C]">{STUDIO_CONFIG.whatsapp}</p>
              </div>

              <div>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#C5A880]">
                  Atelier
                </p>
                <p className="mt-1.5 text-[#6E6A66]">{STUDIO_CONFIG.address}</p>
                <p className="mt-1 text-xs italic font-serif text-base text-[#6E6A66]">
                  {STUDIO_CONFIG.seasonAvailability}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Form / Confirmation State */}
          <div className="lg:col-span-7">
            <div className="border border-[#E5E0D8] bg-[#FAF9F6] p-8 md:p-12 lg:p-14">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="inquiry-confirmed"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.7, ease: EDITORIAL_EASE },
                    }}
                    exit={{ opacity: 0, y: -12 }}
                    className="flex flex-col items-center py-12 text-center"
                  >
                    <CheckCircle2
                      className="h-11 w-11 text-[#C5A880]"
                      strokeWidth={1.25}
                    />
                    <p className="mt-6 text-[10px] tracking-[0.3em] uppercase text-[#C5A880]">
                      Inquiry Received
                    </p>
                    <h3 className="mt-3 font-serif text-4xl font-light text-[#1C1C1C]">
                      Thank you, <em className="italic">{form.coupleNames}</em>
                    </h3>
                    <p className="mt-5 max-w-md text-[14.5px] font-light leading-[1.85] text-[#6E6A66]">
                      Your celebration note has reached our studio in Lake Como.
                      We will write to{' '}
                      <span className="text-[#1C1C1C]">{form.email}</span>{' '}
                      within 24 hours regarding{' '}
                      <span className="text-[#1C1C1C]">
                        {form.packageInterest}
                      </span>{' '}
                      for <span className="text-[#1C1C1C]">{form.eventDate}</span>.
                    </p>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-10 inline-flex items-center gap-2 border border-[#1C1C1C]/30 px-6 py-3 text-[10px] tracking-[0.24em] uppercase text-[#1C1C1C] transition-colors hover:border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#FAF9F6] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Send Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="inquiry-form"
                    noValidate
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { duration: 0.45 } }}
                    exit={{ opacity: 0, transition: { duration: 0.25 } }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                      {/* Couple's Names */}
                      <div>
                        <label
                          htmlFor="coupleNames"
                          className="block text-[10px] tracking-[0.24em] uppercase text-[#6E6A66]"
                        >
                          Couple’s Names *
                        </label>
                        <input
                          id="coupleNames"
                          type="text"
                          value={form.coupleNames}
                          onChange={(e) => handleChange('coupleNames', e.target.value)}
                          placeholder="e.g. Claire & Matteo"
                          className="mt-2.5 w-full border-b border-[#D8D1C6] bg-transparent pb-3 text-[15px] font-light text-[#1C1C1C] placeholder:text-[#B5AEA4] transition-colors focus:border-[#C5A880] focus:outline-none"
                        />
                        {errors.coupleNames && (
                          <p className="mt-1.5 text-[11px] text-[#9E4A3B]">
                            {errors.coupleNames}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-[10px] tracking-[0.24em] uppercase text-[#6E6A66]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="you@domain.com"
                          className="mt-2.5 w-full border-b border-[#D8D1C6] bg-transparent pb-3 text-[15px] font-light text-[#1C1C1C] placeholder:text-[#B5AEA4] transition-colors focus:border-[#C5A880] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-[11px] text-[#9E4A3B]">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                      {/* Phone / WhatsApp */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-[10px] tracking-[0.24em] uppercase text-[#6E6A66]"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder="+39 340 000 0000"
                          className="mt-2.5 w-full border-b border-[#D8D1C6] bg-transparent pb-3 text-[15px] font-light text-[#1C1C1C] placeholder:text-[#B5AEA4] transition-colors focus:border-[#C5A880] focus:outline-none"
                        />
                      </div>

                      {/* Event Date(s) */}
                      <div>
                        <label
                          htmlFor="eventDate"
                          className="block text-[10px] tracking-[0.24em] uppercase text-[#6E6A66]"
                        >
                          Event Date(s) *
                        </label>
                        <input
                          id="eventDate"
                          type="text"
                          value={form.eventDate}
                          onChange={(e) => handleChange('eventDate', e.target.value)}
                          placeholder="e.g. September 18–20, 2027"
                          className="mt-2.5 w-full border-b border-[#D8D1C6] bg-transparent pb-3 text-[15px] font-light text-[#1C1C1C] placeholder:text-[#B5AEA4] transition-colors focus:border-[#C5A880] focus:outline-none"
                        />
                        {errors.eventDate && (
                          <p className="mt-1.5 text-[11px] text-[#9E4A3B]">
                            {errors.eventDate}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                      {/* Venue / City */}
                      <div>
                        <label
                          htmlFor="venue"
                          className="block text-[10px] tracking-[0.24em] uppercase text-[#6E6A66]"
                        >
                          Wedding Venue / City *
                        </label>
                        <input
                          id="venue"
                          type="text"
                          value={form.venue}
                          onChange={(e) => handleChange('venue', e.target.value)}
                          placeholder="e.g. Villa Balbianello, Lake Como"
                          className="mt-2.5 w-full border-b border-[#D8D1C6] bg-transparent pb-3 text-[15px] font-light text-[#1C1C1C] placeholder:text-[#B5AEA4] transition-colors focus:border-[#C5A880] focus:outline-none"
                        />
                        {errors.venue && (
                          <p className="mt-1.5 text-[11px] text-[#9E4A3B]">
                            {errors.venue}
                          </p>
                        )}
                      </div>

                      {/* Package Interest */}
                      <div>
                        <label
                          htmlFor="packageInterest"
                          className="block text-[10px] tracking-[0.24em] uppercase text-[#6E6A66]"
                        >
                          Package Interest
                        </label>
                        <select
                          id="packageInterest"
                          value={form.packageInterest}
                          onChange={(e) =>
                            handleChange('packageInterest', e.target.value)
                          }
                          className="mt-2.5 w-full border-b border-[#D8D1C6] bg-[#FAF9F6] pb-3 text-[15px] font-light text-[#1C1C1C] transition-colors focus:border-[#C5A880] focus:outline-none cursor-pointer"
                        >
                          {EXPERIENCE_PACKAGES.map((pkg) => (
                            <option key={pkg.id} value={pkg.name}>
                              {pkg.name}
                            </option>
                          ))}
                          <option value="Custom Bespoke Inquiry">
                            Custom Bespoke Inquiry
                          </option>
                        </select>
                      </div>
                    </div>

                    {/* Tell Us Your Story */}
                    <div>
                      <label
                        htmlFor="story"
                        className="block text-[10px] tracking-[0.24em] uppercase text-[#6E6A66]"
                      >
                        Tell Us Your Story *
                      </label>
                      <textarea
                        id="story"
                        rows={4}
                        value={form.story}
                        onChange={(e) => handleChange('story', e.target.value)}
                        placeholder="Share how you met, the atmosphere you envision, guest count, and what matters most to you both..."
                        className="mt-2.5 w-full resize-none border-b border-[#D8D1C6] bg-transparent pb-3 text-[15px] font-light leading-relaxed text-[#1C1C1C] placeholder:text-[#B5AEA4] transition-colors focus:border-[#C5A880] focus:outline-none"
                      />
                      {errors.story && (
                        <p className="mt-1.5 text-[11px] text-[#9E4A3B]">
                          {errors.story}
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-[11px] font-light text-[#6E6A66]">
                        All inquiries are held in complete confidence.
                      </p>

                      <button
                        type="submit"
                        className="group inline-flex items-center justify-center gap-3 border border-[#1C1C1C] bg-[#1C1C1C] px-9 py-4 text-[11px] font-medium tracking-[0.24em] uppercase text-[#FAF9F6] transition-all duration-400 hover:border-[#C5A880] hover:bg-[#C5A880] hover:text-[#1C1C1C] cursor-pointer"
                      >
                        <span>Send Inquiry</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
