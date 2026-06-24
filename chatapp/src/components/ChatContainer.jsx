import React, { useEffect, useState } from 'react'
import { FaYoutube } from 'react-icons/fa6'
import { ChatLists } from './ChatLists'
import { InputText } from './InputText'
import { UserLogin } from './userLogin'
import socketIOClient from 'socket.io-client'

export const ChatContainer = () => {
    const[user,setUser]=useState(localStorage.getItem('user'));
    const [socketio] = useState(() => socketIOClient('http://localhost:3001'));
    const[chats,setChats]=useState([]);   //from backend we are getting data
   useEffect(() => {
  socketio.on('chat', (chat) => {
    setChats(chat);
    console.log("Received:", chat); // debug
  });
  socketio.on('message',(msg)=>{
    setChats((prevChats)=>[...prevChats,msg]);
  })
  return () => { 
    socketio.off('chat');
    socketio.off('message');
}
},[]);
    // const sendToSocket=(chat)=>{
    //     socketio.emit('chat',chat)
    // }
 const addMessage = (chat) => {
    const newChat = {
        username: localStorage.getItem('user'),
        message: chat,
        avatar: localStorage.getItem('avatar'),
    };

    socketio.emit('newMessage', newChat);

    // ❌ remove this line
    // setChats((prev) => [...prev, newChat]);
};
    const Logout=()=>{
        localStorage.removeItem('user');
        localStorage.removeItem('avatar');
        setUser('');
    }
  return (
    <div>
        {user ? (
        <div>
            <div className='chats_header'>
                <h4>
                    Username:{user}
                </h4>
                <p>
                    <FaYoutube className='chats_icon'/> code with niketh
                </p>
                <p className='chats_logout' onClick={Logout}>
                    <strong>Logout</strong>
                </p>
                
            </div>
            <ChatLists chats={chats}/>
            <InputText addMessage={addMessage}/>
        </div>
        ):
        <UserLogin setUser={setUser}/>
    }

    </div>
  )
}
