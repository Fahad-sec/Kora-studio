import { motion } from 'framer-motion';
import { Contact as ContactSection } from '../components/Contact';
import { EASE_EDITORIAL } from '../data/koraData';

export function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
      className="pt-16"
    >
      <ContactSection />
    </motion.div>
  );
}