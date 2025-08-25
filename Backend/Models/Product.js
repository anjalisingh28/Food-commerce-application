const mongoose  = require("mongoose");
const productSchema = new mongoose.Schema({
    productImage:String,
    productname:String,
    description:String,
    price:Number,
    foodType:String,
    categories:[String],
    
})

const productModel =  mongoose.model("products",productSchema)
module.exports =  productModel;