import React, { useState } from 'react';
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Eye,
  Edit,
  Trash2,
  Shield,
  FileText,
  BarChart3,
  Activity,
  UserPlus,
  Settings
} from 'lucide-react';
import { DashboardStats, User as UserType, Loan } from '../types';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedUser, setSelectedUser] = useState<UserType | null>(null);

  const stats: DashboardStats = {
    totalLoans: 1247,
    activeLoans: 892,
    totalDisbursed: 15420000,
    totalCollected: 12800000,
    pendingApplications: 45,
    defaultRate: 3.2,
    averageInterestRate: 8.5,
    monthlyRevenue: 245000
  };

  const recentUsers: UserType[] = [
    { id: '1', name: 'John Smith', email: 'john@example.com', role: 'borrower', createdAt: new Date('2024-01-15') },
    { id: '2', name: 'Sarah Johnson', email: 'sarah@example.com', role: 'lender', createdAt: new Date('2024-01-14') },
    { id: '3', name: 'Michael Chen', email: 'michael@example.com', role: 'analyst', createdAt: new Date('2024-01-13') },
    { id: '4', name: 'Emily Davis', email: 'emily@example.com', role: 'borrower', createdAt: new Date('2024-01-12') },
    { id: '5', name: 'Robert Wilson', email: 'robert@example.com', role: 'lender', createdAt: new Date('2024-01-11') }
  ];

  const recentLoans: Loan[] = [
    { id: '1', borrowerId: '1', lenderId: '2', amount: 25000, interestRate: 7.5, term: 36, status: 'pending', createdAt: new Date('2024-01-15'), purpose: 'Home Renovation', monthlyPayment: 778, totalPayment: 28008, remainingBalance: 25000 },
    { id: '2', borrowerId: '3', lenderId: '4', amount: 15000, interestRate: 8.0, term: 24, status: 'approved', createdAt: new Date('2024-01-14'), purpose: 'Business Expansion', monthlyPayment: 678, totalPayment: 16272, remainingBalance: 15000 },
    { id: '3', borrowerId: '5', lenderId: '6', amount: 50000, interestRate: 6.5, term: 48, status: 'active', createdAt: new Date('2024-01-13'), purpose: 'Vehicle Purchase', monthlyPayment: 1182, totalPayment: 56736, remainingBalance: 48000 },
    { id: '4', borrowerId: '7', lenderId: '8', amount: 10000, interestRate: 9.0, term: 12, status: 'completed', createdAt: new Date('2024-01-12'), purpose: 'Education', monthlyPayment: 874, totalPayment: 10488, remainingBalance: 0 },
    { id: '5', borrowerId: '9', lenderId: '10', amount: 30000, interestRate: 7.0, term: 60, status: 'rejected', createdAt: new Date('2024-01-11'), purpose: 'Debt Consolidation', monthlyPayment: 594, totalPayment: 35640, remainingBalance: 30000 }
  ];

  const securityAlerts = [
    { id: '1', type: 'warning', message: 'Multiple failed login attempts from IP 192.168.1.100', time: '5 minutes ago' },
    { id: '2', type: 'info', message: 'New user registration spike detected', time: '1 hour ago' },
    { id: '3', type: 'error', message: 'Unusual loan application pattern detected', time: '2 hours ago' },
    { id: '4', type: 'success', message: 'Security patch successfully deployed', time: '4 hours ago' }
  ];

  const StatCard: React.FC<{ title: string; value: string | number; change?: number; icon: React.ElementType; color: string }> = ({ 
    title, value, change, icon: Icon, color 
  }) => (
    <div className="bg-white rounded-lg shadow-sm p-6 border">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {typeof value === 'number' && value >= 1000 ? `$${(value / 1000000).toFixed(1)}M` : value}
          </p>
          {change !== undefined && (
            <p className={`text-sm mt-1 ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change >= 0 ? '+' : ''}{change}% from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Users" 
          value="2,847" 
          change={12} 
          icon={Users} 
          color="bg-primary-500" 
        />
        <StatCard 
          title="Active Loans" 
          value={stats.activeLoans} 
          change={8} 
          icon={DollarSign} 
          color="bg-success-500" 
        />
        <StatCard 
          title="Total Disbursed" 
          value={stats.totalDisbursed} 
          change={15} 
          icon={TrendingUp} 
          color="bg-secondary-500" 
        />
        <StatCard 
          title="Default Rate" 
          value={`${stats.defaultRate}%`} 
          change={-0.5} 
          icon={AlertTriangle} 
          color="bg-warning-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Users</h3>
          <div className="space-y-3">
            {recentUsers.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-semibold">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    user.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                    user.role === 'lender' ? 'bg-blue-100 text-blue-700' :
                    user.role === 'borrower' ? 'bg-green-100 text-green-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {user.role}
                  </span>
                  <button className="text-gray-400 hover:text-gray-600">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Loan Applications</h3>
          <div className="space-y-3">
            {recentLoans.map((loan) => (
              <div key={loan.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    ${(loan.amount / 1000).toFixed(0)}K - {loan.purpose}
                  </p>
                  <p className="text-xs text-gray-500">
                    {loan.interestRate}% for {loan.term} months
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    loan.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    loan.status === 'approved' ? 'bg-blue-100 text-blue-700' :
                    loan.status === 'active' ? 'bg-green-100 text-green-700' :
                    loan.status === 'completed' ? 'bg-gray-100 text-gray-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {loan.status}
                  </span>
                  <button className="text-gray-400 hover:text-gray-600">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Alerts</h3>
        <div className="space-y-3">
          {securityAlerts.map((alert) => (
            <div key={alert.id} className={`p-4 rounded-lg border-l-4 ${
              alert.type === 'error' ? 'bg-red-50 border-red-400' :
              alert.type === 'warning' ? 'bg-yellow-50 border-yellow-400' :
              alert.type === 'success' ? 'bg-green-50 border-green-400' :
              'bg-blue-50 border-blue-400'
            }`}>
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  {alert.type === 'error' && <AlertTriangle className="w-5 h-5 text-red-400" />}
                  {alert.type === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-400" />}
                  {alert.type === 'success' && <CheckCircle className="w-5 h-5 text-green-400" />}
                  {alert.type === 'info' && <Activity className="w-5 h-5 text-blue-400" />}
                </div>
                <div className="ml-3 flex-1">
                  <p className={`text-sm ${
                    alert.type === 'error' ? 'text-red-800' :
                    alert.type === 'warning' ? 'text-yellow-800' :
                    alert.type === 'success' ? 'text-green-800' :
                    'text-blue-800'
                  }`}>
                    {alert.message}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">User Management</h3>
          <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center">
            <UserPlus className="w-4 h-4 mr-2" />
            Add User
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {recentUsers.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-600 font-semibold">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    user.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                    user.role === 'lender' ? 'bg-blue-100 text-blue-700' :
                    user.role === 'borrower' ? 'bg-green-100 text-green-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
                    Active
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {user.createdAt.toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button className="text-primary-600 hover:text-primary-900">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-900">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Security Score</h3>
            <Shield className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-green-600 mb-2">92%</div>
          <p className="text-sm text-gray-600">Excellent security posture</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Failed Logins</h3>
            <AlertTriangle className="w-6 h-6 text-yellow-500" />
          </div>
          <div className="text-3xl font-bold text-yellow-600 mb-2">24</div>
          <p className="text-sm text-gray-600">Last 24 hours</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Active Sessions</h3>
            <Activity className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-blue-600 mb-2">187</div>
          <p className="text-sm text-gray-600">Currently active</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900">Two-Factor Authentication</h4>
              <p className="text-sm text-gray-500">Require 2FA for all admin accounts</p>
            </div>
            <button className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
              Enabled
            </button>
          </div>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900">Session Timeout</h4>
              <p className="text-sm text-gray-500">Automatically log out inactive users</p>
            </div>
            <select className="border rounded-lg px-3 py-1 text-sm">
              <option>30 minutes</option>
              <option>1 hour</option>
              <option>2 hours</option>
            </select>
          </div>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900">IP Whitelist</h4>
              <p className="text-sm text-gray-500">Restrict access to specific IP addresses</p>
            </div>
            <button className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
              Disabled
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-6">
        <div className="border-b">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'users'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Users
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'security'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Security
            </button>
          </nav>
        </div>
      </div>

      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'users' && renderUsers()}
      {activeTab === 'security' && renderSecurity()}
    </div>
  );
};

export default AdminDashboard;
