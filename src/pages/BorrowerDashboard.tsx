import React, { useState } from 'react';
import { 
  DollarSign, 
  Calendar, 
  TrendingUp, 
  Clock,
  Plus,
  Eye,
  Calculator,
  CreditCard,
  FileText,
  AlertCircle,
  CheckCircle,
  Download,
  Upload,
  Target,
  PieChart
} from 'lucide-react';
import { Loan, Payment, DashboardStats } from '../types';

const BorrowerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showCalculator, setShowCalculator] = useState(false);
  const [calculatorData, setCalculatorData] = useState({
    amount: 10000,
    interestRate: 8.5,
    term: 24
  });

  const stats: DashboardStats = {
    totalLoans: 2,
    activeLoans: 2,
    totalDisbursed: 40000,
    totalCollected: 8500,
    pendingApplications: 0,
    defaultRate: 0,
    averageInterestRate: 7.5,
    monthlyRevenue: 0
  };

  const activeLoans: Loan[] = [
    {
      id: '1',
      borrowerId: 'borrower1',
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
      borrowerId: 'borrower1',
      lenderId: 'lender2',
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
    }
  ];

  const upcomingPayments: Payment[] = [
    {
      id: '1',
      loanId: '1',
      amount: 778,
      date: new Date('2024-02-05'),
      status: 'pending',
      type: 'emi'
    },
    {
      id: '2',
      loanId: '2',
      amount: 678,
      date: new Date('2024-02-20'),
      status: 'pending',
      type: 'emi'
    },
    {
      id: '3',
      loanId: '1',
      amount: 778,
      date: new Date('2024-03-05'),
      status: 'pending',
      type: 'emi'
    }
  ];

  const paymentHistory: Payment[] = [
    {
      id: '1',
      loanId: '1',
      amount: 778,
      date: new Date('2024-01-05'),
      status: 'completed',
      type: 'emi'
    },
    {
      id: '2',
      loanId: '2',
      amount: 678,
      date: new Date('2024-01-20'),
      status: 'completed',
      type: 'emi'
    },
    {
      id: '3',
      loanId: '1',
      amount: 778,
      date: new Date('2023-12-05'),
      status: 'completed',
      type: 'emi'
    }
  ];

  const calculateEMI = (principal: number, rate: number, months: number) => {
    const monthlyRate = rate / 12 / 100;
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(emi);
  };

  const calculateTotalPayment = (principal: number, rate: number, months: number) => {
    const emi = calculateEMI(principal, rate, months);
    return emi * months;
  };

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
          icon={DollarSign} 
          color="bg-primary-500" 
        />
        <StatCard 
          title="Total Borrowed" 
          value={stats.totalDisbursed} 
          icon={TrendingUp} 
          color="bg-secondary-500" 
        />
        <StatCard 
          title="Monthly Payment" 
          value={`$${activeLoans.reduce((sum, loan) => sum + loan.monthlyPayment, 0)}`} 
          icon={Calendar} 
          color="bg-warning-500" 
        />
        <StatCard 
          title="Credit Score" 
          value="750" 
          change={5} 
          icon={Target} 
          color="bg-success-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Payments</h3>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {upcomingPayments.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div>
                  <p className="font-medium text-gray-900">${payment.amount}</p>
                  <p className="text-sm text-gray-500">
                    {payment.date.toLocaleDateString()} • {payment.type.toUpperCase()}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">
                    {payment.status}
                  </span>
                  <button className="bg-primary-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-primary-700">
                    Pay Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Loan Summary</h3>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View Details
            </button>
          </div>
          <div className="space-y-4">
            {activeLoans.map((loan) => (
              <div key={loan.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-gray-900">{loan.purpose}</p>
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
            onClick={() => setActiveTab('apply')}
            className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
          >
            <Plus className="w-6 h-6 text-primary-600 mr-2" />
            <span className="text-primary-600 font-medium">Apply for New Loan</span>
          </button>
          <button 
            onClick={() => setShowCalculator(true)}
            className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-secondary-500 hover:bg-secondary-50 transition-colors"
          >
            <Calculator className="w-6 h-6 text-secondary-600 mr-2" />
            <span className="text-secondary-600 font-medium">EMI Calculator</span>
          </button>
          <button className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-success-500 hover:bg-success-50 transition-colors">
            <Upload className="w-6 h-6 text-success-600 mr-2" />
            <span className="text-success-600 font-medium">Upload Documents</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderApply = () => (
    <div className="bg-white rounded-lg shadow-sm p-6 border">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Apply for New Loan</h3>
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Loan Amount</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="number"
                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter amount"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
            <select className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option>Select purpose</option>
              <option>Home Renovation</option>
              <option>Business Expansion</option>
              <option>Vehicle Purchase</option>
              <option>Education</option>
              <option>Debt Consolidation</option>
              <option>Medical Emergency</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Loan Term (months)</label>
            <select className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option>12 months</option>
              <option>24 months</option>
              <option>36 months</option>
              <option>48 months</option>
              <option>60 months</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Annual Income</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="number"
                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter annual income"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Employment Status</label>
          <select className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option>Select employment status</option>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Self-employed</option>
            <option>Business Owner</option>
            <option>Retired</option>
            <option>Student</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            rows={4}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="Provide details about why you need this loan..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Required Documents</label>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center">
                <FileText className="w-5 h-5 text-gray-400 mr-2" />
                <span className="text-sm text-gray-700">Income Proof</span>
              </div>
              <button type="button" className="text-primary-600 hover:text-primary-700 text-sm">
                Upload
              </button>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center">
                <FileText className="w-5 h-5 text-gray-400 mr-2" />
                <span className="text-sm text-gray-700">Bank Statement</span>
              </div>
              <button type="button" className="text-primary-600 hover:text-primary-700 text-sm">
                Upload
              </button>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center">
                <FileText className="w-5 h-5 text-gray-400 mr-2" />
                <span className="text-sm text-gray-700">ID Proof</span>
              </div>
              <button type="button" className="text-primary-600 hover:text-primary-700 text-sm">
                Upload
              </button>
            </div>
          </div>
        </div>

        <div className="flex space-x-3">
          <button
            type="button"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Save as Draft
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Submit Application
          </button>
        </div>
      </form>
    </div>
  );

  const renderPayments = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Schedule</h3>
        <div className="space-y-3">
          {upcomingPayments.map((payment) => (
            <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-gray-400 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">${payment.amount}</p>
                  <p className="text-sm text-gray-500">
                    {payment.date.toLocaleDateString()} • {payment.type.toUpperCase()}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">
                  {payment.status}
                </span>
                <button className="bg-primary-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-primary-700">
                  Pay Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Payment History</h3>
          <button className="flex items-center text-primary-600 hover:text-primary-700 text-sm">
            <Download className="w-4 h-4 mr-1" />
            Export
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paymentHistory.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payment.date.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    Loan #{payment.loanId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${payment.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {payment.type.toUpperCase()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
                      {payment.status}
                    </span>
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
              onClick={() => setActiveTab('apply')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'apply'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Apply for Loan
            </button>
            <button
              onClick={() => setActiveTab('payments')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'payments'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Payments
            </button>
          </nav>
        </div>
      </div>

      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'apply' && renderApply()}
      {activeTab === 'payments' && renderPayments()}

      {showCalculator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">EMI Calculator</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Loan Amount</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="number"
                    value={calculatorData.amount}
                    onChange={(e) => setCalculatorData(prev => ({ ...prev, amount: Number(e.target.value) }))}
                    className="w-full pl-10 pr-3 py-2 border rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={calculatorData.interestRate}
                  onChange={(e) => setCalculatorData(prev => ({ ...prev, interestRate: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Term (months)</label>
                <input
                  type="number"
                  value={calculatorData.term}
                  onChange={(e) => setCalculatorData(prev => ({ ...prev, term: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Monthly EMI:</span>
                    <span className="text-sm font-semibold text-gray-900">
                      ${calculateEMI(calculatorData.amount, calculatorData.interestRate, calculatorData.term)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Payment:</span>
                    <span className="text-sm font-semibold text-gray-900">
                      ${calculateTotalPayment(calculatorData.amount, calculatorData.interestRate, calculatorData.term)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Interest:</span>
                    <span className="text-sm font-semibold text-gray-900">
                      ${calculateTotalPayment(calculatorData.amount, calculatorData.interestRate, calculatorData.term) - calculatorData.amount}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button 
                onClick={() => setShowCalculator(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Close
              </button>
              <button 
                onClick={() => setShowCalculator(false)}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Apply for Loan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BorrowerDashboard;
