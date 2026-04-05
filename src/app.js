const express = require("express")

const app = express()
app.use(express.json())

app.use("/auth", require("./routes/authroute"))
app.use("/records", require("./routes/recordroute"))
app.use("/dashboard", require("./routes/dashboardroute"))

module.exports = app