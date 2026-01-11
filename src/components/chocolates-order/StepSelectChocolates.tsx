import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ChocolateOrderCard } from './ChocolateOrderCard';
import { ChocolateCartSidebar, FloatingCartButton } from './ChocolateCartSidebar';

interface ChocolateItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVegan?: boolean;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface StepSelectChocolatesProps {
  chocolateItems: ChocolateItem[];
  selectedItems: Record<string, number>;
  onQuantityChange: (id: string, quantity: number) => void;
  onProceed: () => void;
}

const categories = ['All', 'Truffles', 'Bonbons', 'Pralines', 'Bark & Slabs', 'Vegan'];

export function StepSelectChocolates({ chocolateItems, selectedItems, onQuantityChange, onProceed }: StepSelectChocolatesProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const filteredItems = activeCategory === 'All'
    ? chocolateItems
    : chocolateItems.filter((item) => item.category === activeCategory);

  const cartItems: CartItem[] = Object.entries(selectedItems)
    .filter(([_, quantity]) => quantity > 0)
    .map(([id, quantity]) => {
      const item = chocolateItems.find((item) => item.id === id);
      return {
        id,
        name: item?.name || '',
        price: item?.price || 0,
        quantity,
      };
    });

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-[#F9F7F4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        {/* Filter Bar */}
        <div className="mb-8 overflow-x-auto scrollbar-hide">
          <div className="flex gap-3 pb-2 min-w-max md:min-w-0 md:justify-center">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`
                  px-6 py-2.5 rounded-full transition-all duration-300 whitespace-nowrap
                  ${activeCategory === category
                    ? 'bg-[#4B2E20] text-white shadow-md'
                    : 'bg-transparent border-2 border-[#4B2E20] text-[#4B2E20] hover:bg-[#D5B36B] hover:border-[#D5B36B] hover:text-white'
                  }
                `}
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Menu Grid with Cart Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chocolate Items */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Desktop: Vertical Cards */}
                <div className="hidden md:block space-y-6">
                  {filteredItems.map((item) => (
                    <ChocolateOrderCard
                      key={item.id}
                      item={item}
                      quantity={selectedItems[item.id] || 0}
                      onQuantityChange={onQuantityChange}
                      layout="vertical"
                    />
                  ))}
                </div>

                {/* Mobile: Horizontal Cards */}
                <div className="md:hidden space-y-4">
                  {filteredItems.map((item) => (
                    <ChocolateOrderCard
                      key={item.id}
                      item={item}
                      quantity={selectedItems[item.id] || 0}
                      onQuantityChange={onQuantityChange}
                      layout="horizontal"
                    />
                  ))}
                </div>

                {filteredItems.length === 0 && (
                  <div className="text-center py-12">
                    <p
                      className="text-[#4B2E20]/60"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      No chocolates found in this category.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop Cart Sidebar */}
          <div className="hidden lg:block">
            <ChocolateCartSidebar
              items={cartItems}
              onProceed={onProceed}
              isMobile={false}
            />
          </div>
        </div>
      </div>

      {/* Mobile Floating Cart Button */}
      <FloatingCartButton
        itemCount={totalItems}
        onClick={() => setIsMobileCartOpen(true)}
      />

      {/* Mobile Cart Drawer */}
      <ChocolateCartSidebar
        items={cartItems}
        isOpen={isMobileCartOpen}
        onClose={() => setIsMobileCartOpen(false)}
        onProceed={() => {
          setIsMobileCartOpen(false);
          onProceed();
        }}
        isMobile={true}
      />
    </div>
  );
}
