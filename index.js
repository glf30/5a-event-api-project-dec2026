const express = require('express')
const app = express()
const logger = require('morgan')

const connectToMongoDB = require('./database/connectToMongoDB')

app.use(express.json())
app.use(logger('dev'))

const usersRouter = require("./routes/users/usersRouter");
app.use("/api/v1/users", usersRouter)

const eventsRouter = require("./routes/events/eventsRouter");
app.use("/api/v1/events", eventsRouter)

const bookingsRouter = require("./routes/bookings/bookingsRouter");
app.use("/api/v1/bookings", bookingsRouter);

const PORT = 3000

app.listen(PORT, () => {
  console.log(`Server is now listening on port ${PORT}`)
  connectToMongoDB()
})