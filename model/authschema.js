let mongoose = require("mongoose");
let authschema=mongoose.Schema({
    name:{
        type:String
    },
    Email:{
        type:String,
        required: true
    },
    Role:{
        type:String,
                required: true
    },
    CreatePassword:{
        type:String,
        required: true
    },

    ConfirmPassword:{
        type:String
    },
    // empImage:{
    //     type:
    // }
});

let auth_data=mongoose.model("auth_data",authschema);
module.exports=auth_data;