import { User } from "../models/user.model.js";
import {asyncHandler} from '../utils/asyncHandler.js';
import {ApiError} from '../utils/ApiError.js';
import jwt from 'jsonwebtoken';

export const verifyUser=asyncHandler(async(req,res,next)=>{
    try{
        if(!req.cookies){
            throw new ApiError(400,"cookies are not found");
        }
    const accessToken=req.cookies?.accessToken;
    if(!accessToken){
        throw new ApiError(400,"invalid request");
    }
    const decodedToken= jwt.verify(accessToken,process.env.ACCESS_TOKEN_SECRET);
    if(!decodedToken){
        throw new ApiError(400,"invalid request");

    }
    const user=await User.findById(decodedToken?._id);
    if(!user){
        throw new ApiError(400,"user does not exist");
    }
    req.user=user;
    next();
}
catch(err){
    console.log("error while validate token");
}


})

