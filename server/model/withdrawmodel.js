const mongoose=require("mongoose");
const withdrawData=new  mongoose.Schema({
    id:{
        type:String,
        required:false
    },
    plan :{
        type: String ,
        required: true
    },
    name : {
        type: String ,
        required: true
    },
   
    accnumber :{
        type: String ,
        required: true
    },
    ifsc :{
        type: String ,
        required: true
    },
    bankname :{
        type: String ,
        required: true
    },
    withamount :{
        type: String ,
        required: true
    },
    

})
const  userWithdrawDetails = mongoose.model('withdraw',withdrawData);
module.exports=userWithdrawDetails;