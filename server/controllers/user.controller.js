import{ User} from '../models/user.model.js';
import {asyncHandler} from '../utils/asyncHandler.js';
import {ApiResponse} from '../utils/ApiResponse.js';
import {ApiError} from '../utils/ApiError.js';
import{uploadOnCloudinary} from '../utils/cloudinary.js';

const generateAccessandRefreshToken=async(userId)=>{
    try{
    const user=await User.findById(userId);
    const accessToken=user.generateAccessToken();
    const refreshToken=user.generateRefreshToken();
    user.refreshToken=refreshToken;
    user.save({validateBeforeSave:false});
    return {accessToken,refreshToken};
    }
    catch(err){
        throw new ApiError(400,"error in generating access and refresh token")
    }


}
const registerUser =asyncHandler(async(req,res)=>{
    if (!req.body) console.log("Body is undefined!",req.body);
    const{fullName,email,password,bio}=req.body;
    if([fullName,email,password].some((field)=>field.trim()=="")){
        throw new ApiError(400,"provide valid details");
    }
    const existedUser=await User.findOne({
        $or:[{fullName},{email}]
    })
    if(existedUser){
        throw new ApiError(400,"user already exist")
    }
    console.log(req.files);
    const profilePath=req.files?.profilepic[0]?.path;
    console.log(profilePath);
    // if(!profilePath){
    //     throw new ApiError(400,"profilepath does not exist");
    // }
    const profilepic=await uploadOnCloudinary(profilePath);

    // if(!profilepic){
    //     throw new ApiError(400,"not uploaded on cloudinary");
    // }
    console.log(profilepic);
    const user=await User.create({
        fullName,
        email,
        password,
        bio,
        profilePic:profilepic?.url||""


    })
    res.status(200).
    json(new ApiResponse(200,user,"user registered successfully"));
    

})

const loginUser=asyncHandler(async(req,res)=>{
    console.log("login");
    const{email,password}=req.body;
    if(email.trim()===""||password.trim()===""){
        throw new ApiError(400,"please enter valid details");
    }
    const user=await User.findOne({email});
    if(!user){
        throw new ApiError(400,"user does not exist");
    }
    const ispasswordvalid=await user.isPasswordCorrect(password);
    if(!ispasswordvalid){
        throw new ApiError(400,"password is wrong");
    }
    const{accessToken,refreshToken}=await generateAccessandRefreshToken(user._id);

    const loginUser=await User.findById(user._id).select("-password -refreshToken");
    const options={
        httpOnly:true,
        secure:false

    }

    return res.
    status(200)
    .cookie("accessToken",accessToken,options)
    .cookie("refreshToken",refreshToken,options)
    .json(new ApiResponse(200,{loginUser,accessToken,refreshToken},"user login successfully"));

    
})

const logoutUser=asyncHandler(async(req,res)=>{
    const user=await User.findById(req.user?._id);
    user.refreshToken='';
    user.save({validateBeforeSave:false});
    const options={
        httpOnly:true,
        secure:true
    }
    return res.
    status(200)
    .clearCookie("accessToken",options)
    .clearCookie("refreshToken",options)
    .json(new ApiResponse(200,{},"user logout successfully"));
})
export {registerUser,loginUser,logoutUser};
