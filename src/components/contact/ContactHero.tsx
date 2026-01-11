import { motion } from 'motion/react';
import { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function ContactHero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX - innerWidth / 2) / innerWidth;
    const y = (clientY - innerHeight / 2) / innerHeight;
    setMousePosition({ x, y });
  };

  return (
    <div 
      className="relative h-[50vh] flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{
          x: mousePosition.x * 10,
          y: mousePosition.y * 10,
        }}
        className="absolute inset-0"
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1661505300261-d45fa3e29890?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kcyUyMHBsYXRpbmclMjBmb29kJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjEyMTk2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Jess Catering - Hands crafting delicious food"
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F9F7F4]/60 via-[#F9F7F4]/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center lg:text-left w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto lg:mx-0"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-4"
          >
            <span
              className="text-[#D5B36B] tracking-wider uppercase"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Get in Touch
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl mb-4 text-[#6B8A47]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            We'd Love to Hear From You
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: '4rem' }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="h-0.5 bg-[#D5B36B] mb-4 mx-auto lg:mx-0"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-lg md:text-xl text-[#4B2E20] leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Whether you're planning a cozy dinner or a grand celebration, we're here to make it delicious.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
