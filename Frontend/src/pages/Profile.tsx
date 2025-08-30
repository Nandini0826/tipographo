import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Assets } from "../assets/Assets";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/shopContext";

interface UserType {
  name: string;
  exp: string;
  about: string;
  image?: string;
}

const Profile: React.FC = () => {
  const context = useContext(ShopContext);
  if (!context) return <div>Loading...</div>;

  const { token } = context;
  const navigate = useNavigate();
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // redirect if no token
  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  // fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${backendUrl}/api/user/userdata`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data.success) {
          setUser(res.data.user);
        } else {
          setError("Failed to fetch user data.");
        }
      } catch (err) {
        setError("Error fetching user data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [backendUrl, token]);

  // update profile
  const handleUpdate = async () => {
    if (!user) return;
    try {

      setUpdating(true);
       const payload = {
      image: user.image,
      about: user.about,
      exp: user.exp,
    };
      const res = await axios.put(`${backendUrl}/api/user/updateUser`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        alert("Profile updated successfully!");
        setUser(res.data.user);
      } else {
      setError(res.data.message || "Failed to update profile.");
      }
    } catch (err: any) {
      if (err.response && err.response.status === 401) {
      setError("Unauthorized. Please log in again.");
      navigate("/login");
    } else {
      setError(err.response?.data?.message || "Error updating profile.");
    }
    console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  // delete profile
  const handleDelete = async () => {
    if (!window.confirm("Are you sure? This action is irreversible.")) return;

    try {
      setDeleting(true);
      const res = await axios.delete(`${backendUrl}/api/user/delete`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        alert("Profile deleted successfully.");
        navigate("/login");
      } else {
        setError("Failed to delete profile.");
      }
    } catch (err) {
      setError("Error deleting profile.");
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  if (loading)
    return (
      <div className="mx-auto w-full max-w-sm rounded-md border border-blue-300 p-4">
        <div className="flex animate-pulse space-x-4">
          <div className="size-10 rounded-full bg-gray-200"></div>
          <div className="flex-1 space-y-6 py-1">
            <div className="h-2 rounded bg-gray-200"></div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 h-2 rounded bg-gray-200"></div>
                <div className="col-span-1 h-2 rounded bg-gray-200"></div>
              </div>
              <div className="h-2 rounded bg-gray-200"></div>
            </div>
          </div>
        </div>
      </div>
    );
  if (error) return <p className="text-red-600">{error}</p>;
  if (!user) return <p>User profile not found.</p>;

  return (
    <div className="p-6 bg-[#061039] text-[#061039]  items-center">
      <h2 className="text-2xl flex justify-center font-bold mb-4 text-[#E1F0F5]">
        Your Profile
      </h2>

      <div className="flex justify-center">
        <form
          className="w-full max-w-md rounded-2xl shadow-lg p-8 bg-[#000025] text-[#E1F0F5]"
          onSubmit={(e) => {
            e.preventDefault();
            handleUpdate();
          }}
          aria-label="Edit profile form"
        >
          <div className="flex flex-col items-center mb-4">
            <img
              src={user.image || Assets.profileimg}
              alt="profile image"
              className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-blue-300"
            />
            <h2 className="text-2xl font-bold text-center mb-2">
              Your Profile
            </h2>
          </div>
          {error && (
            <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
              {error}
            </div>
          )}

          <label htmlFor="user-name" className="block font-semibold mb-1">
            Name
          </label>
          <input
            type="text"
            id="user-name"
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
            className="w-full p-3 mb-4 border border-gray-400 rounded bg-[#010826] text-[#E1F0F5] focus:outline-none focus:ring-2 focus:ring-blue-400"
            disabled={updating || deleting}
            required
          />

          <label htmlFor="user-exp" className="block font-semibold mb-1">
            Experience
          </label>
          <input
            type="text"
            id="user-exp"
            value={user.exp}
            onChange={(e) => setUser({ ...user, exp: e.target.value })}
            className="w-full p-3 mb-4 border border-gray-400 rounded bg-[#010826] text-[#E1F0F5] focus:outline-none focus:ring-2 focus:ring-blue-400"
            disabled={updating || deleting}
            required
          />

          <label htmlFor="user-about" className="block font-semibold mb-1">
            About
          </label>
          <textarea
            id="user-about"
            value={user.about}
            onChange={(e) => setUser({ ...user, about: e.target.value })}
            className="w-full p-3 mb-6 border border-gray-400 rounded bg-[#010826] text-[#E1F0F5] focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={4}
            disabled={updating || deleting}
            required
          />

          <div className="flex justify-between gap-4">
            <button
              type="submit"
              onClick={handleUpdate}
              className={`flex-1 py-2 border-2 border-[#E1F0F5] rounded bg-[#000025] text-[#E1F0F5] hover:bg-[#E1F0F5] hover:text-[#000025] transition`}
              aria-label="Update Profile"
            >
              {updating ? "Updating..." : "Update"}
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={updating || deleting}
              className={`flex-1 py-2 border-2 border-[#E1F0F5] rounded bg-[#000025] text-[#E1F0F5] hover:bg-[#E1F0F5] hover:text-[#000025] transition`}
              aria-label="Delete Profile"
            >
              {deleting ? "Deleting..." : "Delete Profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
