import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI as string)
        console.log("db is connected")
    }
    catch (err) {
        console.log(err, "connection failed")
    }

}