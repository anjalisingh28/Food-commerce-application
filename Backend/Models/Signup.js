const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
require('dotenv').config();


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    dob:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    phoneNumber:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        enum :['Admin','User'],
    },
    photo:{
        type:String,
        required:true,
    },
    
})

userSchema.methods.generateAuthToken = async function(){
    const token = jwt.sign({
        _id: this._id,
        email: this.email,
        role: this.role,
        name: this.name,
        photo: this.photo
    },process.env.secretToken,{expiresIn:"7d"});

    return token;
}

const userModel = mongoose.model("users",userSchema)

module.exports = userModel