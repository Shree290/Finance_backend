const router = require("express").Router()
const validate = require("../middleware/validate")
const recordSchema = require("../validators/recordValidator")

const auth = require("../middleware/auth")
const role = require("../middleware/role")

const ctrl = require("../controllers/recordcontroller")

router.post("/",auth,role("ADMIN"),ctrl.create)
router.get("/",auth,ctrl.getAll)
router.delete("/:id",auth,role("ADMIN"),validate(recordSchema),ctrl.delete)

module.exports = router