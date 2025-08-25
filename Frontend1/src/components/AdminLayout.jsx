import React,{useState,useEffect} from "react";
import axios from 'axios';
import { useNavigate,Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import AdminSidebar from "./Sidebar/AdminSidebar";

function AdminLayout(){

    // console.log("adminlayout loaded");
    
    const [user,setUser] =useState(null);
    const navigate = useNavigate();

    useEffect(()=>{
        const token = localStorage.getItem('token');
        if(!token){
            navigate('/');
            return;
        }
        axios.get("http://localhost:5000/verify",{
            headers:{
                Authorization:`Bearer ${token}`,
            },
        })
        .then((res)=>{
            if(res.data.user.role !== 'Admin'){
                alert('Access denied.Admin Only');
                navigate('/');
                return;
            }
            setUser(res.data.user);
        })
        .catch((err)=>{
            console.log(err);
            localStorage.removeItem("token");
            navigate('/');
            
        });
    },[]);
    return (
        // <div>
        //     <h2>Lay out works</h2>
        //     <Outlet/>
        // </div>
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <div className="z-10">
        <AdminSidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <NavBar />
        <div className="flex-grow p-8">
          <Outlet /> {/* Render child pages here */}
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
