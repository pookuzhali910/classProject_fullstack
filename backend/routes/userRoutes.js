const express = require("express")
const router = express.Router();

const {registerUser, loginUser, getusers, updateuserprofile} = require("../controller/userController")

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register",registerUser);
router.post("/login",loginUser);

router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)

router.patch("/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
)

module.exports = router;