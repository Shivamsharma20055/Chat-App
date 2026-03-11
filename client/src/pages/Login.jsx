import React,{useState} from 'react'
import axios from 'axios'
import {Link,NavLink} from 'react-router-dom'
import{useSelector,useDispatch} from 'react-redux';
import{useNavigate} from 'react-router-dom'
import { loginSuccess,loginFailure,logout } from '../store/Auth.js';

function login() {
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    const {user,loading,error}=useSelector(state=>state.auth);
    const dispatch=useDispatch();
    const navigator=useNavigate();
   const handleLogin= async(e)=>{
      e.preventDefault();
      try{
        const res=await axios.post('http://localhost:5000/api/v1/users/login',
        
        {email,password},
        {
         headers: { 'Content-Type': 'application/json' },
         credentials: 'include'
        }
)
        console.log(res.status);
        navigator('/');
        console.log(res.data);
        dispatch(loginSuccess(res.data));

      }
      catch(err){
        dispatch(loginFailure(err.message));
      }
    }
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-indigo-500">
        <form 
        action ="/submitLogin"
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-sm"
        >
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-700">Login Page</h1>
        <input
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
         type="text" 
        placeholder="enter email"
        className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <input 
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        type="password"
         placeholder="enter Password"
          className="w-full mb-6 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        <button 
        type="submit"
        className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-colors font-semibold"
        onClick={handleLogin}
        >login</button>
         <p className="text-center text-gray-500 mt-4">
          Don't have an account? 
          <NavLink to="/signup"className="text-purple-500">Sign Up</NavLink>
        </p>

        </form>
      
    </div>
  )
}

export default login
