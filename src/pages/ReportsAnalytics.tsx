import React, { useState } from 'react';
import { 
  PieChart, 
  TrendingUp, 
  TrendingDown,
  Download,
  Calendar,
  DollarSign,
  Users,
  Target,
  Activity,
  FileText,
  Eye,
  ArrowUp,
  ArrowDown,
  AlertTriangle
} from 'lucide-react';

const ReportsAnalytics: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [selectedReport, setSelectedReport] = useState('overview');

  const revenueData = [
    { month: 'Jan', revenue: 245000, loans: 45, growth: 8.2 },
    { month: 'Feb', revenue: 268000, loans: 52, growth: 9.4 },
    { month: 'Mar', revenue: 289000, loans: 58, growth: 7.8 },
    { month: 'Apr', revenue: 312000, loans: 61, growth: 8.0 },
    { month: 'May', revenue: 298000, loans: 57, growth: -4.5 },
    { month: 'Jun', revenue: 325000, loans: 63, growth: 9.1 }
  ];

  const loanDistribution = [
    { category: 'Home Renovation', count: 245, percentage: 35, amount: 6125000 },
    { category: 'Business Expansion', count: 189, percentage: 27, amount: 4725000 },
    { category: 'Vehicle Purchase', count: 156, percentage: 22, amount: 3900000 },
    { category: 'Education', count: 78, percentage: 11, amount: 1950000 },
    { category: 'Debt Consolidation', count: 32, percentage: 5, amount: 800000 }
  ];

  const performanceMetrics = [
    { metric: 'Portfolio Performance', value: 8.2, change: 0.5, unit: '%', trend: 'up' },
    { metric: 'Default Rate', value: 3.2, change: -0.3, unit: '%', trend: 'down' },
    { metric: 'Recovery Rate', value: 78.5, change: 2.1, unit: '%', trend: 'up' },
    { metric: 'Customer Satisfaction', value: 4.6, change: 0.2, unit: '/5', trend: 'up' },
    { metric: 'Processing Time', value: 2.3, change: -0.4, unit: 'days', trend: 'down' },
    { metric: 'Approval Rate', value: 72.3, change: -1.2, unit: '%', trend: 'down' }
  ];

  const riskAnalysis = {
    lowRisk: { count: 245, percentage: 35, amount: 6125000 },
    mediumRisk: { count: 280, percentage: 40, amount: 7000000 },
    highRisk: { count: 175, percentage: 25, amount: 4375000 }
  };

  const topPerformers = [
    { name: 'Sarah Johnson', role: 'Lender', loans: 45, revenue: 125000, satisfaction: 4.8 },
    { name: 'Michael Chen', role: 'Analyst', analysis: 120, accuracy: 92, efficiency: 4.7 },
    { name: 'Emily Davis', role: 'Lender', loans: 38, revenue: 98000, satisfaction: 4.6 },
    { name: 'Robert Wilson', role: 'Analyst', analysis: 98, accuracy: 89, efficiency: 4.5 }
  ];

  const MetricCard: React.FC<{ 
    title: string; 
    value: string | number; 
    change?: number; 
    unit?: string; 
    trend?: 'up' | 'down';
    icon: React.ElementType; 
    color: string 
  }> = ({ title, value, change, unit, trend, icon: Icon, color }) => (
    <div className="bg-white rounded-lg shadow-sm p-6 border">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {value}{unit}
          </p>
          {change !== undefined && (
            <p className={`text-sm mt-1 flex items-center ${
              trend === 'up' ? 'text-green-600' : 'text-red-600'
            }`}>
              {trend === 'up' ? <ArrowUp className="w-4 h-4 mr-1" /> : <ArrowDown className="w-4 h-4 mr-1" />}
              {Math.abs(change)}{unit} from last period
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
        <MetricCard 
          title="Total Revenue" 
          value="$1.74M" 
          change={8.2} 
          unit="%" 
          trend="up"
          icon={DollarSign} 
          color="bg-success-500" 
        />
        <MetricCard 
          title="Active Loans" 
          value={700} 
          change={12} 
          unit="%" 
          trend="up"
          icon={FileText} 
          color="bg-primary-500" 
        />
        <MetricCard 
          title="Default Rate" 
          value="3.2%" 
          change={-0.3} 
          unit="%" 
          trend="down"
          icon={AlertTriangle} 
          color="bg-warning-500" 
        />
        <MetricCard 
          title="Customer Satisfaction" 
          value="4.6" 
          change={0.2} 
          unit="/5" 
          trend="up"
          icon={Users} 
          color="bg-secondary-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
          <div className="space-y-3">
            {revenueData.map((data, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                    <DollarSign className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{data.month}</p>
                    <p className="text-sm text-gray-500">{data.loans} loans</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">${(data.revenue / 1000).toFixed(0)}K</p>
                  <p className={`text-sm ${data.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {data.growth >= 0 ? '+' : ''}{data.growth}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Loan Distribution</h3>
          <div className="space-y-3">
            {loanDistribution.map((category, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3 ${
                    index === 0 ? 'bg-blue-500' :
                    index === 1 ? 'bg-green-500' :
                    index === 2 ? 'bg-yellow-500' :
                    index === 3 ? 'bg-purple-500' :
                    'bg-orange-500'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900">{category.category}</p>
                    <p className="text-sm text-gray-500">{category.count} loans</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{category.percentage}%</p>
                  <p className="text-sm text-gray-500">${(category.amount / 1000000).toFixed(1)}M</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {performanceMetrics.map((metric, index) => (
            <div key={index} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-900">{metric.metric}</p>
                <div className={`flex items-center text-sm ${
                  metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {metric.trend === 'up' ? <ArrowUp className="w-4 h-4 mr-1" /> : <ArrowDown className="w-4 h-4 mr-1" />}
                  {Math.abs(metric.change)}{metric.unit}
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">
                {metric.value}{metric.unit}
              </p>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    metric.trend === 'up' ? 'bg-green-500' : 'bg-red-500'
                  }`} 
                  style={{ width: `${Math.min(100, Math.abs(metric.change) * 20)}%` }}
                />
              </div>
            </div>
          ))}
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
              <span className="text-sm font-medium">{riskAnalysis.lowRisk.percentage}%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2" />
                <span className="text-sm text-gray-700">Medium Risk</span>
              </div>
              <span className="text-sm font-medium">{riskAnalysis.mediumRisk.percentage}%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2" />
                <span className="text-sm text-gray-700">High Risk</span>
              </div>
              <span className="text-sm font-medium">{riskAnalysis.highRisk.percentage}%</span>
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

        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Predicted Defaults</h3>
            <AlertTriangle className="w-6 h-6 text-warning-500" />
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">12</div>
            <p className="text-sm text-gray-600 mb-4">High-risk loans identified</p>
            <div className="text-xs text-gray-500">
              Based on current market conditions
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Mitigation Strategies</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Credit Score Enhancement</h4>
            <p className="text-sm text-gray-600 mb-3">Implement stricter credit score requirements and periodic reviews</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Expected Impact</span>
              <span className="text-sm font-medium text-green-600">-15% defaults</span>
            </div>
          </div>
          <div className="border rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Diversification</h4>
            <p className="text-sm text-gray-600 mb-3">Spread risk across different loan categories and borrower profiles</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Expected Impact</span>
              <span className="text-sm font-medium text-green-600">-8% portfolio risk</span>
            </div>
          </div>
          <div className="border rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Early Warning System</h4>
            <p className="text-sm text-gray-600 mb-3">AI-powered monitoring of borrower behavior and market conditions</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Expected Impact</span>
              <span className="text-sm font-medium text-green-600">-20% late payments</span>
            </div>
          </div>
          <div className="border rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Collateral Requirements</h4>
            <p className="text-sm text-gray-600 mb-3">Enhanced collateral policies for high-risk loan categories</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Expected Impact</span>
              <span className="text-sm font-medium text-green-600">-25% losses</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTopPerformers = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topPerformers.map((performer, index) => (
            <div key={index} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-600 font-semibold">
                      {performer.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{performer.name}</p>
                    <p className="text-sm text-gray-500">{performer.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < Math.floor(performer.satisfaction || performer.efficiency || 0) ? 'text-yellow-400' : 'text-gray-300'}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {performer.role === 'Lender' ? (
                  <>
                    <div>
                      <p className="text-xs text-gray-500">Loans Processed</p>
                      <p className="text-lg font-semibold text-gray-900">{performer.loans}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Revenue Generated</p>
                      <p className="text-lg font-semibold text-gray-900">${((performer.revenue || 0) / 1000).toFixed(0)}K</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <p className="text-xs text-gray-500">Analysis Completed</p>
                      <p className="text-lg font-semibold text-gray-900">{performer.analysis}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Accuracy Rate</p>
                      <p className="text-lg font-semibold text-gray-900">{performer.accuracy}%</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Insights</h3>
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-1">
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Lender Performance Up 15%</h4>
              <p className="text-sm text-gray-600">Average loan processing time decreased by 2 days while maintaining quality standards</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1">
              <Target className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Risk Assessment Accuracy Improved</h4>
              <p className="text-sm text-gray-600">AI-powered models now predict defaults with 92% accuracy</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3 mt-1">
              <Activity className="w-4 h-4 text-yellow-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Customer Satisfaction at All-Time High</h4>
              <p className="text-sm text-gray-600">Net Promoter Score increased by 12 points this quarter</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="border-b">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setSelectedReport('overview')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedReport === 'overview'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setSelectedReport('risk')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedReport === 'risk'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Risk Analysis
              </button>
              <button
                onClick={() => setSelectedReport('performers')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedReport === 'performers'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Top Performers
              </button>
            </nav>
          </div>
          <div className="flex items-center space-x-3">
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <button className="flex items-center px-3 py-2 border rounded-lg text-sm hover:bg-gray-50">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </button>
          </div>
        </div>
      </div>

      {selectedReport === 'overview' && renderOverview()}
      {selectedReport === 'risk' && renderRiskAnalysis()}
      {selectedReport === 'performers' && renderTopPerformers()}
    </div>
  );
};

export default ReportsAnalytics;
