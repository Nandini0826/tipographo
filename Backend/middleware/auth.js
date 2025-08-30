import jwt from 'jsonwebtoken'
import userModel from "../models/userModel.js";


const authUser = async (req, res, next) => {
        try {

const token = req.headers.token 
            || (req.headers.authorization && req.headers.authorization.split(' ')[1]) 
            || req.body.token;

    if (!token) {
        return res.json({success:false, message: 'Not Authorized Login Again'})
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ error: "User not found." });
    }

    req.user = user; 
    next();
        
    }
    catch (error)
    {
        console.log(error)
       res.json({success: false, message: error.message}) 
    }
}
export default authUser