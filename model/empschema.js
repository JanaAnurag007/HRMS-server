let mongoose = require("mongoose");
let empschema=mongoose.Schema({
    empId:{
        type:String,
        required:true
    },
 empName:{
        type:String,
        required:true
    },
    empPhone:{
        type:String,
        required:true
    },
    empEmail:{
        type:String,
        required:true
    },
    empAddress:{
        type:String,
        required:true
    },
    empDob:{
        type:Date,
        required:true
    },
    empDepartment:{
        type:String,
        required:true
    },
    empJoiningDate:{
        type:Date,
        required:true
    },
    empDesignation:{
        type:String,
        required:true
    },
    empImage:{
        type:String
    }
    
});

let emp_data=mongoose.model("emp_data",empschema);
module.exports=emp_data;