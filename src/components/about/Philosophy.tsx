import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, Heart, Users, CheckCircle2 } from 'lucide-react@0.487.0';

const values = [
  {
    icon: Award,
    title: 'Quality',
    description: 'Only the freshest, finest ingredients make it to your plate.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'We cook with heart and intention in every single dish.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Serving with pride across Melbourne, one celebration at a time.',
  },
  {
    icon: CheckCircle2,
    title: 'Authenticity',
    description: 'Staying true to traditional recipes and time-honored methods.',
  },
];

export function Philosophy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <div ref={ref} className="bg-[#FAF8F5] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl text-center mb-6 text-[#6B8A47]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Our Philosophy
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-[#4B2E20]/80 text-center mb-16 max-w-3xl mx-auto"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          We believe food connects people — it's love shared on a plate. Every dish we create reflects quality, authenticity, and care.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-[#6B8A47]/10 flex items-center justify-center mb-6 mx-auto">
                  <Icon className="w-8 h-8 text-[#6B8A47]" />
                </div>

                <h3
                  className="text-xl mb-3 text-[#6B8A47] text-center"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {value.title}
                </h3>

                <p
                  className="text-[#4B2E20]/70 text-center leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
