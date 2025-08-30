import React, { useState } from 'react';
import { assets } from '../assets/assets';
import axios from 'axios';
import { backendUrl } from '../App';
import { toast } from 'react-toastify';

const Add = ({ token }) => {
  const [image1, setImage1] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [category, setCategory] = useState("ink");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate required fields
    if (!name || !price || !image1 || !quantity) {
      toast.error("Please fill all required fields and upload an image");
      setIsSubmitting(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("quantity", quantity);
      formData.append("image1", image1);

      const response = await axios.post(
        `${backendUrl}/api/product/add`,
        formData,
{ headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        
        toast.success("Product added successfully!");
      
      // Reset form
      setName("");
      setDescription("");
      setPrice("");
      setQuantity("");
      setCategory("ink");
      setImage1(null);
      }
      else {
        toast.error(response.data.message)
      }
      
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error(error.response?.data?.message || "Failed to add product");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-start gap-4'>
      <div>
        <p className='mb-2'>Upload Image *</p>
        <label htmlFor="image1" className='cursor-pointer'>
          <img 
            src={!image1 ? assets.upload_area : URL.createObjectURL(image1)} 
            alt="Upload area" 
            className='w-32 h-32 object-cover border border-dashed rounded-lg'
          />
          <input 
            onChange={(e) => setImage1(e.target.files[0])} 
            type="file" 
            id="image1" 
            hidden 
            accept='image/*'
          />
        </label>
      </div>
      
      <div className='w-full'>
        <p className='mb-2'>Product name *</p>
        <input 
          onChange={(e) => setName(e.target.value)} 
          value={name} 
          className='w-full max-w-[500px] px-3 py-2 border rounded' 
          type="text" 
          placeholder='Type here' 
        />
      </div>
      
      <div className='w-full'>
        <p className='mb-2'>Product Description</p>
        <textarea 
          onChange={(e) => setDescription(e.target.value)} 
          value={description} 
          className='w-full max-w-[500px] px-3 py-2 border rounded' 
          placeholder='Write content here'
          rows={4}
        ></textarea>
      </div>
      
      <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8'>
        <div className='w-full sm:w-auto'>
          <p className='mb-2'>Product Category</p>
          <select 
            onChange={(e) => setCategory(e.target.value)} 
            value={category}
            className='w-full px-3 py-2 border rounded'
          >
            <option value="ink">Ink</option>
            <option value="paper">Paper</option>
            <option value="equipments">Equipments</option>
          </select>
        </div>
        
        <div className='w-full sm:w-auto'>
          <p className='mb-2'>Product Price *</p>
          <input 
            onChange={(e) => setPrice(e.target.value)} 
            value={price} 
            type="number" 
            placeholder='0000' 
            className='w-full px-3 py-2 border rounded sm:w-[120px]' 
            min="0"
          />
        </div>
        <div className='w-full sm:w-auto'>
          <p className='mb-2'>Product Quantity *</p>
          <input 
            onChange={(e) => setQuantity(e.target.value)} 
            value={quantity} 
            type="number" 
            placeholder='000' 
            className='w-full px-3 py-2 border rounded sm:w-[120px]' 
            min="0"
          />
        </div>
      </div>
      
      <button 
        type="submit" 
        disabled={isSubmitting}
        className={`w-28 py-3 mt-4 bg-[#061039] text-[#E1F0F5] rounded ${
          isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#0a1a4a]'
        }`}
      >
        {isSubmitting ? 'Adding...' : 'Add item'}
      </button>
    </form>
  );
};

export default Add;
