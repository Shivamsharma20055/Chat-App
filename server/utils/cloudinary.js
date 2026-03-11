import {v2 as cloudinary} from 'cloudinary';
import fs from 'fs';
import dotenv from "dotenv";

dotenv.config();
cloudinary.config({ 
  cloud_name: process.env.CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET
});

 export const uploadOnCloudinary= async (localPath)=>{
    try{
        if(!localPath) {
        console.log("file path is not found");
        return ;
    }
       const response= await cloudinary.uploader.upload(localPath,{resource_type:"auto"});
       fs.unlinkSync(localPath);
       return response;

    }
    catch(err){
        console.log("error while uploading to cloudinary",err);
    }
}