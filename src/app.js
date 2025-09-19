import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))
app.use(cookieParser())

// cors config
app.use(
    cors({
        origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173", credentials:true, 
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders:["Content-Type", "Authorization"]
}))

import helthCheckrouter from "./routes/healthcheck.routes.js"
import authrouter from "./routes/auth.routes.js"

app.use("/api/v1/healthcheck", helthCheckrouter)
app.use("/api/v1/auth", authrouter)

app.get("/", (req, res) => {
    res.send("Welcome to out Website")
})

export default app;