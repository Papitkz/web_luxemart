import { Link } from 'react-router-dom';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  CreditCard,
  Truck,
  Shield,
  RotateCcw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { toast } from 'sonner';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success('Thank you for subscribing!');
      setEmail('');
    }
  };

  const footerLinks = {
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
      { name: 'Blog', href: '/blog' },
    ],
    support: [
      { name: 'Help Center', href: '/support' },
      { name: 'Track Order', href: '/orders' },
      { name: 'Returns', href: '/returns' },
      { name: 'Shipping Info', href: '/shipping' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookies' },
      { name: 'Accessibility', href: '/accessibility' },
    ],
  };

  const services = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
    { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
    { icon: Shield, title: 'Secure Payment', desc: '100% secure checkout' },
    { icon: CreditCard, title: 'Flexible Payment', desc: 'Multiple options' },
  ];

  return (
    <footer className="bg-[#f7f7f8]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-[#e9e9e9]">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="flex items-start gap-4 group"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300">
                <service.icon className="w-6 h-6 text-[#f53e32]" />
              </div>
              <div>
                <h4 className="font-semibold text-[#2b2b2b] text-sm">{service.title}</h4>
                <p className="text-[#777] text-xs mt-1">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-[#f53e32] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <span className="font-bold text-2xl text-[#2b2b2b]">
                LUXE<span className="text-[#f53e32]">MART</span>
              </span>
            </Link>
            <p className="text-[#777] text-sm leading-relaxed mb-6 max-w-sm">
              Discover luxury fashion and accessories at unbeatable prices. 
              We bring you the latest trends with premium quality and exceptional service.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[#f53e32] hover:text-white hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                >
                  <Icon className="w-5 h-5 text-[#777] group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[#2b2b2b] mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-[#777] text-sm hover:text-[#f53e32] hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#2b2b2b] mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-[#777] text-sm hover:text-[#f53e32] hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#2b2b2b] mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-[#777] text-sm">
                <Mail className="w-4 h-4 text-[#f53e32]" />
                support@luxemart.com
              </li>
              <li className="flex items-center gap-3 text-[#777] text-sm">
                <Phone className="w-4 h-4 text-[#f53e32]" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-start gap-3 text-[#777] text-sm">
                <MapPin className="w-4 h-4 text-[#f53e32] mt-0.5" />
                123 Fashion Ave, NY 10001
              </li>
            </ul>
          </div>
        </div>

        <div className="py-8 border-t border-[#e9e9e9]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex-1 max-w-md w-full">
              <h4 className="font-semibold text-[#2b2b2b] mb-2">Subscribe to our newsletter</h4>
              <p className="text-[#777] text-sm mb-4">Get the latest deals and updates delivered to your inbox.</p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-white border border-[#e9e9e9] rounded-full text-sm focus:outline-none focus:border-[#f53e32] focus:ring-2 focus:ring-[#f53e32]/20 transition-all duration-300"
                />
                <Button 
                  type="submit"
                  className="px-6 py-3 bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full font-medium transition-colors duration-300"
                >
                  Subscribe
                </Button>
              </form>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-8 bg-white rounded shadow-sm flex items-center justify-center">
                <span className="text-xs font-bold text-[#2b2b2b]">VISA</span>
              </div>
              <div className="w-12 h-8 bg-white rounded shadow-sm flex items-center justify-center">
                <span className="text-xs font-bold text-[#2b2b2b]">MC</span>
              </div>
              <div className="w-12 h-8 bg-white rounded shadow-sm flex items-center justify-center">
                <span className="text-xs font-bold text-[#2b2b2b]">AMEX</span>
              </div>
              <div className="w-12 h-8 bg-white rounded shadow-sm flex items-center justify-center">
                <span className="text-xs font-bold text-[#2b2b2b]">PP</span>
              </div>
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-[#e9e9e9]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#777] text-sm">
              © 2024 LUXE MART. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-[#777] text-sm hover:text-[#f53e32] transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
