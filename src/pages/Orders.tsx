import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  Truck, 
  RotateCcw,
  ChevronRight,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned';

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: OrderStatus;
  items: { name: string; image: string; quantity: number; price: number }[];
  total: number;
  trackingNumber?: string;
}

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');

  useEffect(() => {
    const mockOrders: Order[] = [
      {
        id: '1',
        orderNumber: 'ORD-2024-001',
        date: '2024-03-15',
        status: 'delivered',
        items: [
          { name: 'Oversized Knit Cardigan', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=100&h=100&fit=crop', quantity: 1, price: 89.99 },
          { name: 'Classic White Sneakers', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100&h=100&fit=crop', quantity: 1, price: 129.99 },
        ],
        total: 219.98,
        trackingNumber: 'TRK123456789',
      },
      {
        id: '2',
        orderNumber: 'ORD-2024-002',
        date: '2024-03-10',
        status: 'shipped',
        items: [
          { name: 'Designer Handbag', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=100&h=100&fit=crop', quantity: 1, price: 299.99 },
        ],
        total: 299.99,
        trackingNumber: 'TRK987654321',
      },
      {
        id: '3',
        orderNumber: 'ORD-2024-003',
        date: '2024-03-05',
        status: 'processing',
        items: [
          { name: 'Silk Evening Dress', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=100&h=100&fit=crop', quantity: 1, price: 199.99 },
          { name: 'Gold Plated Necklace', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=100&h=100&fit=crop', quantity: 2, price: 79.99 },
        ],
        total: 359.97,
      },
      {
        id: '4',
        orderNumber: 'ORD-2024-004',
        date: '2024-02-28',
        status: 'delivered',
        items: [
          { name: 'Leather Ankle Boots', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=100&h=100&fit=crop', quantity: 1, price: 159.99 },
        ],
        total: 159.99,
        trackingNumber: 'TRK456789123',
      },
    ];

    setOrders(mockOrders);
    setLoading(false);
  }, []);

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'confirmed':
      case 'processing':
        return 'bg-blue-100 text-blue-700';
      case 'shipped':
        return 'bg-purple-100 text-purple-700';
      case 'delivered':
        return 'bg-green-100 text-green-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      case 'returned':
        return 'bg-orange-100 text-orange-700';
    }
  };

  const handleReturnRequest = (orderId: string) => {
    toast.info('Return request initiated for order ' + orderId);
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#f53e32]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f7f8] pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold text-[#2b2b2b]">My Orders</h1>
          <div className="flex gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#777]" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search orders..."
                className="pl-10 w-full sm:w-64"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'all')}
              className="px-4 py-2 border border-[#e9e9e9] rounded-lg text-sm focus:outline-none focus:border-[#f53e32]"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center">
            <div className="w-24 h-24 bg-[#f7f7f8] rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-12 h-12 text-[#777]" />
            </div>
            <h2 className="text-2xl font-bold text-[#2b2b2b] mb-2">No orders found</h2>
            <p className="text-[#777] mb-6">You haven't placed any orders yet.</p>
            <Link to="/products">
              <Button className="px-8 py-6 bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full font-semibold">
                Start Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#e9e9e9]">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-bold text-[#2b2b2b]">{order.orderNumber}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-[#777] text-sm">Ordered on {new Date(order.date).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-bold text-lg">${order.total.toFixed(2)}</p>
                    <Link to={`/orders/${order.id}`}>
                      <Button variant="outline" className="border-[#2b2b2b] rounded-full">
                        View Details
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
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

                {order.trackingNumber && (
                  <div className="mt-6 pt-4 border-t border-[#e9e9e9]">
                    <div className="flex items-center gap-2 text-sm">
                      <Truck className="w-4 h-4 text-[#f53e32]" />
                      <span className="text-[#777]">Tracking Number:</span>
                      <span className="font-medium">{order.trackingNumber}</span>
                    </div>
                  </div>
                )}

                {order.status === 'delivered' && (
                  <div className="mt-6 flex gap-3">
                    <Button
                      onClick={() => handleReturnRequest(order.id)}
                      variant="outline"
                      className="border-[#f53e32] text-[#f53e32] hover:bg-[#f53e32] hover:text-white rounded-full"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Request Return
                    </Button>
                    <Button className="bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full">
                      Buy Again
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
