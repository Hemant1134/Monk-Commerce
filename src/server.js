const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const { connectDB } = require('./config/db');
const couponRoutes = require('./routes/couponRoutes');

dotenv.config();

const app = express();
app.use(express.json());
app.use(morgan('dev'));

// Connect MongoDB
connectDB();

// Routes
app.use('/api/coupon', couponRoutes);

// Health check
app.get('/', (req, res) => {
    res.send('Monk Commerce Coupons API running successfully!')
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server started on port ${PORT}`)
});
