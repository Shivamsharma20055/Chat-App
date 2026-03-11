import React,{useState} from 'react'
import Chat from '../Components/Chat.jsx'
import ChatBox from '../Components/ChatBox.jsx'
import Sidebar from '../Components/Sidebar.jsx';
import RightSidebar from '../Components/RightSidebar.jsx';
import ChatContainer from '../Components/ChatContainer.jsx';

function Home() {
  const[selectedUser,setSelectedUser]=useState();
  return (
    <div>
      <div className='border w-full h-screen sm:px-[15%] sm:py-[5%]'>
            <div className={`backdrop-blur-xl border-2 border-gray-600 rounded-2xl overflow-hidden h-[100%] grid grid-cols-1 relative ${selectedUser ? 'md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]' : 'md:grid-cols-2'}`}>
              <Sidebar selectedUser={selectedUser} setSelectedUser={setSelectedUser}/>
              <ChatContainer selectedUser={selectedUser} setSelectedUser={setSelectedUser}/>
              <RightSidebar selectedUser={selectedUser} setSelectedUser={setSelectedUser}/>
            </div>
          </div>
    </div>
  )
}

export default Home
