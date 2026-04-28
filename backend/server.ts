import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import morgan from 'morgan';
import compression from 'compression';
import path from 'path';
import { config } from 'dotenv';

config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(compression());
app.use(morgan('combined'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/loantrack', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Schemas
interface IUser {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'lender' | 'borrower' | 'analyst';
  createdAt?: Date;
  lastLogin?: Date;
}

interface ILoan {
  borrowerId: string;
  lenderId: string;
  amount: number;
  interestRate: number;
  term: number;
  status: 'pending' | 'approved' | 'active' | 'completed' | 'defaulted';
  purpose: string;
  monthlyPayment?: number;
  totalPayment?: number;
  remainingBalance?: number;
  createdAt?: Date;
  startDate?: Date;
  endDate?: Date;
}

interface IPayment {
  loanId: string;
  amount: number;
  date: Date;
  status: 'pending' | 'completed' | 'late';
  type: 'emi' | 'principal' | 'interest';
  createdAt?: Date;
}

const userSchema = new mongoose.Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'lender', 'borrower', 'analyst'], required: true },
  createdAt: { type: Date, default: Date.now },
  lastLogin: { type: Date }
}, { timestamps: true });

const loanSchema = new mongoose.Schema<ILoan>({
  borrowerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  lenderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  interestRate: { type: Number, required: true },
  term: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'approved', 'active', 'completed', 'defaulted'], default: 'pending' },
  purpose: { type: String, required: true },
  monthlyPayment: { type: Number },
  totalPayment: { type: Number },
  remainingBalance: { type: Number },
  createdAt: { type: Date, default: Date.now },
  startDate: { type: Date },
  endDate: { type: Date }
}, { timestamps: true });

const paymentSchema = new mongoose.Schema<IPayment>({
  loanId: { type: mongoose.Schema.Types.ObjectId, ref: 'Loan', required: true },
  amount: { type: Number, required: true },
  date: { type: Date, required: true },
  status: { type: String, enum: ['pending', 'completed', 'late'], default: 'pending' },
  type: { type: String, enum: ['emi', 'principal', 'interest'], default: 'emi' }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
const Loan = mongoose.model('Loan', loanSchema);
const Payment = mongoose.model('Payment', paymentSchema);

// JWT Middleware
const authenticateToken = (req: any, res: any, next: any) => {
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
app.post('/api/auth/register', async (req: any, res: any) => {
  try {
    const { name, email, password, role } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = new User({ name, email, password: hashedPassword, role });
    await user.save();

    res.status(201).json({ message: 'User created successfully', userId: user._id });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

app.post('/api/auth/login', async (req: any, res: any) => {
  try {
    const { email, password } = req.body;
    
    // Find User
    const user = await User.findOne({ email });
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
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '24h' }
    );

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: User.role } });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Loan routes
app.get('/api/loans', authenticateToken, async (req: any, res: any) => {
  try {
    const loans = await Loan.find({ $or: [{ borrowerId: req.user.userId }, { lenderId: req.user.userId }] })
      .populate('borrowerId lenderId', 'name email')
      .sort({ createdAt: -1 });
    res.json(loans);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

app.post('/api/loans', authenticateToken, async (req: any, res: any) => {
  try {
    const { borrowerId, amount, interestRate, term, purpose } = req.body;
    
    const loan = new Loan({
      borrowerId,
      lenderId: req.user.userId,
      amount,
      interestRate,
      term,
      purpose,
      monthlyPayment: (amount * (1 + interestRate/100)) / 12,
      totalPayment: amount * (1 + interestRate/100) * term / 12,
      status: 'pending'
    });

    await loan.save();
    res.status(201).json(loan);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Payment routes
app.get('/api/payments', authenticateToken, async (req: any, res: any) => {
  try {
    const payments = await Payment.find()
      .populate({
        path: 'loanId',
        populate: {
          path: 'borrowerId',
          select: 'name'
        }
      })
      .sort({ date: 1 });
    res.json(payments);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

app.post('/api/payments', authenticateToken, async (req: any, res: any) => {
  try {
    const { loanId, amount } = req.body;
    
    const payment = new Payment({
      loanId,
      amount,
      date: new Date(),
      status: 'completed'
    });

    await payment.save();

    // Update loan balance
    const loan = await Loan.findById(loanId);
    if (loan) {
      loan.remainingBalance = (loan.remainingBalance || 0) - amount;
      if (loan.remainingBalance! <= 0) {
        loan.status = 'completed';
      }
      await loan.save();
    }

    res.status(201).json(payment);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// User routes
app.get('/api/users', authenticateToken, async (req: any, res: any) => {
  try {
    if (req.user.role === 'admin') {
      const users = await User.find().select('-password');
      res.json(users);
    } else {
      res.status(403).json({ message: 'Admin access required' });
    }
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Dashboard data endpoints
app.get('/api/dashboard/stats', authenticateToken, async (req: any, res: any) => {
  try {
    const userId = req.user.userId;
    const userRole = req.user.role;

    let stats: any = {};
    
    if (userRole === 'admin') {
      const totalUsers = await User.countDocuments();
      const totalLoans = await Loan.countDocuments();
      const activeLoans = await Loan.countDocuments({ status: 'active' });
      
      stats = {
        totalUsers,
        totalLoans,
        activeLoans,
        totalRevenue: 1750000,
        newApplications: 12
      };
    } else if (userRole === 'lender') {
      const loans = await Loan.find({ lenderId: userId });
      const totalRevenue = loans.reduce((sum: number, loan: any) => sum + (loan.totalPayment || 0), 0);
      
      stats = {
        totalLoans: loans.length,
        activeLoans: loans.filter((loan: any) => loan.status === 'active').length,
        totalRevenue,
        pendingApplications: 8
      };
    } else if (userRole === 'borrower') {
      const loans = await Loan.find({ borrowerId: userId });
      const upcomingPayments = await Payment.find({
        loanId: { $in: loans.map((loan: any) => loan._id) },
        status: 'pending',
        date: { $gte: new Date() }
      });
      
      stats = {
        totalLoans: loans.length,
        activeLoans: loans.filter((loan: any) => loan.status === 'active').length,
        upcomingPayments: upcomingPayments.length
      };
    } else if (userRole === 'analyst') {
      const totalLoans = await Loan.countDocuments();
      const defaultedLoans = await Loan.countDocuments({ status: 'defaulted' });
      
      stats = {
        totalLoans,
        defaultedLoans,
        defaultRate: ((defaultedLoans / totalLoans) * 100).toFixed(2),
        totalRevenue: 2500000
      };
    }

    res.json(stats);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Serve static files from frontend build
app.use(express.static(path.join(__dirname, '..', 'build')));

// Default route for SPA
app.get('*', (req: any, res: any) => {
  res.sendFile(path.join(__dirname, '..', 'build', 'index.html'));
});

// Error handling middleware
app.use((err: any, req: any, res: any, next: any) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
