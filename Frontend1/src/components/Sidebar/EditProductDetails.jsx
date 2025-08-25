import React from "react";
import axios from "axios";
import { useState,useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditProductDetails() {
    const {id} = useParams();
    const navigate = useNavigate();

  const [productname, setProductName] = useState();
  const [productImage, setProductImage] = useState(null);
  const [description, setDescription] = useState();
  const [price, setPrice] = useState();
  const [foodType, setFoodType] = useState("");
  const [categories, setCategories] = useState([]);

    useEffect(()=>{
        axios.get(`http://localhost:5000/adminHome/catalog/products/view/${id}`)
        .then(res=>{
            const product = res.data;
            setProductName(product.productname);
            setDescription(product.description);
            setPrice(product.price);
            setFoodType(product.foodType);
            setCategories(product.categories || []);
        })
        .catch(err => console.error("error fetching product:",err));
    },[id]);

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    const checked = e.target.checked;

    if (checked) {
      setCategories([...categories, value]);
    } else {
      setCategories(categories.filter((cat) => cat !== value));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("productname", productname);
    if (productImage) formData.append("productImage", productImage);
    formData.append("price", price);
    formData.append("description", description);
    formData.append("foodType", foodType);
    formData.append("categories", JSON.stringify(categories));

    axios
      .put(`http://localhost:5000/adminHome/catalog/products/edit/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then(() => {
        navigate("/adminHome/catalog/products");
      })
      .catch((err) => console.log("Error updating product",err));
  };
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Product</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Product Name
          </label>
          <input
            type="text"
            value={productname}
            className="mt-1 p-2 w-full border rounded"
            onChange={(e) => setProductName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Product Image
          </label>
          <input
            type="file"
            accept="image/*"
            className="mt-1 p-2 w-full border rounded"
            onChange={(e) => setProductImage(e.target.files[0])}
          />
          <p className="text-sm text-gray-500 mt-1">
            Current image won’t change unless you upload a new one.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Price
          </label>
          <input
            type="number"
            value={price}
            className="mt-1 p-2 w-full border rounded"
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            value={description}
            className="mt-1 p-2 w-full border rounded"
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Categories
          </label>
          <div className="mt-1 p-2 w-full border rounded overflow-y-auto h-24">
            {["Burger", "Pizza", "Sweets", "veggies", "noodles"].map(
              (category) => (
                <label className="block" key={category}>
                  <input
                    type="checkbox"
                    className="mr-2"
                    value={category}
                    checked={categories.includes(category)}
                    onChange={handleCategoryChange}
                  />
                  {category}
                </label>
              )
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Food Type
          </label>
          <select
            className="mt-1 p-2 w-full border rounded"
            value={foodType}
            onChange={(e) => setFoodType(e.target.value)}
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
            Update
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditProductDetails;
