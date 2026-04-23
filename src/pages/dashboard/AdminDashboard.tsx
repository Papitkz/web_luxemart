import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  ShoppingCart, 
  MessageSquare, 
  Settings,
  TrendingUp,
  TrendingDown,
  DollarSign,
  UserPlus,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

type UserRole = 'admin' | 'customer_service' | 'seller' | 'buyer';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'inactive' | 'suspended';
  joinedDate: string;
}

const AdminOverview: React.FC = () => {
  const stats = [
    { label: 'Total Revenue', value: '$124,500', change: '+12.5%', up: true, icon: DollarSign },
    { label: 'Total Orders', value: '1,234', change: '+8.2%', up: true, icon: ShoppingCart },
    { label: 'Total Users', value: '5,678', change: '+15.3%', up: true, icon: Users },
    { label: 'Products', value: '2,456', change: '-2.1%', up: false, icon: Package },
  ];

  const recentOrders = [
    { id: 'ORD-001', customer: 'John Doe', amount: 299.99, status: 'completed', date: '2024-03-20' },
    { id: 'ORD-002', customer: 'Jane Smith', amount: 159.99, status: 'processing', date: '2024-03-19' },
    { id: 'ORD-003', customer: 'Bob Johnson', amount: 89.99, status: 'pending', date: '2024-03-19' },
    { id: 'ORD-004', customer: 'Alice Brown', amount: 449.99, status: 'completed', date: '2024-03-18' },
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
              <span className={`flex items-center gap-1 text-sm font-medium ${stat.up ? 'text-green-500' : 'text-red-500'}`}>
                {stat.up ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {stat.change}
              </span>
            </div>
            <p className="text-[#777] text-sm">{stat.label}</p>
            <p className="text-2xl font-bold text-[#2b2b2b]">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-[#2b2b2b]">Recent Orders</h3>
            <Link to="/admin/orders" className="text-[#f53e32] text-sm hover:underline">View All</Link>
          </div>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-3 border-b border-[#e9e9e9] last:border-0">
                <div>
                  <p className="font-medium">{order.id}</p>
                  <p className="text-[#777] text-sm">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">${order.amount}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    order.status === 'completed' ? 'bg-green-100 text-green-700' :
                    order.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-[#2b2b2b]">Low Stock Alerts</h3>
            <Link to="/admin/products" className="text-[#f53e32] text-sm hover:underline">Manage</Link>
          </div>
          <div className="space-y-4">
            {[
              { name: 'Oversized Knit Cardigan', stock: 5, threshold: 10 },
              { name: 'Designer Handbag', stock: 3, threshold: 15 },
              { name: 'Gold Plated Necklace', stock: 8, threshold: 20 },
              { name: 'Leather Ankle Boots', stock: 2, threshold: 10 },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-[#e9e9e9] last:border-0">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-[#f53e32]" />
                  <span className="font-medium">{item.name}</span>
                </div>
                <span className="text-[#f53e32] font-bold">{item.stock} left</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'John Admin', email: 'admin@luxemart.com', role: 'admin', status: 'active', joinedDate: '2024-01-01' },
    { id: '2', name: 'Sarah Seller', email: 'sarah@store.com', role: 'seller', status: 'active', joinedDate: '2024-02-15' },
    { id: '3', name: 'Mike Support', email: 'mike@support.com', role: 'customer_service', status: 'active', joinedDate: '2024-03-01' },
    { id: '4', name: 'Alice Buyer', email: 'alice@email.com', role: 'buyer', status: 'active', joinedDate: '2024-03-10' },
    { id: '5', name: 'Bob Buyer', email: 'bob@email.com', role: 'buyer', status: 'suspended', joinedDate: '2024-03-12' },
  ]);

  const handleRoleChange = (userId: string, newRole: UserRole) => {
    setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
    toast.success('User role updated');
  };

  const handleStatusChange = (userId: string, newStatus: User['status']) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: newStatus } : u));
    toast.success('User status updated');
  };

  return (
    <div className="bg-white rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-[#2b2b2b]">User Management</h2>
        <Button className="bg-[#f53e32] hover:bg-[#e0352a] rounded-full">
          <UserPlus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#e9e9e9]">
              <th className="text-left py-3 px-4 font-semibold">User</th>
              <th className="text-left py-3 px-4 font-semibold">Role</th>
              <th className="text-left py-3 px-4 font-semibold">Status</th>
              <th className="text-left py-3 px-4 font-semibold">Joined</th>
              <th className="text-left py-3 px-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-[#e9e9e9] last:border-0">
                <td className="py-4 px-4">
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-[#777] text-sm">{user.email}</p>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value as UserRole)}
                    className="px-3 py-1 border border-[#e9e9e9] rounded-lg text-sm"
                  >
                    <option value="admin">Admin</option>
                    <option value="seller">Seller</option>
                    <option value="customer_service">Customer Service</option>
                    <option value="buyer">Buyer</option>
                  </select>
                </td>
                <td className="py-4 px-4">
                  <select
                    value={user.status}
                    onChange={(e) => handleStatusChange(user.id, e.target.value as User['status'])}
                    className={`px-3 py-1 rounded-lg text-sm ${
                      user.status === 'active' ? 'bg-green-100 text-green-700' :
                      user.status === 'inactive' ? 'bg-gray-100 text-gray-700' :
                      'bg-red-100 text-red-700'
                    }`}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </td>
                <td className="py-4 px-4 text-[#777]">{user.joinedDate}</td>
                <td className="py-4 px-4">
                  <Button variant="outline" size="sm" className="rounded-full">
                    View
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ProductManagement: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-[#2b2b2b]">Product Management</h2>
        <Button className="bg-[#f53e32] hover:bg-[#e0352a] rounded-full">
          Add Product
        </Button>
      </div>
      <p className="text-[#777]">Product management features coming soon...</p>
    </div>
  );
};

const OrderManagement: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6">
      <h2 className="text-xl font-bold text-[#2b2b2b] mb-6">Order Management</h2>
      <p className="text-[#777]">Order management features coming soon...</p>
    </div>
  );
};

const SupportTickets: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6">
      <h2 className="text-xl font-bold text-[#2b2b2b] mb-6">Support Tickets</h2>
      <p className="text-[#777]">Support ticket management coming soon...</p>
    </div>
  );
};

const AdminSettings: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6">
      <h2 className="text-xl font-bold text-[#2b2b2b] mb-6">Settings</h2>
      <p className="text-[#777]">Admin settings coming soon...</p>
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/admin', label: 'Overview', icon: LayoutDashboard },
    { path: '/admin/users', label: 'Users', icon: Users },
    { path: '/admin/products', label: 'Products', icon: Package },
    { path: '/admin/orders', label: 'Orders', icon: ShoppingCart },
    { path: '/admin/support', label: 'Support', icon: MessageSquare },
    { path: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#f7f7f8] pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64">
            <div className="bg-white rounded-2xl p-4 sticky top-24">
              <div className="flex items-center gap-3 px-4 py-4 border-b border-[#e9e9e9] mb-4">
                <div className="w-10 h-10 bg-[#f53e32] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">A</span>
                </div>
                <div>
                  <p className="font-bold text-[#2b2b2b]">Admin</p>
                  <p className="text-[#777] text-sm">Administrator</p>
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
              <Route path="/" element={<AdminOverview />} />
              <Route path="/users" element={<UserManagement />} />
              <Route path="/products" element={<ProductManagement />} />
              <Route path="/orders" element={<OrderManagement />} />
              <Route path="/support" element={<SupportTickets />} />
              <Route path="/settings" element={<AdminSettings />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
