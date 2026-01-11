import { useState } from 'react';
import { ChocolatesOrderHero } from './components/chocolates-order/ChocolatesOrderHero';
import { ProgressIndicator } from './components/chocolates-order/ProgressIndicator';
import { StepSelectChocolates } from './components/chocolates-order/StepSelectChocolates';
import { StepOrderDetails } from './components/chocolates-order/StepOrderDetails';
import { StepReview } from './components/chocolates-order/StepReview';
import { StepConfirmation } from './components/chocolates-order/StepConfirmation';
import { Footer } from './components/Footer';

// Chocolate items for ordering
const chocolateItems = [
  {
    id: '1',
    name: 'Dark Chocolate Truffles',
    description: 'Rich 70% dark chocolate ganache with a smooth cocoa coating',
    price: 35,
    category: 'Truffles',
    image: 'https://images.unsplash.com/photo-1580916782504-3c4ac5200924?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjaG9jb2xhdGUlMjB0cnVmZmxlcyUyMG1hcmJsZXxlbnwxfHx8fDE3NjEyMDc0NzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVegan: false,
  },
  {
    id: '2',
    name: 'Salted Caramel Bonbons',
    description: 'Creamy caramel center with a hint of sea salt in milk chocolate',
    price: 38,
    category: 'Bonbons',
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBib25ib25zJTIwY2FyYW1lbHxlbnwxfHx8fDE3NjEyMjc1MTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVegan: false,
  },
  {
    id: '3',
    name: 'Raspberry Delights',
    description: 'Tangy raspberry puree in white chocolate shells',
    price: 40,
    category: 'Bonbons',
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4ccd8dfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjByYXNwYmVycnl8ZW58MXx8fHwxNzYxMjI3NTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    isVegan: false,
  },
  {
    id: '4',
    name: 'Hazelnut Pralines',
    description: 'Roasted hazelnuts in smooth milk chocolate praline',
    price: 42,
    category: 'Pralines',
    image: 'https://images.unsplash.com/photo-1606312616353-1f99a68a0197?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBoYXplbG51dCUyMHByYWxpbmV8ZW58MXx8fHwxNzYxMjI3NTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    isVegan: false,
  },
  {
    id: '5',
    name: 'Mint Chocolate Collection',
    description: 'Cool peppermint ganache in dark chocolate shells',
    price: 36,
    category: 'Truffles',
    image: 'https://images.unsplash.com/photo-1580916782504-3c4ac5200924?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjaG9jb2xhdGUlMjB0cnVmZmxlcyUyMG1hcmJsZXxlbnwxfHx8fDE3NjEyMDc0NzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVegan: false,
  },
  {
    id: '6',
    name: 'Almond Bark',
    description: 'Dark chocolate studded with roasted almonds',
    price: 28,
    category: 'Bark & Slabs',
    image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBiYXJrJTIwYWxtb25kfGVufDF8fHx8MTc2MTIyNzUxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    isVegan: false,
  },
  {
    id: '7',
    name: 'Orange Zest Truffles',
    description: 'Dark chocolate infused with fresh orange essence',
    price: 37,
    category: 'Truffles',
    image: 'https://images.unsplash.com/photo-1580916782504-3c4ac5200924?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjaG9jb2xhdGUlMjB0cnVmZmxlcyUyMG1hcmJsZXxlbnwxfHx8fDE3NjEyMDc0NzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVegan: false,
  },
  {
    id: '8',
    name: 'Vegan Dark Collection',
    description: 'Plant-based dark chocolate with coconut cream',
    price: 40,
    category: 'Vegan',
    image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBiYXJrJTIwYWxtb25kfGVufDF8fHx8MTc2MTIyNzUxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    isVegan: true,
  },
  {
    id: '9',
    name: 'Champagne Bonbons',
    description: 'Luxurious champagne ganache in white chocolate',
    price: 45,
    category: 'Bonbons',
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBib25ib25zJTIwY2FyYW1lbHxlbnwxfHx8fDE3NjEyMjc1MTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVegan: false,
  },
  {
    id: '10',
    name: 'Pistachio Pralines',
    description: 'Sicilian pistachios in creamy milk chocolate',
    price: 44,
    category: 'Pralines',
    image: 'https://images.unsplash.com/photo-1606312616353-1f99a68a0197?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBoYXplbG51dCUyMHByYWxpbmV8ZW58MXx8fHwxNzYxMjI3NTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    isVegan: false,
  },
  {
    id: '11',
    name: 'Sea Salt & Caramel Bark',
    description: 'Milk chocolate bark with sea salt caramel swirls',
    price: 30,
    category: 'Bark & Slabs',
    image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBiYXJrJTIwYWxtb25kfGVufDF8fHx8MTc2MTIyNzUxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    isVegan: false,
  },
  {
    id: '12',
    name: 'Coconut Delight',
    description: 'Toasted coconut in dark chocolate',
    price: 34,
    category: 'Vegan',
    image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBiYXJrJTIwYWxtb25kfGVufDF8fHx8MTc2MTIyNzUxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    isVegan: true,
  },
];

