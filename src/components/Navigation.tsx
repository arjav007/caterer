import { motion } from 'motion/react';

interface NavigationProps {
  currentPage: 'home' | 'menu' | 'about' | 'contact' | 'order' | 'chocolates-order';
  onPageChange: (page: 'home' | 'menu' | 'about' | 'contact' | 'order' | 'chocolates-order') => void;
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F9F7F4]/95 backdrop-blur-sm border-b border-[#6B8A47]/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => onPageChange('home')}
          className="text-xl md:text-2xl text-[#6B8A47] hover:text-[#D5B36B] transition-colors duration-300"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Jess Catering
        </button>

        {/* Navigation Links */}
        <div className="flex items-center gap-4 md:gap-6 lg:gap-8">
          <button
            onClick={() => onPageChange('home')}
            className="relative"
          >
            <span
              className={`text-sm md:text-base transition-colors duration-300 ${
                currentPage === 'home'
                  ? 'text-[#6B8A47]'
                  : 'text-[#4B2E20]/60 hover:text-[#D5B36B]'
              }`}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Home
            </span>
            {currentPage === 'home' && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#6B8A47]"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </button>

          <button
            onClick={() => onPageChange('menu')}
            className="relative"
          >
            <span
              className={`text-sm md:text-base transition-colors duration-300 ${
                currentPage === 'menu'
                  ? 'text-[#6B8A47]'
                  : 'text-[#4B2E20]/60 hover:text-[#D5B36B]'
              }`}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Menu
            </span>
            {currentPage === 'menu' && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#6B8A47]"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </button>

          <button
            onClick={() => onPageChange('about')}
            className="relative"
          >
            <span
              className={`text-sm md:text-base transition-colors duration-300 ${
                currentPage === 'about'
                  ? 'text-[#6B8A47]'
                  : 'text-[#4B2E20]/60 hover:text-[#D5B36B]'
              }`}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <span className="hidden sm:inline">About Us</span>
              <span className="sm:hidden">About</span>
            </span>
            {currentPage === 'about' && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#6B8A47]"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </button>

          <button
            onClick={() => onPageChange('contact')}
            className="relative"
          >
            <span
              className={`text-sm md:text-base transition-colors duration-300 ${
                currentPage === 'contact'
                  ? 'text-[#6B8A47]'
                  : 'text-[#4B2E20]/60 hover:text-[#D5B36B]'
              }`}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Contact
            </span>
            {currentPage === 'contact' && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#6B8A47]"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </button>

          <button
            onClick={() => onPageChange('order')}
            className="relative"
          >
            <span
              className={`text-sm md:text-base transition-colors duration-300 ${
                currentPage === 'order'
                  ? 'text-[#6B8A47]'
                  : 'text-[#4B2E20]/60 hover:text-[#D5B36B]'
              }`}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <span className="hidden lg:inline">Catering Order</span>
              <span className="lg:hidden">Catering</span>
            </span>
            {currentPage === 'order' && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#6B8A47]"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </button>

          <button
            onClick={() => onPageChange('chocolates-order')}
            className="relative"
          >
            <span
              className={`text-sm md:text-base transition-colors duration-300 ${
                currentPage === 'chocolates-order'
                  ? 'text-[#6B8A47]'
                  : 'text-[#4B2E20]/60 hover:text-[#D5B36B]'
              }`}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <span className="hidden lg:inline">Chocolates Order</span>
              <span className="lg:hidden">Chocolates</span>
            </span>
            {currentPage === 'chocolates-order' && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#6B8A47]"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}