const express = require('express');
require('dotenv').config();
const recipiesRoutes = require('./routes/recipiesRoutes');
const authRoutes = require('./routes/authRoutes');
const morgan = require('morgan');
const app = express();
const PORT = process.env.PORT || 3000;

// 2. Define custom token for ISO Timestamp (or human-readable time)
morgan.token('timestamp', () => new Date().toISOString());



app.use(express.json());

app.use(morgan('[:timestamp] :method :url :status :response-time ms'));
app.use('/api/auth', authRoutes);
app.use('/', recipiesRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});