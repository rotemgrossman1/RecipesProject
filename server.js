const express = require('express');
const recipiesRoutes = require('./routes/recipiesRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/', recipiesRoutes);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});