const express=require("express");
const router=express.Router();
const bcrypt =require("bcrypt");
const axios=require("axios");
const rend=require("../render/render");
const control= require("../controller/controller");






const User = require("../model/model");

router.get("/register",rend.login);
router.get("/personaldetails",rend.personal);
router.get("/",rend.home);
router.get("/contact",rend.contact);
router.get("/plan",rend.plan);
router.get("/testimonial",rend.testimonial);
router.get("/withdraw",rend.withdraw);
router.get("/dashboard",rend.dashboard);
router.get("/plans",rend.plans);
router.get("/profile",rend.profile);
router.get("/report",rend.report);
router.get("/ticket",rend.ticket);
router.get("/pdf",rend.pdf);
router.get("/userdata",rend.userData);


//user ticket controller router
router.get("/ticketfind",control.ticketuserfind);
router.post("/addtickets",control.ticket);

//admin render router
router.get("/admin-dashboard",rend.admindashboard);
router.get("/admin-mail",rend.mail);
router.get("/payoutRequest",rend.payout);

//withdraw controller router
router.get("/withdrawuserfind",control.withdrawuserfind);
router.post("/user",control.userData);
router.delete("/find/:id",control.delete);
router.delete("/withdrawuserfind/:id",control.delete);
router.post("/withdrawDetails",control.withdraw);


//login controller router
router.get("/find",control.find);
router.post("/success",control.create);
router.post("/login",async(req,res)=>{
    try{
        
         const user=await User.findOne({username: req.body.username});
        if(!user){return res.send('User not found');}
else{  
        const ispasswordCheck= await bcrypt.compare(req.body.password,user.password);
        if(ispasswordCheck)
        {
            
            res.redirect('/dashboard'); 
           
        }else{
            res.send("wrong username or password");
        }
    }

   }
catch{
        
res.send("wrong details");
     }   
 })

module.exports=router;