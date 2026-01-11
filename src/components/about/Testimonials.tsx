import { motion, useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Quote } from 'lucide-react@0.487.0';

const testimonials = [
  {
    quote: "Jess Catering transformed our wedding reception into a culinary masterpiece. The Parsi specialties were absolutely divine, and our guests are still talking about those handcrafted chocolates!",
    client: 'Sarah & Michael',
    event: 'Wedding Reception',
  },
  {
    quote: "We've used Jess Catering for three corporate events now, and each time the quality and presentation exceed expectations. The attention to detail and authentic flavors make all the difference.",
    client: 'James Chen',
    event: 'Corporate Event',
  },
  {
    quote: "The samosas and dhokla brought back memories of my childhood. It's rare to find such authentic, home-style cooking with this level of professionalism. Absolutely recommend!",
    client: 'Priya Sharma',
    event: 'Family Gathering',
  },
  {
    quote: "From the first consultation to the final dessert, Jess made our anniversary celebration truly special. Every dish was crafted with care and tasted like it came from a loved one's kitchen.",
    client: 'Robert & Emma',
    event: 'Anniversary Dinner',
  },
  {
    quote: "The chocolates alone are worth ordering from Jess Catering! We ordered custom gift boxes for our clients and the feedback has been overwhelmingly positive. True artisan quality.",
    client: 'Michelle Davis',
    event: 'Corporate Gifts',
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div ref={ref} className="bg-[#F9F7F4] py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl text-center mb-16 text-[#6B8A47]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          What Our Clients Say
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative"
        >
          {/* Testimonial Cards */}
          <div className="relative min-h-[300px] flex items-center justify-center">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={false}
                animate={{
                  opacity: index === currentIndex ? 1 : 0,
                  x: index === currentIndex ? 0 : index < currentIndex ? -100 : 100,
                  position: index === currentIndex ? 'relative' : 'absolute',
                }}
                transition={{ duration: 0.6 }}
                className="w-full"
              >
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg">
                  <Quote className="w-12 h-12 text-[#D5B36B] mb-6 mx-auto" />
                  
                  <p
                    className="text-xl md:text-2xl text-[#4B2E20] italic text-center mb-6 leading-relaxed"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    "{testimonial.quote}"
                  </p>

                  <div className="w-16 h-0.5 bg-[#D5B36B] mx-auto mb-6" />

                  <p
                    className="text-[#6B8A47] text-center mb-1"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {testimonial.client}
                  </p>

                  <p
                    className="text-[#4B2E20]/60 text-center uppercase tracking-wider"
                    style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem' }}
                  >
                    {testimonial.event}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? 'w-8 h-2 bg-[#6B8A47]'
                    : 'w-2 h-2 bg-[#6B8A47]/30 hover:bg-[#6B8A47]/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
