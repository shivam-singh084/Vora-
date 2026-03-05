import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
import genToken from "../config/token.js"

// signup
export const signUp = async (req, res) => {
    try{
        const {name, email, password, userName} = req.body

        const findByEmail = await User.findOne({email})
        if(findByEmail){
            return res.status(400).json({message:"Email already exist !"})
        }
        
        const findByUserName = await User.findOne({userName})
        if(findByUserName){
            return res.status(400).json({message:"UserName already exist !"})
        }

        if(password.length < 6){
            return res.status(400).json({message:"Password must be atleast 6 characters "})
        }

        //hashing the password
        const hashedPassword = await bcrypt.hash(password,10)
        // create a user

        const user = await User.create({
            name,
            userName,
            email,
            password:hashedPassword
        })

        const token = await genToken(user._id)
        res.cookie("token", token,{
            httpOnly:true,
            maxAge:10*365*24*60*60*1000,
            secure:false,
            sameSite:"Strict"
        })

        return res.status(201).json(user)
    }catch(error){
        return res.status(500).json({message:`signup error ${error}`})
    }
}

//signin
export const signIn = async (req, res) => {
    try{
        const {password, userName} = req.body
        
        const user = await User.findOne({userName})
        if(!user){
            return res.status(400).json({message:"User not found !"})
        }

        //matching the hash password..
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({message:" incorrect Password !"})
        }


        const token = await genToken(user._id)
        res.cookie("token", token,{
            httpOnly:true,
            maxAge:10*365*24*60*60*1000,
            secure:false,
            sameSite:"Strict"
        })

        return res.status(200).json(user)
    }catch(error){
        return res.status(500).json({message:`signin error ${error}`})
    }
}

// signout

export const signOut = async (req, res) =>{
    try {
        res.clearCookie("token")
        return res.status(200).json({message:`sign out successfully`})
    } catch (error) {
        return res.status(500).json({message:`signout error ${error}`})
    }
}