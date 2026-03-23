const express = require("express");
const router = express.Router();
const UserController = require("../controllers/UserController");

router.post("/signup", UserController.signup);
router.post("/login", UserController.login);
router.put("/update-profile/:id", UserController.updateProfile);

module.exports = router;