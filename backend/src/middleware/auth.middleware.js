import jwt, { decode } from "jsonwebtoken"
import User from "../models/user.model";

export const protectRoute = async(req, res, next) => {
    try {
        const token = req.cookies.jwt;
        if(!token){
            res.status(401).json({message: "Unauthorized- no token provided"});
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.userId).select("-password");
        if (!user) {
            res.status(404).json({message: "user not found"});
        }

        req.user = user;
        next();

    } catch (error) {
        console.log("error in protectRoute middleware", error.message);
        res.status(500).json({message: "Internal Server Error"})
    }
}