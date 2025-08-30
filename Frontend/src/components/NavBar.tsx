import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Assets } from "../assets/Assets";
import { ShopContext } from "../context/shopContext";

const NavBar: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(false);
  const context = useContext(ShopContext);
if (!context) {
  throw new Error("NavBar must be used within a ShopContextProvider");
}

const { token, setToken, navigate, getCartCount } = context;


  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/login");
  };
console.log('Token in NavBar:', token);

  return (
    <div className="flex items-center bg-[#000025] text-[#E1F0F5] justify-between text-3xl p-5 px-9">
      
      <Link to="/" className="font-bold tracking-wide">
        Typographo
      </Link>

      {/* Desktop Menu */}
      <ul className="hidden sm:flex gap-5 text-sm text-gray-300">
        <NavLink to="/" className="flex flex-col items-center gap-1 hover:text-white">
          <p>Home</p>
        </NavLink>
        <NavLink to="/shop" className="flex flex-col items-center gap-1 hover:text-white">
          <p>Shop</p>
        </NavLink>
        <NavLink to="/contractors" className="flex flex-col items-center gap-1 hover:text-white">
          <p>Contractors</p>
        </NavLink>
        <NavLink to="/gallery" className="flex flex-col items-center gap-1 hover:text-white">
          <p>Gallery</p>
        </NavLink>
        <NavLink to="/news" className="flex flex-col items-center gap-1 hover:text-white">
          <p>News</p>
        </NavLink>
      </ul>

      {/* Actions */}
      <div className="flex items-center gap-6">
        {/* Profile Dropdown */}
        <div className="relative group">
          <img src={Assets.profileicon} className="cursor-pointer h-8" alt="Profile" />
          <div className="hidden group-hover:block absolute right-0 pt-4 z-10">
            <div className="flex flex-col gap-2 w-36 py-3 rounded shadow-lg bg-white text-black">
              {token ? (
                <>
                  <NavLink onClick={() => setVisible(false)} className="hover:text-blue-800" to="/profile">
                    My Profile
                  </NavLink>
                  <NavLink onClick={() => setVisible(false)} className="hover:text-blue-800" to="/orders">
                    Orders
                  </NavLink>
                  <p className="cursor-pointer hover:text-blue-800" onClick={handleLogout}>
                    Logout
                  </p>
                </>
              ) : (
                <NavLink onClick={() => setVisible(false)} className="hover:text-blue-800" to="/login">
                  Login
                </NavLink>
              )}
            </div>
          </div>
        </div>

        {/* Cart Icon */}
        <Link to="/cart" className="relative text-xl">
          <img src={Assets.carticon} className="cursor-pointer h-8" alt="Cart" />
          <p className="absolute right-[-9px] bottom-[-5px] w-4 text-center leading-4 bg-[#061039] text-white aspect-square rounded-full text-[8px]">
            {getCartCount()}
          </p>
        </Link>

        {/* Mobile Menu Button */}
        <h1 onClick={() => setVisible(true)} className="cursor-pointer sm:hidden text-sm">
          Menu
        </h1>
      </div>

      {/* Mobile Sidebar Slide Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 bg-[#061039] text-white transition-all duration-300 ${
          visible ? "w-full z-50" : "w-0 overflow-hidden"
        }`}
      >
        <div className="flex flex-col text-gray-200 min-h-full">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-3 cursor-pointer text-white font-medium"
          >
            <p>Back</p>
          </div>

          {/* Navigation Links */}
          <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border-b border-gray-700" to="/">
            Home
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border-b border-gray-700" to="/shop">
            Shop
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border-b border-gray-700" to="/contractors">
            Contractors
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border-b border-gray-700" to="/gallery">
            Gallery
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border-b border-gray-700" to="/news">
            News
          </NavLink>
          {token ? (
            <p
              onClick={() => {
                setVisible(false);
                handleLogout();
              }}
              className="py-2 pl-6 border-b border-gray-700 cursor-pointer"
            >
              Logout
            </p>
          ) : (
            <NavLink
              onClick={() => setVisible(false)}
              className="py-2 pl-6 border-b border-gray-700"
              to="/login"
            >
              Login
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
