import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Calendar, Sparkles, TrendingUp, Zap } from 'lucide-react@0.487.0';

const milestones = [
  {
    year: '2010',
    title: 'The Beginning',
    description: 'First catering order for a family gathering',
    icon: Calendar,
  },
  {
    year: '2015',
    title: 'Sweet Expansion',
    description: 'Introduced handcrafted chocolates to the menu',
    icon: Sparkles,
  },
  {
    year: '2020',
    title: 'Full Service',
    description: 'Expanded to full-service events for up to 50 guests',
    icon: TrendingUp,
  },
  {
    year: '2024',
    title: 'Modern Touch',
    description: 'Digital transformation & brand refresh',
    icon: Zap,
  },
];

export function Timeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <div ref={ref} className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl text-center mb-20 text-[#6B8A47]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Our Journey
        </motion.h2>

        {/* Desktop Timeline */}
        <div className="hidden md:block relative">
          {/* Timeline Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#D5B36B] origin-left"
          />

          <div className="grid grid-cols-4 gap-8">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              return (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.15 }}
                  className="relative text-center"
                >
                  {/* Dot */}
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-[#6B8A47] flex items-center justify-center relative z-10 border-4 border-white shadow-lg">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  {/* Year */}
                  <div
                    className="text-2xl mb-3 text-[#D5B36B]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {milestone.year}
                  </div>

                  {/* Title */}
                  <h3
                    className="text-xl mb-2 text-[#6B8A47]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {milestone.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-[#4B2E20]/70"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {milestone.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden space-y-12">
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            return (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex gap-6"
              >
                {/* Dot and Line */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#6B8A47] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 h-full bg-[#D5B36B] mt-2" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-8">
                  <div
                    className="text-xl mb-2 text-[#D5B36B]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {milestone.year}
                  </div>
                  <h3
                    className="text-lg mb-2 text-[#6B8A47]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {milestone.title}
                  </h3>
                  <p
                    className="text-[#4B2E20]/70"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {milestone.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
