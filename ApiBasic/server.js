const express = require('express');
const mongoose = require('mongoose');

const authRoutes = require('./routes/UserRoute');

const app = express();

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/mydb')
.then(()=>console.log("MongoDB Connected"))
.catch(()=>console.log("DB Error"));

app.use('/api',authRoutes);

app.listen(3000,()=>{
  console.log("Server running on port 3000");
});