const express = require('express');

const router = express.Router();
const{getProduct,findProduct,createProduct,updateProduct,deleteProducts}=require('../control/product.control') 

router.get('/', getProduct)

router.get('/:id',findProduct)

router.post('/',createProduct)

//update a products 
router.put('/:id' , updateProduct);


//delete a product

router.delete('/:id' , deleteProducts);

module.exports=router;
