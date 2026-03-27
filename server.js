const express = require("express")
const getRootController = require("./controllers/getRoot.controller")
require("dotenv").config()
const userRouter = require("./routes/user.route")
const consoleMiddleware = require("./middleware/console.middleware")
const rootMiddleware = require("./middleware/root.middleware")

const app = express()
const PORT = process.env.PORT || 5000

// Built-in middleware to parse JSON bodies
app.use(express.json())

// Custome App Level Midddleware
app.use(consoleMiddleware)


app.get("/", rootMiddleware, getRootController)
app.use("/user", userRouter)

app.listen(PORT, ()=>{
    console.log(`server is running on port http://localhost:${PORT}`)
})