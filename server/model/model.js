const mongoose=require("mongoose");

const data=new mongoose.Schema({
   
    id:{
        type:String,
        required:false
    },
    username:{
        type:String,
        required:false
    },
    email:{
        type:String,
        required:false
    },
    password:{
        type:String,
        required:false
    },
    name:{
        type:String,
        required:false
    },
    dob:{
        type:String,
        required:false
    },
    phone:{
        type:String,
        required:false
    },
    address:{
        type:String,
        required:false
    },
    state:{
        type:String,
        required:false
    },
    country:{
        type:String,
        required:false
    },
    pincode:{
        type:String,
        required:false
    },
    date:{
        type:String,
        required:false
    },
    
   
}) 

const  User = mongoose.model('login',data);
module.exports=User;

