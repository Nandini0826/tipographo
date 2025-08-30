import React, { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import axios from "axios";
import { toast } from "react-toastify";

const List = ({ token }) => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/list`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }

    
  };
  const removeProduct = async (id) => {
      try {
        const response = await axios.post(
          backendUrl + "/api/product/remove",
          { id },
          { header: { token } }
        );
        if (response.data.success) {
          toast.success(response.data.message);
          await fetchList();
        } else {
          toast.error(response.data.message);
        }
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    };
  useEffect(() => {
    fetchList();
  }, []);
  return (
    <>
      <p className="mb-2">All Products List</p>
      <div className="flex flex-col gap-2">
        <div className="hidden md:grid grid-cols-[1fr_1fr_1fr_1fr_1fr] bg-[#061039] text-[#E1F0F5] items-center py-1 px-2 text-small">
          <b>Image</b>
          <b>Name</b>
          <b>Quantity</b>
          <b>Price</b>
          <b className="text-center">Action</b>
        </div>
        {list.map((item, index) => (
          <div
            className="grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_1fr_1fr_1fr_1fr] item-center gap-2 py-1 px-2 border text-small"
            key={index}
          >
            <img className="w-13" src={item.image[0]} alt="" />
            <p>{item.name}</p>
            <p className="text-left">{item.quantity}</p>
            <p>
              {currency}
              {item.price}
            </p>
            <p
              onClick={() => removeProduct(item._id)}
              className="text-right md:text-center cursor-pointer text-lg"
            >
              Remove 
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default List;
