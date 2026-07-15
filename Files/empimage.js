let multer = require("multer");
let storage1 = multer.diskStorage({
    destination : "EmployeeProfile",
    filename : function(req , file , cb){
        cd(null, req.originlname);
    }
})

let EmployeeProfile = multer({
    storage : storage1,
}).fields({name : "empImage"})

module.exports = EmployeeProfile;