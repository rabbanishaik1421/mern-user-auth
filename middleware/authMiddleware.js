import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next)=>{
    const token = req.header("Authorization");

    if(!token)
        return res.status(401).json({message:"No token, Access denied."});

    try {
        const userVerified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = userVerified;
        next();
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

export default authMiddleware;