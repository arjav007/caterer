import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Footer } from './components/Footer';
import { Leaf, Heart, Sparkles, Users } from 'lucide-react@0.487.0';

interface HomeProps {
  onPageChange: (page: 'menu' | 'about' | 'contact' | 'order' | 'chocolates-order') => void;
}

export default function Home({ onPageChange }: HomeProps) {
  const [currentHeroImage, setCurrentHeroImage] = useState(0);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Hero images rotation
  const heroImages = [
    'https://images.unsplash.com/photo-1474221379956-afaf88e3d760?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwY2F0ZXJpbmclMjBwbGF0ZWQlMjBmb29kfGVufDF8fHx8MTc2NjM5NTkzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    'https://images.unsplash.com/photo-1636979275740-0c17f82f40d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kY3JhZnRlZCUyMGFydGlzYW4lMjBjaG9jb2xhdGVzfGVufDF8fHx8MTc2NjM5NTkzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    'https://images.unsplash.com/photo-1762765685319-fdaf8d22085d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMGNlbGVicmF0aW9uJTIwZGluaW5nfGVufDF8fHx8MTc2NjM5NTkzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="min-h-screen bg-[#F9F7F4]">
      {/* Hero Banner */}
      <section className="relative h-[65vh] md:h-[70vh] overflow-hidden">
        {/* Hero Images with Crossfade */}
        {heroImages.map((image, index) => (
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: currentHeroImage === index ? 1 : 0 }}
            transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
            style={{ y: heroY }}
          >
            <ImageWithFallback
              src={image}
              alt={`Hero ${index + 1}`}
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#F9F7F4]/95 via-[#F9F7F4]/60 to-transparent" />
          </motion.div>
        ))}

        {/* Hero Content */}
        <motion.div
          className="relative z-10 h-full flex items-center"
          style={{ opacity: heroOpacity }}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 w-full">
            <div className="max-w-2xl">
              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-[#D5B36B] mb-4 tracking-wide"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Handcrafted Catering & Chocolates
              </motion.p>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-4xl md:text-5xl lg:text-6xl text-[#6B8A47] mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Crafted with Care,<br />Served with Heart.
              </motion.h1>

              {/* Supporting Text */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-[#4B2E20] mb-8 max-w-xl leading-relaxed"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                From intimate gatherings to joyful celebrations, we bring the warmth of home-cooked food to every table across Melbourne.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button
                  onClick={() => onPageChange('menu')}
                  className="px-8 py-3 bg-[#6B8A47] text-white rounded-md hover:bg-[#D5B36B] transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  View Menu
                </button>
                <button
                  onClick={() => onPageChange('order')}
                  className="px-8 py-3 border-2 border-[#6B8A47] text-[#6B8A47] rounded-md hover:bg-[#F5F3F0] transition-all duration-300 transform hover:-translate-y-0.5"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Order Catering
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-28 bg-[#F9F7F4]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-3xl md:text-4xl lg:text-5xl text-[#6B8A47] mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Our Services
            </h2>
            <p
              className="text-[#4B2E20]/80 max-w-2xl mx-auto"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Thoughtfully prepared food and chocolates, crafted for every occasion.
            </p>
          </motion.div>

          {/* Service Cards */}
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {/* Card 1 - Catering */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group cursor-pointer"
              onClick={() => onPageChange('order')}
            >
              <div className="bg-[#F9F7F4] rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1690299564220-70b5329e887e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRlcmluZyUyMGJ1ZmZldCUyMHNwcmVhZHxlbnwxfHx8fDE3NjYzOTU5MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Catering Services"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3
                    className="text-[#6B8A47] mb-3"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Catering for Every Occasion
                  </h3>
                  <p
                    className="text-[#4B2E20]/70 mb-4 leading-relaxed"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    From small gatherings to celebrations of up to 50 guests, our catering blends tradition, flavor, and presentation.
                  </p>
                  <span className="inline-block text-[#6B8A47] group-hover:text-[#D5B36B] transition-colors duration-300 border-b-2 border-transparent group-hover:border-[#D5B36B]" style={{ fontFamily: 'var(--font-body)' }}>
                    Order Catering →
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Card 2 - Menu */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group cursor-pointer"
              onClick={() => onPageChange('menu')}
            >
              <div className="bg-[#F9F7F4] rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1649140041688-0f75446e707e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kJTIwZGlzaGVzfGVufDF8fHx8MTc2NjM5NTkzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Our Menu"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3
                    className="text-[#6B8A47] mb-3"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Explore Our Menu
                  </h3>
                  <p
                    className="text-[#4B2E20]/70 mb-4 leading-relaxed"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    Discover Parsi specialties, Indian snacks, and handcrafted favorites made fresh with care.
                  </p>
                  <span className="inline-block text-[#6B8A47] group-hover:text-[#D5B36B] transition-colors duration-300 border-b-2 border-transparent group-hover:border-[#D5B36B]" style={{ fontFamily: 'var(--font-body)' }}>
                    View Menu →
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Card 3 - Chocolates */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group cursor-pointer"
              onClick={() => onPageChange('chocolates-order')}
            >
              <div className="bg-[#F9F7F4] rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1729875749042-695a49842f6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjB0cnVmZmxlcyUyMGFzc29ydG1lbnR8ZW58MXx8fHwxNzY2Mzk1OTM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Handcrafted Chocolates"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3
                    className="text-[#6B8A47] mb-3"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Artisan Chocolates
                  </h3>
                  <p
                    className="text-[#4B2E20]/70 mb-4 leading-relaxed"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    Beautifully crafted chocolates, perfect for gifting or sweet indulgence.
                  </p>
                  <span className="inline-block text-[#6B8A47] group-hover:text-[#D5B36B] transition-colors duration-300 border-b-2 border-transparent group-hover:border-[#D5B36B]" style={{ fontFamily: 'var(--font-body)' }}>
                    Order Chocolates →
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Menu Preview */}
      <section className="py-20 md:py-28 bg-[#F5F3F0]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Side - Text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2
                className="text-3xl md:text-4xl lg:text-5xl text-[#6B8A47] mb-6"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                A Menu Rooted<br />in Tradition.
              </h2>
              <p
                className="text-[#4B2E20]/80 mb-8 leading-relaxed"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Our food is inspired by family recipes, Parsi heritage, and a love for authentic flavors — prepared fresh for every order.
              </p>
              <button
                onClick={() => onPageChange('menu')}
                className="px-8 py-3 bg-[#6B8A47] text-white rounded-md hover:bg-[#D5B36B] transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Explore Full Menu
              </button>
            </motion.div>

            {/* Right Side - Image Grid */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-lg overflow-hidden shadow-md aspect-square"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1666251214795-a1296307d29c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJzaSUyMGZvb2QlMjBjdWlzaW5lfGVufDF8fHx8MTc2NjM5NTkzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Parsi Specialty"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-lg overflow-hidden shadow-md aspect-square"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1649140041688-0f75446e707e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kJTIwZGlzaGVzfGVufDF8fHx8MTc2NjM5NTkzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Indian Snack"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="rounded-lg overflow-hidden shadow-md aspect-square"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1740594967618-23cd757b9291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwc3dlZXRzJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjYzOTU5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Dessert"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="rounded-lg overflow-hidden shadow-md aspect-square"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1636979275740-0c17f82f40d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kY3JhZnRlZCUyMGFydGlzYW4lMjBjaG9jb2xhdGVzfGVufDF8fHx8MTc2NjM5NTkzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Chocolate"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 md:py-28 bg-[#F9F7F4]">
        <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-3xl md:text-4xl lg:text-5xl text-[#6B8A47] mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Our Story.
            </h2>
            <p
              className="text-[#4B2E20]/80 mb-8 leading-relaxed max-w-3xl mx-auto"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              What began as home-cooked meals for friends grew into a catering journey filled with laughter, aromas, and flavor. Every order we deliver still carries that personal touch — the taste of home served with professionalism.
            </p>
            <button
              onClick={() => onPageChange('about')}
              className="inline-block text-[#6B8A47] hover:text-[#D5B36B] transition-colors duration-300 border-b-2 border-[#6B8A47] hover:border-[#D5B36B]"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Read Our Story →
            </button>
          </motion.div>

          {/* Optional Supporting Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 rounded-lg overflow-hidden shadow-xl max-w-2xl mx-auto"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1663530761401-15eefb544889?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZyUyMGhhbmRzfGVufDF8fHx8MTc2NjM5NTkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Cooking with care"
              className="w-full h-auto"
            />
          </motion.div>
        </div>
      </section>

      {/* Trust & Value Section */}
      <section className="py-20 md:py-28 bg-[#F5F3F0]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-3xl md:text-4xl lg:text-5xl text-[#6B8A47] mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Why Jess Catering?
            </h2>
          </motion.div>

          {/* Icon Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Block 1 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-[#6B8A47] mb-6 group-hover:border-[#D5B36B] transition-colors duration-300">
                <Leaf className="w-10 h-10 text-[#6B8A47] group-hover:text-[#D5B36B] transition-colors duration-300" />
              </div>
              <h3
                className="text-[#6B8A47] mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Fresh Ingredients
              </h3>
              <p
                className="text-[#4B2E20]/70"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Locally sourced, always fresh
              </p>
            </motion.div>

            {/* Block 2 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-[#6B8A47] mb-6 group-hover:border-[#D5B36B] transition-colors duration-300">
                <Heart className="w-10 h-10 text-[#6B8A47] group-hover:text-[#D5B36B] transition-colors duration-300" />
              </div>
              <h3
                className="text-[#6B8A47] mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Handcrafted with Care
              </h3>
              <p
                className="text-[#4B2E20]/70"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Every dish made with attention
              </p>
            </motion.div>

            {/* Block 3 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-[#6B8A47] mb-6 group-hover:border-[#D5B36B] transition-colors duration-300">
                <Sparkles className="w-10 h-10 text-[#6B8A47] group-hover:text-[#D5B36B] transition-colors duration-300" />
              </div>
              <h3
                className="text-[#6B8A47] mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Authentic Flavors
              </h3>
              <p
                className="text-[#4B2E20]/70"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Rooted in tradition & heritage
              </p>
            </motion.div>

            {/* Block 4 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-[#6B8A47] mb-6 group-hover:border-[#D5B36B] transition-colors duration-300">
                <Users className="w-10 h-10 text-[#6B8A47] group-hover:text-[#D5B36B] transition-colors duration-300" />
              </div>
              <h3
                className="text-[#6B8A47] mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Personal Service
              </h3>
              <p
                className="text-[#4B2E20]/70"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Warm hospitality, every time
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32 bg-[#F5F3F0]">
        <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-3xl md:text-4xl lg:text-5xl text-[#6B8A47] mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Let's Create Something<br />Delicious Together.
            </h2>
            <p
              className="text-[#4B2E20]/80 mb-10 leading-relaxed max-w-2xl mx-auto"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Whether it's a cozy dinner, a festive gathering, or a box of handcrafted chocolates, we'd love to cook for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onPageChange('contact')}
                className="px-10 py-4 bg-[#6B8A47] text-white rounded-md hover:bg-[#D5B36B] transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Get a Quote
              </button>
              <button
                onClick={() => onPageChange('contact')}
                className="px-10 py-4 border-2 border-[#6B8A47] text-[#6B8A47] rounded-md hover:bg-[#F5F3F0] transition-all duration-300 transform hover:-translate-y-0.5"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
