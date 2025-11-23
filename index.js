const express = require("express");
const app = express();
const cors = require('cors');
const mongoose = require("mongoose");
const db = require("./src/config/db");

const port = process.env.PORT || 5000;
require('dotenv').config();






// Middleware 
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:5173',"https://qn-book-store.vercel.app"],
  credentials: true,
}))

// Routes 
const bookRoutes = require('./src/books/book.route');
const orderRoutes = require('./src/order/order.route');
const userRoutes = require('./src/users/user.route');
const AdminRoutes = require('./src/stats/admin.stats');
app.use('/api/books',bookRoutes);
app.use('/api/orders',orderRoutes);
app.use('/api/auth',userRoutes);
app.use('/api/admin',AdminRoutes);


// Connect to database
db.connect();

app.listen(port, () => {
  console.log(`You app running on port http://localhost:${port}`);
});
