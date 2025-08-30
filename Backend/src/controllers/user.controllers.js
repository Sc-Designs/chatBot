import userCreateServices from "../services/userCreate.service.js";
import { validationResult } from "express-validator";
import userFinder from './../utils/userFinder.js';
const userRegister = async (req,res)=>{
    try{
        const errors = validationResult(req);
        if(!errors.isEmpty()){
             return res.status(400).json({ errors: errors.array() });
        }
        const {name, email, password} = req.body;
        const existUser = await userFinder(email, true);
        if(existUser){
            return res.status(400).json({message: "Email is aliready registered!"})
        }
        const user = await userCreateServices(name, email, password);
        const token = await user.generateToken();
        res.cookie("token", token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        res.status(201).json({
            user:{
                name: user.name,
                email:user.email,
                id:user._id,
                token
            }
        })
    }catch(err){
        console.log(err);
        res.status(500).json({message: "Internal Server Error"})
    }
}

const userLogin = async (req,res) => {
    try{
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({errors: errors.array()});
        }
        const {email, password} = req.body;
        const user = await userFinder(email);
        if(!user || !user.matchPassword(password)){
            return res.status(400).json({message: "Invalid Credentials"})
        }
        const token = await user.generateToken();
        res.cookie("token", token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax", 
          maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        res.status(200).json({
            user:{
                name:user.name,
                email:user.email,
                id:user._id,
            }
        })
    }catch(err){
        console.log(err);
        res.status(500).json({message: "Internal Server Error"})
    }
}

const getProfile = async (req, res) => {
    try{
        res.status(200).json({user: req.user})
    }catch(err){
        console.log(err);
        res.status(500).json({message: "Internal Server Error"})
    }
}

export {
    userRegister,
    userLogin,
    getProfile
}