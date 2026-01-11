import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const heroImages = [
  'https://images.unsplash.com/photo-1750943082012-efe6d2fd9e45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwcGxhdGluZyUyMGdvdXJtZXQlMjBmb29kfGVufDF8fHx8MTc2MTIwODg2NHww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1580913408395-1518ca89cb0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kcyUyMGNvb2tpbmclMjBraXRjaGVufGVufDF8fHx8MTc2MTIwODg2NXww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1646082192921-272df4780996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBtYWtpbmclMjBhcnRpc2FufGVufDF8fHx8MTc2MTIwODg2NXww&ixlib=rb-4.1.0&q=80&w=1080',
];

export function AboutHero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX - innerWidth / 2) / innerWidth;
    const y = (clientY - innerHeight / 2) / innerHeight;
    setMousePosition({ x, y });
  };

  return (
    <div 
      className="relative min-h-screen flex items-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Split Layout */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-screen">
        {/* Left Text Block */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center px-8 md:px-16 py-20 bg-[#F9F7F4] relative z-10"
        >
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mb-4"
            >
              <span
                className="text-[#D5B36B] tracking-wider uppercase"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Our Story
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-5xl md:text-6xl lg:text-7xl mb-6 text-[#6B8A47] leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Food Crafted from the Heart.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: '4rem' }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="h-0.5 bg-[#D5B36B] mb-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="text-lg md:text-xl text-[#4B2E20]/80 leading-relaxed mb-8"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Every dish we make carries a memory, a flavor, and a feeling — bringing warmth from our kitchen to your celebration.
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              whileHover={{ y: -2, backgroundColor: '#D5B36B' }}
              className="px-8 py-4 bg-[#6B8A47] text-white rounded-lg transition-all duration-300"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Watch Our Story
            </motion.button>
          </div>
        </motion.div>

        {/* Right Image Block with Parallax */}
        <div className="relative h-[50vh] lg:h-screen overflow-hidden">
          <motion.div
            style={{
              x: mousePosition.x * 5,
              y: mousePosition.y * 5,
            }}
            className="absolute inset-0"
          >
            {heroImages.map((image, index) => (
              <motion.div
                key={image}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: index === currentImageIndex ? 1 : 0,
                }}
                transition={{ duration: 1.2 }}
                className="absolute inset-0"
              >
                <ImageWithFallback
                  src={image}
                  alt={`Jess Catering craftsmanship ${index + 1}`}
                  className="w-full h-full object-cover scale-110"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F9F7F4]/40 via-transparent to-transparent lg:from-transparent" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-[#6B8A47] rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1 h-2 bg-[#6B8A47] rounded-full" />
        </motion.div>
      </motion.div>
    </div>
  );
}
