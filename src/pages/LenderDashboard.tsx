import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Calendar,
  Plus,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  MessageSquare,
  Filter,
  Search,
  Download,
  AlertCircle,
  Target,
  PiggyBank
} from 'lucide-react';
import { Loan, LoanApplication, DashboardStats } from '../types';

const LenderDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const [showCreateOffer, setShowCreateOffer] = useState(false);

  const stats: DashboardStats = {
    totalLoans: 45,
    activeLoans: 32,
    totalDisbursed: 2250000,
    totalCollected: 1875000,
    pendingApplications: 12,
    defaultRate: 2.1,
    averageInterestRate: 7.8,
    monthlyRevenue: 45000
  };

  const loanApplications: LoanApplication[] = [
    {
      id: '1',
      borrowerId: '1',
      requestedAmount: 25000,
      purpose: 'Home Renovation',
      term: 36,
      creditScore: 750,
      income: 85000,
      employmentStatus: 'Full-time',
      status: 'pending',
      createdAt: new Date('2024-01-15'),
      documents: ['income_proof.pdf', 'bank_statement.pdf']
    },
    {
      id: '2',
      borrowerId: '2',
      requestedAmount: 15000,
      purpose: 'Business Expansion',
      term: 24,
      creditScore: 680,
      income: 65000,
      employmentStatus: 'Self-employed',
      status: 'pending',
      createdAt: new Date('2024-01-14'),
      documents: ['business_plan.pdf', 'tax_returns.pdf']
    },
    {
      id: '3',
      borrowerId: '3',
      requestedAmount: 50000,
      purpose: 'Vehicle Purchase',
      term: 48,
      creditScore: 720,
      income: 95000,
      employmentStatus: 'Full-time',
      status: 'pending',
      createdAt: new Date('2024-01-13'),
      documents: ['income_proof.pdf', 'vehicle_quote.pdf']
    }
  ];

  const activeLoans: Loan[] = [
    {
      id: '1',
      borrowerId: '1',
      lenderId: 'lender1',
      amount: 25000,
      interestRate: 7.5,
      term: 36,
      status: 'active',
      createdAt: new Date('2024-01-01'),
      startDate: new Date('2024-01-05'),
      endDate: new Date('2027-01-05'),
      purpose: 'Home Renovation',
      monthlyPayment: 778,
      totalPayment: 28008,
      remainingBalance: 23500
    },
    {
      id: '2',
      borrowerId: '2',
      lenderId: 'lender1',
      amount: 15000,
      interestRate: 8.0,
      term: 24,
      status: 'active',
      createdAt: new Date('2023-12-15'),
      startDate: new Date('2023-12-20'),
      endDate: new Date('2025-12-20'),
      purpose: 'Business Expansion',
      monthlyPayment: 678,
      totalPayment: 16272,
      remainingBalance: 12000
    },
    {
      id: '3',
      borrowerId: '3',
      lenderId: 'lender1',
      amount: 50000,
      interestRate: 6.5,
      term: 48,
      status: 'active',
      createdAt: new Date('2023-11-01'),
      startDate: new Date('2023-11-05'),
      endDate: new Date('2027-11-05'),
      purpose: 'Vehicle Purchase',
      monthlyPayment: 1182,
      totalPayment: 56736,
      remainingBalance: 42000
    }
  ];

  const StatCard: React.FC<{ title: string; value: string | number; change?: number; icon: React.ElementType; color: string }> = ({ 
    title, value, change, icon: Icon, color 
  }) => (
    <div className="bg-white rounded-lg shadow-sm p-6 border">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {typeof value === 'number' && value >= 1000 ? `$${(value / 1000).toFixed(0)}K` : value}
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
          title="Active Loans" 
          value={stats.activeLoans} 
          change={8} 
          icon={DollarSign} 
          color="bg-primary-500" 
        />
        <StatCard 
          title="Monthly Revenue" 
          value={stats.monthlyRevenue} 
          change={12} 
          icon={TrendingUp} 
          color="bg-success-500" 
        />
        <StatCard 
          title="Pending Applications" 
          value={stats.pendingApplications} 
          change={-5} 
          icon={Clock} 
          color="bg-warning-500" 
        />
        <StatCard 
          title="Default Rate" 
          value={`${stats.defaultRate}%`} 
          change={-0.3} 
          icon={AlertCircle} 
          color="bg-danger-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Applications</h3>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {loanApplications.slice(0, 3).map((application) => (
              <div key={application.id} className="border rounded-lg p-4 hover:bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-gray-900">
                      ${(application.requestedAmount / 1000).toFixed(0)}K - {application.purpose}
                    </p>
                    <p className="text-sm text-gray-500">
                      Credit Score: {application.creditScore} • Income: ${(application.income / 1000).toFixed(0)}K
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-green-600 hover:text-green-700">
                      <CheckCircle className="w-5 h-5" />
                    </button>
                    <button className="text-red-600 hover:text-red-700">
                      <XCircle className="w-5 h-5" />
                    </button>
                    <button className="text-blue-600 hover:text-blue-700">
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    Applied {application.createdAt.toLocaleDateString()}
                  </span>
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">
                    {application.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Active Loans Performance</h3>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View Details
            </button>
          </div>
          <div className="space-y-3">
            {activeLoans.slice(0, 3).map((loan) => (
              <div key={loan.id} className="border rounded-lg p-4 hover:bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-gray-900">
                      ${(loan.amount / 1000).toFixed(0)}K - {loan.purpose}
                    </p>
                    <p className="text-sm text-gray-500">
                      {loan.interestRate}% • {loan.term} months
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      ${(loan.remainingBalance / 1000).toFixed(0)}K
                    </p>
                    <p className="text-xs text-gray-500">Remaining</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full" 
                    style={{ width: `${((loan.amount - loan.remainingBalance) / loan.amount) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {(((loan.amount - loan.remainingBalance) / loan.amount) * 100).toFixed(1)}% paid
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => setShowCreateOffer(true)}
            className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
          >
            <Plus className="w-6 h-6 text-primary-600 mr-2" />
            <span className="text-primary-600 font-medium">Create New Loan Offer</span>
          </button>
          <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-secondary-500 hover:bg-secondary-50 transition-colors">
            <Target className="w-6 h-6 text-secondary-600 mr-2" />
            <span className="text-secondary-600 font-medium">Set Interest Rates</span>
          </button>
          <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-success-500 hover:bg-success-50 transition-colors">
            <MessageSquare className="w-6 h-6 text-success-600 mr-2" />
            <span className="text-success-600 font-medium">Message Borrowers</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderApplications = () => (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Loan Applications</h3>
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search applications..."
                className="pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <button className="flex items-center px-3 py-2 border rounded-lg text-sm hover:bg-gray-50">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </button>
            <button className="flex items-center px-3 py-2 border rounded-lg text-sm hover:bg-gray-50">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applicant</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purpose</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credit Score</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Income</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applied</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loanApplications.map((application) => (
              <tr key={application.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-600 font-semibold">B{application.borrowerId}</span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">Borrower {application.borrowerId}</div>
                      <div className="text-sm text-gray-500">{application.employmentStatus}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  ${(application.requestedAmount / 1000).toFixed(0)}K
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {application.purpose}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    application.creditScore >= 750 ? 'bg-green-100 text-green-700' :
                    application.creditScore >= 700 ? 'bg-blue-100 text-blue-700' :
                    application.creditScore >= 650 ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {application.creditScore}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ${(application.income / 1000).toFixed(0)}K
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {application.createdAt.toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button className="text-green-600 hover:text-green-900">
                      <CheckCircle className="w-5 h-5" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <XCircle className="w-5 h-5" />
                    </button>
                    <button className="text-blue-600 hover:text-blue-900">
                      <Eye className="w-5 h-5" />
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

  const renderPortfolio = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Total Portfolio</h3>
            <PiggyBank className="w-6 h-6 text-primary-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">$2.25M</div>
          <p className="text-sm text-gray-600">Across {stats.activeLoans} active loans</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Average ROI</h3>
            <TrendingUp className="w-6 h-6 text-success-500" />
          </div>
          <div className="text-3xl font-bold text-green-600 mb-2">8.2%</div>
          <p className="text-sm text-gray-600">Annual return on investment</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Monthly Income</h3>
            <DollarSign className="w-6 h-6 text-secondary-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">$45K</div>
          <p className="text-sm text-gray-600">From interest payments</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Loans</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Borrower</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rate</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monthly Payment</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Next Payment</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {activeLoans.map((loan) => (
                <tr key={loan.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 font-semibold">B{loan.borrowerId}</span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">Borrower {loan.borrowerId}</div>
                        <div className="text-sm text-gray-500">{loan.purpose}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${(loan.amount / 1000).toFixed(0)}K
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {loan.interestRate}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${loan.monthlyPayment}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-600 h-2 rounded-full" 
                        style={{ width: `${((loan.amount - loan.remainingBalance) / loan.amount) * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {(((loan.amount - loan.remainingBalance) / loan.amount) * 100).toFixed(1)}%
                    </p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date().toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
              onClick={() => setActiveTab('applications')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'applications'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Applications
            </button>
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'portfolio'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Portfolio
            </button>
          </nav>
        </div>
      </div>

      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'applications' && renderApplications()}
      {activeTab === 'portfolio' && renderPortfolio()}

      {showCreateOffer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Loan Offer</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Loan Amount</label>
                <input type="number" className="w-full border rounded-lg px-3 py-2" placeholder="Enter amount" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate (%)</label>
                <input type="number" className="w-full border rounded-lg px-3 py-2" placeholder="Enter rate" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Term (months)</label>
                <input type="number" className="w-full border rounded-lg px-3 py-2" placeholder="Enter term" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Purpose</label>
                <select className="w-full border rounded-lg px-3 py-2">
                  <option>Home Renovation</option>
                  <option>Business Expansion</option>
                  <option>Vehicle Purchase</option>
                  <option>Education</option>
                  <option>Debt Consolidation</option>
                </select>
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button 
                onClick={() => setShowCreateOffer(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowCreateOffer(false)}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Create Offer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LenderDashboard;
