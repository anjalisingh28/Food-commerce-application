import React, { useEffect, useState } from 'react';
import Add from './Add';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {FaEye, FaEdit, FaTrash} from 'react-icons/fa';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const handleClick = ()=>{
    navigate('add');
  }
  const handleView = (id)=>{
    // console.log("view product",id);
    navigate(`/adminHome/catalog/products/view/${id}`)
    
  }
  const handleEdit = (id)=>{
    // console.log("edit product",id);
    navigate(`/adminHome/catalog/products/edit/${id}`)
    
  }
  const handleDelete = async(id)=>{
    // console.log("view product",id);
    if(window.confirm("Are you sure you want to delete this product?")){
      try{
        await axios.delete(`http://localhost:5000/adminHome/catalog/products/${id}`)
        setProducts(products.filter((product)=>product._id !== id));
        alert("product deleted successfully");
      }catch(err){
        // console.log("error deleting product: ",err);
        alert("failed to delete product .Please try again")
        
      }

    }
    
  }
  

  useEffect(()=>{
    // fetch all products on components
    axios.get('http://localhost:5000/adminHome/catalog/products')
    .then(respose =>{
      setProducts(respose.data);
    })
    .catch(err=>{
      console.log("error during fetching products",err);     
    })
  },[])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="flex justify-between mb-4 items-center">
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="Search products..."
            className="p-2 border rounded"
          />
          <select className="p-2 border rounded">
            <option>All Categories</option>
          </select>
          <select className="p-2 border rounded">
            <option>Name (A-Z)</option>
          </select>
        </div>
        <button 
            className="bg-green-500 text-white px-4 py-2 rounded"
            onClick={handleClick}
        >
          Add New Product
        </button>
        {/* {showForm && <Add/>} */}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2 text-left">Image</th>
              <th className="border p-2 text-left">Product</th>
              <th className="border p-2 text-left">Category</th>
              <th className="border p-2 text-left">Price</th>
              <th className="border p-2 text-left">Food Type</th>
              <th className="border p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Table rows will be populated with database data */}

            {products.length>0 ?products.map((product,index)=>(
              <tr key={index}>
                <td className='border p-2'>
                  {product.productImage ?(
                    <img src={`http://localhost:5000${product.productImage}`} 
                    alt={product.productname}
                    className='w-16 h-16 object-cover rounded'
                    />
                  ):(
                    "No Image"
                  )}
                </td>
                <td className='border p-2'>{product.productname}</td>
                <td className='border p-2'>
                  {Array.isArray(product.categories)? product.categories.join(",")
                  :product.categories}
                </td>
                <td className='border p-2'>{product.price}</td>
                <td className='border p-2'>{product.foodType}</td>
                <td className='border p-2 space-x-3'>
                  <button
                   onClick={()=> handleView(product._id)}
                   className="text-blue-500 hover:text-blue-700">
                    <FaEye/>
                  </button>
                  <button 
                    onClick={()=> handleEdit(product._id)}
                    className="text-green-500 hover:text-green-700">
                    <FaEdit/>
                  </button>
                  <button 
                    onClick={()=> handleDelete(product._id)}
                    className="text-red-500 hover:text-red-700">
                    <FaTrash/>
                  </button>
                </td>
              </tr>
            )):(
              <tr >
                <td colSpan='6' className='border p-2 text-center'>
                  No products found

                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductsPage;