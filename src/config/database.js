import mongoose from 'mongoose';


const connectDB = async () => {

    try {
        const status = await mongoose.connect(process.env.MONGODB_URL);
    } catch (error) {
        console.log("Error connecting to MongoDB:", error);

        process.exit(1);
    }
}


export default connectDB;