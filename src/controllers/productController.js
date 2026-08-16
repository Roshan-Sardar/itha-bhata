import productService from "../services/productService.js";

const createProduct = async (req,res) => {
    try {
        const data = req.body;

        const createData = await productService.createProduct(data);

        res.json(createData);
        
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}



const getAllProducts = async (req,res) => {
    try {
        const products = await productService.getAllProducts();

        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getProductById = async (req,res) => {
    try {
        const id = req.params.id;

        const productData = await productService.getProductById(id);

        if(!productData) {
            res.status(404).json({ message: "Product not found" });
        }
        
        res.json(productData);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const updateProduct = async (req,res) => {
    try {
        const id = req.params.id;
        const data = req.body;

        const updateData = await productService.updateProduct(id,data);

        res.json(updateData);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


const deleteProduct = async (req,res) => {
    try {
        const id = req.params.id;

       await productService.deleteProduct(id);

        res.send(`Product deleted successfully this id : ${id}`);
    } catch (error) {
        res.status(500).json({ message: error.message });
        
    }
}

export {createProduct,getAllProducts,getProductById,updateProduct,deleteProduct};




const testFunction = () => {
    console.log("this is a test function");
}




testFunction();
