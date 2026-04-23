import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CreditCard, 
  Truck, 
  MapPin, 
  ChevronRight,
  Check,
  Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
}

const Checkout: React.FC = () => {
  const { items, getTotalPrice, clearCart } = useCart();
  const { userData: _userData } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [selectedAddress, setSelectedAddress] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('card');
  const [loading, setLoading] = useState(false);

  const subtotal = getTotalPrice();
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const savedAddresses: Address[] = [
    {
      id: '1',
      name: 'Home',
      street: '123 Fashion Avenue',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      phone: '+1 (555) 123-4567',
    },
    {
      id: '2',
      name: 'Office',
      street: '456 Business Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10002',
      phone: '+1 (555) 987-6543',
    },
  ];

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (error) {
      toast.error('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#f7f7f8] pt-24 pb-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[#2b2b2b] mb-4">Your cart is empty</h2>
          <Button onClick={() => navigate('/products')} className="bg-[#f53e32] hover:bg-[#e0352a]">
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f7f8] pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#2b2b2b] mb-8">Checkout</h1>

        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-4">
            {[
              { key: 'shipping', label: 'Shipping', icon: Truck },
              { key: 'payment', label: 'Payment', icon: CreditCard },
              { key: 'review', label: 'Review', icon: Check },
            ].map((s, index, arr) => (
              <div key={s.key} className="flex items-center">
                <div
                  className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                    step === s.key
                      ? 'bg-[#f53e32] text-white'
                      : arr.findIndex(x => x.key === step) > index
                      ? 'bg-green-500 text-white'
                      : 'bg-white text-[#777]'
                  }`}
                >
                  <s.icon className="w-4 h-4" />
                  <span className="font-medium text-sm">{s.label}</span>
                </div>
                {index < arr.length - 1 && (
                  <ChevronRight className="w-5 h-5 text-[#777] mx-2" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === 'shipping' && (
              <div className="bg-white rounded-2xl p-6">
                <h2 className="text-xl font-bold text-[#2b2b2b] mb-6">Select Shipping Address</h2>

                <RadioGroup value={selectedAddress} onValueChange={setSelectedAddress} className="space-y-4">
                  {savedAddresses.map((address) => (
                    <label
                      key={address.id}
                      className={`flex items-start gap-4 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                        selectedAddress === address.id
                          ? 'border-[#f53e32] bg-[#f53e32]/5'
                          : 'border-[#e9e9e9] hover:border-[#f53e32]/50'
                      }`}
                    >
                      <RadioGroupItem value={address.id} className="mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <MapPin className="w-4 h-4 text-[#f53e32]" />
                          <span className="font-semibold">{address.name}</span>
                        </div>
                        <p className="text-[#777] text-sm">{address.street}</p>
                        <p className="text-[#777] text-sm">
                          {address.city}, {address.state} {address.zipCode}
                        </p>
                        <p className="text-[#777] text-sm">{address.phone}</p>
                      </div>
                    </label>
                  ))}
                </RadioGroup>

                <div className="mt-6 pt-6 border-t border-[#e9e9e9]">
                  <h3 className="font-semibold text-[#2b2b2b] mb-4">Add New Address</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label>Full Name</Label>
                      <Input placeholder="John Doe" className="mt-1" />
                    </div>
                    <div>
                      <Label>Phone</Label>
                      <Input placeholder="+1 (555) 000-0000" className="mt-1" />
                    </div>
                    <div className="sm:col-span-2">
                      <Label>Street Address</Label>
                      <Input placeholder="123 Main Street" className="mt-1" />
                    </div>
                    <div>
                      <Label>City</Label>
                      <Input placeholder="New York" className="mt-1" />
                    </div>
                    <div>
                      <Label>ZIP Code</Label>
                      <Input placeholder="10001" className="mt-1" />
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => setStep('payment')}
                  disabled={!selectedAddress}
                  className="w-full mt-6 py-6 bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full font-semibold"
                >
                  Continue to Payment
                </Button>
              </div>
            )}

            {step === 'payment' && (
              <div className="bg-white rounded-2xl p-6">
                <h2 className="text-xl font-bold text-[#2b2b2b] mb-6">Payment Method</h2>

                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                  {[
                    { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
                    { id: 'paypal', label: 'PayPal', icon: () => <span className="font-bold text-blue-600">Pay</span> },
                    { id: 'cod', label: 'Cash on Delivery', icon: () => <span className="font-bold">COD</span> },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                        paymentMethod === method.id
                          ? 'border-[#f53e32] bg-[#f53e32]/5'
                          : 'border-[#e9e9e9] hover:border-[#f53e32]/50'
                      }`}
                    >
                      <RadioGroupItem value={method.id} />
                      <method.icon className="w-6 h-6" />
                      <span className="font-medium">{method.label}</span>
                    </label>
                  ))}
                </RadioGroup>

                {paymentMethod === 'card' && (
                  <div className="mt-6 pt-6 border-t border-[#e9e9e9]">
                    <div className="flex items-center gap-2 mb-4">
                      <Lock className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-[#777]">Your payment is secured with SSL encryption</span>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label>Card Number</Label>
                        <Input placeholder="1234 5678 9012 3456" className="mt-1" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Expiry Date</Label>
                          <Input placeholder="MM/YY" className="mt-1" />
                        </div>
                        <div>
                          <Label>CVV</Label>
                          <Input placeholder="123" className="mt-1" />
                        </div>
                      </div>
                      <div>
                        <Label>Cardholder Name</Label>
                        <Input placeholder="John Doe" className="mt-1" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-4 mt-6">
                  <Button
                    variant="outline"
                    onClick={() => setStep('shipping')}
                    className="flex-1 py-6 border-[#2b2b2b] rounded-full"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep('review')}
                    className="flex-1 py-6 bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full font-semibold"
                  >
                    Review Order
                  </Button>
                </div>
              </div>
            )}

            {step === 'review' && (
              <div className="bg-white rounded-2xl p-6">
                <h2 className="text-xl font-bold text-[#2b2b2b] mb-6">Review Your Order</h2>

                <div className="space-y-4 mb-6">
                  <div className="p-4 bg-[#f7f7f8] rounded-xl">
                    <h3 className="font-semibold mb-2">Shipping Address</h3>
                    {savedAddresses.find(a => a.id === selectedAddress) && (
                      <div className="text-[#777] text-sm">
                        <p>{savedAddresses.find(a => a.id === selectedAddress)?.street}</p>
                        <p>
                          {savedAddresses.find(a => a.id === selectedAddress)?.city},{' '}
                          {savedAddresses.find(a => a.id === selectedAddress)?.state}{' '}
                          {savedAddresses.find(a => a.id === selectedAddress)?.zipCode}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-4 bg-[#f7f7f8] rounded-xl">
                    <h3 className="font-semibold mb-2">Payment Method</h3>
                    <p className="text-[#777] text-sm capitalize">
                      {paymentMethod === 'card' ? 'Credit/Debit Card' : paymentMethod}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <h3 className="font-semibold">Order Items</h3>
                  {items.map((item) => (
                    <div key={item.productId} className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-[#777] text-sm">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setStep('payment')}
                    className="flex-1 py-6 border-[#2b2b2b] rounded-full"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="flex-1 py-6 bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full font-semibold"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white" />
                        Processing...
                      </span>
                    ) : (
                      'Place Order'
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 sticky top-24">
              <h3 className="font-bold text-[#2b2b2b] text-lg mb-6">Order Summary</h3>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.productId} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{item.name}</p>
                      <p className="text-[#777] text-xs">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#e9e9e9] pt-4 space-y-2">
                <div className="flex items-center justify-between text-[#777] text-sm">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-[#777] text-sm">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex items-center justify-between text-[#777] text-sm">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-[#e9e9e9] pt-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#2b2b2b]">Total</span>
                    <span className="font-bold text-2xl text-[#f53e32]">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
