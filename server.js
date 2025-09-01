// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
app.use(express.json());

// Serve static frontend when deployed together (optional)
app.use(express.static(path.join(__dirname, '../frontend')));

// Connect to MongoDB
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/fruitbox';
mongoose.connect(MONGO, {useNewUrlParser:true, useUnifiedTopology:true})
  .then(()=>console.log('Mongo OK'))
  .catch(err=>console.error('Mongo fail', err));

// Simple Order model
const orderSchema = new mongoose.Schema({
  name: String, phone: String, plan: String, notes: String, createdAt: {type: Date, default: Date.now}
});
const Order = mongoose.model('Order', orderSchema);

// API routes
app.post('/api/order', async (req,res) => {
  try {
    const o = new Order(req.body);
    await o.save();
    // TODO: integrate SMS/WhatsApp API here for notifications
    res.json({ok:true, message:'Order received. We will contact you shortly.'});
  } catch(err){
    console.error(err);
    res.status(500).json({ok:false, message:'Server error'});
  }
});

app.get('/api/health', (req,res)=>res.json({ok:true}));

// fallback to frontend index.html
app.get('*', (req,res)=> res.sendFile(path.join(__dirname,'../frontend/index.html')));

// Start
const PORT = process.env.PORT || 8787;
app.listen(PORT, ()=> console.log('Server listening on', PORT));
