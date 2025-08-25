import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

function UserComments() {
    const [users,setUsers] = useState([]);

    useEffect(()=>{
        axios.get("http://localhost:5000/adminHome/users/comments")
        .then(res=>{
            setUsers(res.data);
        })
        .catch(err=>{
            console.log("error ocuring in getting user info ",err);
            
        })
    },[])
  return (
    <div className='min-h-screen bg-gray-100 p-6'>
        <h1 className='text-2xl font-bold mb-6'>User Messages</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.length>0 ? (
                users.map((user,index)=>(
                <div
                    key={index}
                    className="bg-white p-6 rounded-xl shadow-md border border-gray-200"
                >
                    <h2 className="text-lg font-semibold text-gray-800" >{user.name}</h2>
                    <p className="text-sm text-gray-600 mb-2">{user.email}</p>
                    <p className="text-gray-700">{user.message}</p>
                </div>
                ))
            ):(
                <p className="text-gray-500">No message found</p>
            )}
        </div>
    </div>
  )
}

export default UserComments;