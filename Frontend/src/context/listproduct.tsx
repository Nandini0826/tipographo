import React, { useState, useEffect, useContext } from "react";
import type { ChangeEvent } from "react";
import { ShopContext } from "./shopContext";
import type { Product } from "./shopContext";
import Title from '../components/Title'

const Listproduct : React.FC = () => {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("ShopContext must be used within a ShopContextProvider");
  }

  return (
      <div className='container mx-auto mb-5 text-center'>
          <Title text1={"Newest Arrivals"} />
    </div>
  )
}

export default Listproduct