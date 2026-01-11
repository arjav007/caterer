import { motion, useInView } from 'motion/react';
import { ArrowRight } from 'lucide-react@0.487.0';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useRef, useState, useEffect } from 'react';

interface ChocolatesSectionProps {
  imageUrl: string;
}

export function ChocolatesSection({ imageUrl }: ChocolatesSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={ref} className="relative bg-[#F9F7F4] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[600px]">
          {/* Image Side - with Parallax */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden h-96 lg:h-auto order-1 lg:order-1"
          >
            <motion.div
              style={{
                transform: `translateY(${(scrollY - (ref.current ? (ref.current as HTMLElement).offsetTop : 0)) * 0.2}px)`,
              }}
              className="w-full h-full"
            >
              <ImageWithFallback
                src={imageUrl}
                alt="Handcrafted Chocolates"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center p-12 md:p-16 lg:p-20 order-2 lg:order-2"
          >
            <h2
              className="text-4xl md:text-5xl mb-6 text-[#6B8A47]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Our Handcrafted Chocolates
            </h2>

            <p
              className="text-lg text-[#4B2E20]/80 leading-relaxed mb-8"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Made from single-origin cocoa and crafted with care, our chocolates turn simple moments into indulgent memories.
            </p>

            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 text-[#D5B36B] group cursor-pointer"
              whileHover={{ x: 5 }}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <span className="border-b-2 border-[#D5B36B] pb-0.5">Explore Chocolates</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
