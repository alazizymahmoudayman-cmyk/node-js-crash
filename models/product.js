const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: String,       
    price: Number,      
    imageUrl: String,   
    partType:String,
    ID:Number

});

module.exports = mongoose.model('Product', productSchema);