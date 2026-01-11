import { motion } from 'motion/react';
import { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface OrderDetails {
  name: string;
  email: string;
  phone: string;
  orderType: string;
  deliveryType: string;
  address: string;
  deliveryDate: string;
  paymentMethod: string;
  message: string;
}

interface StepOrderDetailsProps {
  orderDetails: OrderDetails;
  onDetailsChange: (details: OrderDetails) => void;
  onProceed: () => void;
  onBack: () => void;
}

export function StepOrderDetails({ orderDetails, onDetailsChange, onProceed, onBack }: StepOrderDetailsProps) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (field: keyof OrderDetails, value: string) => {
    onDetailsChange({ ...orderDetails, [field]: value });
  };

  const isFormValid = 
    orderDetails.name &&
    orderDetails.email &&
    orderDetails.phone &&
    orderDetails.deliveryType &&
    orderDetails.deliveryDate;

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl md:text-4xl text-[#4B2E20] mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Your Order Details
          </h2>
          <p
            className="text-[#4B2E20]/70"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Share a few details so we can deliver your chocolates with care.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white/50 rounded-2xl p-6 md:p-10 backdrop-blur-sm"
        >
          <div className="space-y-8">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-2"
              >
                <Label
                  htmlFor="name"
                  className="text-[#4B2E20]/60 uppercase tracking-wider text-xs"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Full Name *
                </Label>
                <div className="relative">
                  <Input
                    id="name"
                    value={orderDetails.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Enter your name"
                    className="bg-transparent border-0 border-b-2 border-[#D5B36B] rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#4B2E20] transition-all duration-300"
                    style={{ fontFamily: 'var(--font-body)' }}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#D5B36B] to-[#4B2E20]"
                    initial={{ width: '0%' }}
                    animate={{ width: focusedField === 'name' ? '100%' : '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="space-y-2"
              >
                <Label
                  htmlFor="email"
                  className="text-[#4B2E20]/60 uppercase tracking-wider text-xs"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Email Address *
                </Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    value={orderDetails.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="your@email.com"
                    className="bg-transparent border-0 border-b-2 border-[#D5B36B] rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#4B2E20] transition-all duration-300"
                    style={{ fontFamily: 'var(--font-body)' }}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#D5B36B] to-[#4B2E20]"
                    initial={{ width: '0%' }}
                    animate={{ width: focusedField === 'email' ? '100%' : '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            </div>

            {/* Phone & Order Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phone */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-2"
              >
                <Label
                  htmlFor="phone"
                  className="text-[#4B2E20]/60 uppercase tracking-wider text-xs"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Phone Number *
                </Label>
                <div className="relative">
                  <Input
                    id="phone"
                    type="tel"
                    value={orderDetails.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="04XX XXX XXX"
                    className="bg-transparent border-0 border-b-2 border-[#D5B36B] rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#4B2E20] transition-all duration-300"
                    style={{ fontFamily: 'var(--font-body)' }}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#D5B36B] to-[#4B2E20]"
                    initial={{ width: '0%' }}
                    animate={{ width: focusedField === 'phone' ? '100%' : '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>

              {/* Order Type */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="space-y-2"
              >
                <Label
                  htmlFor="orderType"
                  className="text-[#4B2E20]/60 uppercase tracking-wider text-xs"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Order Type
                </Label>
                <Select value={orderDetails.orderType} onValueChange={(value) => handleChange('orderType', value)}>
                  <SelectTrigger className="bg-transparent border-0 border-b-2 border-[#D5B36B] rounded-none px-0 focus:ring-0 focus:border-[#4B2E20]">
                    <SelectValue placeholder="Select order type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gift">Gift</SelectItem>
                    <SelectItem value="personal">Personal</SelectItem>
                    <SelectItem value="corporate">Corporate Gift</SelectItem>
                    <SelectItem value="event">Event</SelectItem>
                  </SelectContent>
                </Select>
              </motion.div>
            </div>

            {/* Delivery Type & Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Delivery Type */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-2"
              >
                <Label
                  htmlFor="deliveryType"
                  className="text-[#4B2E20]/60 uppercase tracking-wider text-xs"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Delivery Type *
                </Label>
                <Select value={orderDetails.deliveryType} onValueChange={(value) => handleChange('deliveryType', value)}>
                  <SelectTrigger className="bg-transparent border-0 border-b-2 border-[#D5B36B] rounded-none px-0 focus:ring-0 focus:border-[#4B2E20]">
                    <SelectValue placeholder="Select delivery type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="delivery">Delivery</SelectItem>
                    <SelectItem value="pickup">Pickup</SelectItem>
                  </SelectContent>
                </Select>
              </motion.div>

              {/* Delivery Date */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="space-y-2"
              >
                <Label
                  htmlFor="deliveryDate"
                  className="text-[#4B2E20]/60 uppercase tracking-wider text-xs"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Delivery Date *
                </Label>
                <div className="relative">
                  <Input
                    id="deliveryDate"
                    type="date"
                    value={orderDetails.deliveryDate}
                    onChange={(e) => handleChange('deliveryDate', e.target.value)}
                    onFocus={() => setFocusedField('deliveryDate')}
                    onBlur={() => setFocusedField(null)}
                    className="bg-transparent border-0 border-b-2 border-[#D5B36B] rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#4B2E20] transition-all duration-300"
                    style={{ fontFamily: 'var(--font-body)' }}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#D5B36B] to-[#4B2E20]"
                    initial={{ width: '0%' }}
                    animate={{ width: focusedField === 'deliveryDate' ? '100%' : '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            </div>

            {/* Address & Payment Method */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Address */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-2"
              >
                <Label
                  htmlFor="address"
                  className="text-[#4B2E20]/60 uppercase tracking-wider text-xs"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Delivery Address
                </Label>
                <div className="relative">
                  <Input
                    id="address"
                    value={orderDetails.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    onFocus={() => setFocusedField('address')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Street address"
                    className="bg-transparent border-0 border-b-2 border-[#D5B36B] rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#4B2E20] transition-all duration-300"
                    style={{ fontFamily: 'var(--font-body)' }}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#D5B36B] to-[#4B2E20]"
                    initial={{ width: '0%' }}
                    animate={{ width: focusedField === 'address' ? '100%' : '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="space-y-2"
              >
                <Label
                  htmlFor="paymentMethod"
                  className="text-[#4B2E20]/60 uppercase tracking-wider text-xs"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Preferred Payment Method
                </Label>
                <Select value={orderDetails.paymentMethod} onValueChange={(value) => handleChange('paymentMethod', value)}>
                  <SelectTrigger className="bg-transparent border-0 border-b-2 border-[#D5B36B] rounded-none px-0 focus:ring-0 focus:border-[#4B2E20]">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                    <SelectItem value="card">Credit/Debit Card</SelectItem>
                  </SelectContent>
                </Select>
              </motion.div>
            </div>

            {/* Additional Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-2"
            >
              <Label
                htmlFor="message"
                className="text-[#4B2E20]/60 uppercase tracking-wider text-xs"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Additional Notes
              </Label>
              <Textarea
                id="message"
                value={orderDetails.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Any special requests or gift messages?"
                rows={4}
                className="bg-transparent border-2 border-[#D5B36B] focus:border-[#4B2E20] transition-all duration-300 resize-none"
                style={{ fontFamily: 'var(--font-body)' }}
              />
            </motion.div>
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBack}
              className="flex-1 py-4 bg-transparent border-2 border-[#4B2E20] text-[#4B2E20] rounded-lg transition-all duration-300 hover:bg-[#FAF8F5] hover:border-[#D5B36B] hover:text-[#D5B36B]"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Back to Chocolates
            </motion.button>

            <motion.button
              whileHover={{ y: -2, backgroundColor: isFormValid ? '#D5B36B' : undefined }}
              whileTap={{ scale: isFormValid ? 0.98 : 1 }}
              onClick={onProceed}
              disabled={!isFormValid}
              className={`
                flex-1 py-4 rounded-lg transition-all duration-300
                ${isFormValid
                  ? 'bg-[#4B2E20] text-white shadow-md hover:shadow-lg cursor-pointer'
                  : 'bg-[#4B2E20]/40 text-white/60 cursor-not-allowed'
                }
              `}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Review Order
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
