const express=require("express");
const mongoose=require("mongoose");
const  bodyParser = require('body-parser');
const path=require("path");
// const puppeteer=require("puppeteer");
// const session=require("express-session");
// const cookieParser=require("cookie-parser");






const app=express();
app.use(express.json());

//database connect
mongoose.connect("mongodb+srv://1:1@cluster0.ax3iwvb.mongodb.net/",
).then(con=>{
    console.log("connected db");
})

app.set( "view engine" , "ejs");
app.set('views', path.join(__dirname, 'views'));



app.use(bodyParser.urlencoded({extended:true}));
app.use("/",require("./server/routers/router"));
app.use(express.static(path.join(__dirname,'public')));





app.listen(4000,()=>{
    console.log("port activated");
})


