import { useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import NavBar from './components/NavBar';
import SignUp from './components/SignUp';
import Login from './components/Login';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import AdminLayout from './components/AdminLayout';
import Products from './components/Sidebar/Products';
import AdminHome from './components/AdminHome';
import Add from './components/Sidebar/Add';
import ProductDetails from './components/Sidebar/ProductDetails';
import Users from './components/Sidebar/UserComments';
import UserComments from './components/Sidebar/UserComments';
import RegisteredUser from './components/Sidebar/RegisteredUser';
import EditProductDetails from './components/Sidebar/EditProductDetails';
// import AddToCart from './components/AddToCart';
import Cart from './components/Cart'
import ProductView from './components/ProductView';

console.log("Allthree",{AdminLayout,AdminHome,Products});
function App() {
  
  const [count, setCount] = useState(0);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* <NavBar />/ */}
        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/home/product/:id" element={<ProductView />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />


          <Route path="/adminHome" element={<AdminLayout />} >
              <Route index element = {<AdminHome/>} />
              <Route path="dashboard" element={<AdminHome />} />
              <Route path="users/comments" element={<UserComments/>} />
              <Route path="users/registered" element={<RegisteredUser/>} />
              <Route path="catalog/products" element={<Products/>}/>
              <Route path="catalog/products/add" element={<Add/>} />
              <Route path="catalog/products/view/:id" element={<ProductDetails/>} />
              <Route path="catalog/products/edit/:id" element={<EditProductDetails/>} />
              
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;