const express= require("express");
const app=express();

const mongoose = require("mongoose");
require("dotenv").config();
const port=process.env.port

app.listen(5000,()=>{
    console.log("server is running is port number 5000");

});
mongoose.connect(process.env.mongo_url)


mongoose.connect("mongodb+srv://swatihosur603_db_user:swati12345@crud.uv6z6qc.mongodb.net/?appName=CRUD")
.then(()=>{
    console.log("mongodb is succesfully connected");
    
app.listen(5000,()=>{
    console.log(`server is running is port number ${port}`);

});
})
.catch((e)=>{
    console.log("something went wrong",e);
})
console.log("hello")
console.log("hii")




app.get("/products",())





