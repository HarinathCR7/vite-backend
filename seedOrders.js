require('dotenv').config();
const mongoose = require('mongoose');
const Order = require('./models/Order');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

const createSampleOrders = async () => {
  try {
    await connectDB();
    
    const users = await User.find({ role: 'user' });
    const products = await Product.find();
    
    if (users.length === 0 || products.length === 0) {
      console.log('Please seed users and products first');
      return;
    }

    const sampleOrders = [
      {
        user: users[0]._id,
        items: [
          {
            product: products[0]._id,
            quantity: 1,
            price: products[0].price
          },
          {
            product: products[1]._id,
            quantity: 2,
            price: products[1].price
          }
        ],
        shippingAddress: {
          street: "123 Main St",
          city: "New York",
          state: "NY",
          zipCode: "10001",
          country: "USA"
        },
        paymentMethod: "credit_card",
        totalAmount: products[0].price + (products[1].price * 2),
        status: "delivered",
        paymentStatus: "paid"
      }
    ];

    await Order.deleteMany({});
    await Order.insertMany(sampleOrders);
    console.log('Sample orders inserted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding orders:', error);
    process.exit(1);
  }
};

createSampleOrders();