import React,{useState} from 'react'
import axios from 'axios';
import {NavLink} from 'react-router-dom'
import {useSelector,useDispatch} from 'react-redux';
import {useNavigate} from 'react-router-dom';

function Signup() {
  const[fullName,setFullName]=useState("");
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  const[bio,setBio]=useState("");
  const [image,setImage]=useState(null);
  const dispatch=useDispatch();
  const navigate=useNavigate();
  const handleSignup=async(e)=>{
    e.preventDefault();
    try{
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("bio", bio);
      formData.append("profilepic", image);
      console.log(image);
      const res=await axios.post('http://localhost:5000/api/v1/users/register',
      formData,
        
      )
       console.log(res);
       navigate('/login');
    }

    catch(error){
      console.log(error.message);

    }

  }
  return (
     <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-400 to-blue-500">
    <form  className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-700">Signup Page</h1>
        <input
         type="text" 
         value={fullName}
         onChange={(e)=>setFullName(e.target.value)}
         placeholder="enter fullName"
         className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
         />
        <input
         type="password"
         value={password}
         onChange={(e)=>setPassword(e.target.value)}
          placeholder="create password"
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        <input 
        type="email" 
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        placeholder="enter email" 
        className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <input 
        type="text" 
        value={bio}
        onChange={(e)=>setBio(e.target.value)}
        placeholder="plase enter bio"
        className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />
         <label className="w-full mb-6 flex flex-col items-center px-4 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-200">
          Choose Profile Image
        <input 
        type="file" 
          accept="image/*"
        onChange={(e)=>setImage(e.target.files[0])}
        className="hidden"
        placeholder="upload profile image"
       
        />
        </label>
        <button
         type="submit"
         onClick={handleSignup}
         className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors font-semibold"
        
         >Signup</button>
        <p className="text-center text-gray-500 mt-4"> Already have an account 
        
            <NavLink 
            to="/login"
            className="text-green-500 font-semibold"
            >Login</NavLink>
        </p>
    </form>
    </div>
  )
}

export default Signup

