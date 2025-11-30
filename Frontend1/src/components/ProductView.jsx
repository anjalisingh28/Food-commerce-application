import React, { useState ,useEffect} from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function ProductView() {
    const {id} = useParams();
    const [product,setProduct] = useState();
    const [qty, setQty] = useState(1);

    const handleAddToCart = async (productId) => {
  try {
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/cart/add",
      { productId },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    alert("Added to cart!");

    // Update cart count in Navbar
    window.location.reload();
  } catch (err) {
    console.log(err);
  }
};


    useEffect(()=>{
        axios.get(`http://localhost:5000/product/${id}`)
        .then(res=>{
            setProduct(res.data);
        })
        .catch(err=>{
            console.log("error fetching product: ",err);    
        })
    },[id])

    if(!product){
        return <p className='text-center mt-10'>Loading product...</p>;
    }
    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                {/* Product Image Section */}
                <div className="w-full md:w-1/2 lg:w-2/5">
                    <img 
                        src={`http://localhost:5000${product.productImage}`} 
                        alt={product.productname} 
                        className="w-full rounded-lg shadow-lg"
                    />
                </div>

                {/* Product Details Section */}
                <div className="w-full md:w-1/2 lg:w-3/5">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                        {product.productname}
                    </h1>
                    <p className="text-2xl font-semibold text-gray-900 mb-4">
                        ${product.price}
                    </p>

                    <div className="bg-gray-100 p-4 rounded-lg mb-4">
                        <p className="text-sm text-gray-600 mb-1">
                            <strong className="font-medium">Food Type:</strong> {product.foodType || "N/A"}
                        </p>
                        <p className="text-sm text-gray-600">
                            <strong className="font-medium">Categories:</strong> {product.categories || "N/A"}
                        </p>
                    </div>
                    
                    <p className="text-gray-700 leading-relaxed mb-6">
                        {product.description}
                    </p>

                    {/*Qunatity &  Add to Cart Controls */}
                    <div className="flex items-center gap-4">
                        <div className="flex items-center border border-gray-300 rounded-md">
                            <button 
                                className="p-2 text-gray-600 hover:text-gray-800 focus:outline-none"
                                onClick={()=>qty>1 && setQty(qty-1)}
                            >-</button>
                            <span className="p-2 font-medium text-gray-800">{qty}</span>
                            <button 
                                className="p-2 text-gray-600 hover:text-gray-800 focus:outline-none"
                                onClick={()=>setQty(qty+1)}
                                >+</button>
                        </div>
                        <button 
                            className="flex-1 bg-blue-600 text-white font-semibold py-3 px-6 rounded-md hover:bg-blue-700 transition-colors duration-200"
                            onClick={()=>handleAddToCart(product._id)}
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductView;