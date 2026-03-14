import UserModel from "../models/user.model.js";
import jwt from "jsonwebtoken"
async function registerUser(req,res) {

    const{username, email, password} = req.body


    const isUserAlreadyExists = await UserModel.findOne({
        email
    })

    if(isUserAlreadyExists){
        return res.status(409).json({
            message : "user alredy exists"
        })
    }


     

    const user = await UserModel.create({
        username,
        password,
        email
    })

    const token = jwt.sign({
        id : user._id,

    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(201).json({
        message : "User register successfully",
        user
    })
    
      
   

}

export default registerUser;