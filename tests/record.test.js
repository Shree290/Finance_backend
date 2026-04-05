const request = require("supertest")
const app = require("../src/app")

let token

beforeAll(async ()=>{

await request(app)
.post("/auth/register")
.send({
name:"admin",
email:"admin@test.com",
password:"123456",
role:"ADMIN"
})

const res = await request(app)
.post("/auth/login")
.send({
email:"admin@test.com",
password:"123456"
})

token = res.body.token
})

test("create record", async ()=>{

const res = await request(app)
.post("/records")
.set("Authorization",`Bearer ${token}`)
.send({
amount:500,
type:"EXPENSE",
category:"food",
date:"2026-04-05"
})

expect(res.statusCode).toBe(200)

})