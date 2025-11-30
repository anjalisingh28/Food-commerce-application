import React from 'react';
import NavBar from './NavBar';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import axios from 'axios';

function Home() {
  const [user,setUser] = useState(null);
  const [products, setProducts]= useState([]);
  const [showFull,setshowFull] = useState(false);
  const [showMoreProducts , setShowMoreProducts] = useState(false);
  // const [addtoCart,setAddToCart] = useState(false)
  const navigate = useNavigate();

  const handleProductView=(id)=>{
    navigate(`/home/product/${id}`)
  }

// verify use on page load
  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(!token){
      navigate('/');
      return;
    }
    axios.get("http://localhost:5000/verify",{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    .then(res=>{
      if(res.data.user.role !=='User'){
        alert('Access denied. User only');
        navigate('/');
        return ;
      }
      setUser(res.data.user);
    })
    .catch(err=>{
      console.log(err);
      localStorage.removeItem('token');
      navigate('/');
      
    })
  },[])


  useEffect(()=>{
   
    // fetch all products on components
    axios.get('http://localhost:5000/products')
    .then(respose =>{
      setProducts(respose.data);
    })
    .catch(err=>{
      console.log("error during fetching products",err);     
    })
  },[])

  return (
    <div className="min-h-screen  bg-gray-100">
      <NavBar />
      {/* hero section */}
      <section
        className={`relative w-full ${showFull?'h-screen':'h-[50vh]'} bg-cover bg-center transition-all duration-500`}
        style={{ backgroundImage: "url('https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260')" }}
        aria-label="Taste Haven restaurant introduction"
      >
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Taste Haven</h1>
            <p className="text-base md:text-lg max-w-lg mx-auto">
              Indulge in a culinary journey with our handcrafted dishes made from the freshest ingredients.
            </p>
          </div>
          <button 
            onClick={()=> setshowFull(!showFull)}
            className='mt-6 px-5 py-2 bg-red-500 text-white font-semibold rounded-xl shadow-md hover:bg-red-600 transition'
          >
            {showFull? 'View less':"view more"}
          </button>
        </div>
      </section>

      {/* Product Section */}
      <section className="py-12 px-6 md:px-16 bg-white">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Our Popular Dishes
        </h2>

        {products.length === 0 ? (
          <p className="text-center text-gray-500">Loading products...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products
              .slice(0, showMoreProducts ? products.length : 3)
              .map((product) => (
                <div
                  key={product._id}
                  className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition-transform"
                >
                  <img
                    src={`http://localhost:5000${product.productImage}`} // 👈 make sure backend sends `image` URL
                    alt={product.productname}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-semibold">
                      {product.productname}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {product.description}
                    </p>
                    <p className="text-red-500 font-bold mt-2">
                      ${product.price}
                    </p>
                    <button className='text-white bg-red-500 p-1 mr-2 rounded ' onClick={()=>handleProductView(product._id)}>
                      View
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}

        {/* View More Button */}
        {products.length > 3 && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setShowMoreProducts(!showMoreProducts)}
              className="px-6 py-2 bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-600 transition"
            >
              {showMoreProducts ? "View Less" : "View More"}
            </button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center">
        <div className="container mx-auto px-6">
          <p className="text-sm">
            © {new Date().getFullYear()} Taste Haven. All rights reserved.
          </p>
          <p className="text-sm mt-1">
            Made with ❤️ in India | <a href="/contact" className="hover:text-white">Contact Us</a>
          </p>
        </div>
      </footer>

      
    </div>
  );
}

export default Home;