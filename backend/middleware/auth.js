import jwt from 'jsonwebtoken'
import User from './../models/user.model.js'


async function protect(req ,res , next) {
    try {
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith('Bearer')){
            return res.status(401).json({message : "Not authorized, no token"})
        }

        const token = authHeader.split(' ')[1];
        if(!token){
            return res.status(401).json({message : "Not Authorized , no token"})
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select('-password')

        if(!user){
            return res.status(401).json({message : "user no longer exists"})
        }

        req.user = user;
        next();
    } catch (error) {
        console.log(error)
        return res.status(401).json({message : "Not authorized , token failed"})
    }
}


function adminOnly(req , res ,next){
 if(!req.user || req.user.role !== 'admin'){
    return res.status(403).json({message : "Admin access required"})
 }

 next();
}

export {protect , adminOnly}