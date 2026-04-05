const router = require("express").Router()

const ctrl = require("../controllers/authcontroller")

const validate = require("../middleware/validate")

const { registerSchema } = require("../validators/authValidator")

router.post(
"/register",
validate(registerSchema),
ctrl.register
)

router.post("/login", ctrl.login)

module.exports = router