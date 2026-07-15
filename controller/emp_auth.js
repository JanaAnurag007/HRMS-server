const EmployeeProfile = require("../Files/empimage");
let emp_data = require("../model/empschema");
let  params  = require("../routes/emp_route");
let skey = "HRMS"
let PostEmpAPI = async (req, res) => {

    let { empId, empName, empPhone, empEmail, empAddress, empDob, empDepartment, empJoiningDate, empDesignation } = req.body;
    try {

        let exixtinguser = await emp_data.findOne({ empEmail: empEmail });

        if (exixtinguser) {
            return res.status(409).json({ success: false, message: "user already exists" })
        }

        await emp_data({
            empId: empId,
            empName: empName,
            empPhone: empPhone,
            empEmail: empEmail,
            empAddress: empAddress,
            empDob: empDob,
            empDepartment: empDepartment,
            empJoiningDate: empJoiningDate,
            empDesignation: empDesignation
        }).save()

        return res.status(201).json({ success: true, message: "employee registered successfully" })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ success: false, message: "something went wrong" })
    }
};

let GetEmpAPI = async(req,res)=>{
    try {
        let data = await emp_data.find({});
        return res.status(200).json({ success:true, message: "Data GET succefully" ,data:data})
    } catch (error) {
        return res.status(500).json({ success: false, message: "something went wrong" })
    }
};      
    
let UpdateEmpAPI = async(req,res)=>{
        //console.log(req.body);
        let updateEMPApi= async(res,req)=>{
        console.log(req.body);
        console.log(req.files.empImage[0].originalname);
            
    if(req.files){
        let updateempimage = await emp_data.updateOne(
            {email: req.empEmail},
            {$set: {
                empImage : empImage,
            }}
        )
            return req.status(200).json({
                success:"true",
                message:"hcvoacvaycv"
            })
        
    }
}
        let {
            empId,
            empName,
            empPhone,
            empEmail,
            empAddress,
            empDob,
            empDepartment,
            empJoiningDate,
            empDesignation
        }=req.body; //destructure
         try{
                let existingEMP = await emp_data.findOne({ empEmail: empEmail });
                if(!existingEMP){
                    return res.status(404).json({ success: false, message: "User not found" })
                }
                else{
                    let updateEMP= await emp_data.findOne({ empEmail: empEmail },
                    {set:{
                    empId: empId,
                    empName: empName,
                    empPhone: empPhone,
                    empEmail: empEmail,
                    empAddress: empAddress,
                    empDob: empDob,
                    empDepartment: empDepartment,
                    empJoiningDate: empJoiningDate,
                    empDesignation: empDesignation  
                    }}) 
                    return res.status(200).json({ success:true, message: "Data Updated"})
                    }
                    }catch(error){
                    return res.status(500).json({ success:false, message: "someting in the way!!"})
                    }
                    };
let UpdatebyIDEmpAPI= async(req,res)=>{
    console.log(req.body);
    console.log(req.params);
    let{id}=req.params;
    let {
            empId,
            empName,
            empPhone,
            empEmail,
            empAddress,
            empDob,
            empDepartment,
            empJoiningDate,
            empDesignation
        }=req.body;
     try {
        let updateEmpData= await emp_data.findByIdAndUpdate(id, {
                    empId: empId,
                    empName: empName,
                    empPhone: empPhone,
                    empEmail: empEmail,
                    empAddress: empAddress,
                    empDob: empDob,
                    empDepartment: empDepartment,
                    empJoiningDate: empJoiningDate,
                    empDesignation: empDesignation 
          });
          if (!updateEmpData) {
                    return res.status(404).json({ success:false, message: "record not found"})
            
          } 
                    return res.status(200).json({ success:true, message: "Updated Successfully"})
     } catch (error) {
                    return res.status(500).json({ success:false, message: "Something in the way!!"})
        
     }    
}

let DeleteEmpAPI = async(req,res)=>{
        let {id} = req.params;
        console.log(id)
        try{
            let deleted_employee = await emp_data.findByIdAndDelete(id);
            if (!deleted_employee){
                return res.status(404).json({success:false,message:"Record not Found"});
            }
            return res.status(200).json({success:true,message:"Data successfully deleted"});
        } catch(error){
            return res.status(500).json({success:false,message:"Something went wrong"});

        }
    }


module.exports = { PostEmpAPI,GetEmpAPI,UpdateEmpAPI,UpdatebyIDEmpAPI,DeleteEmpAPI};

