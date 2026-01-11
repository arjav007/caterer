import { motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react@0.487.0';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVeg?: boolean;
}

interface OrderMenuCardProps {
  item: MenuItem;
  quantity: number;
  onQuantityChange: (id: string, quantity: number) => void;
  layout?: 'vertical' | 'horizontal';
}

export function OrderMenuCard({ item, quantity, onQuantityChange, layout = 'vertical' }: OrderMenuCardProps) {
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
        whileHover={{ y: -2, boxShadow: '0 8px 20px rgba(107, 138, 71, 0.15)' }}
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
              {item.isVeg !== undefined && (
                <div className="absolute top-2 left-2 w-5 h-5 border-2 border-white rounded-sm flex items-center justify-center bg-white/90">
                  <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-4 flex flex-col justify-between">
            <div>
              <h3
                className="text-[#6B8A47] mb-1"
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
                  className="px-4 py-2 bg-[#6B8A47] text-white rounded-lg text-sm transition-colors duration-300 hover:bg-[#D5B36B]"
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
                    className="w-8 h-8 rounded-full border-2 border-[#6B8A47] flex items-center justify-center transition-colors duration-300 hover:border-[#D5B36B] hover:bg-[#D5B36B]/10"
                  >
                    <Minus className="w-4 h-4 text-[#6B8A47]" />
                  </motion.button>
                  <span
                    className="w-6 text-center text-[#2E1B12]"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {quantity}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleIncrement}
                    className="w-8 h-8 rounded-full border-2 border-[#6B8A47] flex items-center justify-center transition-colors duration-300 hover:border-[#D5B36B] hover:bg-[#D5B36B]/10"
                  >
                    <Plus className="w-4 h-4 text-[#6B8A47]" />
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
      whileHover={{ y: -4, boxShadow: '0 12px 28px rgba(107, 138, 71, 0.15)' }}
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
        {item.isVeg !== undefined && (
          <div className="absolute top-3 left-3 w-6 h-6 border-2 border-white rounded-sm flex items-center justify-center bg-white/90">
            <div className={`w-3 h-3 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3
          className="text-[#6B8A47] mb-2"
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
              className="px-6 py-2 bg-[#6B8A47] text-white rounded-lg transition-colors duration-300"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Add to Order
            </motion.button>
          ) : (
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleDecrement}
                className="w-10 h-10 rounded-full border-2 border-[#6B8A47] flex items-center justify-center transition-colors duration-300 hover:border-[#D5B36B] hover:bg-[#D5B36B]/10"
              >
                <Minus className="w-5 h-5 text-[#6B8A47]" />
              </motion.button>
              <span
                className="w-8 text-center text-[#2E1B12]"
                style={{ fontFamily: 'var(--font-body)', fontSize: '1.125rem' }}
              >
                {quantity}
              </span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleIncrement}
                className="w-10 h-10 rounded-full border-2 border-[#6B8A47] flex items-center justify-center transition-colors duration-300 hover:border-[#D5B36B] hover:bg-[#D5B36B]/10"
              >
                <Plus className="w-5 h-5 text-[#6B8A47]" />
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
