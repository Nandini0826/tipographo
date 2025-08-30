import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const NavBar = ({setToken}) => {
  const [visible, setVisible] = useState(false);
  return (
    <div className="flex items-center bg-[#061039] text-[#E1F0F5] justify-between text-3xl p-5 px-9">
      Typographo
      <button onClick={() => setToken("")} className="bg-[#E1F0F5] text-[#061039] border rounded text-xl p-1">Logout
      </button>
      
    </div>
  );
};

export default NavBar;
