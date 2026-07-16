import mongoose from "mongoose"

const connectDB = async()=>{
    const connection = await mongoose.connect(process.env.MONGO_DB_URL);
    console.log("Server connected to MongoDB Successfully");
}

export default connectDB;