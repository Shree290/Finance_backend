const router = require("express").Router()

const auth = require("../middleware/auth")
const role = require("../middleware/role")

const ctrl = require("../controllers/dashboardcontroller")

router.get("/",auth,role("ADMIN","ANALYST"),ctrl.summary)

module.exports = router