const express=require("express");
const mongoose=require("mongoose");
const  bodyParser = require('body-parser');
const path=require("path");
// const puppeteer=require("puppeteer");
// const session=require("express-session");
// const cookieParser=require("cookie-parser");






const app=express();
require("dotenv").config();
app.use(express.json());

//database connect
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Connected DB");
})
.catch((err) => {
    console.log(err);
});

app.set( "view engine" , "ejs");
app.set('views', path.join(__dirname, 'views'));



app.use(bodyParser.urlencoded({extended:true}));
app.use("/",require("./server/routers/router"));
app.use(express.static(path.join(__dirname,'public')));
const PORT = process.env.PORT || 4000;





app.listen(PORT,()=>{
    console.log("port activated");
})


