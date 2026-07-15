import express from 'express';
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from '../controllers/productController.js';


const router = express.Router();


router.post('/product',createProduct);

router.get('/products',getAllProducts)

router.get('/product/:id',getProductById);

router.put('/product/:id',updateProduct);

router.delete('/product/:id',deleteProduct);


export default router;