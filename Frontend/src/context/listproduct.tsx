import React, { useState, useEffect, useContext } from "react";
import type { ChangeEvent } from "react";
import { ShopContext } from "./shopContext";
import type { Product } from "./shopContext";
import Title from '../components/Title'
import { Assets } from "../assets/Assets";
import { Link } from "react-router-dom";


const Listproduct : React.FC = () => {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("ShopContext must be used within a ShopContextProvider");
  }

  return (
      <div className="container mx-auto mb-5 text-center">
      <Title text1="Shop by Category" />
      <div className="font-bold text-[#E1F0F5] text-lg mb-5">Discover everything you need for your printing business, from cutting-edge equipment to essential supplies.</div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-4 ">
        <div className="w-full w-full border border-white/40 shadow-lg rounded-lg overflow-hidden flex flex-col bg-white/10 backdrop-blur-md">
          <img src={Assets.printer} className="w-full h-60 object-cover" alt="Printers" />
      <div className="p-3 flex flex-col gap-2">
            <h5 className="font-bold text-[#E1F0F5] text-lg">Digital Printers</h5>
            <p className="text-[#E1F0F5] text-lg">Latest digital Printing Technology</p>
        
      </div>
        </div>
        
        <div className="w-full w-full border border-white/40 shadow-lg rounded-lg overflow-hidden flex flex-col items-center bg-white/10 backdrop-blur-md">
      <img src={Assets.newspaper} className="w-full h-60 object-cover" alt="News" />
      <div className="p-3 flex flex-col gap-2">
            <h5 className="font-bold text-[#E1F0F5] text-lg">Print Materials</h5>
            <p className="text-[#E1F0F5] text-lg">Papers, inks, and substrates</p>
        
      </div>
        </div>
        <div className="w-full w-full border border-white/40 shadow-lg rounded-lg overflow-hidden flex flex-col items-center bg-white/10 backdrop-blur-md">
      <img src={Assets.equipment} className="w-full h-60 object-cover" alt="equipments" />
      <div className="p-3 flex flex-col gap-2">
            <h5 className="font-bold text-[#E1F0F5] text-lg">Equipment Parts</h5>
            <p className="text-[#E1F0F5] text-lg">Replacement parts & components</p>
        
      </div>
        </div>
        <div className="w-full w-full border border-white/40 shadow-lg rounded-lg overflow-hidden flex flex-col items-center bg-white/10 backdrop-blur-md">
      <img src={Assets.packaging} className="w-full h-60 object-cover" alt="News" />
      <div className="p-3 flex flex-col gap-2">
            <h5 className="font-bold text-[#E1F0F5] text-lg">Packaging Solutions</h5>
            <p className="text-[#E1F0F5] text-lg">Packaging and shipping supplies</p>
        
      </div>
        </div>
      
        <div className="w-full w-full border border-white/40 shadow-lg rounded-lg overflow-hidden flex flex-col items-center bg-white/10 backdrop-blur-md">
      <img src={Assets.laminating} className="w-full h-60 object-cover" alt="Equipments" />
      <div className="p-3 flex flex-col gap-2">
            <h5 className="font-bold text-[#E1F0F5] text-lg">Finishing Equipment</h5>
            <p className="text-[#E1F0F5] text-lg">Binding, cutting, and laminating</p>
        
      </div>
        </div>
        <div className="text-right mb-7">
        <Link to="/shop" className="text-[#E1F0F5] underline hover:text-blue-700">
          View all Products
        </Link>
      </div>
      </div>
      
    </div>
  )
}

export default Listproduct