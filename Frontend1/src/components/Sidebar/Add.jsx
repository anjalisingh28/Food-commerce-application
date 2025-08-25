import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Add() {
    const [productname,setProductName]=useState();
    const [productImage,setProductImage] = useState(null)
    const [description,setDescription]=useState();
    // const [store,setstore]=useState([]);
    const [price,setPrice]=useState();
    const [foodType,setFoodType]=useState("");
    const [categories,setCategories]=useState([]);

    const navigate = useNavigate()

    const handleCategoryChange =(e)=>{
        const value = e.target.value;
        const checked = e.target.checked;

        if(checked){
            setCategories([...categories,value]);
        }else{
            setCategories(categories.filter((cat)=>cat !== value));
        }
    }

    const handleSubmit = (e)=>{
        e.preventDefault();
        // const basePrice = parseFloat(price);
        // const priceWithGST = basePrice + (basePrice*0.18)
        const formData= new FormData();
        formData.append('productname',productname);
        formData.append('productImage',productImage);
        formData.append('price',price);
        formData.append('description',description);
        formData.append('foodType',foodType);
        formData.append('categories',JSON.stringify(categories));
        

        axios.post("http://localhost:5000/adminHome/catalog/products/add",formData,
          {
            headers:{
              'Content-Type': 'multipart/form-data',
            }
          }
        )
        .then(() =>{
            navigate('/adminHome/catalog/products');
        })
        .catch(err=> console.log(err))
    }
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Add Product</h1>
      <form className="space-y-4" onSubmit={handleSubmit} >
        <div>
          <label className="block text-sm font-medium text-gray-700">Product Name</label>
          <input
            type="text"
            className="mt-1 p-2 w-full border rounded"
            placeholder="Enter product name"
            onChange={(e)=>setProductName(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Product Image </label>
          <input
            type="file"
            accept='image/*'
            className="mt-1 p-2 w-full border rounded focus:outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e)=>setProductImage(e.target.files[0])}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Price</label>
          <input
            type="number"
            className="mt-1 p-2 w-full border rounded"
            placeholder="Enter price"
            onChange={(e)=>setPrice(e.target.value)}
          />
        </div>
        {price && (
          <p className='text-sm text-gray-600 mt-1'>
            Price with 18% GST :${(parseFloat(price)+parseFloat(price)*0.18).toFixed(2)}
          </p>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            className="mt-1 p-2 w-full border rounded"
            placeholder="Enter product description"
            onChange={(e)=>setDescription(e.target.value)}
          />
        </div>
        
        <div>
            <label className="block text-sm font-medium text-gray-700">Categories</label>
            <div className="mt-1 p-2 w-full border rounded overflow-y-auto h-24">
                {["Burger", "Pizza", "Sweets", "veggies", "noodles"].map((category) => (
                <label className="block" key={category}>
                    <input
                    type="checkbox"
                    className="mr-2"
                    value={category}
                    onChange={handleCategoryChange}
                    />
                    {category}
                </label>
                ))}
            </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Food Type</label>
          <select
            className="mt-1 p-2 w-full border rounded"
            value={foodType}
            onChange={(e)=>setFoodType(e.target.value)}
          >
            <option value="">Select</option>
            <option value="Veg">Veg</option>
            <option value="Non Veg">Non Veg</option>
          </select>
        </div>
        <div className="flex space-x-4">
          <button
            type="submit"
            className="px-4 py-2 bg-green-500 text-white rounded"
          >
            Submit
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default Add;