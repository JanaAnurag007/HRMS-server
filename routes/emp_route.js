let express=require("express");

let {PostEmpAPI,GetEmpAPI,UpdateEmpAPI,UpdatebyIDEmpAPI,DeleteEmpAPI}=require("../controller/emp_auth.js");

let EmployeeProfile  = require("../Files/empimage.js")

let emp_router = express.Router()

emp_router.post("/emp",PostEmpAPI)

emp_router.get("/api/emp",GetEmpAPI)

emp_router.put("/api/emp/byemail",EmployeeProfile,UpdateEmpAPI)

emp_router.put("/api/emp/byid/:id",UpdatebyIDEmpAPI)    //id = mongodb id

emp_router.delete("/api/emp/byid/:id",DeleteEmpAPI)
    
module.exports = emp_router;