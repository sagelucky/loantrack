const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const morgan = require('morgan');
const compression = require('compression');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 9999;

// Middleware
app.use(helmet());
app.use(compression());
app.use(morgan('combined'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-memory storage (for demo without MongoDB)
const users = [];
const loans = [];
const payments = [];

// JWT Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

// Routes
// Auth routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    // Check if user exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = {
      id: users.length + 1,
      name,
      email,
      password: hashedPassword,
      role,
      createdAt: new Date(),
      lastLogin: null
    };

    users.push(user);

    res.status(201).json({ message: 'User created successfully', userId: user.id });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Create JWT
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '24h' }
    );

    // Update last login
    user.lastLogin = new Date();

    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Loan routes
app.get('/api/loans', authenticateToken, (req, res) => {
  try {
    const userLoans = loans.filter(loan => 
      loan.borrowerId === req.user.userId || loan.lenderId === req.user.userId
    );
    res.json(userLoans);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.post('/api/loans', authenticateToken, (req, res) => {
  try {
    const { borrowerId, amount, interestRate, term, purpose } = req.body;
    
    const loan = {
      id: loans.length + 1,
      borrowerId,
      lenderId: req.user.userId,
      amount,
      interestRate,
      term,
      purpose,
      monthlyPayment: (amount * (1 + interestRate/100)) / 12,
      totalPayment: amount * (1 + interestRate/100) * term / 12,
      status: 'pending',
      createdAt: new Date(),
      remainingBalance: amount * (1 + interestRate/100) * term / 12
    };

    loans.push(loan);
    res.status(201).json(loan);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Payment routes
app.get('/api/payments', authenticateToken, (req, res) => {
  try {
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.post('/api/payments', authenticateToken, (req, res) => {
  try {
    const { loanId, amount } = req.body;
    
    const payment = {
      id: payments.length + 1,
      loanId,
      amount,
      date: new Date(),
      status: 'completed',
      type: 'emi'
    };

    payments.push(payment);

    // Update loan balance
    const loan = loans.find(l => l.id === parseInt(loanId));
    if (loan) {
      loan.remainingBalance -= amount;
      if (loan.remainingBalance <= 0) {
        loan.status = 'completed';
      }
    }

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// User routes
app.get('/api/users', authenticateToken, (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const usersWithoutPasswords = users.map(u => ({ ...u, password: undefined }));
      res.json(usersWithoutPasswords);
    } else {
      res.status(403).json({ message: 'Admin access required' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Dashboard data endpoints
app.get('/api/dashboard/stats', authenticateToken, (req, res) => {
  try {
    const userId = req.user.userId;
    const userRole = req.user.role;

    let stats = {};
    
    if (userRole === 'admin') {
      stats = {
        totalUsers: users.length,
        totalLoans: loans.length,
        activeLoans: loans.filter(l => l.status === 'active').length,
        totalRevenue: 1750000,
        newApplications: 12
      };
    } else if (userRole === 'lender') {
      const lenderLoans = loans.filter(l => l.lenderId === userId);
      const totalRevenue = lenderLoans.reduce((sum, loan) => sum + (loan.totalPayment || 0), 0);
      
      stats = {
        totalLoans: lenderLoans.length,
        activeLoans: lenderLoans.filter(l => l.status === 'active').length,
        totalRevenue,
        pendingApplications: 8
      };
    } else if (userRole === 'borrower') {
      const borrowerLoans = loans.filter(l => l.borrowerId === userId);
      const upcomingPayments = payments.filter(p => 
        loans.find(l => l.id === p.loanId && l.borrowerId === userId) && 
        p.status === 'pending' && 
        p.date >= new Date()
      );
      
      stats = {
        totalLoans: borrowerLoans.length,
        activeLoans: borrowerLoans.filter(l => l.status === 'active').length,
        upcomingPayments: upcomingPayments.length
      };
    } else if (userRole === 'analyst') {
      const defaultedLoans = loans.filter(l => l.status === 'defaulted');
      
      stats = {
        totalLoans: loans.length,
        defaultedLoans: defaultedLoans.length,
        defaultRate: loans.length > 0 ? ((defaultedLoans.length / loans.length) * 100).toFixed(2) : 0,
        totalRevenue: 2500000
      };
    }

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend is running', timestamp: new Date() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
