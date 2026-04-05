const prisma = require("../prisma")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


module.exports = (req,res,next)=>{
const token = req.headers.authorization?.split(" ")[1]

if(!token) return res.status(401).json({msg:"no token"})

const decoded = jwt.verify(token,process.env.JWT_SECRET)

req.user = decoded

next()
}





/*auth controller*/

exports.register = async(req,res)=>{
const {name,email,password,role} = req.body

const hash = await bcrypt.hash(password,10)

const user = await prisma.user.create({
data:{name,email,password:hash,role}
})

res.json(user)
}

exports.login = async(req,res)=>{
const {email,password} = req.body

const user = await prisma.user.findUnique({
where:{email}
})

if(!user) return res.status(404).json({})

const match = await bcrypt.compare(password,user.password)

if(!match) return res.status(400).json({})

const token = jwt.sign(
{id:user.id,role:user.role},
process.env.JWT_SECRET
)

res.json({token})
}


/*Dashboard controller*/


exports.summary = async(req,res)=>{

const income = await prisma.record.aggregate({
_sum:{amount:true},
where:{type:"INCOME"}
})

const expense = await prisma.record.aggregate({
_sum:{amount:true},
where:{type:"EXPENSE"}
})

res.json({
income:income._sum.amount||0,
expense:expense._sum.amount||0,
balance:(income._sum.amount||0)-(expense._sum.amount||0)
})
}