const User=require("../model/model");
const axios=require("axios");
const bcrypt=require("bcrypt");

exports.create=async (req,res)=>{
const addData={
   id : req.body.id, 
    username:req.body.username,
    email:req.body.email,
    password:req.body.password,
    
    
}
// addcollection.save()
//  .then((doc)=>{
//     console.log(doc);
//     res.render("home");
//  })

//check if user already exists in the database
const existinguser=await User.findOne({username:addData.username});
if(existinguser){
    res.send("user already exists. please choose a different username.");
}
else
{
//hash the password using bcrypt
const saltRounds=10;
const hashedPassword=await bcrypt.hash(addData.password, saltRounds);
console.log(hashedPassword);
   //store the generated password to our  newUser object 
  addData.password = hashedPassword;

 const userdata=await User.insertMany(addData);
 console.log(userdata);

                res.redirect("/personaldetails"); 
         
}
}

exports.find=(req,res)=>{
    if(req.query.id)
    {
        const id=req.query.id;
        User.findById(id)
        .then(data=>{
            if(!data){
                res.status(404).send({message :"not found "})
            }
            else
            {
                res.send(data)
            }
        })
    }else{
    User.find().then((user)=>{
res.send(user);
    })
}
}

exports.userData=async (req,res)=>{
    const addUserData= {
        id:req.body.id,
        name:req.body.name,
        email:req.body.email,
        dob:req.body.dob,
        phone:req.body.phone,
        address:req.body.address,
        state:req.body.state,
        country:req.body.country,   
        pincode:req.body.pincode,
        date:req.body.date,
        
    }
    const usersdata=await User.insertMany(addUserData);
 console.log(usersdata);
                
                res.redirect("/dashboard"); 
}


// user withdrawal  details
const userWithdrawDetails=require("../model/withdrawmodel");
exports.withdraw=async (req,res)=>{
    const addWithdrawData={
       id:req.body.id,
        name:req.body.accname,
        plan:req.body.plan,
        accnumber:req.body.accnumber,
        ifsc:req.body.ifscnumber,
        bankname:req.body.bankname,
        withamount:req.body.withamount,
        
    }
    const userWithdrawdata=await userWithdrawDetails.insertMany(addWithdrawData);
    console.log(userWithdrawdata);
    
    res.render("dashboard");
}




exports.withdrawuserfind=async(req,res)=>{
    if(req.query.id)
    {
        const id=req.query.id;
        userWithdrawDetails.findById(id)
        .then(data=>{
            if(!data){
                res.status(404).send({message :"not found "})
            }
            else
            {
                res.send(data)
            }
        })
    }else{
        userWithdrawDetails.find().then((user)=>{
res.send(user);
    })
}
        };

        exports.delete=(req,res)=>{
            const id=req.params.id;
            userWithdrawDetails.findByIdAndDelete(id).then(res.send({
                message:"deleted"
            })
            )
        }

// exports.find=async(req,res)=>{
//     const name=req.params.username;
//     const data= await User.findOne ({name})
// .then((result) => { 
//           if (!result) {
//             return res.status(401).json({ msg: "No user found" });
//           }
//           User.find().then((user)=>{
//             res.send(user);
//             console.log(data);
//       });
          
//       }).catch((err) =>  
//           res.status(500 ).json({ msg: "Error occured" })
//       );
//       };
      
//     const finduser=await User.findOne({name})
//     if(finduser)
//     {           res.status(404).send({message :"not found "})
           
//         }
//     else{
//     User.find().then((user)=>{
// res.send(user);
//     })
//}



//user raising ticket controller
const userticketDetails=require("../model/ticket");
exports.ticket=async (req,res)=>{
    const addticketData={
       id:req.body.id,
        name:req.body.name,
        email:req.body.email,
        message:req.body.message,
        date:req.body.date,
    }
    const userticketdata=await userticketDetails.insertMany(addticketData);
    console.log(userticketdata);
    
    res.render("dashboard");
}




exports.ticketuserfind=async(req,res)=>{
    if(req.query.id)
    {
        const id=req.query.id;
        userticketDetails.findById(id)
        .then(data=>{
            if(!data){
                res.status(404).send({message :"not found "})
            }
            else
            {
                res.send(data)
            }
        })
    }else{
        userticketDetails.find().then((user)=>{
res.send(user);
    })
}
        };
