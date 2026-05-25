const express=require ("express");
const app=express();
require("dotenv").config()
const port=process.env.port
const mongoose=require("mongoose");

const {createAccount,login}=require("./controllers/user")
const {createNotebook,getNotes,updateNotebook,deleteNotebook}=require("./controllers/notes")


app.use(express.json());
app.post("/signin",createAccount);
app.post("/login",login);
app.post("/CreateNotebook",createNotebook);
app.get("/allNotes",getNotes)
app.put("/update/:id",updateNotebook)
app.delete("/api/delete-note/:id",deleteNotebook);

app.listen(port,()=>{
    console.log(`running your service number ${port}`);
    
})
mongoose.connect(process.env.mongo_url)
.then(()=>{
    console.log("database is connected")

    app.listen(port,()=>{
    console.log(`running your service number ${port}`);
    
})
})
.catch((e)=>{
    Console.log("something went wrong",e)
})
