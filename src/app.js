import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import connectDB from './config/database.js';
import router from './routes/productRoute.js';

dotenv.config();
const app = express();

connectDB();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const PORT = process.env.PORT || 5000;


app.get('/',(req,res) => {
    res.json({
        name : "Roshan Sardar",
        email : "sardarroshan1075@gmail.com",
        github : "https://github.com/RoshanSardar",
        linkedin : "https://www.linkedin.com/in/roshansardar/",
        version : "1.0.0",
        description : "node js with express api",
        license : "MIT",
        port : PORT
    })
})


app.use('/api',router);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})