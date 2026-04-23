import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  DollarSign,
  Plus,
  Edit2,
  Trash2,
  Image as ImageIcon,
  Video,
  Upload
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  sold: number;
  image: string;
  status: 'active' | 'inactive';
}

const SellerOverview: React.FC = () => {
  const stats = [
    { label: 'Total Sales', value: '$45,230', change: '+18.2%', icon: DollarSign },
    { label: 'Orders', value: '234', change: '+12.5%', icon: ShoppingCart },
    { label: 'Products', value: '56', change: '+5', icon: Package },
    { label: 'Revenue', value: '$8,420', change: '+22.1%', icon: TrendingUp },
  ];

  const recentOrders = [
    { id: 'ORD-001', product: 'Oversized Knit Cardigan', quantity: 2, amount: 179.98, date: '2024-03-20' },
    { id: 'ORD-002', product: 'Designer Handbag', quantity: 1, amount: 299.99, date: '2024-03-19' },
    { id: 'ORD-003', product: 'Gold Plated Necklace', quantity: 3, amount: 239.97, date: '2024-03-18' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#f53e32]/10 rounded-xl flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-[#f53e32]" />
              </div>
              <span className="text-green-500 text-sm font-medium">{stat.change}</span>
            </div>
            <p className="text-[#777] text-sm">{stat.label}</p>
            <p className="text-2xl font-bold text-[#2b2b2b]">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6">
          <h3 className="font-bold text-[#2b2b2b] mb-6">Recent Orders</h3>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-3 border-b border-[#e9e9e9] last:border-0">
                <div>
                  <p className="font-medium">{order.product}</p>
                  <p className="text-[#777] text-sm">Qty: {order.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">${order.amount}</p>
                  <p className="text-[#777] text-sm">{order.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <h3 className="font-bold text-[#2b2b2b] mb-6">Top Products</h3>
          <div className="space-y-4">
            {[
              { name: 'Oversized Knit Cardigan', sales: 45, revenue: 4045.55 },
              { name: 'Designer Handbag', sales: 32, revenue: 9599.68 },
              { name: 'Gold Plated Necklace', sales: 78, revenue: 6239.22 },
              { name: 'Leather Ankle Boots', sales: 23, revenue: 3679.77 },
            ].map((product, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-[#e9e9e9] last:border-0">
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-[#777] text-sm">{product.sales} sold</p>
                </div>
                <p className="font-bold text-[#f53e32]">${product.revenue.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Inventory: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Oversized Knit Cardigan', price: 89.99, stock: 45, sold: 123, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=100&h=100&fit=crop', status: 'active' },
    { id: '2', name: 'Designer Handbag', price: 299.99, stock: 12, sold: 89, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=100&h=100&fit=crop', status: 'active' },
    { id: '3', name: 'Gold Plated Necklace', price: 79.99, stock: 78, sold: 234, image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=100&h=100&fit=crop', status: 'active' },
    { id: '4', name: 'Leather Ankle Boots', price: 159.99, stock: 5, sold: 67, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=100&h=100&fit=crop', status: 'inactive' },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);

  const handleAdd = () => {
    setEditingProduct(null);
    setImages([]);
    setVideos([]);
    setIsDialogOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
    toast.success('Product deleted');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const url = URL.createObjectURL(file);
        setImages(prev => [...prev, url]);
      });
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const url = URL.createObjectURL(file);
        setVideos(prev => [...prev, url]);
      });
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-[#2b2b2b]">My Products</h2>
        <Button onClick={handleAdd} className="bg-[#f53e32] hover:bg-[#e0352a] rounded-full">
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#e9e9e9]">
              <th className="text-left py-3 px-4 font-semibold">Product</th>
              <th className="text-left py-3 px-4 font-semibold">Price</th>
              <th className="text-left py-3 px-4 font-semibold">Stock</th>
              <th className="text-left py-3 px-4 font-semibold">Sold</th>
              <th className="text-left py-3 px-4 font-semibold">Status</th>
              <th className="text-left py-3 px-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-[#e9e9e9] last:border-0">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
                    <span className="font-medium">{product.name}</span>
                  </div>
                </td>
                <td className="py-4 px-4">${product.price}</td>
                <td className="py-4 px-4">
                  <span className={product.stock < 10 ? 'text-[#f53e32] font-bold' : ''}>
                    {product.stock}
                  </span>
                </td>
                <td className="py-4 px-4">{product.sold}</td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    product.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {product.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(product)} className="p-2 hover:bg-gray-100 rounded-full">
                      <Edit2 className="w-4 h-4 text-[#777]" />
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="p-2 hover:bg-red-50 rounded-full">
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 mt-4">
            <div>
              <Label>Product Name</Label>
              <Input placeholder="Enter product name" defaultValue={editingProduct?.name} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Price</Label>
                <Input type="number" placeholder="0.00" defaultValue={editingProduct?.price} />
              </div>
              <div>
                <Label>Stock</Label>
                <Input type="number" placeholder="0" defaultValue={editingProduct?.stock} />
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <textarea
                className="w-full px-4 py-2 border border-[#e9e9e9] rounded-lg focus:outline-none focus:border-[#f53e32] h-24 resize-none"
                placeholder="Enter product description"
              />
            </div>

            <div>
              <Label className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                Product Images
              </Label>
              <div className="mt-2 border-2 border-dashed border-[#e9e9e9] rounded-xl p-6 text-center">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-[#777]" />
                  <p className="text-[#777]">Click to upload images</p>
                  <p className="text-[#777] text-sm">or drag and drop</p>
                </label>
              </div>
              {images.length > 0 && (
                <div className="flex gap-2 mt-3 flex-wrap">
                  {images.map((img, index) => (
                    <img key={index} src={img} alt={`Preview ${index}`} className="w-20 h-20 object-cover rounded-lg" />
                  ))}
                </div>
              )}
            </div>

            <div>
              <Label className="flex items-center gap-2">
                <Video className="w-4 h-4" />
                Product Videos (Optional)
              </Label>
              <div className="mt-2 border-2 border-dashed border-[#e9e9e9] rounded-xl p-6 text-center">
                <input
                  type="file"
                  accept="video/*"
                  multiple
                  onChange={handleVideoUpload}
                  className="hidden"
                  id="video-upload"
                />
                <label htmlFor="video-upload" className="cursor-pointer">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-[#777]" />
                  <p className="text-[#777]">Click to upload videos</p>
                </label>
              </div>
              {videos.length > 0 && (
                <div className="flex gap-2 mt-3 flex-wrap">
                  {videos.map((video, index) => (
                    <video key={index} src={video} className="w-32 h-20 object-cover rounded-lg" controls />
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => setIsDialogOpen(false)}
                variant="outline"
                className="flex-1 border-[#2b2b2b] rounded-full"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  toast.success(editingProduct ? 'Product updated' : 'Product added');
                  setIsDialogOpen(false);
                }}
                className="flex-1 bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full"
              >
                {editingProduct ? 'Update' : 'Add'} Product
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

const SellerOrders: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6">
      <h2 className="text-xl font-bold text-[#2b2b2b] mb-6">My Orders</h2>
      <p className="text-[#777]">Order management coming soon...</p>
    </div>
  );
};

const SellerAnalytics: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6">
      <h2 className="text-xl font-bold text-[#2b2b2b] mb-6">Analytics</h2>
      <p className="text-[#777]">Analytics dashboard coming soon...</p>
    </div>
  );
};

const SellerDashboard: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/seller', label: 'Overview', icon: LayoutDashboard },
    { path: '/seller/inventory', label: 'Inventory', icon: Package },
    { path: '/seller/orders', label: 'Orders', icon: ShoppingCart },
    { path: '/seller/analytics', label: 'Analytics', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-[#f7f7f8] pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64">
            <div className="bg-white rounded-2xl p-4 sticky top-24">
              <div className="flex items-center gap-3 px-4 py-4 border-b border-[#e9e9e9] mb-4">
                <div className="w-10 h-10 bg-[#f53e32] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">S</span>
                </div>
                <div>
                  <p className="font-bold text-[#2b2b2b]">Seller</p>
                  <p className="text-[#777] text-sm">Store Owner</p>
                </div>
              </div>
              <nav className="space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                      location.pathname === item.path
                        ? 'bg-[#f53e32] text-white'
                        : 'text-[#777] hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          <div className="flex-1">
            <Routes>
              <Route path="/" element={<SellerOverview />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/orders" element={<SellerOrders />} />
              <Route path="/analytics" element={<SellerAnalytics />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
