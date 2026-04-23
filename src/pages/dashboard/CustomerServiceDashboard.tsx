import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Ticket, 
  Users,
  CheckCircle,
  Clock,
  AlertCircle,
  Send,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';
type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';

interface SupportTicket {
  id: string;
  ticketNumber: string;
  customerName: string;
  customerEmail: string;
  subject: string;
  message: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  responses: { from: string; message: string; time: string }[];
}

const CSOverview: React.FC = () => {
  const stats = [
    { label: 'Open Tickets', value: 12, icon: Ticket, color: 'bg-yellow-500' },
    { label: 'In Progress', value: 8, icon: Clock, color: 'bg-blue-500' },
    { label: 'Resolved Today', value: 24, icon: CheckCircle, color: 'bg-green-500' },
    { label: 'Urgent', value: 3, icon: AlertCircle, color: 'bg-red-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6">
            <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <p className="text-[#777] text-sm">{stat.label}</p>
            <p className="text-2xl font-bold text-[#2b2b2b]">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6">
          <h3 className="font-bold text-[#2b2b2b] mb-6">Recent Tickets</h3>
          <div className="space-y-4">
            {[
              { id: 'TKT-001', customer: 'John Doe', subject: 'Order not received', status: 'open', priority: 'high' },
              { id: 'TKT-002', customer: 'Jane Smith', subject: 'Wrong item delivered', status: 'in_progress', priority: 'medium' },
              { id: 'TKT-003', customer: 'Bob Johnson', subject: 'Refund request', status: 'resolved', priority: 'low' },
            ].map((ticket) => (
              <div key={ticket.id} className="flex items-center justify-between py-3 border-b border-[#e9e9e9] last:border-0">
                <div>
                  <p className="font-medium">{ticket.subject}</p>
                  <p className="text-[#777] text-sm">{ticket.customer}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    ticket.priority === 'high' ? 'bg-red-100 text-red-700' :
                    ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {ticket.priority}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${
                    ticket.status === 'open' ? 'bg-yellow-100 text-yellow-700' :
                    ticket.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {ticket.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <h3 className="font-bold text-[#2b2b2b] mb-6">Performance</h3>
          <div className="space-y-4">
            {[
              { label: 'Average Response Time', value: '2.5 hours', target: '< 4 hours' },
              { label: 'Resolution Rate', value: '94%', target: '> 90%' },
              { label: 'Customer Satisfaction', value: '4.8/5', target: '> 4.5' },
              { label: 'Tickets Handled Today', value: '32', target: '40' },
            ].map((metric, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-[#e9e9e9] last:border-0">
                <span className="text-[#777]">{metric.label}</span>
                <div className="text-right">
                  <span className="font-bold">{metric.value}</span>
                  <span className="text-[#777] text-sm ml-2">(Target: {metric.target})</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const TicketList: React.FC = () => {
  const [tickets, setTickets] = useState<SupportTicket[]>([
    {
      id: '1',
      ticketNumber: 'TKT-2024-001',
      customerName: 'John Doe',
      customerEmail: 'john@email.com',
      subject: 'Order not received',
      message: 'I ordered a product 2 weeks ago but haven\'t received it yet.',
      status: 'open',
      priority: 'high',
      createdAt: '2024-03-20',
      responses: [],
    },
    {
      id: '2',
      ticketNumber: 'TKT-2024-002',
      customerName: 'Jane Smith',
      customerEmail: 'jane@email.com',
      subject: 'Wrong item delivered',
      message: 'I received a different product than what I ordered.',
      status: 'in_progress',
      priority: 'medium',
      createdAt: '2024-03-19',
      responses: [
        { from: 'Support Agent', message: 'We apologize for the inconvenience. We are looking into this.', time: '2024-03-19 14:30' },
      ],
    },
    {
      id: '3',
      ticketNumber: 'TKT-2024-003',
      customerName: 'Bob Johnson',
      customerEmail: 'bob@email.com',
      subject: 'Refund request',
      message: 'I would like to request a refund for my recent purchase.',
      status: 'resolved',
      priority: 'low',
      createdAt: '2024-03-18',
      responses: [
        { from: 'Support Agent', message: 'Your refund has been processed.', time: '2024-03-18 16:00' },
      ],
    },
  ]);

  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [statusFilter, setStatusFilter] = useState<TicketStatus | 'all'>('all');

  const handleReply = () => {
    if (!replyMessage.trim() || !selectedTicket) return;
    
    const updatedTicket = {
      ...selectedTicket,
      responses: [
        ...selectedTicket.responses,
        { from: 'Support Agent', message: replyMessage, time: new Date().toISOString() },
      ],
    };
    
    setTickets(tickets.map(t => t.id === selectedTicket.id ? updatedTicket : t));
    setSelectedTicket(updatedTicket);
    setReplyMessage('');
    toast.success('Reply sent');
  };

  const handleStatusChange = (newStatus: TicketStatus) => {
    if (!selectedTicket) return;
    
    const updatedTicket = { ...selectedTicket, status: newStatus };
    setTickets(tickets.map(t => t.id === selectedTicket.id ? updatedTicket : t));
    setSelectedTicket(updatedTicket);
    toast.success(`Status updated to ${newStatus}`);
  };

  const filteredTickets = statusFilter === 'all' 
    ? tickets 
    : tickets.filter(t => t.status === statusFilter);

  if (selectedTicket) {
    return (
      <div className="bg-white rounded-2xl p-6">
        <button
          onClick={() => setSelectedTicket(null)}
          className="text-[#f53e32] mb-4 hover:underline"
        >
          ← Back to tickets
        </button>
        
        <div className="border-b border-[#e9e9e9] pb-4 mb-4">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#2b2b2b]">{selectedTicket.subject}</h2>
              <p className="text-[#777]">{selectedTicket.ticketNumber}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                selectedTicket.priority === 'high' ? 'bg-red-100 text-red-700' :
                selectedTicket.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                {selectedTicket.priority}
              </span>
              <select
                value={selectedTicket.status}
                onChange={(e) => handleStatusChange(e.target.value as TicketStatus)}
                className="px-3 py-1 border border-[#e9e9e9] rounded-lg text-sm"
              >
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>
          <div className="mt-4">
            <p className="font-medium">{selectedTicket.customerName}</p>
            <p className="text-[#777] text-sm">{selectedTicket.customerEmail}</p>
          </div>
        </div>

        <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
          <div className="bg-[#f7f7f8] rounded-xl p-4">
            <p className="font-medium mb-1">{selectedTicket.customerName}</p>
            <p className="text-[#777]">{selectedTicket.message}</p>
            <p className="text-[#777] text-sm mt-2">{selectedTicket.createdAt}</p>
          </div>
          
          {selectedTicket.responses.map((response, index) => (
            <div key={index} className="bg-blue-50 rounded-xl p-4">
              <p className="font-medium mb-1">{response.from}</p>
              <p className="text-[#777]">{response.message}</p>
              <p className="text-[#777] text-sm mt-2">{response.time}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <Input
            value={replyMessage}
            onChange={(e) => setReplyMessage(e.target.value)}
            placeholder="Type your reply..."
            className="flex-1"
          />
          <Button onClick={handleReply} className="bg-[#f53e32] hover:bg-[#e0352a]">
            <Send className="w-4 h-4 mr-2" />
            Send
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-bold text-[#2b2b2b]">Support Tickets</h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#777]" />
            <Input placeholder="Search tickets..." className="pl-10 w-64" />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as TicketStatus | 'all')}
            className="px-4 py-2 border border-[#e9e9e9] rounded-lg text-sm"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {filteredTickets.map((ticket) => (
          <div
            key={ticket.id}
            onClick={() => setSelectedTicket(ticket)}
            className="p-4 border border-[#e9e9e9] rounded-xl cursor-pointer hover:border-[#f53e32] transition-colors"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium">{ticket.subject}</p>
                <p className="text-[#777] text-sm">{ticket.customerName} • {ticket.ticketNumber}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  ticket.priority === 'high' ? 'bg-red-100 text-red-700' :
                  ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {ticket.priority}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${
                  ticket.status === 'open' ? 'bg-yellow-100 text-yellow-700' :
                  ticket.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                  ticket.status === 'resolved' ? 'bg-green-100 text-green-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {ticket.status.replace('_', ' ')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const CustomerList: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6">
      <h2 className="text-xl font-bold text-[#2b2b2b] mb-6">Customers</h2>
      <p className="text-[#777]">Customer management coming soon...</p>
    </div>
  );
};

const CustomerServiceDashboard: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/cs', label: 'Overview', icon: LayoutDashboard },
    { path: '/cs/tickets', label: 'Tickets', icon: Ticket },
    { path: '/cs/customers', label: 'Customers', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#f7f7f8] pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64">
            <div className="bg-white rounded-2xl p-4 sticky top-24">
              <div className="flex items-center gap-3 px-4 py-4 border-b border-[#e9e9e9] mb-4">
                <div className="w-10 h-10 bg-[#f53e32] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">CS</span>
                </div>
                <div>
                  <p className="font-bold text-[#2b2b2b]">Support</p>
                  <p className="text-[#777] text-sm">Agent</p>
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
              <Route path="/" element={<CSOverview />} />
              <Route path="/tickets" element={<TicketList />} />
              <Route path="/customers" element={<CustomerList />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerServiceDashboard;
