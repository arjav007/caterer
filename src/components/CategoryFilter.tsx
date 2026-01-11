import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryFilter({ categories, activeCategory, onCategoryChange }: CategoryFilterProps) {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setIsSticky(offset > 700);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`${isSticky ? 'fixed top-0 left-0 right-0 z-50 shadow-md' : 'relative'} bg-[#F9F7F4]/95 backdrop-blur-sm py-6 transition-all duration-300`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-center gap-3 overflow-x-auto scrollbar-hide pb-2">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`px-6 py-2.5 rounded-full whitespace-nowrap transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-[#6B8A47] text-white shadow-md'
                  : 'bg-white border-2 border-[#6B8A47] text-[#4B2E20] hover:border-[#D5B36B] hover:text-[#D5B36B]'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
