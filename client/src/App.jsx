import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {createBrowserRouter,RouterProvider} from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Profile from './pages/Profile.jsx';
import bgImage from './assets/chat-app-assets/bgImage.svg';
import {io} from 'socket.io-client'


function App() {
  const userId="12345";
  const scoket=io("http://localhost:5000",{
    query:{userId}
  });
  scoket.on("getonlineusers",(msg)=>{
    console.log(msg);

  })
  const route=createBrowserRouter([
  {
    path:"/",
    element:<Home/>
  },
  {
    path:"/login",
    element:<Login/>
  },
  {
    path:"/signup",
    element:<Signup/>
  },
  {
    path:"/profile",
    element:<Profile/>
  }
 ])
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="bg-[url('./src/assets/chat-app-assets/bgImage.svg')] bg-contain">
     <RouterProvider router={route} />

    </div>
      
    </>
  )
}

export default App
