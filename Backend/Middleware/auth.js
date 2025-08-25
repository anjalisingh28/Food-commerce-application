const jwt = require('jsonwebtoken');
require('dotenv').config();

const verifyToken = (req,res,next)=>{
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if(!token){
        return res.status(401).json({message:'access denied, no token provided'})
    }
    try{
        const decoded = jwt.verify(token,process.env.secretToken);
        req.user = decoded;
        next();
    }catch(err){
        return res.status  (400).json({message:'invalid token'})
    }
};
module.exports = verifyToken;