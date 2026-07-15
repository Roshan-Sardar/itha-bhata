import Product from '../models/Product.js';


const createProduct = async (data) => {
    const createData = await Product.create(data);

    return createData;
}


const getAllProducts = async () => {
    const products = await Product.find();

    return products;
}



const getProductById = async (id) => {
    const product = await Product.findById(id);

    return product;
}


const updateProduct = async (id, data) => {
    const updateData = await Product.findByIdAndUpdate(id,data,{new : true});

    return updateData;
}


const deleteProduct = async (id) => {
    const deleteData = await Product.findByIdAndDelete(id);

    return deleteData;
}

export default {createProduct,getAllProducts,getProductById,updateProduct,deleteProduct};