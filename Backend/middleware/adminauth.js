import jwt from 'jsonwebtoken'
const adminauth = async (req, res, next) => {
    try {
        const token = req.headers.token 
            || (req.headers.authorization && req.headers.authorization.split(' ')[1]) 
            || req.body.token;


        if (!token) {
           return  res.json({ success: false, message: "Not authorized Login Again" })
        }
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
            return res.json({success:false, message:"Not Authorized login Again"})
        }
        next()//callback function
    }
    catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
}
export default adminauth