interface ChocolatesOrderProps {
  onReturnHome?: () => void;
  onExploreMenu?: () => void;
}

export default function ChocolatesOrder({ onReturnHome, onExploreMenu }: ChocolatesOrderProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedItems, setSelectedItems] = useState<Record<string, number>>({});
  const [orderDetails, setOrderDetails] = useState({
    name: '',
    email: '',
    phone: '',
    orderType: '',
    deliveryType: '',
    address: '',
    deliveryDate: '',
    paymentMethod: '',
    message: '',
  });

  const handleQuantityChange = (id: string, quantity: number) => {
    setSelectedItems((prev) => ({
      ...prev,
      [id]: Math.max(0, quantity),
    }));
  };

  const handleProceedToDetails = () => {
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setCurrentStep(2), 300);
  };

  const handleProceedToReview = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setCurrentStep(3), 300);
  };

  const handleSubmitOrder = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setCurrentStep(4), 300);
    // Here you would typically send the order to your backend
    console.log('Chocolates order submitted:', { selectedItems, orderDetails });
  };

  const handleBackToMenu = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setCurrentStep(1), 300);
  };

  const handleBackToDetails = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setCurrentStep(2), 300);
  };

  const handleReturnHome = () => {
    if (onReturnHome) {
      onReturnHome();
    }
  };

  const handleExploreMenu = () => {
    if (onExploreMenu) {
      onExploreMenu();
    }
  };

  return (
    <div className="min-h-screen pt-16 bg-[#F9F7F4]">
      {/* Hero Section - Only shown on step 1 */}
      {currentStep === 1 && <ChocolatesOrderHero />}

      {/* Progress Indicator - Hide on confirmation step */}
      {currentStep < 4 && <ProgressIndicator currentStep={currentStep} />}

      {/* Step Content */}
      {currentStep === 1 && (
        <StepSelectChocolates
          chocolateItems={chocolateItems}
          selectedItems={selectedItems}
          onQuantityChange={handleQuantityChange}
          onProceed={handleProceedToDetails}
        />
      )}

      {currentStep === 2 && (
        <StepOrderDetails
          orderDetails={orderDetails}
          onDetailsChange={setOrderDetails}
          onProceed={handleProceedToReview}
          onBack={handleBackToMenu}
        />
      )}

      {currentStep === 3 && (
        <StepReview
          chocolateItems={chocolateItems}
          selectedItems={selectedItems}
          orderDetails={orderDetails}
          onQuantityChange={handleQuantityChange}
          onProceed={handleSubmitOrder}
          onBack={handleBackToDetails}
        />
      )}

      {currentStep === 4 && (
        <StepConfirmation
          onReturnHome={handleReturnHome}
          onExploreMenu={handleExploreMenu}
        />
      )}

      {/* Footer - Hide on confirmation step */}
      {currentStep < 4 && <Footer />}
    </div>
  );
}
