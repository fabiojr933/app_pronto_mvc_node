const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const user = require('../controllers/UserController');
const dashboard = require('../controllers/DashboardController');
const login = require('../controllers/LoginController');
const revenue = require('../controllers/RevenueController');
const expense = require('../controllers/ExpenseController');


router.get('/', authMiddleware, dashboard.index);

// dashboard
router.get('/dashboard', authMiddleware, dashboard.index);

// login
router.post('/login/save', login.save);
router.post('/login/authenticate', login.authenticate);
router.get('/login', login.index);
router.get('/login/new', login.new);
router.get('/login/logout', login.logout);

// user 
router.get('/dashboard/user', authMiddleware, user.index);
router.get('/dashboard/user/new', authMiddleware, user.new);
router.get('/dashboard/user/edit', authMiddleware, user.edit);

// revenue
router.get('/dashboard/revenue', authMiddleware, revenue.index);
router.get('/dashboard/revenue/new', authMiddleware, revenue.new);
router.get('/dashboard/revenue/edit', authMiddleware, revenue.edit);

// expense
router.get('/dashboard/expense', authMiddleware, expense.index);
router.get('/dashboard/expense/new', authMiddleware, expense.new);
router.get('/dashboard/expense/edit', authMiddleware, expense.edit);

module.exports = router;