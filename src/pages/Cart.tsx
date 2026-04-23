import { Link, useNavigate } from 'react-router-dom';
import { 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingBag, 
  ArrowRight, 
  Truck,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';
import { toast } from 'sonner';

const Cart: React.FC = () => {
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const subtotal = getTotalPrice();
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#f7f7f8] pt-24 pb-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-12 text-center">
            <div className="w-24 h-24 bg-[#f7f7f8] rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-12 h-12 text-[#777]" />
            </div>
            <h2 className="text-2xl font-bold text-[#2b2b2b] mb-2">Your cart is empty</h2>
            <p className="text-[#777] mb-6">Looks like you haven't added anything to your cart yet.</p>
            <Link to="/products">
              <Button className="px-8 py-6 bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full font-semibold">
                Start Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f7f8] pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#2b2b2b] mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="bg-white rounded-2xl p-6 flex flex-col sm:flex-row gap-6"
              >
                <Link to={`/products/${item.productId}`} className="w-full sm:w-32 h-32">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </Link>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <Link to={`/products/${item.productId}`}>
                      <h3 className="font-semibold text-[#2b2b2b] hover:text-[#f53e32] transition-colors">
                        {item.name}
                      </h3>
                    </Link>
                    <button
                      onClick={() => {
                        removeItem(item.productId);
                        toast.success('Item removed from cart');
                      }}
                      className="p-2 text-[#777] hover:text-[#f53e32] transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  {item.variant && (
                    <p className="text-[#777] text-sm mb-2">Variant: {item.variant}</p>
                  )}

                  <p className="text-[#f53e32] font-bold text-lg mb-4">${item.price.toFixed(2)}</p>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="w-8 h-8 border border-[#e9e9e9] rounded-full flex items-center justify-center hover:border-[#f53e32] hover:text-[#f53e32] transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-8 h-8 border border-[#e9e9e9] rounded-full flex items-center justify-center hover:border-[#f53e32] hover:text-[#f53e32] transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between">
              <Link to="/products">
                <Button variant="outline" className="border-[#2b2b2b] text-[#2b2b2b] hover:bg-[#2b2b2b] hover:text-white rounded-full">
                  Continue Shopping
                </Button>
              </Link>
              <button
                onClick={() => {
                  clearCart();
                  toast.success('Cart cleared');
                }}
                className="text-[#777] hover:text-[#f53e32] transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 sticky top-24">
              <h3 className="font-bold text-[#2b2b2b] text-lg mb-6">Order Summary</h3>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between text-[#777]">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-[#777]">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex items-center justify-between text-[#777]">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-[#e9e9e9] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#2b2b2b]">Total</span>
                    <span className="font-bold text-2xl text-[#f53e32]">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                className="w-full py-6 bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full font-semibold text-base group"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <div className="mt-6 space-y-3">
                {[
                  { icon: Truck, text: 'Free shipping on orders over $50' },
                  { icon: ShieldCheck, text: 'Secure checkout' },
                  { icon: RotateCcw, text: '30-day return policy' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-sm text-[#777]">
                    <item.icon className="w-5 h-5 text-[#f53e32]" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
