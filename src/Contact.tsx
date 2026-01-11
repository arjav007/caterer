import { ContactHero } from './components/contact/ContactHero';
import { ContactForm } from './components/contact/ContactForm';
import { ServiceArea } from './components/contact/ServiceArea';
import { ContactCTA } from './components/contact/ContactCTA';
import { Footer } from './components/Footer';

interface ContactProps {
  onViewMenu?: () => void;
}

export default function Contact({ onViewMenu }: ContactProps) {
  const handleGetQuote = () => {
    // Scroll to form
    const formSection = document.querySelector('form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <ContactHero />

      {/* Contact Information + Form */}
      <ContactForm />

      {/* Service Area */}
      <ServiceArea />

      {/* CTA Section */}
      <ContactCTA onViewMenu={onViewMenu} onGetQuote={handleGetQuote} />

      {/* Footer */}
      <Footer />
    </div>
  );
}
