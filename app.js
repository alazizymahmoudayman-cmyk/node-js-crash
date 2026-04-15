const express = require('express');
const app = express();
const productRoutes = require('./routes/productroutes');
const mongoose = require('mongoose');
const cors = require('cors');
app.use(cors()); // ده بيسمح لأي حد يكلم الـ API بتاعك

// الربطه بتاعت الداته بيز

mongoose.connect('mongodb://localhost:27017/construction_db')
  .then(() => console.log("المخزن (الداتابيز) مفتوح وجاهز!"))
  .catch(err => console.log("في مشكلة في فتح المخزن:", err)); // استيراد المسارات

app.use('/api', productRoutes); // تفعيل المسارات عشان تبدأ بكلمة /api

app.listen(3000, () => console.log("Server Started!"));
