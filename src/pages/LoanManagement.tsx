import React, { useState } from 'react';
import { 
  DollarSign, 
  Calculator, 
  Calendar, 
  FileText,
  Upload,
  Download,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
  Edit,
  Trash2,
  Plus,
  TrendingUp,
  Users,
  Target
} from 'lucide-react';
import { Loan, LoanApplication, Payment } from '../types';

const LoanManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState('applications');
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const [showCalculator, setShowCalculator] = useState(false);
  const [calculatorData, setCalculatorData] = useState({
    principal: 10000,
    interestRate: 8.5,
    term: 24
  });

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
      documents: ['income_proof.pdf', 'bank_statement.pdf', 'id_proof.pdf']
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
      status: 'approved',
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

  const paymentSchedule: Payment[] = [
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
      loanId: '1',
      amount: 778,
      date: new Date('2024-03-05'),
      status: 'pending',
      type: 'emi'
    },
    {
      id: '3',
      loanId: '1',
      amount: 778,
      date: new Date('2024-04-05'),
      status: 'pending',
      type: 'emi'
    },
    {
      id: '4',
      loanId: '2',
      amount: 678,
      date: new Date('2024-02-20'),
      status: 'pending',
      type: 'emi'
    },
    {
      id: '5',
      loanId: '2',
      amount: 678,
      date: new Date('2024-03-20'),
      status: 'pending',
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

  const calculateTotalInterest = (principal: number, rate: number, months: number) => {
    return calculateTotalPayment(principal, rate, months) - principal;
  };

  const renderApplications = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Loan Applications</h3>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-3 py-2 border rounded-lg text-sm hover:bg-gray-50">
                <Upload className="w-4 h-4 mr-2" />
                Import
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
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
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      application.status === 'approved' ? 'bg-green-100 text-green-700' :
                      application.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {application.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        <AlertCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderActiveLoans = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Active Loans</h3>
            <button className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
              <Plus className="w-4 h-4 mr-2" />
              New Loan
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Borrower</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rate</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Term</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monthly Payment</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {activeLoans.map((loan) => (
                <tr key={loan.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    #{loan.id}
                  </td>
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
                    {loan.term} months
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
                      {(((loan.amount - loan.remainingBalance) / loan.amount) * 100).toFixed(1)}% paid
                    </p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPaymentSchedule = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Payment Schedule</h3>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-3 py-2 border rounded-lg text-sm hover:bg-gray-50">
                <Calendar className="w-4 h-4 mr-2" />
                Calendar View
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Borrower</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paymentSchedule.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payment.date.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    #{payment.loanId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    Borrower {payment.loanId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${payment.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {payment.type.toUpperCase()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      payment.status === 'completed' ? 'bg-green-100 text-green-700' :
                      payment.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {payment.status === 'pending' && (
                      <button className="bg-primary-600 text-white px-3 py-1 rounded text-sm hover:bg-primary-700">
                        Process Payment
                      </button>
                    )}
                    {payment.status === 'completed' && (
                      <button className="text-gray-400">
                        <CheckCircle className="w-5 h-5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderCalculator = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">EMI Calculator</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Loan Amount</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="number"
                value={calculatorData.principal}
                onChange={(e) => setCalculatorData(prev => ({ ...prev, principal: Number(e.target.value) }))}
                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Interest Rate (%)</label>
            <input
              type="number"
              step="0.1"
              value={calculatorData.interestRate}
              onChange={(e) => setCalculatorData(prev => ({ ...prev, interestRate: Number(e.target.value) }))}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Loan Term (months)</label>
            <input
              type="number"
              value={calculatorData.term}
              onChange={(e) => setCalculatorData(prev => ({ ...prev, term: Number(e.target.value) }))}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex items-end">
            <button className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
              Calculate
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-gray-900">Monthly EMI</h4>
            <Calculator className="w-5 h-5 text-primary-500" />
          </div>
          <div className="text-2xl font-bold text-primary-600">
            ${calculateEMI(calculatorData.principal, calculatorData.interestRate, calculatorData.term)}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-gray-900">Total Payment</h4>
            <DollarSign className="w-5 h-5 text-success-500" />
          </div>
          <div className="text-2xl font-bold text-success-600">
            ${calculateTotalPayment(calculatorData.principal, calculatorData.interestRate, calculatorData.term)}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-gray-900">Total Interest</h4>
            <TrendingUp className="w-5 h-5 text-warning-500" />
          </div>
          <div className="text-2xl font-bold text-warning-600">
            ${calculateTotalInterest(calculatorData.principal, calculatorData.interestRate, calculatorData.term)}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Breakdown</h3>
        <div className="space-y-3">
          {Array.from({ length: Math.min(6, calculatorData.term) }, (_, i) => {
            const month = i + 1;
            const emi = calculateEMI(calculatorData.principal, calculatorData.interestRate, calculatorData.term);
            const monthlyRate = calculatorData.interestRate / 12 / 100;
            const interestPayment = calculatorData.principal * monthlyRate;
            const principalPayment = emi - interestPayment;
            
            return (
              <div key={month} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 text-gray-400 mr-3" />
                  <span className="text-sm font-medium text-gray-900">Month {month}</span>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Principal</p>
                    <p className="text-sm font-medium text-gray-900">${Math.round(principalPayment)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Interest</p>
                    <p className="text-sm font-medium text-gray-900">${Math.round(interestPayment)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Total</p>
                    <p className="text-sm font-bold text-primary-600">${emi}</p>
                  </div>
                </div>
              </div>
            );
          })}
          {calculatorData.term > 6 && (
            <div className="text-center p-3 border rounded-lg bg-gray-50">
              <p className="text-sm text-gray-600">... and {calculatorData.term - 6} more months</p>
            </div>
          )}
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
              onClick={() => setActiveTab('active')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'active'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Active Loans
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'schedule'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Payment Schedule
            </button>
            <button
              onClick={() => setActiveTab('calculator')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'calculator'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              EMI Calculator
            </button>
          </nav>
        </div>
      </div>

      {activeTab === 'applications' && renderApplications()}
      {activeTab === 'active' && renderActiveLoans()}
      {activeTab === 'schedule' && renderPaymentSchedule()}
      {activeTab === 'calculator' && renderCalculator()}
    </div>
  );
};

export default LoanManagement;
