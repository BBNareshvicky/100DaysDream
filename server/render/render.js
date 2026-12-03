 const axios=require("axios");
//  const session=require("express-session");
// const express=require("express");
// const app=express(); 
// app.use(session({
//     secret :"secret key",
//     resave:false,
//     saveUninitialized: true
// })) 
 

 //mainpage renders 
 exports.login=(req,res)=>{
    res.render("login"); 
 }
 exports.personal=(req,res)=>{
    res.render("personalDetails"); 
 }
 exports.testimonial=(req,res)=>{
    res.render("testimonial"); 
 }
 exports.home=(req,res)=>{
   res.render("home"); 
}
 exports.contact=(req,res)=>{
   res.render("contact"); 
}
 exports.plan=(req,res)=>{
   res.render("plan"); 
}



//withdraw renders
exports.userData=(req,res)=>{
   axios.get("http://localhost:4000/withdrawuserfind")
    .then(function(responce){
        res.render("userdata",{findwithdraws:responce.data});  
    }
    )
 }
exports.withdraw=(req,res)=>{
    res.render("withdrawal"); 
 }

 exports.pdf=(req,res)=>{
   axios.get("http://localhost:4000/withdrawuserfind",{params :{id :req.query.id }})
   .then(function(response){
       res.render("withdrawpdf",{withdrawuserfind:response.data});
       console.log({withdrawuserfind:response.data}); 
   }
   )
 }

 const User = require("../model/model");
 
 //dashboard renders
exports.dashboard=async(req,res)=>{
   res.render("dashboard"); 
//     try{
//       await User.findOne({ _id:req.session.id }).exec((err,use)=>{
//          if (err) throw err;
//           else {
                
//             return res.render('dashboard',{user: use});
//             };

// });
//     }catch(err){
//       console.log(err);
//     }
   
  
 }
exports.plans=(req,res)=>{
    res.render("plans"); 
 }
exports.profile=(req,res)=>{
    res.render("profile"); 
 }
exports.report=(req,res)=>{
    res.render("report"); 
 }
exports.ticket=(req,res)=>{
    res.render("ticket"); 
 }

//admin dashboard
exports.admindashboard=(req,res)=>{
   res.render("admindashboard"); 
}
exports.payout=(req,res)=>{
   axios.get("http://localhost:4000/withdrawuserfind")
   .then(function(responce){
       res.render("payoutRequest",{findwithdraws:responce.data});  
   }
   )
}
exports.mail=(req,res)=>{
   axios.get("http://localhost:4000/ticketfind")
   .then(function(responce){
       res.render("internalMail",{findtickets:responce.data});  
   }
   )
}
   
