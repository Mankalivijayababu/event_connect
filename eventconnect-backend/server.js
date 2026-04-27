const express = require("express")
const cors = require("cors")
require("dotenv").config()

const connectDB = require("./config/db")

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const eventRoutes = require("./routes/eventRoutes")

const app = express()

/*
DATABASE CONNECTION
*/

connectDB()

/*
MIDDLEWARE
*/

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://event-connect-liart.vercel.app"
    ],
    credentials: true
  })
)

app.use(express.json())

/*
ROUTES
*/

app.use("/auth", authRoutes)
app.use("/user", userRoutes)
app.use("/event", eventRoutes)

/*
HEALTH CHECK ROUTE
*/

app.get("/", (req, res) => {
  res.send("EventConnect API Running 🚀")
})

/*
SERVER START
*/

const PORT = process.env.PORT || 5000

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
)