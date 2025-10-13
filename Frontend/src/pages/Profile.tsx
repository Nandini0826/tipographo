import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Assets } from "../assets/Assets";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/shopContext";

interface UserType {
  name: string;
  exp: string;
  email: string;
  about: string;
  image?: string;
  details: {
    contact: string;
    address: string;
  };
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

  const [about, setAbout] = useState("");
  const [exp, setExp] = useState("");
  const [contact, setContact] = useState("");
  const [address, setAddress] = useState("");
  const [newImage, setNewImage] = useState<File | null>(null);

  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${backendUrl}/api/user/userdata`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data.success && res.data.user) {
          setUser(res.data.user);
          setAbout(res.data.user.about || "");
          setExp(res.data.user.exp || "");
          setContact(res.data.user.details?.contact || "");
          setAddress(res.data.user.details?.address || "");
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

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewImage(e.target.files[0]);
    }
  };

  // Update profile
  const handleUpdate = async () => {
    if (!user) return;
    try {
      setUpdating(true);
      setError(null);

      const formData = new FormData();
      formData.append("about", about);
      formData.append("exp", exp);
      formData.append("details", JSON.stringify({ contact, address }));
      if (newImage) {
        formData.append("image", newImage);
      }

      const updateRes = await axios.post(
        `${backendUrl}/api/user/updateUser`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (updateRes.data.success && updateRes.data.user) {
        setUser(updateRes.data.user);
        // Reset new image
        setNewImage(null);
        alert("Profile updated successfully");
      } else {
        setError(updateRes.data.message || "Profile update failed.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Error updating profile.");
    } finally {
      setUpdating(false);
    }
  };

  // Delete profile
  const handleDelete = async () => {
    if (!window.confirm("Are you sure? This action is irreversible.")) return;
    try {
      setDeleting(true);
      const res = await axios.delete(`${backendUrl}/api/user/deleteProfile`, {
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

  if (loading) return <p className="text-center p-4">Loading...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!user) return <p>User profile not found.</p>;

  return (
    <div className="p-6 bg-[#061039] text-[#061039] items-center">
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
              src={
                newImage
                  ? URL.createObjectURL(newImage)
                  : user.image
                  ? user.image
                  : Assets.profileimg
              }
              alt="profile image"
              onError={(e) => {
                e.currentTarget.src = Assets.profileimg;
              }}
              className="w-24 h-24 rounded-full object-cover mb-4"
            />
            <input
              type="file"
              id="user-image"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: "none" }}
            />
            <label
              htmlFor="user-image"
              className="block font-semibold mb-1 text-[#E1F0F5] cursor-pointer"
            >
              Change Profile Image
            </label>
          </div>

          <label htmlFor="user-name" className="block font-semibold mb-1">
            Name (this is not editable)
          </label>
          <input
            type="text"
            id="user-name"
            value={user.name}
            className="w-full p-3 mb-4 border border-gray-400 rounded bg-[#010826] text-[#E1F0F5]"
            disabled
          />

          <label htmlFor="user-email" className="block font-semibold mb-1">
            Email (this is not editable)
          </label>
          <input
            type="email"
            id="user-email"
            value={user.email}
            className="w-full p-3 mb-4 border border-gray-400 rounded bg-[#010826] text-[#E1F0F5]"
            disabled
          />

          <label htmlFor="user-contact" className="block font-semibold mb-1">
            Contact no.
          </label>
          <input
            type="tel"
            id="user-contact"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="w-full p-3 mb-4 border border-gray-400 rounded bg-[#010826] text-[#E1F0F5]"
            disabled={updating || deleting}
            required
          />

          <label htmlFor="user-exp" className="block font-semibold mb-1">
            Experience
          </label>
          <input
            type="text"
            id="user-exp"
            value={exp}
            onChange={(e) => setExp(e.target.value)}
            className="w-full p-3 mb-4 border border-gray-400 rounded bg-[#010826] text-[#E1F0F5]"
            disabled={updating || deleting}
            required
          />

          <label htmlFor="user-about" className="block font-semibold mb-1">
            About
          </label>
          <textarea
            id="user-about"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            className="w-full p-3 mb-6 border border-gray-400 rounded bg-[#010826] text-[#E1F0F5]"
            rows={4}
            disabled={updating || deleting}
          />

          <label htmlFor="user-address" className="block font-semibold mb-1">
            Address
          </label>
          <textarea
            id="user-address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full p-3 mb-6 border border-gray-400 rounded bg-[#010826] text-[#E1F0F5]"
            rows={4}
            disabled={updating || deleting}
          />

          <div className="flex justify-between gap-4">
            <button
              type="submit"
              disabled={updating}
              className={`flex-1 py-2 border-2 border-[#E1F0F5] rounded bg-[#000025] text-[#E1F0F5] hover:bg-[#E1F0F5] hover:text-[#000025] transition`}
            >
              {updating ? "Updating..." : "Update"}
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={updating || deleting}
              className={`flex-1 py-2 border-2 border-[#E1F0F5] rounded bg-[#000025] text-[#E1F0F5] hover:bg-[#E1F0F5] hover:text-[#000025] transition`}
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
