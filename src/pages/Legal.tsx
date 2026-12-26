import { motion } from 'framer-motion';
import { EASE_EDITORIAL, STUDIO_INFO } from '../data/koraData';

const SECTIONS = [
  {
    title: '1. Overview & Demo Notice',
    body: `${STUDIO_INFO.name} is a representative proof-of-concept website built to demonstrate modern frontend architecture, responsive layouts, and interactive UI patterns. All client metrics, testimonials, and team profiles displayed on this site are fictional placeholder content.`,
  },
  {
    title: '2. Privacy & Form Submissions',
    body: 'This website runs entirely in the browser with no backend server, database, or tracking cookies. Any details entered into the contact form are handled locally to simulate a confirmation state and are never stored, transmitted, or shared with third parties.',
  },
  {
    title: '3. Intellectual Property',
    body: 'All custom layout structures, component code, and design token systems are created for demonstration purposes. Third-party photography is loaded from Unsplash under their free-to-use license, and icons are provided by lucide-react.',
  },
  {
    title: '4. Contact Information',
    body: `For questions regarding this demonstration site, please reach out using the placeholder address ${STUDIO_INFO.email}.`,
  },
];

export function Legal() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
      className="pt-20"
    >
      <section className="mx-auto max-w-3xl px-6 py-12 md:py-20">
        <div className="space-y-4 border-b border-[#E5E7EB] pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1F4E3D]">
            Legal
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-[#111827] sm:text-5xl">
            Terms &amp; Privacy Policy
          </h1>
          <p className="text-sm text-[#6B7280]">
            Last updated: December 2026
          </p>
        </div>

        <div className="mt-10 space-y-10">
          {SECTIONS.map((section) => (
            <div key={section.title} className="space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
                {section.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#6B7280] sm:text-base">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}