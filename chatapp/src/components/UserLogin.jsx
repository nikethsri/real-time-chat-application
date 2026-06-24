import React, { useState } from 'react'
import {FaReact} from 'react-icons/fa6' 
import '../style.css'
import _ from 'lodash'

export const UserLogin = ({setUser}) => {
    const[userName,setUserName]=useState("");
    const handleUser =()=>{
        console.log("userName:", userName);
        if(!userName) return;
        localStorage.setItem('user',userName);
        setUser(userName)
       localStorage.setItem(
  'avatar',
  `https://picsum.photos/id/${Math.floor(Math.random()*1000)}/200/200`
);
    }
  return (
    <div className='login_container'>
        <div className='login_title'>
            <FaReact className="login_icon" />
            <h1>Chat App</h1>
        </div>
        <div className='login_form'>
            <input type="text" placeholder='enter a unique name' value={userName} onChange={(e)=>setUserName(e.target.value)}/>
            <button onClick={handleUser}>login</button>
        </div>
    </div>
  )
}
