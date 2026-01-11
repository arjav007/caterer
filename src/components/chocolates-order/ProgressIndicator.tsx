import { motion } from 'motion/react';

interface ProgressIndicatorProps {
  currentStep: number;
}

const steps = [
  { number: 1, title: 'Select Chocolates', roman: 'I' },
  { number: 2, title: 'Order Details', roman: 'II' },
  { number: 3, title: 'Review', roman: 'III' },
];

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  return (
    <div className="bg-[#F9F7F4] border-b border-[#6B8A47]/10 sticky top-16 z-40">
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center flex-1">
              {/* Step Circle */}
              <div className="flex flex-col items-center">
                <motion.div
                  initial={false}
                  animate={{
                    scale: currentStep === step.number ? 1.1 : 1,
                    backgroundColor: currentStep >= step.number ? '#6B8A47' : '#F9F7F4',
                  }}
                  className={`
                    w-12 h-12 md:w-14 md:h-14 rounded-full border-2 flex items-center justify-center
                    transition-all duration-300
                    ${currentStep >= step.number 
                      ? 'border-[#6B8A47] shadow-lg' 
                      : 'border-[#4B2E20]/30'
                    }
                  `}
                >
                  <span
                    className={`
                      text-lg md:text-xl transition-colors duration-300
                      ${currentStep >= step.number ? 'text-white' : 'text-[#4B2E20]/60'}
                    `}
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {step.roman}
                  </span>
                </motion.div>
                
                {/* Step Title - Hidden on mobile */}
                <div className="mt-2 text-center hidden md:block">
                  <p
                    className={`
                      text-sm transition-colors duration-300 whitespace-nowrap
                      ${currentStep >= step.number 
                        ? 'text-[#6B8A47]' 
                        : 'text-[#4B2E20]/60'
                      }
                    `}
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {step.title}
                  </p>
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-2 md:mx-4 relative">
                  <div className="absolute inset-0 bg-[#4B2E20]/20" />
                  <motion.div
                    initial={false}
                    animate={{
                      scaleX: currentStep > step.number ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-[#6B8A47] origin-left"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Step Title */}
        <div className="mt-4 text-center md:hidden">
          <p
            className="text-sm text-[#6B8A47]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {steps.find(s => s.number === currentStep)?.title}
          </p>
        </div>
      </div>
    </div>
  );
}
