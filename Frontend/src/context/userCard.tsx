import React, { useEffect, useState } from "react";
import axios from "axios";
import { Assets } from "../assets/Assets";
import { Mail, Briefcase, Info } from "lucide-react";

interface UserType {
  _id: string;
  name: string;
  exp: string;
  about: string;
  image?: string;
  details: {
    contact: string;
  };
}

const UserCard: React.FC = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [users, setUsers] = useState<UserType[]>([]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/user/contractors`);
      const apiUsers = Array.isArray(res.data.contractors)
        ? res.data.contractors
        : [];
      setUsers(apiUsers);
    } catch (err) {
      console.error("Fetch users Error", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-4">
      {users.length === 0 && (
        <p className="text-gray-500 text-center">No industrialists found.</p>
      )}

      {users.map((user) => (
        <div
          key={user._id}
          className="text-[#061039] bg-[#E1F0F5] rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center p-5 text-center"
        >
          {/* Profile Image */}
          <div className="relative bg-[#061039] rounded-full">
            <img
              src={
                user.image ? `${backendUrl}/${user.image}` : Assets.profileimg
              }
              alt="profile-img"
              className="w-24 h-24 rounded-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = Assets.profileimg;
              }}
            />
          </div>

          {/* Info */}
          <div className="mt-4 space-y-2">
            <h2 className="text-lg font-semibold text-gray-900">{user.name}</h2>
            <p className="text-sm text-gray-600 flex items-center justify-center gap-1">
              <Briefcase size={15} /> {user.exp || "Experience not listed"}
            </p>
            <p className="text-sm text-gray-600 flex items-center justify-center gap-1">
              <Info size={15} /> {user.about || "No description available"}
            </p>
            <p className="text-sm text-gray-600 flex items-center justify-center gap-1">
              <Mail size={15} /> {user.details.contact || "N/A"}
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-5 flex gap-3">
            <button className="px-4 py-2 border border-blue-600 text-blue-600 text-sm rounded-full hover:bg-blue-50 transition" onClick={() =>alert("Functionality under maintenance")}>
              Message
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserCard;
