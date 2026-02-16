import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router()

//Register user
router.post("/register", async (req, res)=>{
    try{
        const {name, email, password} = req.body;

        if(!name)
            return res.status(404).json({message:"Name field is required"});

        if(!email)
            return res.status(404).json({message:"Email field is required"});

        if(!password)
            return res.status(404).json({message:"Password field is required"});

        const userExists = await User.findOne({email});

        if(userExists)
            return res.status(400).json({message:"Email already exists in records"});

        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password:hashedPassword
        });

        res.status(201).json({message:"New user has been created"})

    }
    catch(err){
        res.status(500).json({message:errr.message})
    }
});

router.post('/login', async (req, res)=>{
    const {email, password} = req.body;
    const user = await User.findOne({email});

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch)
        return res.status(500).json({message:"Invalid login credentials"})

    const token = jwt.sign(
        {id:user._id},
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    );

    res.json({
        token:token,
        user:{
            id:user._id,
            name:user.name,
            email:user.email
        }
    });
    
    console.log(user.password, hashedPassword);
});

router.get('/profile', authMiddleware, async (req, res)=>{
    const userInfo = await User.findById(req.user.id).select('-password');
    res.send(userInfo);
});

export default router;