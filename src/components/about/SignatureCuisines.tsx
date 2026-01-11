import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const cuisines = [
  {
    title: 'Parsi Specialties',
    image: 'https://images.unsplash.com/photo-1672477179695-7276b0602fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBwYXJzaSUyMGZvb2QlMjBkaXNofGVufDF8fHx8MTc2MTIwODg3Mjww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Traditional fish and meat dishes',
  },
  {
    title: 'Indian Snacks',
    image: 'https://images.unsplash.com/photo-1589301773859-bb024d3ad558?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYW1vc2ElMjBzbmFja3N8ZW58MXx8fHwxNzYxMjA3NDY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Samosas, bhajis, and more',
  },
  {
    title: 'Continental Dishes',
    image: 'https://images.unsplash.com/photo-1750943024048-a4c9912b1425?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGxhdGluZyUyMGVsZWdhbnR8ZW58MXx8fHwxNzYxMTYwNzUxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Elegant modern cuisine',
  },
  {
    title: 'Desserts & Chocolates',
    image: 'https://images.unsplash.com/photo-1729875749042-695a49842f6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjB0cnVmZmxlcyUyMGx1eHVyeXxlbnwxfHx8fDE3NjEyMDg4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Handcrafted sweet creations',
  },
];

export function SignatureCuisines() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <div ref={ref} className="bg-[#F9F7F4] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl text-center mb-16 text-[#6B8A47]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          What We Love to Create
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cuisines.map((cuisine, index) => (
            <motion.div
              key={cuisine.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg mb-4">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <ImageWithFallback
                    src={cuisine.image}
                    alt={cuisine.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>

                {/* Gold border on hover */}
                <div className="absolute inset-0 border-2 border-[#D5B36B] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <h3
                className="text-xl mb-2 text-[#6B8A47] text-center"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {cuisine.title}
              </h3>

              <p
                className="text-[#4B2E20]/70 text-center"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {cuisine.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
