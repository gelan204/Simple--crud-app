const express= require('express');
const mongoose= require('mongoose')
const productRouter = require('./routes/product.route')
const app=express();


app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use("/api/products",productRouter)

app.get('/',(req,res)=>{
    res.send("hello ")
})

mongoose.connect(process.env.MONGO_URI)
.then(()=>{console.log("connectes to database!") 
app.listen(5000, () => {
    console.log('helloworld');
});


})
.catch(()=>{console.log("connection failed!")})
