import { motion } from 'motion/react';

interface ProgressIndicatorProps {
  currentStep: number;
}

const steps = [
  { number: 'I', label: 'Select Menu' },
  { number: 'II', label: 'Event Details' },
  { number: 'III', label: 'Review' },
  { number: 'IV', label: 'Confirm' },
];

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  return (
    <div className="sticky top-16 z-40 bg-[#F9F7F4]/95 backdrop-blur-sm border-b border-[#6B8A47]/10 py-6 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Desktop Progress Bar */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Background Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#D5B36B]/30 -translate-y-1/2" />
            
            {/* Active Progress Line */}
            <motion.div
              className="absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-[#D5B36B] to-[#6B8A47] -translate-y-1/2"
              initial={{ width: '0%' }}
              animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            />

            {/* Shimmer Effect */}
            {currentStep < steps.length && (
              <motion.div
                className="absolute top-1/2 h-1 w-20 bg-gradient-to-r from-transparent via-[#D5B36B] to-transparent -translate-y-1/2 blur-sm"
                initial={{ left: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                animate={{ 
                  left: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ 
                  opacity: { duration: 2, repeat: Infinity },
                }}
              />
            )}

            {/* Steps */}
            <div className="relative flex justify-between">
              {steps.map((step, index) => {
                const stepNumber = index + 1;
                const isActive = stepNumber === currentStep;
                const isPast = stepNumber < currentStep;
                const isFuture = stepNumber > currentStep;

                return (
                  <div key={step.number} className="flex flex-col items-center">
                    <motion.div
                      className={`
                        w-12 h-12 rounded-full flex items-center justify-center
                        transition-all duration-300
                        ${isActive ? 'bg-[#6B8A47] shadow-lg shadow-[#6B8A47]/40' : ''}
                        ${isPast ? 'bg-[#D5B36B] border-2 border-[#D5B36B]' : ''}
                        ${isFuture ? 'bg-white border-2 border-[#D5B36B]/40' : ''}
                      `}
                      initial={{ scale: 0.8 }}
                      animate={{ 
                        scale: isActive ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <span
                        className={`
                          transition-colors duration-300
                          ${isActive || isPast ? 'text-white' : 'text-[#4B2E20]/40'}
                        `}
                        style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem' }}
                      >
                        {step.number}
                      </span>
                    </motion.div>
                    <motion.p
                      className={`
                        mt-3 text-sm transition-colors duration-300
                        ${isActive ? 'text-[#6B8A47]' : 'text-[#4B2E20]/60'}
                      `}
                      style={{ fontFamily: 'var(--font-body)' }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {step.label}
                    </motion.p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Progress Bar */}
        <div className="md:hidden">
          <div className="flex items-center justify-between mb-3">
            <div className="flex-1 h-1 bg-[#D5B36B]/30 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#D5B36B] to-[#6B8A47]"
                initial={{ width: '0%' }}
                animate={{ width: `${(currentStep / steps.length) * 100}%` }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
              />
            </div>
            <span
              className="ml-4 text-[#4B2E20]/60"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem' }}
            >
              {currentStep} / {steps.length}
            </span>
          </div>
          <p
            className="text-center text-[#6B8A47]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {steps[currentStep - 1].label}
          </p>
        </div>
      </div>
    </div>
  );
}
