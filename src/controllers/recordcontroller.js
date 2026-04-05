const prisma = require("../prisma")

// create record (ADMIN)
exports.create = async (req,res)=>{
try{

const {amount,type,category,date,notes} = req.body

const record = await prisma.record.create({
data:{
amount,
type,
category,
notes,
date:new Date(date),
userId:req.user.id
}
})

res.json(record)

}catch(err){
res.status(500).json({error:err.message})
}
}


// get all records
exports.getAll = async (req,res)=>{
try{

const records = await prisma.record.findMany({
orderBy:{date:"desc"}
})

res.json(records)

}catch(err){
res.status(500).json({error:err.message})
}
}


// delete record (ADMIN)
exports.delete = async (req,res)=>{
try{

await prisma.record.delete({
where:{id:req.params.id}
})

res.json({msg:"deleted"})

}catch(err){
res.status(500).json({error:err.message})
}
}