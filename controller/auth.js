/*let Login=(req,response)=>{
    console.log(req);
}
let Signup=async(req,response)=>{
    console.log(req);
    let{name,email,password,confirm_password}=req.body;
    try{
        let exixtinguser= await auth_data.findOne({email});
        if(exixtinguser){
           return response.status(409).json({success:false,message:"user already exixts"})
        }
        let data = await auth_data({
            name:name,
            email:email,
            password:password,
            confirm_password:confirm_password
        }).save();
        return response.status(201).json({success:true,message:"record created"})
    } catch(error){
            return response.json({success:false,message:"internal server error"})
            }
            console.log(req)
}*/


let auth_data = require("../model/authschema")

let jwt = require("jsonwebtoken")

let bcrypt = require("bcrypt")

let dotenv = require("dotenv")
dotenv.config()

let skey = process.env.skey;



let Signup = async (req, res) => {
    let { name, Email, role, CreatePassword, ConfirmPassword } = req.body;
    console.log("Request Body:", req.body);
    try {
        if (!role) {
            return res.status(400).json({ success: false, message: "Role is required" })
        }

        if (CreatePassword !== ConfirmPassword) {
            return res.status(400).json({ success: false, message: "password does not match" })
        }
        
        let existinguser = await auth_data.findOne({ Email: Email });

        if (existinguser) {
            console.log("Existing User:", existinguser);
            return res.status(409).json({ success: false, message: "user already exists" })
        }

        let hash_password = await bcrypt.hash(CreatePassword, 10)

        let data = await auth_data({
            name: name,
            Email: Email,
            Role: role,
            CreatePassword: hash_password,
            ConfirmPassword: ConfirmPassword
        }).save()

        let token = jwt.sign({ Email: data.Email, Role: data.Role }, skey)
        return res.status(201).json({ success: true, message: "registered successfully", token: token })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ success: false, message: "something went wrong!" })
    }
}

let Login = async (req, res) => {
    console.log(req.body);
    let { Email, CreatePassword } = req.body;
    try {
        let exixtinguser = await auth_data.findOne({ Email: Email })

        if (!exixtinguser) {
            return res.status(404).json({ success: false, message: "User not found" })
        }

        let match_password = await bcrypt.compare(CreatePassword,exixtinguser.CreatePassword);
        if (!match_password) {
            return res.status(400).json({ success: false, message: "Invalid password" })
        }
        let token = jwt.sign({Email:exixtinguser.Email},skey)
            return res.status(200).json({ success: true, message: "login successfull",token : token})

    } catch (error) {
            return res.status(500).json({ success: false, message: "something went wrong"})
            
    }

}


module.exports = { Signup,Login};









