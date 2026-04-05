const prisma = require("../prisma")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

exports.register = async (req,res)=>{
try{

const {name,email,password,role} = req.body

const hash = await bcrypt.hash(password,10)

const user = await prisma.user.create({
data:{
name,
email,
password:hash,
role
}
})

res.json(user)

}catch(err){
res.status(500).json({error:err.message})
}
}

exports.login = async (req,res)=>{
try{

const {email,password} = req.body

const user = await prisma.user.findUnique({
where:{email}
})

if(!user){
return res.status(404).json({msg:"user not found"})
}

const match = await bcrypt.compare(password,user.password)

if(!match){
return res.status(400).json({msg:"invalid password"})
}

const token = jwt.sign(
{
id:user.id,
role:user.role
},
process.env.JWT_SECRET
)

res.json({token})

}catch(err){
res.status(500).json({error:err.message})
}
}