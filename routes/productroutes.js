const express = require('express');
const router = express.Router();
const Product = require('../models/product'); 

// لما حد يطلب /products
router.get('/products', async (req, res) => {
    //const type = req.query.type; // بيشوف هو باعت page1 ولا page2
    try {
        const products = await Product.find({ partType: 'electrical'}); // بيدور في المونجو بالنوع ده
        res.json(products); // بيرجع النتيجة للمتصفح
    } catch (err) {
        res.status(500).json({ message: "Error!" });
    }
});

module.exports = router;