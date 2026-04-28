export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'lender' | 'borrower' | 'analyst';
  avatar?: string;
  createdAt: Date;
  lastLogin?: Date;
}

export interface Loan {
  id: string;
  borrowerId: string;
  lenderId: string;
  amount: number;
  interestRate: number;
  term: number; // in months
  status: 'pending' | 'approved' | 'active' | 'completed' | 'rejected';
  createdAt: Date;
  approvedAt?: Date;
  startDate?: Date;
  endDate?: Date;
  purpose: string;
  monthlyPayment: number;
  totalPayment: number;
  remainingBalance: number;
}

export interface Payment {
  id: string;
  loanId: string;
  amount: number;
  date: Date;
  status: 'pending' | 'completed' | 'late';
  type: 'emi' | 'prepayment' | 'penalty';
}

export interface Transaction {
  id: string;
  loanId: string;
  type: 'disbursement' | 'payment' | 'fee';
  amount: number;
  date: Date;
  description: string;
}

export interface LoanApplication {
  id: string;
  borrowerId: string;
  requestedAmount: number;
  purpose: string;
  term: number;
  creditScore: number;
  income: number;
  employmentStatus: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
  documents: string[];
}

export interface DashboardStats {
  totalLoans: number;
  activeLoans: number;
  totalDisbursed: number;
  totalCollected: number;
  pendingApplications: number;
  defaultRate: number;
  averageInterestRate: number;
  monthlyRevenue: number;
}

export interface RiskAssessment {
  loanId: string;
  riskScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  factors: {
    creditScore: number;
    debtToIncome: number;
    employmentStability: number;
    paymentHistory: number;
  };
  recommendation: string;
}
