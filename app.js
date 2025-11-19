require('dotenv').config();
const express = require('express');
const path = require('path');
const db = require('./app/config/db');

const app = express();

// ROUTES
const ajaxStudentRoutes = require('./app/routers/ajaxStudent.routes');

// ------------------ MIDDLEWARE ------------------
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ------------------ VIEW ENGINE ------------------
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));  // ✅ FIXED PATH

// ------------------ ROUTES ------------------
app.use(ajaxStudentRoutes);   // ✅ ALWAYS MOUNT WITH '/'

// ------------------ STATIC FILES ------------------
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ------------------ START SERVER ------------------
app.listen(process.env.PORT, async () => {
  await db.connectDb();
  console.log('Server running on port ' + process.env.PORT + '...');
});
