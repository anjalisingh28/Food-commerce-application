import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios'  // to post data
import { useNavigate } from 'react-router-dom';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

function SignUp() {
  const [name,setName] = useState();
  const [dob,setDob]=useState();
  const [email,setEmail]=useState();
  const [phoneNumber,setPhoneNumber]= useState();
  const [password,setPassword]=useState();
  const [role,setRole]=useState('User');
  const [photo,setPhoto]= useState();

  const navigate = useNavigate()

  const handleSubmit =(e)=>{
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('dob', dob);
    formData.append('email', email);
    formData.append('phoneNumber', phoneNumber);
    formData.append('password', password);
    formData.append('role', role);
    formData.append('photo', photo);

    // console.log("role is ",role);
    


    axios.post('http://localhost:5000/signup',formData)
    .then(result => {
      // console.log(result)
      navigate('/')
    })
    .catch(err=> console.log(err))
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Sign Up</h2>
        <form className="space-y-6" onSubmit={handleSubmit} encType='multipart/form-data'>
          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-700">
              Role
            </label>
            <select
              id="role"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm "
              value={role}
              onChange={(e)=>setRole(e.target.value)}
              >
                {/* <option value = "" disabled>Select Role</option> */}
                <option value = "User">User</option>
                <option value = "Admin">Admin</option>
            </select>
          </div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="John Doe"
              onChange={(e)=>setName(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor='dob'className='block text-sm font-medium text-gray-700'>
              DOB
            </label>
            <input 
            id='dob'
            type="date"
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder='dd/mm/yyyy'
            onChange={(e)=>setDob(e.target.value)}
             />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="you@example.com"
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">
              Phone No.
            </label>
            <PhoneInput
              country={'in'}
              id="phoneNumber"
              type="number"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              // placeholder='xxxxxxxxxx'
              onChange={setPhoneNumber}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="••••••"
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="photo" className="block text-sm font-medium text-gray-700">
              Upload photo
            </label>
            <input
              id="photo"
              type="file"
              accept='image/*'
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              onChange={(e)=>setPhoto(e.target.files[0])}
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign Up
            </button>
          </div>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <a href="/" className="font-medium text-indigo-600 hover:text-indigo-500">
            {/* <Link to='/'>Log in</Link> */}
            Log In

          </a>
        </p>
      </div>
    </div>
  );
}

export default SignUp;