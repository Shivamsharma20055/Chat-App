import React from 'react'

function ChatBox() {
  return (
    <div className="w-full h-full bg-white rounded-lg shadow-md p-4 flex flex-col">
      {/* Header */}
      <h2 className="text-lg font-semibold border-b pb-2 mb-4">Chat Window</h2>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3">
        <div className="p-3 bg-gray-200 rounded-lg max-w-xs">Hello 👋</div>
        <div className="p-3 bg-blue-200 rounded-lg max-w-xs ml-auto">Hi, how are you?</div>
        <div className="p-3 bg-gray-200 rounded-lg max-w-xs">All good. Working on the project 🚀</div>
      </div>

      {/* Input box */}
      <div className="flex mt-3">
        <input 
          type="text" 
          placeholder="Type a message..." 
          className="flex-1 border rounded-l-lg p-2 text-sm focus:outline-none"
        />
        <button className="bg-blue-500 text-white px-4 rounded-r-lg hover:bg-blue-600">
          Send
        </button>
      </div>
    </div>
  )
}



export default ChatBox
