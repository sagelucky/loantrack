import React, { useState } from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  PieChart, 
  BarChart3,
  Target,
  Activity,
  Download,
  Filter,
  Search,
  Eye,
  FileText,
  Calendar,
  DollarSign,
  Users,
  Shield,
  TrendingDown,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { RiskAssessment, DashboardStats, Loan } from '../types';

const AnalystDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d');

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

  const riskAssessments: RiskAssessment[] = [
    {
      loanId: '1',
      riskScore: 25,
      riskLevel: 'low',
      factors: {
        creditScore: 85,
        debtToIncome: 0.25,
        employmentStability: 90,
        paymentHistory: 95
      },
      recommendation: 'Approve with standard terms'
    },
    {
      loanId: '2',
      riskScore: 65,
      riskLevel: 'medium',
      factors: {
        creditScore: 68,
        debtToIncome: 0.45,
        employmentStability: 70,
        paymentHistory: 75
      },
      recommendation: 'Approve with higher interest rate'
    },
    {
      loanId: '3',
      riskScore: 85,
      riskLevel: 'high',
      factors: {
        creditScore: 55,
        debtToIncome: 0.65,
        employmentStability: 50,
        paymentHistory: 60
      },
      recommendation: 'Require additional collateral'
    }
  ];

  const performanceMetrics = [
    { metric: 'Portfolio Performance', value: 8.2, change: 0.5, unit: '%' },
    { metric: 'Default Rate', value: 3.2, change: -0.3, unit: '%' },
    { metric: 'Recovery Rate', value: 78.5, change: 2.1, unit: '%' },
    { metric: 'Loan Approval Rate', value: 72.3, change: -1.2, unit: '%' }
  ];

  const marketTrends = [
    { period: 'Q1 2023', loans: 245, defaultRate: 2.8, avgAmount: 28000 },
    { period: 'Q2 2023', loans: 312, defaultRate: 3.1, avgAmount: 32000 },
    { period: 'Q3 2023', loans: 289, defaultRate: 2.9, avgAmount: 29500 },
    { period: 'Q4 2023', loans: 401, defaultRate: 3.2, avgAmount: 35000 },
    { period: 'Q1 2024', loans: 356, defaultRate: 3.0, avgAmount: 33000 }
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
            <p className={`text-sm mt-1 flex items-center ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change >= 0 ? <ArrowUp className="w-4 h-4 mr-1" /> : <ArrowDown className="w-4 h-4 mr-1" />}
              {Math.abs(change)}% from last period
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
          title="Portfolio Performance" 
          value="8.2%" 
          change={0.5} 
          icon={TrendingUp} 
          color="bg-success-500" 
        />
        <StatCard 
          title="Default Rate" 
          value={`${stats.defaultRate}%`} 
          change={-0.3} 
          icon={AlertTriangle} 
          color="bg-warning-500" 
        />
        <StatCard 
          title="Risk Score Average" 
          value="42" 
          change={-2} 
          icon={Shield} 
          color="bg-primary-500" 
        />
        <StatCard 
          title="Recovery Rate" 
          value="78.5%" 
          change={2.1} 
          icon={Target} 
          color="bg-secondary-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Assessment Summary</h3>
          <div className="space-y-3">
            {riskAssessments.map((assessment) => (
              <div key={assessment.loanId} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-medium text-gray-900">Loan #{assessment.loanId}</p>
                    <p className="text-sm text-gray-500">Risk Score: {assessment.riskScore}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    assessment.riskLevel === 'low' ? 'bg-green-100 text-green-700' :
                    assessment.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {assessment.riskLevel.toUpperCase()} RISK
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-500">Credit Score</p>
                    <div className="flex items-center">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${assessment.factors.creditScore}%` }}
                        />
                      </div>
                      <span className="ml-2 text-sm font-medium">{assessment.factors.creditScore}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Debt-to-Income</p>
                    <div className="flex items-center">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-orange-500 h-2 rounded-full" 
                          style={{ width: `${assessment.factors.debtToIncome * 100}%` }}
                        />
                      </div>
                      <span className="ml-2 text-sm font-medium">{(assessment.factors.debtToIncome * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Recommendation:</span> {assessment.recommendation}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            {performanceMetrics.map((metric, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">{metric.metric}</p>
                  <p className="text-xs text-gray-500">Current period</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">
                    {metric.value}{metric.unit}
                  </p>
                  <p className={`text-xs flex items-center justify-end ${
                    metric.change >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.change >= 0 ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
                    {Math.abs(metric.change)}{metric.unit}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Market Trends</h3>
          <select 
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="border rounded-lg px-3 py-1 text-sm"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Period</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loans</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Default Rate</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trend</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {marketTrends.map((trend, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {trend.period}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {trend.loans}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {trend.defaultRate}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${(trend.avgAmount / 1000).toFixed(0)}K
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {index > 0 && trend.loans > marketTrends[index - 1].loans ? (
                        <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
                      ) : index > 0 ? (
                        <ArrowDown className="w-4 h-4 text-red-500 mr-1" />
                      ) : null}
                      <span className={`text-sm ${
                        index > 0 && trend.loans > marketTrends[index - 1].loans ? 'text-green-600' : 
                        index > 0 ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {index > 0 ? ((trend.loans - marketTrends[index - 1].loans) / marketTrends[index - 1].loans * 100).toFixed(1) : 0}%
                      </span>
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

  const renderRiskAnalysis = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Risk Distribution</h3>
            <PieChart className="w-6 h-6 text-primary-500" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2" />
                <span className="text-sm text-gray-700">Low Risk</span>
              </div>
              <span className="text-sm font-medium">45%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2" />
                <span className="text-sm text-gray-700">Medium Risk</span>
              </div>
              <span className="text-sm font-medium">35%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2" />
                <span className="text-sm text-gray-700">High Risk</span>
              </div>
              <span className="text-sm font-medium">20%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Default Predictions</h3>
            <AlertTriangle className="w-6 h-6 text-warning-500" />
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">12</div>
            <p className="text-sm text-gray-600 mb-4">High-risk loans identified</p>
            <div className="text-xs text-gray-500">
              Based on current market conditions and borrower profiles
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Risk Score Trend</h3>
            <TrendingDown className="w-6 h-6 text-success-500" />
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">-5.2%</div>
            <p className="text-sm text-gray-600 mb-4">Average risk score improvement</p>
            <div className="text-xs text-gray-500">
              Compared to previous quarter
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Detailed Risk Assessment</h3>
          <div className="flex items-center space-x-2">
            <button className="flex items-center px-3 py-1 border rounded-lg text-sm hover:bg-gray-50">
              <Filter className="w-4 h-4 mr-1" />
              Filter
            </button>
            <button className="flex items-center px-3 py-1 border rounded-lg text-sm hover:bg-gray-50">
              <Download className="w-4 h-4 mr-1" />
              Export
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Score</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credit Score</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Debt-to-Income</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Recommendation</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {riskAssessments.map((assessment) => (
                <tr key={assessment.loanId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    #{assessment.loanId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-sm font-medium text-gray-900 mr-2">{assessment.riskScore}</div>
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            assessment.riskScore < 40 ? 'bg-green-500' :
                            assessment.riskScore < 70 ? 'bg-yellow-500' : 'bg-red-500'
                          }`} 
                          style={{ width: `${assessment.riskScore}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      assessment.riskLevel === 'low' ? 'bg-green-100 text-green-700' :
                      assessment.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {assessment.riskLevel.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {assessment.factors.creditScore}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {(assessment.factors.debtToIncome * 100).toFixed(0)}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {assessment.recommendation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center justify-between mb-4">
            <FileText className="w-8 h-8 text-primary-500" />
            <span className="text-xs text-gray-500">Updated 2 hours ago</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Monthly Portfolio Report</h3>
          <p className="text-sm text-gray-600 mb-4">Comprehensive analysis of loan portfolio performance and risk metrics</p>
          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
            <Download className="w-4 h-4 mr-1" />
            Download PDF
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center justify-between mb-4">
            <BarChart3 className="w-8 h-8 text-secondary-500" />
            <span className="text-xs text-gray-500">Updated 1 day ago</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Risk Assessment Report</h3>
          <p className="text-sm text-gray-600 mb-4">Detailed risk analysis with predictions and recommendations</p>
          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
            <Download className="w-4 h-4 mr-1" />
            Download Excel
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center justify-between mb-4">
            <Activity className="w-8 h-8 text-success-500" />
            <span className="text-xs text-gray-500">Updated 3 days ago</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Market Trends Analysis</h3>
          <p className="text-sm text-gray-600 mb-4">Industry trends and competitive landscape analysis</p>
          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
            <Download className="w-4 h-4 mr-1" />
            Download PDF
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Generate Custom Report</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
            <select className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option>Portfolio Performance</option>
              <option>Risk Analysis</option>
              <option>Loan Performance</option>
              <option>Market Analysis</option>
              <option>Custom Report</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
            <select className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option>Last 30 days</option>
              <option>Last Quarter</option>
              <option>Last 6 months</option>
              <option>Last Year</option>
              <option>Custom Range</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
            <select className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option>PDF</option>
              <option>Excel</option>
              <option>CSV</option>
              <option>PowerPoint</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Include Sections</label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" defaultChecked />
                <span className="text-sm">Executive Summary</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" defaultChecked />
                <span className="text-sm">Charts and Graphs</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm">Detailed Analysis</span>
              </label>
            </div>
          </div>
        </div>
        <div className="flex space-x-3 mt-6">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            Preview
          </button>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            Generate Report
          </button>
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
              onClick={() => setActiveTab('risk')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'risk'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Risk Analysis
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'reports'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Reports
            </button>
          </nav>
        </div>
      </div>

      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'risk' && renderRiskAnalysis()}
      {activeTab === 'reports' && renderReports()}
    </div>
  );
};

export default AnalystDashboard;
