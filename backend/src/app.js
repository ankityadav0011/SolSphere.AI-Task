require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); 
const machinesRoutes = require('./routes/machine');
const app = express();

app.use(cors()); 
app.use(express.json());
app.use('/api/machines', machinesRoutes);

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.listen(5000, () => console.log('API running on port 5000')); 
