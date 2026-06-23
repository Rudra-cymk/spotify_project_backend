 const mongoose = require('mongoose');

 const userschema = new mongoose.Schema({
    username: {
        type: String,
        require: true,
        unique : true,
    },
    email:{
        type: String,
        required:true,
        unique:true,
    },
    password:{
        type: String,
        required: true,
    }, 
    role:{
        type: String,
        enum:['user','artist'],
        default:'user',
    }
    
  

 })

 const userModel = mongoose.model('user', userschema)
 
 module.exports = userModel;