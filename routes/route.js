let express=require("express");

let {Signup,Login}=require("../controller/auth.js");

let router = express.Router()

router.post("/api/signup",Signup)
router.post("/api/login",Login)


module.exports = router;