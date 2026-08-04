const express = require('express');
require('dotenv').config();
const recipiesRoutes = require('./routes/recipiesRoutes');
const authRoutes = require('./routes/authRoutes');
const morgan = require('morgan');
const app = express();
const path = require('path');
const PORT = process.env.PORT || 3000;
const sequelize = require('./models/db');
// 2. Define custom token for ISO Timestamp (or human-readable time)
morgan.token('timestamp', () => new Date().toISOString());



app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(morgan('[:timestamp] :method :url :status :response-time ms'));
app.use('/api/auth', authRoutes);
app.use('/', recipiesRoutes);
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";

  res.status(status).json({
    success: false,
    status: status,
    message: message
  });
});
sequelize.authenticate()
  .then(() => {
    console.log('PostgreSQL connected via Sequelize successfully.');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Unable to connect to PostgreSQL database:', err);
  });