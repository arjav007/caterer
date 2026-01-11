import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Leaf, ChefHat, Heart, Flame } from 'lucide-react@0.487.0';

const values = [
  { icon: Leaf, label: 'Fresh Ingredients' },
  { icon: ChefHat, label: 'Handcrafted with Care' },
  { icon: Heart, label: 'Made with Love' },
  { icon: Flame, label: 'Authentic Flavors' },
];

export function AboutIntro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      className="bg-[#F9F7F4] py-24 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl mb-8 text-[#6B8A47]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Welcome to Jess Catering Services
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-[#4B2E20]/80 leading-relaxed mb-8"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          This site is dedicated to providing you with yummy food that feels home-cooked. Jess Catering offers catering for individuals, small events, and gatherings of up to 50 guests across Melbourne. From handcrafted Parsi specialties to modern Indian snacks, every dish we serve celebrates flavor, care, and tradition.
        </motion.p>

        {/* Gold Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isInView ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-24 h-0.5 bg-[#D5B36B] mx-auto mb-16"
        />

        {/* Icons Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-16 h-16 rounded-full border-2 border-[#6B8A47] flex items-center justify-center">
                  <Icon className="w-8 h-8 text-[#6B8A47]" />
                </div>
                <p
                  className="text-[#4B2E20] text-center"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {value.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
