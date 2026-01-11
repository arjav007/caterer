import { motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react@0.487.0';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ChocolateItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVegan?: boolean;
}

interface ChocolateOrderCardProps {
  item: ChocolateItem;
  quantity: number;
  onQuantityChange: (id: string, quantity: number) => void;
  layout?: 'vertical' | 'horizontal';
}

export function ChocolateOrderCard({ item, quantity, onQuantityChange, layout = 'vertical' }: ChocolateOrderCardProps) {
  const handleIncrement = () => {
    onQuantityChange(item.id, quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 0) {
      onQuantityChange(item.id, quantity - 1);
    }
  };

  if (layout === 'horizontal') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        whileHover={{ y: -2, boxShadow: '0 8px 20px rgba(75, 46, 32, 0.15)' }}
        className={`
          bg-[#F9F7F4] rounded-xl overflow-hidden shadow-sm
          transition-all duration-300
          ${quantity > 0 ? 'ring-2 ring-[#D5B36B]' : 'hover:ring-2 hover:ring-[#D5B36B]/40'}
        `}
      >
        <div className="flex">
          {/* Image */}
          <div className="w-2/5 flex-shrink-0">
            <div className="relative h-full min-h-[140px]">
              <ImageWithFallback
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              {item.isVegan !== undefined && (
                <div className="absolute top-2 left-2 px-2 py-1 bg-white/90 rounded-md">
                  <span className={`text-xs ${item.isVegan ? 'text-green-700' : 'text-[#4B2E20]'}`}>
                    {item.isVegan ? 'Vegan' : ''}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-4 flex flex-col justify-between">
            <div>
              <h3
                className="text-[#4B2E20] mb-1"
                style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem' }}
              >
                {item.name}
              </h3>
              <p
                className="text-[#4B2E20]/70 text-sm mb-2 line-clamp-2"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {item.description}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <span
                className="text-[#D5B36B]"
                style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem' }}
              >
                ${item.price}
              </span>

              {quantity === 0 ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleIncrement}
                  className="px-4 py-2 bg-[#4B2E20] text-white rounded-lg text-sm transition-colors duration-300 hover:bg-[#D5B36B]"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Add
                </motion.button>
              ) : (
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleDecrement}
                    className="w-8 h-8 rounded-full border-2 border-[#4B2E20] flex items-center justify-center transition-colors duration-300 hover:border-[#D5B36B] hover:bg-[#D5B36B]/10"
                  >
                    <Minus className="w-4 h-4 text-[#4B2E20]" />
                  </motion.button>
                  <span
                    className="w-6 text-center text-[#4B2E20]"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {quantity}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleIncrement}
                    className="w-8 h-8 rounded-full border-2 border-[#4B2E20] flex items-center justify-center transition-colors duration-300 hover:border-[#D5B36B] hover:bg-[#D5B36B]/10"
                  >
                    <Plus className="w-4 h-4 text-[#4B2E20]" />
                  </motion.button>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Vertical Layout (Desktop)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -4, boxShadow: '0 12px 28px rgba(75, 46, 32, 0.15)' }}
      className={`
        bg-[#F9F7F4] rounded-xl overflow-hidden shadow-md
        transition-all duration-300
        ${quantity > 0 ? 'ring-2 ring-[#D5B36B]' : 'hover:ring-2 hover:ring-[#D5B36B]/40'}
      `}
    >
      {/* Image */}
      <div className="relative aspect-[3/2] overflow-hidden">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        {item.isVegan && (
          <div className="absolute top-3 left-3 px-3 py-1.5 bg-white/95 rounded-md shadow-sm">
            <span className="text-sm text-green-700" style={{ fontFamily: 'var(--font-body)' }}>
              Vegan
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3
          className="text-[#4B2E20] mb-2"
          style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem' }}
        >
          {item.name}
        </h3>
        <p
          className="text-[#4B2E20]/70 mb-4"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {item.description}
        </p>

        <div className="flex items-center justify-between">
          <span
            className="text-[#D5B36B]"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem' }}
          >
            ${item.price}
          </span>

          {quantity === 0 ? (
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: '#D5B36B' }}
              whileTap={{ scale: 0.95 }}
              onClick={handleIncrement}
              className="px-6 py-2 bg-[#4B2E20] text-white rounded-lg transition-colors duration-300"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Add to Cart
            </motion.button>
          ) : (
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleDecrement}
                className="w-10 h-10 rounded-full border-2 border-[#4B2E20] flex items-center justify-center transition-colors duration-300 hover:border-[#D5B36B] hover:bg-[#D5B36B]/10"
              >
                <Minus className="w-5 h-5 text-[#4B2E20]" />
              </motion.button>
              <span
                className="w-8 text-center text-[#4B2E20]"
                style={{ fontFamily: 'var(--font-body)', fontSize: '1.125rem' }}
              >
                {quantity}
              </span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleIncrement}
                className="w-10 h-10 rounded-full border-2 border-[#4B2E20] flex items-center justify-center transition-colors duration-300 hover:border-[#D5B36B] hover:bg-[#D5B36B]/10"
              >
                <Plus className="w-5 h-5 text-[#4B2E20]" />
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
