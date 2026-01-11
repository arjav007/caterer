import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { 
  MapPin, 
  Mail, 
  Phone, 
  User, 
  MessageSquare,
  Instagram,
  Facebook,
  MessageCircle
} from 'lucide-react@0.487.0';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';

export function ContactForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div ref={ref} className="bg-[#F9F7F4] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2
                className="text-3xl md:text-4xl mb-8 text-[#6B8A47]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Contact Details
              </h2>

              <div className="space-y-6">
                {/* Name */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full border-2 border-[#6B8A47] flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:border-[#D5B36B] group-hover:bg-[#D5B36B]/10">
                    <User className="w-5 h-5 text-[#6B8A47] transition-colors duration-300 group-hover:text-[#D5B36B]" />
                  </div>
                  <div>
                    <p
                      className="text-[#2E1B12]"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      Jerestene Saher
                    </p>
                  </div>
                </motion.div>

                {/* Address */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full border-2 border-[#6B8A47] flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:border-[#D5B36B] group-hover:bg-[#D5B36B]/10">
                    <MapPin className="w-5 h-5 text-[#6B8A47] transition-colors duration-300 group-hover:text-[#D5B36B]" />
                  </div>
                  <div>
                    <p
                      className="text-[#2E1B12]"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      56 McDougall Pl, Truganina VIC 3029
                    </p>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full border-2 border-[#6B8A47] flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:border-[#D5B36B] group-hover:bg-[#D5B36B]/10">
                    <Mail className="w-5 h-5 text-[#6B8A47] transition-colors duration-300 group-hover:text-[#D5B36B]" />
                  </div>
                  <div>
                    <a
                      href="mailto:request@jesscateringservices.com.au"
                      className="text-[#2E1B12] hover:text-[#D5B36B] transition-colors duration-300"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      request@jesscateringservices.com.au
                    </a>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full border-2 border-[#6B8A47] flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:border-[#D5B36B] group-hover:bg-[#D5B36B]/10">
                    <Phone className="w-5 h-5 text-[#6B8A47] transition-colors duration-300 group-hover:text-[#D5B36B]" />
                  </div>
                  <div>
                    <a
                      href="tel:0415282931"
                      className="text-[#2E1B12] hover:text-[#D5B36B] transition-colors duration-300"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      0415 282 931
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Brand Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="pt-6 border-t border-[#6B8A47]/20"
            >
              <p
                className="text-lg text-[#4B2E20] italic leading-relaxed"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                "Food tastes better when shared — let's start planning your next gathering."
              </p>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex gap-4"
            >
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: MessageCircle, href: '#', label: 'WhatsApp' },
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ y: -2, scale: 1.05 }}
                    className="w-12 h-12 rounded-full border-2 border-[#6B8A47] flex items-center justify-center transition-all duration-300 hover:border-[#D5B36B] hover:bg-[#D5B36B]/10 hover:shadow-lg hover:shadow-[#D5B36B]/20"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5 text-[#6B8A47]" />
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white p-8 md:p-10 rounded-2xl shadow-lg"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* First Name */}
                <div className="space-y-2">
                  <Label
                    htmlFor="firstName"
                    className="text-[#4B2E20]/60 uppercase tracking-wider"
                  >
                    First Name
                  </Label>
                  <div className="relative">
                    <Input
                      id="firstName"
                      name="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="border-[#6B8A47] focus:border-[#D5B36B] transition-colors duration-300"
                    />
                  </div>
                </div>

                {/* Last Name */}
                <div className="space-y-2">
                  <Label
                    htmlFor="lastName"
                    className="text-[#4B2E20]/60 uppercase tracking-wider"
                  >
                    Last Name
                  </Label>
                  <div className="relative">
                    <Input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="border-[#6B8A47] focus:border-[#D5B36B] transition-colors duration-300"
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2 mb-6">
                <Label
                  htmlFor="email"
                  className="text-[#4B2E20]/60 uppercase tracking-wider"
                >
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="border-[#6B8A47] focus:border-[#D5B36B] transition-colors duration-300"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2 mb-6">
                <Label
                  htmlFor="phone"
                  className="text-[#4B2E20]/60 uppercase tracking-wider"
                >
                  Phone
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="border-[#6B8A47] focus:border-[#D5B36B] transition-colors duration-300"
                />
              </div>

              {/* Message */}
              <div className="space-y-2 mb-6">
                <Label
                  htmlFor="message"
                  className="text-[#4B2E20]/60 uppercase tracking-wider"
                >
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="border-[#6B8A47] focus:border-[#D5B36B] transition-colors duration-300 resize-none"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ y: -2, backgroundColor: '#D5B36B' }}
                className="w-full py-4 bg-[#6B8A47] text-white rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Send Message
              </motion.button>

              {/* Reassurance Text */}
              <p
                className="text-center text-[#4B2E20]/60 mt-4"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem' }}
              >
                We usually reply within 24 hours.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
