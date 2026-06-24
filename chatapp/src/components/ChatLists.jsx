import React from 'react'
import '../style.css'
import { useRef } from 'react'
import { useEffect } from 'react'
    

export const ChatLists = ({chats}) => {
    const endOfMessages = useRef()//for pointing to last page
    const user =localStorage.getItem('user');
    function SenderChat({message,username,avatar}){
        return(
            <div className='chat_sender'>
                <img src={avatar}  />
                <p >
                    
  <strong className="chat_username">{username}</strong>
  <span className="chat_message">{message}</span>

                </p>
            </div>
        )
    }
    function ReceiverChat({message,username,avatar}){
        return(
            <div className='chat_receiver' >
                <img src={avatar} />
                <p >
                    <strong>{username}</strong>
                    {message}
                </p>
            </div>
        )
    }
    useEffect(()=>{
        scrollToBottom();
    },[chats])
    const scrollToBottom=()=>{
        endOfMessages.current?.scrollIntoView({behavior:"smooth"})
    }
  return (
    <div className='chats_list'>
        {
            chats.map((chat,index)=>{ //this line says if this user is login
                if(chat.username==user){
                    return <SenderChat
                    key={index}
                    message={chat.message}  
                    username={chat.username}
                    avatar={chat.avatar}
                    />
                } else{
                return <ReceiverChat
                    key={index}
                    message={chat.message}
                    username={chat.username}
                    avatar={chat.avatar}
                        /> }

            })
        }
        
        <div ref={endOfMessages}></div>
    </div>
  )
}
