const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors')
require('dotenv').config();
const connectDB  = require('./db')
const userModel = require('./Models/Signup')
const bcrypt = require('bcrypt')
const multer = require('multer');
const path = require('path');
const verifyToken  = require('./Middleware/auth')
const productModel = require('./Models/Product');
const { error, log } = require('console');
const contactModel = require('./Models/Contact');
const cartModel = require("./Models/Cart")

// const upload = multer({dest:"uploads/"});

const app = express();

// Middleware to parse JSON
app.use(express.json());
app.use(cors()); //anyone can request to the server
app.use(express.urlencoded({extended:false}))
app.use('/uploads',express.static('uploads'));


// Call the connection function
connectDB();

// Basic route
app.get('/', (req, res) => {
  res.send('API is running');
});


// multer config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    return cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    const uniqueName = `${Date.now()}-${file.originalname}`
    return cb(null,uniqueName);
  }
})

const upload = multer({storage:storage })


// routes to verify the token 
app.get('/verify',verifyToken,(req,res)=>{
  res.status(200).json({message:'token verified successfully',user:req.user})
})
app.post('/verify', verifyToken, (req, res) => {
  res.status(200).json({ message: 'Token verified successfully!', user: req.user });
});


// check for login
app.post('/',async(req,res)=>{
    const {email,password} = req.body;
    
    const user = await userModel.findOne({email:email});
    if(!user) return res.json({status:"error",message:"no record existed"});

    const match = await bcrypt.compare(password,user.password);
    if(!match) return res.json({status:"error",message:"password is incorrect"});

    console.log("requested data",req.body);
    const token = await user.generateAuthToken();
    console.log('token',token);
    res.json({status:"success", token,role:user.role})
    
})

// add to cart
app.post("/cart/add", verifyToken, async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user._id;

    let item = await cartModel.findOne({ userId, productId });

    if (item) {
      item.quantity += 1;
      await item.save();
    } else {
      item = await cartModel.create({ userId, productId, quantity: 1 });
    }

    res.json({ message: "Added to cart", item });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// get cart item
app.get("/cart", verifyToken, async (req, res) => {
  try {
    const userId = req.user._id;

    const cart = await cartModel.find({ userId }).populate("productId");

    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// update cart quantity
app.put("/cart/update/:id", async (req, res) => {
  try {
    const { quantity } = req.body;

    const item = await cartModel.findByIdAndUpdate(
      req.params.id,
      { quantity },
      { new: true }
    );

    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// delete cart item
app.delete("/cart/:id", async (req, res) => {
  try {
    await cartModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Item removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// admin Home page functionalities
app.get('/adminHome/users/comments',async(req,res)=>{
  try{
    const contacts = await contactModel.find();
    res.status(200).json(contacts);
  }catch(err){
    res.status(500).json({error:err.message})
  }
})

app.post('/contact',async(req,res)=>{
  try{
    const {name,email,message}=req.body;
    console.log("contact data",req.body);
    const newContact = await contactModel.create({
      name,
      email,
      message,
    })
    res.status(201).json(newContact);

  }
  catch(err){
    res.status(500).json({error:err.message})
  }

})



app.get('/adminHome/catalog/products',async(req,res)=>{
  try{
    const products = await productModel.find();
    res.status(200).json(products);
  }catch(err){
    res.status(500).json({error:err.message});
  }
})


app.post('/adminHome/catalog/products/add',upload.single('productImage'),async(req,res)=>{
  try{
    let {productname,price,description,categories,foodType} = req.body;
    console.log("requested data is ",req.body);

    const productImage = req.file?`/uploads/${req.file.filename}`:null;
    console.log("productimage ", productImage);

    let categoryArray = [];
    if(typeof categories === 'string'){
      categoryArray =  categories.split(',').map(c=>c.trim());
    }
    
    
    const newProduct  = await productModel.create({
      productname,
      productImage,
      price,
      description,
      categories: categoryArray,
      foodType,
    })
    res.status(201).json(newProduct);
  }catch(err){
        res.status(500).json({error:err.message});
    }
})

// to return products  on user page
app.get("/products",async(req,res)=>{
  try{
    const products = await productModel.find();
    res.json(products);
  }catch(err){
    res.status(500).json({error: "Failed to fetch products"});
  }
})

// to return product on productview page
app.get("/product/:id",async(req,res)=>{
  try {
    const product = await productModel.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error fetching product" });
  }
})

// to get product on admin view page
app.get("/adminHome/catalog/products/view/:id",async(req,res)=>{
  try{
    const product = await productModel.findById(req.params.id);
    if(!product){
      return res.status(404).json({error:"product not found"})
    }
    res.json(product);
  }catch(err){
    console.error("error fetching products",err)
    res.status(500).json({error: "Failed to fetch products"});
  }
})

// to update product by admin using id
app.put("/adminHome/catalog/products/edit/:id",upload.single("productImage"),async(req,res)=>{
  try{
    const {id} = req.params;
    const updateData = {
      productname : req.body.productname,
      price : req.body.price,
      description : req.body.description,
      foodType : req.body.foodType,
      categories:Array.isArray(req.body.categories) 
        ? req.body.categories
        : req.body.categories 
          ? JSON.parse(req.body.categories):[],
    };
    if(req.file){
      updateData.productImage = `/uploads/${req.file.filename}`
    }
    const updatedProduct = await productModel.findByIdAndUpdate(id,updateData,{
      new:true,
      runValidators:true,
    });
    if(!updatedProduct){
      return res.status(404).json({error:"Product not found"});
    }
    res.json(updatedProduct);
  }
  catch(err){
    console.error("Error updating product:", err);
    res.status(500).json({ error: "Failed to update product" });
  }
})


// to delete product from product page
app.delete("/adminHome/catalog/products/:id",async(req,res)=>{
  try{
    const deletedProduct =await productModel.findByIdAndDelete(req.params.id);
    if(!deletedProduct){
      return res.status(404).json({message:"product not found"});
    }
    res.json({message:"Product deleted successfully"});
  }catch(err){
    console.error("error deleting product:",err);
    res.status(500).json({message:"internal server error"})
  }
})


// signup page details submission
app.post('/signup',upload.single('photo'),async(req,res)=>{
    try{
        const {name,dob,email,phoneNumber,password,role} = req.body;
        // console.log("requested data",req.body);
        
        const image = req.file ? req.file.filename:null;
        console.log("image",image);
        

        // check if email already registered or not
        const checkExistedUser = await userModel.findOne({email});
        // console.log("check user",checkExistedUser);
        
        if(checkExistedUser){
            return res.json("email already registered");
        }
        
        // hash the password
        const salt = await bcrypt.genSalt(10);
        console.log('salt',salt);
        
        const hashPassword = await bcrypt.hash(password,salt);
        console.log("hashPassword",hashPassword);
        
        // const token = user.generateAuthToken();
        // console.log("token",token);
        
        const newUser = await userModel.create({
          name,
          dob,
          email,
          phoneNumber,
          password:hashPassword,
          role,
          photo:image,
        });
        const token = newUser.generateAuthToken();
        // console.log("token",token);
        // console.log("newUser",newUser);


        res.status(201).json(newUser);      
    } catch(err){
        res.status(500).json({error:err.message});
    }
})



// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});