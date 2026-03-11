import React,{useState} from 'react'
import {userDummyData} from '../assets/chat-app-assets/assets.js';
import {imagesDummyData} from '../assets/chat-app-assets/assets.js';

function Chat() {
    const[user,setUser]=useState();
  return (
    
   
   <div 
   className="w-full h-full bg-gray-100 rounded-lg shadow-md p-4 space-y-4 text-sm overflow-y-auto"
   >
        {
            userDummyData.map((user,idx)=>(
                <div
                  key={user._id} 
                  className="flex items-center gap-4 p-3 rounded-md hover:bg-gray-200 cursor-pointer"
                  onClick={()=>{
                    setUser(user)
                    console.log(user);
                }}

                  >
                <img 
                src={imagesDummyData[idx]}
                 className="w-10 h-10 rounded-full object-cover"
                ></img>
                  <div className="flex flex-col">
                   <span className="font-medium">{user.fullName}</span>
                    <span className="text-gray-500 text-xs">{user.email}</span>
                  </div>
                </div>
            ))}
        </div>
  )
}

export default Chat
