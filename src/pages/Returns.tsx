import { useState } from 'react';
import { RotateCcw, Package, CheckCircle, Clock, ChevronRight, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';

type ReturnStatus = 'pending' | 'approved' | 'item_received' | 'refunded' | 'rejected';

interface ReturnItem {
  id: string;
  orderNumber: string;
  productName: string;
  productImage: string;
  reason: string;
  status: ReturnStatus;
  requestDate: string;
  refundAmount: number;
}

const Returns: React.FC = () => {
  const [returns, _setReturns] = useState<ReturnItem[]>([
    {
      id: '1',
      orderNumber: 'ORD-2024-001',
      productName: 'Oversized Knit Cardigan',
      productImage: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=100&h=100&fit=crop',
      reason: 'Wrong size',
      status: 'refunded',
      requestDate: '2024-03-20',
      refundAmount: 89.99,
    },
    {
      id: '2',
      orderNumber: 'ORD-2024-003',
      productName: 'Silk Evening Dress',
      productImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=100&h=100&fit=crop',
      reason: 'Defective item',
      status: 'approved',
      requestDate: '2024-03-18',
      refundAmount: 199.99,
    },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState('');
  const [returnReason, setReturnReason] = useState('');
  const [description, setDescription] = useState('');

  const getStatusIcon = (status: ReturnStatus) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case 'item_received':
        return <Package className="w-5 h-5 text-purple-500" />;
      case 'refunded':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'rejected':
        return <RotateCcw className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusColor = (status: ReturnStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'approved':
        return 'bg-blue-100 text-blue-700';
      case 'item_received':
        return 'bg-purple-100 text-purple-700';
      case 'refunded':
        return 'bg-green-100 text-green-700';
      case 'rejected':
        return 'bg-red-100 text-red-700';
    }
  };

  const handleSubmitReturn = () => {
    toast.success('Return request submitted successfully!');
    setIsDialogOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f7f7f8] pt-24 pb-12">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-[#2b2b2b]">Returns & Refunds</h1>
          <Button
            onClick={() => setIsDialogOpen(true)}
            className="bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Request Return
          </Button>
        </div>

        <div className="grid sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Returns', value: returns.length, color: 'bg-blue-500' },
            { label: 'Pending', value: returns.filter(r => r.status === 'pending').length, color: 'bg-yellow-500' },
            { label: 'Approved', value: returns.filter(r => r.status === 'approved').length, color: 'bg-purple-500' },
            { label: 'Refunded', value: returns.filter(r => r.status === 'refunded').length, color: 'bg-green-500' },
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl p-6">
              <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center mb-3`}>
                <RotateCcw className="w-5 h-5 text-white" />
              </div>
              <p className="text-[#777] text-sm">{stat.label}</p>
              <p className="text-2xl font-bold text-[#2b2b2b]">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {returns.map((returnItem) => (
            <div key={returnItem.id} className="bg-white rounded-2xl p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  {getStatusIcon(returnItem.status)}
                  <div>
                    <p className="font-bold text-[#2b2b2b]">{returnItem.orderNumber}</p>
                    <p className="text-[#777] text-sm">Requested on {returnItem.requestDate}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(returnItem.status)}`}>
                  {returnItem.status.replace('_', ' ')}
                </span>
              </div>

              <div className="flex items-center gap-4 py-4 border-t border-b border-[#e9e9e9]">
                <img
                  src={returnItem.productImage}
                  alt={returnItem.productName}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <p className="font-medium">{returnItem.productName}</p>
                  <p className="text-[#777] text-sm">Reason: {returnItem.reason}</p>
                </div>
                <p className="font-bold text-[#f53e32]">${returnItem.refundAmount.toFixed(2)}</p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <p className="text-[#777] text-sm">
                  Refund Amount: <span className="font-bold text-[#2b2b2b]">${returnItem.refundAmount.toFixed(2)}</span>
                </p>
                <Button variant="outline" className="border-[#2b2b2b] rounded-full text-sm">
                  View Details
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Request a Return</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <label className="text-sm font-medium">Select Order</label>
                <select
                  value={selectedOrder}
                  onChange={(e) => setSelectedOrder(e.target.value)}
                  className="w-full mt-1 px-4 py-2 border border-[#e9e9e9] rounded-lg focus:outline-none focus:border-[#f53e32]"
                >
                  <option value="">Select an order</option>
                  <option value="ORD-2024-002">ORD-2024-002</option>
                  <option value="ORD-2024-005">ORD-2024-005</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Return Reason</label>
                <select
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  className="w-full mt-1 px-4 py-2 border border-[#e9e9e9] rounded-lg focus:outline-none focus:border-[#f53e32]"
                >
                  <option value="">Select a reason</option>
                  <option value="wrong_size">Wrong Size</option>
                  <option value="defective">Defective Item</option>
                  <option value="not_as_described">Not as Described</option>
                  <option value="changed_mind">Changed My Mind</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Please describe the issue..."
                  className="w-full mt-1 px-4 py-2 border border-[#e9e9e9] rounded-lg focus:outline-none focus:border-[#f53e32] h-24 resize-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Upload Images (Optional)</label>
                <div className="mt-1 border-2 border-dashed border-[#e9e9e9] rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-[#777]" />
                  <p className="text-[#777] text-sm">Click to upload or drag and drop</p>
                </div>
              </div>
              <Button
                onClick={handleSubmitReturn}
                className="w-full bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full"
              >
                Submit Return Request
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Returns;
