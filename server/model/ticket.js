const mongoose=require("mongoose");
const ticketData=new  mongoose.Schema({
    id:{
        type:String,
        required:false
    },
    name:{
        type:String,
        required:true
    } ,
    email:{
        type:String,
        required: true
    },
    message :{
       type: String,
       required: true
   },
   date : {
    type: String,
    required: false
   },
    

})
const  userticketDetails = mongoose.model('ticket',ticketData);
module.exports=userticketDetails;