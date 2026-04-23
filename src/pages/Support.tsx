import { useState } from 'react';
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  ChevronDown, 
  Send,
  Headphones,
  FileText,
  Truck,
  RefreshCw,
  CreditCard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const Support: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const categories = [
    { id: 'all', name: 'All', icon: MessageCircle },
    { id: 'orders', name: 'Orders', icon: FileText },
    { id: 'shipping', name: 'Shipping', icon: Truck },
    { id: 'returns', name: 'Returns', icon: RefreshCw },
    { id: 'payment', name: 'Payment', icon: CreditCard },
  ];

  const faqs: FAQ[] = [
    {
      question: 'How do I track my order?',
      answer: 'You can track your order by going to the "My Orders" section in your account. Click on the order you want to track and you\'ll see the current status and tracking number.',
      category: 'orders',
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for all items. Items must be unused and in their original packaging. Simply go to "Returns & Refunds" to initiate a return.',
      category: 'returns',
    },
    {
      question: 'How long does shipping take?',
      answer: 'Standard shipping takes 5-7 business days. Express shipping (available for select items) takes 2-3 business days. International shipping may take 10-15 business days.',
      category: 'shipping',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and Cash on Delivery (COD) for select locations.',
      category: 'payment',
    },
    {
      question: 'How do I change or cancel my order?',
      answer: 'You can modify or cancel your order within 1 hour of placing it. Go to "My Orders" and click on the order you want to modify.',
      category: 'orders',
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'Yes, we ship to over 100 countries worldwide. Shipping costs and delivery times vary by location.',
      category: 'shipping',
    },
  ];

  const filteredFaqs = activeCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  const handleSendMessage = () => {
    if (!message.trim()) {
      toast.error('Please enter a message');
      return;
    }
    toast.success('Message sent! We\'ll get back to you soon.');
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-[#f7f7f8] pt-24 pb-12">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#2b2b2b] mb-4">How can we help you?</h1>
          <p className="text-[#777] max-w-md mx-auto">Find answers to common questions or contact our support team</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Phone, title: 'Phone Support', desc: '+1 (555) 123-4567', sub: 'Mon-Fri 9AM-6PM' },
            { icon: Mail, title: 'Email Support', desc: 'support@luxemart.com', sub: '24/7 Response' },
            { icon: MessageCircle, title: 'Live Chat', desc: 'Chat with us', sub: 'Available 24/7' },
          ].map((contact, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-[#f53e32]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <contact.icon className="w-7 h-7 text-[#f53e32]" />
              </div>
              <h3 className="font-bold text-[#2b2b2b] mb-1">{contact.title}</h3>
              <p className="text-[#f53e32] font-medium">{contact.desc}</p>
              <p className="text-[#777] text-sm">{contact.sub}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-[#2b2b2b] mb-6">Frequently Asked Questions</h2>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-[#f53e32] text-white'
                    : 'bg-[#f7f7f8] text-[#777] hover:bg-[#e9e9e9]'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.name}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredFaqs.map((faq, index) => (
              <div key={index} className="border border-[#e9e9e9] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === faq.question ? null : faq.question)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-[#2b2b2b]">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-[#777] transition-transform ${openFaq === faq.question ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === faq.question && (
                  <div className="px-4 pb-4 text-[#777]">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#f53e32]/10 rounded-xl flex items-center justify-center">
              <Headphones className="w-6 h-6 text-[#f53e32]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#2b2b2b]">Still need help?</h2>
              <p className="text-[#777]">Send us a message and we'll get back to you</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              className="bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full px-6"
            >
              <Send className="w-4 h-4 mr-2" />
              Send
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
