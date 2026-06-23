const Product = require('../models/product.model');


const getProduct = async (req,res)=>{
    try{
const product = await Product.find({})     
res.status(200).json(product)
     
}
    catch(error){
        res.status(500).json({msg:error.msg})
    }
}



const findProduct =async (req, res)=>{
    try {
        const {id}=req.params;
        const product=await Product.findById(id);
        res.status(200).json(product)
    } catch (error) {
        res.status(401).json({message:error.message})
    }
}

const createProduct = async (req, res)=>{
     try {
       const  product = await Product.create(req.body);
       res.status(200).json(product);
    } catch (error) {
        res.status(401).json({message : error.message})
    }
}

const updateProduct= async (req,res)=>{
    try {
        
    const{id}=req.params;
    
    const product=await Product.findByIdAndUpdate(id ,req.body)
    
    if(!product){
        return res.status(404).json({msg:error.msg})
    }
    
    const updatedProduct = await Product.findById(id)
    res.status(200).json(updatedProduct);
    console.log(updatedProduct);
    
    } 
    catch (error) {
        res.json({msg:error.msg});
    }
    
}

const deleteProducts = async (req,res)=>{
    try {
const {id}=req.params;
     
const product= await Product.findByIdAndDelete(id);
if(!product){
    res.status(404).json({msg:"Product not Found"});
}
res.status.json({msg:"product deleted successfully"})



} catch (error) {
    res.status(500).json({msg:error.msg})
}
}

module.exports={
    getProduct,findProduct,createProduct,updateProduct,deleteProducts
}