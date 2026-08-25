import mongoose from "mongoose";


const uri = process.env.MONGO_URI
mongoose.connect(uri)
.then(() => {
    console.log("database connected")
})
.catch((error) => {
    console.log("DATABASECONNECTIONERROR : ", error?.message)
})