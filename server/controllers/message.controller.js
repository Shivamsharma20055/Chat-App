import Message from 'messages.model.js';
import User from 'user.model.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import {io,userSocketmap} from '../index.js';
import {uploadOnCloudinary} from '../utils/asyncHandler.js';

const getUserSidebar=asyncHandler(async(req,res)=>{

    const userId=req.user?._id
    const users=await User.findById(
        {
            _id:{
                $ne:userId
            }
        }
    )
    .select("-password -refreshToken");
    const unseenMessages={};
    const promises=users.map(async(user)=>{
        const messages=await Message.find({senderId:user._id,recieverId:userId,seen:false})
        if(messages.length>0){
            unseenMessages[user._id]=messages.length;
        }

    })
    await Promise.all(promises);
    return res.status(200)
    .json(new ApiResponse(200,{users:users,unseenMessages:unseenMessages},"users fectch successfully"));

})

const getMessages=asyncHandler(async(req,res)=>{
    const {userId}=req.params;
    const myId=req.user?._id;

    const messages=await Message.find(
        {
            $or: [{senderId:userId,recieverId:myId},{senderId:myId,recieverId:userId}]
        }   
    )
    const updatedMessages=await Message.updateMany({senderId:userId,recieverId:myId},{seen:true})

    return res.status(200)
    .json(new ApiResponse(200,messages,"messages fetched successfully"));
})

const markMessageAsSeen=asyncHandler(async(req,res)=>{
    const{id} =req.params;
    const message=await Message.findByIdAndUpdate(id,{seen:true});
    return res.status(200)
    .json(new ApiResponse(200,{},"message marked seen successfully"));

})

const sendMessage=asyncHandler(async(req,res)=>{
    const {text,image}=req.body;
    const {userId}=req.params;
    const imagePath=req.files?.image[0].path;
    const imageUrl=await uploadOnCloudinary(imagePath);
    const message=Message.create({
        senderId:req.user?._id,
        recieverId:userId,
        text,
        imageUrl:imageUrl.url
    })
    const recieverSocket=userSocketmap[userId];
    io.to(recieverSocket).emit("newMessage",message);

})
export {getUserSidebar,getMessages,markMessageAsSeen,sendMessage};


