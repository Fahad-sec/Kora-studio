import { useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, Send } from 'lucide-react';
import { SERVICES, STUDIO_INFO, TEAM } from '../data/koraData';

interface FormState {
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  service: SERVICES[0]?.title ?? 'High-Converting Web Platforms',
  budget: '$1,000 – $2,500',
  message: '',
};

const BUDGET_OPTIONS = [
  'Under $1,000',
  '$1,000 – $2,500',
  '$2,500 – $5,000',
  '$5,000+',
];

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email, and a quick project summary.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
    setError('');
  };

  return (
    <section id="contact" className="py-24 border-t border-[#E5E7EB] bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Studio details & human touch */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#1F4E3D] bg-[#1F4E3D]/10 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1F4E3D] animate-pulse" />
              {STUDIO_INFO.availability}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
              Tell us what you&apos;re building.
            </h2>
            <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
              Share your timeline, goals, or the bug slowing down your site.
              You&apos;ll get a straight reply with scope, milestones, and fixed pricing.
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="flex items-center gap-3 text-[#111827] hover:text-[#1F4E3D] transition-colors"
            >
              <span className="w-9 h-9 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center">
                <Mail className="w-4 h-4 text-[#1F4E3D]" />
              </span>
              {STUDIO_INFO.email}
            </a>
            <div className="flex items-center gap-3 text-[#6B7280]">
              <span className="w-9 h-9 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center">
                <Clock className="w-4 h-4 text-[#1F4E3D]" />
              </span>
              Typical response: {STUDIO_INFO.responseTime}
            </div>
            <div className="flex items-center gap-3 text-[#6B7280]">
              <span className="w-9 h-9 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center">
                <MapPin className="w-4 h-4 text-[#1F4E3D]" />
              </span>
              {STUDIO_INFO.location}
            </div>
          </div>

          <div className="pt-6 border-t border-[#E5E7EB] flex items-center gap-4">
            <div className="flex -space-x-2.5">
              {TEAM.map((member) =>
                failedAvatars[member.id] ? (
                  <span
                    key={member.id}
                    className="w-9 h-9 rounded-full bg-[#1F4E3D] text-white border-2 border-[#FAF9F6] flex items-center justify-center text-xs font-semibold"
                  >
                    {member.name[0]}
                  </span>
                ) : (
                  <img
                    key={member.id}
                    src={member.avatar}
                    alt={member.name}
                    onError={() =>
                      setFailedAvatars((prev) => ({ ...prev, [member.id]: true }))
                    }
                    className="w-9 h-9 rounded-full object-cover object-top border-2 border-[#FAF9F6]"
                  />
                ),
              )}
            </div>
            <p className="text-xs text-[#6B7280] leading-snug">
              Direct reply from our core team &mdash; never an automated sales sequence.
            </p>
          </div>
        </div>

        {/* Right: Mock inquiry form */}
        <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(17,24,39,0.08)]">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center space-y-4"
              >
                <CheckCircle2 className="w-12 h-12 text-[#1F4E3D] mx-auto" />
                <h3 className="text-2xl font-semibold text-[#111827]">
                  Inquiry received, {form.name}.
                </h3>
                <p className="text-sm text-[#6B7280] max-w-md mx-auto leading-relaxed">
                  This demo form simulates sending your brief for{' '}
                  <span className="font-medium text-[#111827]">{form.service}</span>{' '}
                  to <span className="font-medium text-[#111827]">{STUDIO_INFO.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center text-sm font-medium text-[#1F4E3D] border border-[#1F4E3D]/30 px-5 py-2.5 rounded-full hover:bg-[#1F4E3D]/10 transition-colors"
                >
                  Send another brief
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-5"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-medium text-[#111827]">
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Alex Morgan"
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      className="w-full rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#1F4E3D] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-medium text-[#111827]">
                      Work email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="alex@company.com"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      className="w-full rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#1F4E3D] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-service" className="text-xs font-medium text-[#111827]">
                      Service needed
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                      className="w-full rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#1F4E3D] transition-colors"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-budget" className="text-xs font-medium text-[#111827]">
                      Estimated budget
                    </label>
                    <select
                      id="contact-budget"
                      value={form.budget}
                      onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))}
                      className="w-full rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#1F4E3D] transition-colors"
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-medium text-[#111827]">
                    Project brief
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="What are we designing, building, or fixing? Include any target launch dates."
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    className="w-full rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#1F4E3D] transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-600" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1F4E3D] text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-[#173a2d] transition-colors"
                >
                  Send project brief
                  <Send className="w-4 h-4" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}