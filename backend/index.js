require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require('body-parser');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const { HoldingModel } = require("./model/HoldingModel");
const { PositionModel } = require("./model/PositionModel");
const { OrderModel } = require('./model/OrderModel');

const PORT = process.env.PORT || 3002;
const url = process.env.MONGO_URL;

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(cookieParser());

// Get all holdings
app.get('/allHoldings', async (req, res) => {
  const allHoldings = await HoldingModel.find({});
  res.json(allHoldings);
});

// Get all positions
app.get('/allPositions', async (req, res) => {
  const allPositions = await PositionModel.find({});
  res.json(allPositions);
});

// Add a new order
app.post('/newOrder', async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;
    if (!name || !qty || !price || !mode) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newOrder = new OrderModel({
      name,
      qty: Number(qty),
      price: Number(price),
      mode,
    });

    const savedOrder = await newOrder.save();
    res.status(201).json({ message: "Order saved successfully", order: savedOrder });
  } catch (error) {
    console.error("Error saving order:", error);
    res.status(500).json({ error: "Failed to save order" });
  }
});

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  try {
    await mongoose.connect(url);
    console.log("DB connected");
  } catch (err) {
    console.error("DB connection error:", err);
  }
});
