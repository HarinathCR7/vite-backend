require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const connectDB = require('./config/db');

const sampleUsers = [
  {
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
    address: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA"
    }
  },
  {
    name: "Jane Smith",
    email: "jane@example.com", 
    password: "password123",
    address: {
      street: "456 Oak Ave",
      city: "Los Angeles",
      state: "CA",
      zipCode: "90210",
      country: "USA"
    }
  },
  {
    name: "Admin User",
    email: "admin@example.com",
    password: "admin123",
    role: "admin"
  }
];

const seedUsers = async () => {
  try {
    await connectDB();
    await User.deleteMany({});
    await User.insertMany(sampleUsers);
    console.log('Sample users inserted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding users:', error);
    process.exit(1);
  }
};

seedUsers();