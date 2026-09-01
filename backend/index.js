
import express, { urlencoded } from "express"
import sendEmail from "./config/mailSender/sendEmail.js"
import { configDotenv } from "dotenv"
import "./config/connectDB.js"
import { handleError } from "./middlewares/handleError.js"
import appRouter from "./routes/app.Routes.js"
import cors from "cors"
import cookieParser from "cookie-parser"

configDotenv()


const app = express()




const allowedOrigins = [
  "http://localhost:5173",
  "https://rentivo-wine.vercel.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json({}))
app.use(urlencoded({ extended: false }))
app.use(cookieParser());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to rentivo server"
    })
})


app.use("/api", appRouter)


app.use(handleError)

const port = process.env.PORT || 5050
app.listen(port, () => {
    console.log(`server is listning on port ${port}`)
})