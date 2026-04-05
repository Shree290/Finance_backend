const request = require("supertest")
const app = require("../src/app")

describe("Auth API", ()=>{

test("register", async ()=>{

const res = await request(app)
.post("/auth/register")
.send({
name:"test",
email:"test@test.com",
password:"123456",
role:"ADMIN"
})

expect(res.statusCode).toBe(200)

})

})