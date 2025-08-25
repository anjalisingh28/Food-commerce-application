import React from 'react'
import { useEffect,useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

function ProductDetails() {
  const {id} = useParams();
  const [product,setProduct] = useState(null);
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    
      axios.get(`http://localhost:5000/adminHome/catalog/products/view/${id}`)
      .then((res)=>{
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err)=>{
        console.error("error fetching product: ",err);
        setLoading(false);
      })
    
  },[id])
  if(loading){
    return<div className='p-6 text-center text-gray-500'>Loading...</div>
  }
  if(!product){
    return <div className='p-6 text-center text-red-500'>Product Not found</div>
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
        <img
          src={`http://localhost:5000${product.productImage}`}
          alt={product.productname}
          className='w-full h-64 object-cover rounded-lg border'
          />

        
        <h1 className='text-2xl font-bold mt-4'>{product.productname}</h1>
        <p className="mt-2 text-gray-700 font-semibold">Price: ${product.price}</p>
        <p className='mt-2 text-gray-600'>{product.description}</p>
        <p className='mt-2 text-sm'>Food Type: {product.foodType}</p>
        <p className='mt-2 text-sm text-gray-500"'>
          Categories: {Array.isArray(product.categories)?product.categories.join(", "):product.categories}
        </p>
    </div>
    </div>
  )
}

export default ProductDetails