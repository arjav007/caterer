import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

interface CTASectionProps {
  onContactClick?: () => void;
}

export function CTASection({ onContactClick }: CTASectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8 }}
      className="relative bg-[#F9F7F4] py-24 px-6 overflow-hidden"
    >
      {/* Subtle Background Texture */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236B8A47' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <h2
          className="text-4xl md:text-5xl mb-6 text-[#6B8A47]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Ready to host your next event or gift our handmade chocolates?
        </h2>

        <p
          className="text-xl text-[#4B2E20]/80 mb-12"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Let's create something memorable together.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button
            whileHover={{ y: -2, boxShadow: '0 10px 25px rgba(107, 138, 71, 0.2)' }}
            whileTap={{ scale: 0.98 }}
            onClick={onContactClick}
            className="px-8 py-4 bg-[#6B8A47] text-white rounded-lg transition-all duration-300 hover:bg-[#D5B36B] min-w-[200px]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Get a Quote
          </motion.button>

          <motion.button
            whileHover={{ y: -2, backgroundColor: '#F9F7F4', borderColor: '#D5B36B' }}
            whileTap={{ scale: 0.98 }}
            onClick={onContactClick}
            className="px-8 py-4 bg-transparent border-2 border-[#6B8A47] text-[#6B8A47] rounded-lg transition-all duration-300 min-w-[200px]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Contact Us
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
