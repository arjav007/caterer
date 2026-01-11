import { motion } from 'motion/react';
import { Pencil, Trash2 } from 'lucide-react@0.487.0';
import { Checkbox } from '../ui/checkbox';
import { useState } from 'react';

interface MenuItem {
  id: string;
  name: string;
  price: number;
}

interface EventDetails {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  guestCount: string;
  deliveryType: string;
  address: string;
  deliveryDate: string;
  paymentMethod: string;
  message: string;
}

interface StepReviewProps {
  menuItems: MenuItem[];
  selectedItems: Record<string, number>;
  eventDetails: EventDetails;
  onQuantityChange: (id: string, quantity: number) => void;
  onProceed: () => void;
  onBack: () => void;
}

export function StepReview({ 
  menuItems, 
  selectedItems, 
  eventDetails, 
  onQuantityChange,
  onProceed, 
  onBack 
}: StepReviewProps) {
  const [isConfirmed, setIsConfirmed] = useState(false);

  const orderItems = Object.entries(selectedItems)
    .filter(([_, quantity]) => quantity > 0)
    .map(([id, quantity]) => {
      const item = menuItems.find((item) => item.id === id);
      return {
        id,
        name: item?.name || '',
        price: item?.price || 0,
        quantity,
        total: (item?.price || 0) * quantity,
      };
    });

  const subtotal = orderItems.reduce((sum, item) => sum + item.total, 0);
  const deliveryFee = eventDetails.deliveryType === 'delivery' ? 25 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="bg-[#FFF9F3] min-h-screen py-12 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl md:text-4xl text-[#6B8A47] mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Review Your Order
          </h2>
          <p
            className="text-[#4B2E20]/70"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Confirm your dishes and event details before submitting.
          </p>
        </motion.div>

        {/* Review Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#F9F7F4] rounded-2xl border-4 border-[#D5B36B] shadow-xl p-6 md:p-10"
        >
          {/* Order Items */}
          <div className="mb-8">
            <h3
              className="text-xl text-[#6B8A47] mb-6 pb-3 border-b border-[#D5B36B]/30"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Your Dishes
            </h3>
            <div className="space-y-4">
              {orderItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center justify-between py-4 border-b border-[#6B8A47]/10"
                >
                  <div className="flex-1">
                    <p
                      className="text-[#2E1B12] mb-1"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {item.name}
                    </p>
                    <p
                      className="text-[#4B2E20]/60 text-sm"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      ${item.price} × {item.quantity}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <p
                      className="text-[#D5B36B]"
                      style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem' }}
                    >
                      ${item.total.toFixed(2)}
                    </p>
                    
                    {/* Edit Quantity */}
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onQuantityChange(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full border border-[#6B8A47]/40 flex items-center justify-center hover:border-[#6B8A47] hover:bg-[#6B8A47]/10 transition-all duration-200"
                        aria-label="Decrease quantity"
                      >
                        <span className="text-[#6B8A47]">−</span>
                      </motion.button>
                      <span
                        className="w-6 text-center text-[#2E1B12]"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {item.quantity}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full border border-[#6B8A47]/40 flex items-center justify-center hover:border-[#6B8A47] hover:bg-[#6B8A47]/10 transition-all duration-200"
                        aria-label="Increase quantity"
                      >
                        <span className="text-[#6B8A47]">+</span>
                      </motion.button>
                    </div>

                    {/* Delete */}
                    <motion.button
                      whileHover={{ scale: 1.1, color: '#D5B36B' }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => onQuantityChange(item.id, 0)}
                      className="text-[#4B2E20]/40 hover:text-[#D5B36B] transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="mb-8 pb-8 border-b border-[#D5B36B]/30">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span
                  className="text-[#4B2E20]/70"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Subtotal
                </span>
                <span
                  className="text-[#2E1B12]"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem' }}
                >
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span
                  className="text-[#4B2E20]/70"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Delivery Fee
                </span>
                <span
                  className="text-[#2E1B12]"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem' }}
                >
                  ${deliveryFee.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-[#6B8A47]/20">
                <span
                  className="text-[#6B8A47]"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '1.125rem' }}
                >
                  Final Total
                </span>
                <span
                  className="text-[#6B8A47]"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem' }}
                >
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Event Details Summary */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#D5B36B]/30">
              <h3
                className="text-xl text-[#6B8A47]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Event Details
              </h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={onBack}
                className="text-[#D5B36B] flex items-center gap-2 text-sm hover:text-[#6B8A47] transition-colors"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                <Pencil className="w-4 h-4" />
                Edit
              </motion.button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Name', value: eventDetails.name },
                { label: 'Email', value: eventDetails.email },
                { label: 'Phone', value: eventDetails.phone },
                { label: 'Event Type', value: eventDetails.eventType },
                { label: 'Guests', value: eventDetails.guestCount },
                { label: 'Delivery', value: eventDetails.deliveryType },
                { label: 'Date', value: eventDetails.deliveryDate },
                { label: 'Payment', value: eventDetails.paymentMethod || 'Not specified' },
              ].map((detail, index) => (
                <motion.div
                  key={detail.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index }}
                  className="flex flex-col"
                >
                  <span
                    className="text-[#4B2E20]/60 text-xs uppercase tracking-wider mb-1"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {detail.label}
                  </span>
                  <span
                    className="text-[#2E1B12]"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {detail.value}
                  </span>
                </motion.div>
              ))}
            </div>
            {eventDetails.address && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 pt-4 border-t border-[#6B8A47]/10"
              >
                <span
                  className="text-[#4B2E20]/60 text-xs uppercase tracking-wider mb-1 block"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Address
                </span>
                <span
                  className="text-[#2E1B12]"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {eventDetails.address}
                </span>
              </motion.div>
            )}
            {eventDetails.message && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4 pt-4 border-t border-[#6B8A47]/10"
              >
                <span
                  className="text-[#4B2E20]/60 text-xs uppercase tracking-wider mb-1 block"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Special Notes
                </span>
                <span
                  className="text-[#2E1B12]"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {eventDetails.message}
                </span>
              </motion.div>
            )}
          </div>

          {/* Confirmation Checkbox */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-start gap-3 mb-8 p-4 bg-white/50 rounded-lg"
          >
            <Checkbox
              id="confirm"
              checked={isConfirmed}
              onCheckedChange={(checked) => setIsConfirmed(checked as boolean)}
              className="mt-1 border-[#6B8A47] data-[state=checked]:bg-[#6B8A47]"
            />
            <label
              htmlFor="confirm"
              className="text-[#2E1B12] cursor-pointer"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              I confirm that all details are correct and I understand that pricing will be finalized upon confirmation.
            </label>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBack}
              className="flex-1 py-4 bg-transparent border-2 border-[#6B8A47] text-[#6B8A47] rounded-lg transition-all duration-300 hover:bg-[#FAF8F5] hover:border-[#D5B36B] hover:text-[#D5B36B]"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Back to Details
            </motion.button>

            <motion.button
              whileHover={{ y: -2, backgroundColor: isConfirmed ? '#D5B36B' : undefined }}
              whileTap={{ scale: isConfirmed ? 0.98 : 1 }}
              onClick={onProceed}
              disabled={!isConfirmed}
              className={`
                flex-1 py-4 rounded-lg transition-all duration-300
                ${isConfirmed
                  ? 'bg-[#6B8A47] text-white shadow-md hover:shadow-lg cursor-pointer'
                  : 'bg-[#6B8A47]/40 text-white/60 cursor-not-allowed'
                }
              `}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Submit Order
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
