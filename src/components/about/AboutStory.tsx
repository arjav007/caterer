import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const stories = [
  {
    title: 'How It All Began',
    text: "It all started with a passion passed down from my mother. As a teenager, I helped her in the kitchen every day — learning that cooking is both art and love. Those early memories shaped everything Jess Catering stands for today.",
    image: 'https://images.unsplash.com/photo-1715733502435-d1fca0ab4273?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRlcmluZyUyMGZvb2QlMjBwcmVwYXJhdGlvbnxlbnwxfHx8fDE3NjEyMDg4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imagePosition: 'left',
  },
  {
    title: "From Family Kitchen to Melbourne's Favorite",
    text: "What began as home-cooked meals for friends grew into a full-fledged catering journey filled with laughter, aromas, and flavor. Every order we deliver still carries that personal touch — the taste of home served with professionalism.",
    image: 'https://images.unsplash.com/photo-1646082192921-272df4780996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBtYWtpbmclMjBhcnRpc2FufGVufDF8fHx8MTc2MTIwODg2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    imagePosition: 'right',
  },
];

export function AboutStory() {
  return (
    <div className="bg-white py-24">
      {stories.map((story, index) => (
        <StorySection
          key={story.title}
          {...story}
          index={index}
        />
      ))}
    </div>
  );
}

function StorySection({
  title,
  text,
  image,
  imagePosition,
  index,
}: {
  title: string;
  text: string;
  image: string;
  imagePosition: 'left' | 'right';
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <div
      ref={ref}
      className={`max-w-7xl mx-auto px-6 ${index > 0 ? 'mt-24' : ''}`}
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
          imagePosition === 'right' ? 'lg:grid-flow-dense' : ''
        }`}
      >
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: imagePosition === 'left' ? -30 : 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: imagePosition === 'left' ? -30 : 30 }}
          transition={{ duration: 0.8 }}
          className={`${imagePosition === 'right' ? 'lg:col-start-2' : ''}`}
        >
          <div className="relative overflow-hidden rounded-2xl shadow-xl group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            >
              <ImageWithFallback
                src={image}
                alt={title}
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: imagePosition === 'left' ? 30 : -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: imagePosition === 'left' ? 30 : -30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`bg-[#F9F7F4] p-8 md:p-12 rounded-2xl ${
            imagePosition === 'right' ? 'lg:col-start-1 lg:row-start-1' : ''
          }`}
        >
          <h3
            className="text-3xl md:text-4xl mb-4 text-[#6B8A47]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {title}
          </h3>

          <div className="w-16 h-0.5 bg-[#D5B36B] mb-6" />

          <p
            className="text-lg text-[#4B2E20]/80 leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {text}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
