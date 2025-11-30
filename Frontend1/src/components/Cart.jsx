import React, { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/cart", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => setCart(res.data));
  }, []);

  const deleteItem = async (id) => {
    const token = localStorage.getItem("token");

    await axios.delete(`http://localhost:5000/cart/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    // update UI instantly (remove item from state)
    setCart((prev) => prev.filter((item) => item._id !== id));
  };


  const total = cart.reduce(
    (sum, item) => sum + item.productId.price * item.quantity,
    0
  );

  return (
    <div className="p-6 mt-20">
      <h2 className="text-2xl font-bold mb-5">Your Cart</h2>
    
      { cart.length === 0 && (
        <p className="text-gray-600 text-lg" Your cart is empty></p>
      )}

      {cart.map((item) => (
        <div
          key={item._id}
          className="flex items-center mb-4 bg-white p-3 rounded shadow"
        >
          <img
            src={`http://localhost:5000${item.productId.productImage}`}
            className="w-20 h-20 object-cover rounded"
          />

          <div className="ml-4 flex-1">
            <h3 className="font-bold">{item.productId.productname}</h3>
            <p>₹{item.productId.price}</p>
            <p>Qty: {item.quantity}</p>
          </div>

        {/* DELETE BUTTON */}
          <button
            onClick={() => deleteItem(item._id)}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Delete
          </button>

        </div>
      ))}

      <h3 className="text-xl font-bold mt-6">Total: ₹{total}</h3>
    </div>
  );
}

export default Cart;
