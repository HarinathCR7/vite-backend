require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const connectDB = require('./config/db');

const sampleProducts = [
  {
    name: "Nike Air Max Running Shoes",
    description: "Comfortable running shoes with excellent cushioning",
    price: 129.99,
    category: "Running",
    brand: "Nike",
    image: "https://via.placeholder.com/300x300?text=Nike+Air+Max",
    stock: 50,
    rating: 4.5,
    numReviews: 25
  },
  {
    name: "Adidas Football",
    description: "Official size football for professional games",
    price: 39.99,
    category: "Football",
    brand: "Adidas",
    image: "https://via.placeholder.com/300x300?text=Adidas+Football",
    stock: 30,
    rating: 4.8,
    numReviews: 15
  },
  {
    name: "Wilson Tennis Racket",
    description: "Professional tennis racket for advanced players",
    price: 199.99,
    category: "Tennis",
    brand: "Wilson",
    image: "https://via.placeholder.com/300x300?text=Wilson+Tennis",
    stock: 20,
    rating: 4.7,
    numReviews: 12
  },
  {
    name: "Spalding Basketball",
    description: "Official NBA basketball for indoor and outdoor play",
    price: 49.99,
    category: "Basketball",
    brand: "Spalding",
    image: "https://via.placeholder.com/300x300?text=Spalding+Basketball",
    stock: 40,
    rating: 4.6,
    numReviews: 20
  },
  {
    name: "Speedo Swimsuit",
    description: "Professional swimsuit for competitive swimming",
    price: 89.99,
    category: "Swimming",
    brand: "Speedo",
    image: "https://via.placeholder.com/300x300?text=Speedo+Swimsuit",
    stock: 25,
    rating: 4.4,
    numReviews: 18
  },
  {
    name: "Trek Mountain Bike",
    description: "High-performance mountain bike for trails",
    price: 899.99,
    category: "Cycling",
    brand: "Trek",
    image: "https://via.placeholder.com/300x300?text=Trek+Bike",
    stock: 10,
    rating: 4.9,
    numReviews: 8
  },
  {
    name: "Bowflex Dumbbells",
    description: "Adjustable dumbbells for home fitness",
    price: 299.99,
    category: "Fitness",
    brand: "Bowflex",
    image: "https://via.placeholder.com/300x300?text=Bowflex+Dumbbells",
    stock: 15,
    rating: 4.3,
    numReviews: 22
  },
  {
    name: "Under Armour Training Shoes",
    description: "Cross-training shoes for gym workouts",
    price: 109.99,
    category: "Fitness",
    brand: "Under Armour",
    image: "https://via.placeholder.com/300x300?text=UA+Training",
    stock: 35,
    rating: 4.2,
    numReviews: 30
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);
    console.log('Sample data inserted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();