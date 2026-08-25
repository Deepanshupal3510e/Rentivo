
import express from "express"
import sendEmail from "./config/mailSender/sendEmail.js"
import { configDotenv } from "dotenv"
import "./config/connectDB.js"
import { handleError } from "./middlewares/handleError.js"
import appRouter from "./routes/app.Routes.js"

configDotenv()


const app = express()


app.get("/" , (req , res) => {
    res.status(200).json({
        message : "Welcome to rentivo server"
    })
})


app.use("/api", appRouter)


app.use(handleError)

const port = process.env.PORT || 5050
app.listen(port, () => {
    console.log(`server is listning on port ${port}`)
})