require("dotenv").config()
const request = require("supertest")
const app = require("./src/app")

app.listen(process.env.PORT, () => {
  console.log("Server running")
})