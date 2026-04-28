import React from 'react';
import { 
  ArrowRight, 
  CheckCircle, 
  Shield, 
  TrendingUp, 
  Users, 
  DollarSign,
  Star,
  Lock,
  BarChart3,
  Clock
} from 'lucide-react';

const LandingPage: React.FC = () => {
  const features = [
    {
      icon: DollarSign,
      title: 'Easy Loan Management',
      description: 'Streamlined process for creating, tracking, and managing loans with intuitive interfaces.'
    },
    {
      icon: TrendingUp,
      title: 'Smart Analytics',
      description: 'Advanced analytics and reporting to track performance and make informed decisions.'
    },
    {
      icon: Shield,
      title: 'Secure Platform',
      description: 'Bank-level security with encrypted data and secure authentication protocols.'
    },
    {
      icon: Users,
      title: 'Multi-Role Access',
      description: 'Specialized dashboards for Admins, Lenders, Borrowers, and Financial Analysts.'
    },
    {
      icon: Clock,
      title: 'Real-time Tracking',
      description: 'Monitor payments, calculate interest, and track loan status in real-time.'
    },
    {
      icon: BarChart3,
      title: 'Risk Assessment',
      description: 'Comprehensive risk analysis tools to evaluate loan applications and predict defaults.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Loan Manager',
      content: 'LoanTrack has revolutionized how we manage our loan portfolio. The analytics are incredible!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Financial Analyst',
      content: 'The risk assessment features have helped us reduce default rates by 30%. Essential tool!',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Borrower',
      content: 'So easy to apply for loans and track my payments. The EMI calculator is fantastic!',
      rating: 5
    }
  ];

  const userRoles = [
    {
      title: 'Admin',
      description: 'Oversee platform operations, manage user accounts, and ensure data security.',
      color: 'bg-primary-100 text-primary-700'
    },
    {
      title: 'Lender',
      description: 'Create loan offers, track payments, and manage borrower interactions.',
      color: 'bg-secondary-100 text-secondary-700'
    },
    {
      title: 'Borrower',
      description: 'Apply for loans, track payment schedules, and manage loan details.',
      color: 'bg-success-100 text-success-700'
    },
    {
      title: 'Financial Analyst',
      description: 'Analyze loan data, assess risks, and generate financial reports.',
      color: 'bg-warning-100 text-warning-700'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary-600">LoanTrack</h1>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-primary-600">Features</a>
              <a href="#roles" className="text-gray-600 hover:text-primary-600">User Roles</a>
              <a href="#testimonials" className="text-gray-600 hover:text-primary-600">Testimonials</a>
              <button 
                onClick={() => window.location.href = '/register'}
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Manage Loans with
              <span className="text-primary-600"> Confidence</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              A comprehensive loan issuance and management platform that streamlines the entire lending process 
              for financial institutions, lenders, and borrowers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => window.location.href = '/register'}
                className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center"
              >
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button 
                onClick={() => window.location.href = '/login'}
                className="bg-white text-primary-600 border-2 border-primary-600 px-8 py-3 rounded-lg hover:bg-primary-50 transition-colors"
              >
                View Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features for Modern Lending
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to manage loans efficiently, from application to repayment.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* User Roles Section */}
      <section id="roles" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Designed for Every Role
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored experiences for administrators, lenders, borrowers, and financial analysts.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {userRoles.map((role, index) => (
              <div key={index} className="text-center">
                <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${role.color}`}>
                  {role.title}
                </div>
                <p className="text-gray-600">{role.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">$50M+</div>
              <div className="text-primary-200">Loans Processed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">10,000+</div>
              <div className="text-primary-200">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">99.9%</div>
              <div className="text-primary-200">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-primary-200">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Financial Professionals
            </h2>
            <p className="text-xl text-gray-600">See what our users have to say about LoanTrack</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Loan Management?
          </h2>
          <p className="text-xl text-primary-200 mb-8">
            Join thousands of financial professionals who trust LoanTrack for their lending operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => window.location.href = '/register'}
              className="bg-white text-primary-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              <Lock className="mr-2 w-5 h-5" />
              Get Started Free
            </button>
            <button 
              onClick={() => window.location.href = '/login'}
              className="bg-primary-700 text-white px-8 py-3 rounded-lg hover:bg-primary-800 transition-colors"
            >
              Schedule Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white font-bold text-xl mb-4">LoanTrack</h3>
              <p className="text-sm">Modern loan management platform for financial institutions and individuals.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>support@loantrack.com</li>
                <li>1-800-LOAN-TRK</li>
                <li>Mon-Fri 9AM-6PM EST</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2024 LoanTrack. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
