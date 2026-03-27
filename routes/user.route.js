const express = require("express")
const createUserController = require("../controllers/createUser.controller")
const loginUserController = require("../controllers/loginUser.controller")
const createUserMiddleware = require("../middleware/createUser.middleware")
const loginUserMiddleware = require("../middleware/loginUser.middleware")
const deleteUserMiddleware = require("../middleware/deleteUser.middleware")
const deleteUserController = require("../controllers/deleteUser.controller")
const router = express.Router()

router.post("/createuser", createUserMiddleware, createUserController)
router.post("/loginuser", loginUserMiddleware, loginUserController)
router.post("/deleteuser", deleteUserMiddleware, deleteUserController)


module.exports = router